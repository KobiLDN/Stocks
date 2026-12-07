"""Hand-worked tests for update_options.py (#16, Decision #24).

Run: python -m unittest discover -s trading/bots -p "test_*.py"
"""
import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(__file__))
import update_options as u

TODAY = '2026-11-30'


def opt(sym, vol, oi, last=None, bid=None, ask=None, iv=0.2, gamma=0.0):
    return {'option': sym, 'volume': vol, 'open_interest': oi, 'last_trade_price': last,
            'bid': bid, 'ask': ask, 'iv': iv, 'gamma': gamma}


def payload(*options, price=728.32, iv30=16.5, iv30_change=-0.4):
    return {
        'timestamp': '2026-11-27 16:15:00',
        'data': {
            'current_price': price,
            'price_change': 2.15,
            'price_change_percent': 0.30,
            'iv30': iv30,
            'iv30_change': iv30_change,
            'options': list(options),
        },
    }


class ParseOcc(unittest.TestCase):
    def test_call(self):
        self.assertEqual(u.parse_occ('SPY261218C00600000'),
                         {'expiry': '2026-12-18', 'type': 'call', 'strike': 600.0})

    def test_put_fractional_strike(self):
        self.assertEqual(u.parse_occ('SLV270115P00027500'),
                         {'expiry': '2027-01-15', 'type': 'put', 'strike': 27.5})

    def test_bad_symbols(self):
        self.assertIsNone(u.parse_occ('garbage'))
        self.assertIsNone(u.parse_occ('SPY261318C00600000'))   # month 13
        self.assertIsNone(u.parse_occ(None))


class Scan(unittest.TestCase):
    def test_flags_volume_over_3x_open_interest(self):
        # 2,000 traded vs 500 open (4x); 2,000 x $6 x 100 = $1.2M >= $1M
        s, f = u.scan(payload(opt('SPY261218C00750000', 2000, 500, last=6.0)), 1_000_000, TODAY)
        self.assertEqual(len(f), 1)
        self.assertEqual(f[0]['premium'], 1_200_000)
        self.assertEqual(f[0]['ratio'], 4.0)
        self.assertEqual(s['flagged_call_premium'], 1_200_000)
        self.assertEqual(s['flagged_put_premium'], 0)

    def test_exactly_3x_is_not_flagged(self):
        s, f = u.scan(payload(opt('SPY261218C00750000', 1500, 500, last=10.0)), 1_000_000, TODAY)
        self.assertEqual(f, [])

    def test_zero_open_interest_is_new_and_flagged(self):
        s, f = u.scan(payload(opt('SPY261218P00700000', 1000, 0, last=12.0)), 1_000_000, TODAY)
        self.assertEqual(len(f), 1)
        self.assertIsNone(f[0]['ratio'])
        self.assertEqual(f[0]['type'], 'put')

    def test_premium_below_minimum(self):
        # 5,000 x $1.99 x 100 = $995,000 < $1M
        s, f = u.scan(payload(opt('SPY261218C00800000', 5000, 100, last=1.99)), 1_000_000, TODAY)
        self.assertEqual(f, [])

    def test_volume_below_minimum(self):
        s, f = u.scan(payload(opt('USO261218C00080000', 499, 0, last=50.0)), 100_000, TODAY)
        self.assertEqual(f, [])

    def test_expired_contract_skipped(self):
        s, f = u.scan(payload(opt('SPY261127C00700000', 9000, 10, last=5.0)), 1_000_000, TODAY)
        self.assertEqual(f, [])

    def test_within_7_days_skipped(self):
        # TODAY = 2026-11-30; Dec 7 is exactly 7 days away -> skip (#30)
        s, f = u.scan(payload(opt('SPY261207C00700000', 2000, 100, last=10.0)), 1_000_000, TODAY)
        self.assertEqual(f, [])

    def test_8_days_out_kept(self):
        # Dec 8 is 8 days away -> keep
        s, f = u.scan(payload(opt('SPY261208C00700000', 2000, 100, last=10.0)), 1_000_000, TODAY)
        self.assertEqual(len(f), 1)

    def test_uses_mid_when_no_last_trade(self):
        # mid (2.0 + 2.4) / 2 = 2.2; 1,000 x 2.2 x 100 = $220,000
        s, f = u.scan(payload(opt('USO261218C00080000', 1000, 100, last=0, bid=2.0, ask=2.4)), 100_000, TODAY)
        self.assertEqual(f[0]['price'], 2.2)
        self.assertEqual(f[0]['premium'], 220_000)

    def test_no_price_skipped_and_bad_symbol_skipped(self):
        s, f = u.scan(payload(opt('USO261218C00080000', 1000, 0), opt('nonsense', 9000, 0, last=9)), 100_000, TODAY)
        self.assertEqual(f, [])
        self.assertEqual(s['contracts'], 2)

    def test_sorted_by_premium_and_capped(self):
        opts = [opt('SPY261218C%08d' % (700000 + i * 1000), 1000 + i * 100, 0, last=20.0) for i in range(15)]
        s, f = u.scan(payload(*opts), 1_000_000, TODAY)
        self.assertEqual(s['flagged_count'], 15)
        self.assertEqual(len(f), u.TOP_N)
        self.assertEqual(f[0]['volume'], 2400)
        self.assertTrue(all(f[i]['premium'] >= f[i + 1]['premium'] for i in range(len(f) - 1)))

    def test_summary_fields_and_empty_payload(self):
        s, f = u.scan(payload(), 1_000_000, TODAY)
        self.assertEqual(s['price'], 728.32)
        self.assertEqual(s['iv30'], 16.5)
        self.assertEqual(s['as_of'], '2026-11-27 16:15:00')
        s, f = u.scan({}, 1_000_000, TODAY)
        self.assertEqual((s['contracts'], f), (0, []))


class Analytics(unittest.TestCase):
    def test_expected_moves_and_put_call_ratios(self):
        # Spot = 500. Nearest expiry 2026-12-04 (4 DTE): ATM 500 straddle = 5 + 5 = 10 -> EM = 8.5 (1.7%)
        # Monthly expiry 2026-12-30 (30 DTE): ATM 500 straddle = 10 + 10 = 20 -> EM = 17.0 (3.4%)
        opts = [
            opt('SPY261204C00500000', 1000, 2000, bid=4.9, ask=5.1, iv=0.18, gamma=0.04),
            opt('SPY261204P00500000', 1500, 3000, bid=4.9, ask=5.1, iv=0.20, gamma=0.04),
            opt('SPY261230C00500000', 500,  1000, bid=9.8, ask=10.2, iv=0.16, gamma=0.02),
            opt('SPY261230P00500000', 500,  1000, bid=9.8, ask=10.2, iv=0.18, gamma=0.02),
        ]
        s, _ = u.scan(payload(*opts, price=500.0), 1_000_000, TODAY)
        self.assertEqual(len(s['expected_moves']), 2)
        em_w = s['expected_moves'][0]
        self.assertEqual(em_w['expiry'], '2026-12-04')
        self.assertEqual(em_w['dte'], 4)
        self.assertEqual(em_w['straddle'], 10.0)
        self.assertEqual(em_w['expected_move'], 8.5)
        self.assertEqual(em_w['expected_move_pct'], 1.7)
        self.assertEqual(em_w['upper'], 508.5)
        self.assertEqual(em_w['lower'], 491.5)
        self.assertEqual(em_w['atm_iv'], 19.0)
        # Put/Call ratios: vol (1500+500)/(1000+500) = 1.33, oi (3000+1000)/(2000+1000) = 1.33
        self.assertEqual(s['put_call_vol_ratio'], 1.33)
        self.assertEqual(s['put_call_oi_ratio'], 1.33)

    def test_walls_max_pain_and_gex(self):
        # Spot = 500. Heavy Call OI at 520, heavy Put OI at 480, balanced at 500 -> max pain = 500
        opts = [
            opt('SPY261218C00520000', 400, 10000, last=2.0, gamma=0.03),
            opt('SPY261218P00480000', 300, 12000, last=2.0, gamma=0.03),
            opt('SPY261218C00500000', 200,  4000, last=8.0, gamma=0.05),
            opt('SPY261218P00500000', 200,  4000, last=8.0, gamma=0.05),
        ]
        s, _ = u.scan(payload(*opts, price=500.0), 1_000_000, TODAY)
        w = s['walls']
        self.assertEqual(w['call_wall']['strike'], 520.0)
        self.assertEqual(w['call_wall']['oi'], 10000)
        self.assertEqual(w['put_wall']['strike'], 480.0)
        self.assertEqual(w['put_wall']['oi'], 12000)
        self.assertEqual(w['max_pain'], 500.0)
        # GEX at 480 is negative (put heavy), GEX at 520 is positive (call heavy)
        by_strike = {g['strike']: g['net_gex'] for g in w['gamma_walls']}
        self.assertGreater(by_strike[520.0], 0)
        self.assertLess(by_strike[480.0], 0)

    def test_core_etf_list(self):
        for sym in ('SPY', 'QQQ', 'IWM', 'GLD', 'USO', 'SLV'):
            self.assertIn(sym, u.TICKERS)


if __name__ == '__main__':
    unittest.main()
