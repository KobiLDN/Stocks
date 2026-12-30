window.OPTIONS_DATA = {
  "generated": "2026-12-30T20:21:53Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 727.71,
      "price_change": -8.56,
      "price_change_pct": -1.16,
      "iv30": 13.85,
      "iv30_change": 1.58,
      "as_of": "2026-12-30 20:21:41",
      "contracts": 14368,
      "total_call_oi": 6984335,
      "total_put_oi": 9362792,
      "total_call_vol": 4937675,
      "total_put_vol": 7354986,
      "put_call_oi_ratio": 1.34,
      "put_call_vol_ratio": 1.49,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-04",
          "dte": 5,
          "atm_strike": 728.0,
          "straddle": 7.62,
          "expected_move": 6.48,
          "expected_move_pct": 0.89,
          "upper": 734.19,
          "lower": 721.23,
          "atm_iv": 11.1
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 30,
          "atm_strike": 728.0,
          "straddle": 24.09,
          "expected_move": 20.48,
          "expected_move_pct": 2.81,
          "upper": 748.19,
          "lower": 707.23,
          "atm_iv": 14.2
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 79,
          "atm_strike": 730.0,
          "straddle": 42.23,
          "expected_move": 35.9,
          "expected_move_pct": 4.93,
          "upper": 763.61,
          "lower": 691.81,
          "atm_iv": 15.3
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 750.0,
          "oi": 357136,
          "vol": 58740
        },
        "put_wall": {
          "strike": 700.0,
          "oi": 136162,
          "vol": 29652
        },
        "max_pain": 730.0,
        "top_call_oi": [
          {
            "strike": 750.0,
            "oi": 357136
          },
          {
            "strike": 775.0,
            "oi": 196357
          },
          {
            "strike": 755.0,
            "oi": 194161
          },
          {
            "strike": 765.0,
            "oi": 190874
          },
          {
            "strike": 740.0,
            "oi": 124851
          }
        ],
        "top_put_oi": [
          {
            "strike": 700.0,
            "oi": 136162
          },
          {
            "strike": 650.0,
            "oi": 122562
          },
          {
            "strike": 730.0,
            "oi": 117561
          },
          {
            "strike": 605.0,
            "oi": 110058
          },
          {
            "strike": 660.0,
            "oi": 108809
          }
        ],
        "gamma_walls": [
          {
            "strike": 730.0,
            "net_gex": -2309096116,
            "call_oi": 58003,
            "put_oi": 117561
          },
          {
            "strike": 750.0,
            "net_gex": 1302254851,
            "call_oi": 357136,
            "put_oi": 27461
          },
          {
            "strike": 729.0,
            "net_gex": -1122616776,
            "call_oi": 9217,
            "put_oi": 36519
          },
          {
            "strike": 720.0,
            "net_gex": -737705650,
            "call_oi": 25973,
            "put_oi": 95946
          },
          {
            "strike": 728.0,
            "net_gex": -726701037,
            "call_oi": 10128,
            "put_oi": 22819
          },
          {
            "strike": 755.0,
            "net_gex": 685776074,
            "call_oi": 194161,
            "put_oi": 10243
          }
        ]
      },
      "flagged_count": 21,
      "flagged_call_premium": 26040843,
      "flagged_put_premium": 221229161,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-06-17",
          "type": "put",
          "strike": 670.0,
          "volume": 120597,
          "open_interest": 10764,
          "ratio": 11.2,
          "price": 14.07,
          "premium": 169679979,
          "iv": 0.2101,
          "dte": 169
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 765.0,
          "volume": 2700,
          "open_interest": 702,
          "ratio": 3.8,
          "price": 37.21,
          "premium": 10046700,
          "iv": 0.0,
          "dte": 16
        },
        {
          "expiry": "2029-01-19",
          "type": "call",
          "strike": 775.0,
          "volume": 900,
          "open_interest": 205,
          "ratio": 4.4,
          "price": 86.38,
          "premium": 7774200,
          "iv": 0.1865,
          "dte": 751
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 770.0,
          "volume": 1321,
          "open_interest": 364,
          "ratio": 3.6,
          "price": 42.39,
          "premium": 5599719,
          "iv": 0.0,
          "dte": 16
        },
        {
          "expiry": "2029-01-19",
          "type": "call",
          "strike": 820.0,
          "volume": 911,
          "open_interest": 69,
          "ratio": 13.2,
          "price": 61.24,
          "premium": 5578964,
          "iv": 0.174,
          "dte": 751
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 729.0,
          "volume": 5847,
          "open_interest": 1346,
          "ratio": 4.3,
          "price": 8.85,
          "premium": 5174595,
          "iv": 0.1376,
          "dte": 16
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 733.0,
          "volume": 4661,
          "open_interest": 1125,
          "ratio": 4.1,
          "price": 9.91,
          "premium": 4619051,
          "iv": 0.1308,
          "dte": 16
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 775.0,
          "volume": 902,
          "open_interest": 211,
          "ratio": 4.3,
          "price": 47.4,
          "premium": 4275480,
          "iv": 0.0,
          "dte": 16
        },
        {
          "expiry": "2027-05-28",
          "type": "put",
          "strike": 710.0,
          "volume": 2002,
          "open_interest": 288,
          "ratio": 7.0,
          "price": 20.38,
          "premium": 4080076,
          "iv": 0.1819,
          "dte": 149
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 721.0,
          "volume": 10715,
          "open_interest": 1686,
          "ratio": 6.4,
          "price": 3.53,
          "premium": 3782395,
          "iv": 0.1484,
          "dte": 9
        }
      ]
    },
    "QQQ": {
      "price": 666.835,
      "price_change": -7.88,
      "price_change_pct": -1.17,
      "iv30": 20.34,
      "iv30_change": 1.98,
      "as_of": "2026-12-30 20:21:38",
      "contracts": 11634,
      "total_call_oi": 5639831,
      "total_put_oi": 6837478,
      "total_call_vol": 3233658,
      "total_put_vol": 3402701,
      "put_call_oi_ratio": 1.21,
      "put_call_vol_ratio": 1.05,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-04",
          "dte": 5,
          "atm_strike": 667.0,
          "straddle": 10.18,
          "expected_move": 8.65,
          "expected_move_pct": 1.3,
          "upper": 675.49,
          "lower": 658.18,
          "atm_iv": 16.2
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 30,
          "atm_strike": 667.0,
          "straddle": 31.79,
          "expected_move": 27.02,
          "expected_move_pct": 4.05,
          "upper": 693.85,
          "lower": 639.82,
          "atm_iv": 20.6
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 79,
          "atm_strike": 665.0,
          "straddle": 56.23,
          "expected_move": 47.8,
          "expected_move_pct": 7.17,
          "upper": 714.63,
          "lower": 619.04,
          "atm_iv": 22.4
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 700.0,
          "oi": 137338,
          "vol": 37517
        },
        "put_wall": {
          "strike": 600.0,
          "oi": 151273,
          "vol": 12284
        },
        "max_pain": 670.0,
        "top_call_oi": [
          {
            "strike": 700.0,
            "oi": 137338
          },
          {
            "strike": 680.0,
            "oi": 132448
          },
          {
            "strike": 690.0,
            "oi": 86298
          },
          {
            "strike": 695.0,
            "oi": 71734
          },
          {
            "strike": 715.0,
            "oi": 68688
          }
        ],
        "top_put_oi": [
          {
            "strike": 600.0,
            "oi": 151273
          },
          {
            "strike": 630.0,
            "oi": 131491
          },
          {
            "strike": 625.0,
            "oi": 118395
          },
          {
            "strike": 660.0,
            "oi": 117390
          },
          {
            "strike": 620.0,
            "oi": 109802
          }
        ],
        "gamma_walls": [
          {
            "strike": 660.0,
            "net_gex": -523568791,
            "call_oi": 39830,
            "put_oi": 117390
          },
          {
            "strike": 680.0,
            "net_gex": 414256053,
            "call_oi": 132448,
            "put_oi": 59048
          },
          {
            "strike": 665.0,
            "net_gex": -302260006,
            "call_oi": 37377,
            "put_oi": 52342
          },
          {
            "strike": 650.0,
            "net_gex": -300832485,
            "call_oi": 39268,
            "put_oi": 104593
          },
          {
            "strike": 690.0,
            "net_gex": 263840033,
            "call_oi": 86298,
            "put_oi": 17289
          },
          {
            "strike": 668.0,
            "net_gex": -257790846,
            "call_oi": 3906,
            "put_oi": 11523
          }
        ]
      },
      "flagged_count": 14,
      "flagged_call_premium": 22265537,
      "flagged_put_premium": 99014823,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 730.0,
          "volume": 5001,
          "open_interest": 1499,
          "ratio": 3.3,
          "price": 62.74,
          "premium": 31376274,
          "iv": 0.0,
          "dte": 16
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 720.0,
          "volume": 5213,
          "open_interest": 1474,
          "ratio": 3.5,
          "price": 53.57,
          "premium": 27926041,
          "iv": 0.0,
          "dte": 16
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 740.0,
          "volume": 2323,
          "open_interest": 582,
          "ratio": 4.0,
          "price": 73.12,
          "premium": 16985776,
          "iv": 0.0,
          "dte": 16
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 750.0,
          "volume": 1550,
          "open_interest": 415,
          "ratio": 3.7,
          "price": 83.56,
          "premium": 12951800,
          "iv": 0.0,
          "dte": 16
        },
        {
          "expiry": "2027-12-17",
          "type": "call",
          "strike": 825.0,
          "volume": 5194,
          "open_interest": 1417,
          "ratio": 3.7,
          "price": 16.0,
          "premium": 8310400,
          "iv": 0.2019,
          "dte": 352
        },
        {
          "expiry": "2027-05-21",
          "type": "put",
          "strike": 640.0,
          "volume": 1709,
          "open_interest": 415,
          "ratio": 4.1,
          "price": 24.82,
          "premium": 4241738,
          "iv": 0.252,
          "dte": 142
        },
        {
          "expiry": "2027-01-12",
          "type": "call",
          "strike": 680.0,
          "volume": 9817,
          "open_interest": 163,
          "ratio": 60.2,
          "price": 4.16,
          "premium": 4083872,
          "iv": 0.1741,
          "dte": 13
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 735.0,
          "volume": 601,
          "open_interest": 188,
          "ratio": 3.2,
          "price": 67.94,
          "premium": 4083194,
          "iv": 0.0,
          "dte": 16
        },
        {
          "expiry": "2028-03-17",
          "type": "call",
          "strike": 895.0,
          "volume": 2939,
          "open_interest": 692,
          "ratio": 4.2,
          "price": 11.34,
          "premium": 3332826,
          "iv": 0.1966,
          "dte": 443
        },
        {
          "expiry": "2028-03-17",
          "type": "call",
          "strike": 905.0,
          "volume": 2781,
          "open_interest": 516,
          "ratio": 5.4,
          "price": 10.23,
          "premium": 2844963,
          "iv": 0.1968,
          "dte": 443
        }
      ]
    },
    "IWM": {
      "price": 261.6,
      "price_change": -4.98,
      "price_change_pct": -1.87,
      "iv30": 16.87,
      "iv30_change": 1.61,
      "as_of": "2026-12-30 20:21:42",
      "contracts": 6228,
      "total_call_oi": 2485737,
      "total_put_oi": 5482818,
      "total_call_vol": 499186,
      "total_put_vol": 1058400,
      "put_call_oi_ratio": 2.21,
      "put_call_vol_ratio": 2.12,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-04",
          "dte": 5,
          "atm_strike": 262.0,
          "straddle": 3.17,
          "expected_move": 2.69,
          "expected_move_pct": 1.03,
          "upper": 264.29,
          "lower": 258.91,
          "atm_iv": 12.8
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 30,
          "atm_strike": 262.0,
          "straddle": 10.32,
          "expected_move": 8.78,
          "expected_move_pct": 3.35,
          "upper": 270.38,
          "lower": 252.82,
          "atm_iv": 17.1
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 79,
          "atm_strike": 260.0,
          "straddle": 18.59,
          "expected_move": 15.8,
          "expected_move_pct": 6.04,
          "upper": 277.4,
          "lower": 245.8,
          "atm_iv": 18.8
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 280.0,
          "oi": 75919,
          "vol": 5711
        },
        "put_wall": {
          "strike": 255.0,
          "oi": 195400,
          "vol": 10805
        },
        "max_pain": 267.0,
        "top_call_oi": [
          {
            "strike": 280.0,
            "oi": 75919
          },
          {
            "strike": 295.0,
            "oi": 67337
          },
          {
            "strike": 290.0,
            "oi": 66361
          },
          {
            "strike": 300.0,
            "oi": 53318
          },
          {
            "strike": 285.0,
            "oi": 51218
          }
        ],
        "top_put_oi": [
          {
            "strike": 255.0,
            "oi": 195400
          },
          {
            "strike": 250.0,
            "oi": 178117
          },
          {
            "strike": 260.0,
            "oi": 141145
          },
          {
            "strike": 240.0,
            "oi": 96348
          },
          {
            "strike": 265.0,
            "oi": 90822
          }
        ],
        "gamma_walls": [
          {
            "strike": 260.0,
            "net_gex": -510929373,
            "call_oi": 17343,
            "put_oi": 141145
          },
          {
            "strike": 255.0,
            "net_gex": -349482651,
            "call_oi": 6092,
            "put_oi": 195400
          },
          {
            "strike": 262.0,
            "net_gex": -317432420,
            "call_oi": 2930,
            "put_oi": 57269
          },
          {
            "strike": 250.0,
            "net_gex": -191569630,
            "call_oi": 6977,
            "put_oi": 178117
          },
          {
            "strike": 265.0,
            "net_gex": -189168515,
            "call_oi": 37817,
            "put_oi": 90822
          },
          {
            "strike": 256.0,
            "net_gex": -155528384,
            "call_oi": 1623,
            "put_oi": 72694
          }
        ]
      },
      "flagged_count": 8,
      "flagged_call_premium": 17338161,
      "flagged_put_premium": 3950542,
      "ok": true,
      "slug": "russell",
      "name": "Russell 2000 ETF",
      "min_premium": 500000,
      "flagged": [
        {
          "expiry": "2027-08-20",
          "type": "call",
          "strike": 270.0,
          "volume": 5010,
          "open_interest": 75,
          "ratio": 66.8,
          "price": 15.67,
          "premium": 7850670,
          "iv": 0.1974,
          "dte": 233
        },
        {
          "expiry": "2027-04-16",
          "type": "call",
          "strike": 265.0,
          "volume": 5020,
          "open_interest": 354,
          "ratio": 14.2,
          "price": 10.36,
          "premium": 5200720,
          "iv": 0.184,
          "dte": 107
        },
        {
          "expiry": "2028-06-16",
          "type": "call",
          "strike": 270.0,
          "volume": 1000,
          "open_interest": 137,
          "ratio": 7.3,
          "price": 31.28,
          "premium": 3128000,
          "iv": 0.2101,
          "dte": 534
        },
        {
          "expiry": "2028-06-16",
          "type": "put",
          "strike": 270.0,
          "volume": 1001,
          "open_interest": 56,
          "ratio": 17.9,
          "price": 24.17,
          "premium": 2419417,
          "iv": 0.2101,
          "dte": 534
        },
        {
          "expiry": "2027-08-20",
          "type": "put",
          "strike": 210.0,
          "volume": 2400,
          "open_interest": 5,
          "ratio": 480.0,
          "price": 3.26,
          "premium": 782400,
          "iv": 0.2777,
          "dte": 233
        },
        {
          "expiry": "2027-02-05",
          "type": "put",
          "strike": 267.0,
          "volume": 1005,
          "open_interest": 20,
          "ratio": 50.2,
          "price": 7.45,
          "premium": 748725,
          "iv": 0.1609,
          "dte": 37
        },
        {
          "expiry": "2027-02-05",
          "type": "call",
          "strike": 279.0,
          "volume": 9911,
          "open_interest": 25,
          "ratio": 396.4,
          "price": 0.66,
          "premium": 654126,
          "iv": 0.1493,
          "dte": 37
        },
        {
          "expiry": "2027-02-05",
          "type": "call",
          "strike": 281.0,
          "volume": 9895,
          "open_interest": 316,
          "ratio": 31.3,
          "price": 0.51,
          "premium": 504645,
          "iv": 0.1498,
          "dte": 37
        }
      ]
    },
    "GLD": {
      "price": 322.18,
      "price_change": -2.06,
      "price_change_pct": -0.64,
      "iv30": 25.36,
      "iv30_change": 0.4,
      "as_of": "2026-12-30 20:21:37",
      "contracts": 7446,
      "total_call_oi": 3052564,
      "total_put_oi": 1359208,
      "total_call_vol": 129883,
      "total_put_vol": 109280,
      "put_call_oi_ratio": 0.45,
      "put_call_vol_ratio": 0.84,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-04",
          "dte": 5,
          "atm_strike": 322.0,
          "straddle": 5.77,
          "expected_move": 4.9,
          "expected_move_pct": 1.52,
          "upper": 327.08,
          "lower": 317.28,
          "atm_iv": 19.0
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 30,
          "atm_strike": 322.0,
          "straddle": 18.88,
          "expected_move": 16.04,
          "expected_move_pct": 4.98,
          "upper": 338.22,
          "lower": 306.14,
          "atm_iv": 25.4
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 79,
          "atm_strike": 320.0,
          "straddle": 30.28,
          "expected_move": 25.73,
          "expected_move_pct": 7.99,
          "upper": 347.91,
          "lower": 296.45,
          "atm_iv": 25.1
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 490.0,
          "oi": 81344,
          "vol": 61
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 77335,
          "vol": 691
        },
        "max_pain": 345.0,
        "top_call_oi": [
          {
            "strike": 490.0,
            "oi": 81344
          },
          {
            "strike": 450.0,
            "oi": 80312
          },
          {
            "strike": 495.0,
            "oi": 79047
          },
          {
            "strike": 485.0,
            "oi": 52665
          },
          {
            "strike": 350.0,
            "oi": 50162
          }
        ],
        "top_put_oi": [
          {
            "strike": 330.0,
            "oi": 77335
          },
          {
            "strike": 335.0,
            "oi": 74976
          },
          {
            "strike": 350.0,
            "oi": 50509
          },
          {
            "strike": 320.0,
            "oi": 39025
          },
          {
            "strike": 280.0,
            "oi": 38329
          }
        ],
        "gamma_walls": [
          {
            "strike": 330.0,
            "net_gex": -152696197,
            "call_oi": 11401,
            "put_oi": 77335
          },
          {
            "strike": 335.0,
            "net_gex": -135627800,
            "call_oi": 6962,
            "put_oi": 74976
          },
          {
            "strike": 320.0,
            "net_gex": -107614902,
            "call_oi": 6547,
            "put_oi": 39025
          },
          {
            "strike": 325.0,
            "net_gex": -51112820,
            "call_oi": 5548,
            "put_oi": 12793
          },
          {
            "strike": 323.0,
            "net_gex": -37526205,
            "call_oi": 428,
            "put_oi": 3553
          },
          {
            "strike": 322.0,
            "net_gex": -34905298,
            "call_oi": 365,
            "put_oi": 3023
          }
        ]
      },
      "flagged_count": 7,
      "flagged_call_premium": 0,
      "flagged_put_premium": 191381497,
      "ok": true,
      "slug": "xauusd",
      "name": "Gold ETF",
      "min_premium": 250000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 425.0,
          "volume": 8853,
          "open_interest": 2686,
          "ratio": 3.3,
          "price": 102.57,
          "premium": 90805221,
          "iv": 0.0,
          "dte": 16
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 400.0,
          "volume": 7102,
          "open_interest": 2179,
          "ratio": 3.3,
          "price": 77.38,
          "premium": 54955276,
          "iv": 0.0,
          "dte": 16
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 380.0,
          "volume": 2400,
          "open_interest": 786,
          "ratio": 3.1,
          "price": 57.1,
          "premium": 13704000,
          "iv": 0.0,
          "dte": 16
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 395.0,
          "volume": 1575,
          "open_interest": 512,
          "ratio": 3.1,
          "price": 71.9,
          "premium": 11324250,
          "iv": 0.0,
          "dte": 16
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 390.0,
          "volume": 1200,
          "open_interest": 386,
          "ratio": 3.1,
          "price": 66.85,
          "premium": 8022000,
          "iv": 0.0,
          "dte": 16
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 405.0,
          "volume": 825,
          "open_interest": 261,
          "ratio": 3.2,
          "price": 81.9,
          "premium": 6756750,
          "iv": 0.0,
          "dte": 16
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 420.0,
          "volume": 600,
          "open_interest": 190,
          "ratio": 3.2,
          "price": 96.9,
          "premium": 5814000,
          "iv": 0.0,
          "dte": 16
        }
      ]
    },
    "USO": {
      "price": 129.06,
      "price_change": -4.07,
      "price_change_pct": -3.06,
      "iv30": 34.63,
      "iv30_change": 1.38,
      "as_of": "2026-12-30 20:21:34",
      "contracts": 5556,
      "total_call_oi": 562591,
      "total_put_oi": 691543,
      "total_call_vol": 86794,
      "total_put_vol": 78724,
      "put_call_oi_ratio": 1.23,
      "put_call_vol_ratio": 0.91,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-06",
          "dte": 7,
          "atm_strike": 129.0,
          "straddle": 4.59,
          "expected_move": 3.9,
          "expected_move_pct": 3.02,
          "upper": 132.96,
          "lower": 125.16,
          "atm_iv": 32.2
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 30,
          "atm_strike": 129.0,
          "straddle": 10.25,
          "expected_move": 8.71,
          "expected_move_pct": 6.75,
          "upper": 137.77,
          "lower": 120.35,
          "atm_iv": 34.7
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 79,
          "atm_strike": 129.0,
          "straddle": 17.57,
          "expected_move": 14.94,
          "expected_move_pct": 11.58,
          "upper": 144.0,
          "lower": 114.12,
          "atm_iv": 36.8
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 144.0,
          "oi": 20032,
          "vol": 162
        },
        "put_wall": {
          "strike": 120.0,
          "oi": 18526,
          "vol": 5801
        },
        "max_pain": 130.0,
        "top_call_oi": [
          {
            "strike": 144.0,
            "oi": 20032
          },
          {
            "strike": 200.0,
            "oi": 17800
          },
          {
            "strike": 150.0,
            "oi": 15997
          },
          {
            "strike": 160.0,
            "oi": 12942
          },
          {
            "strike": 145.0,
            "oi": 12645
          }
        ],
        "top_put_oi": [
          {
            "strike": 120.0,
            "oi": 18526
          },
          {
            "strike": 80.0,
            "oi": 15393
          },
          {
            "strike": 100.0,
            "oi": 14555
          },
          {
            "strike": 125.0,
            "oi": 12820
          },
          {
            "strike": 124.0,
            "oi": 10409
          }
        ],
        "gamma_walls": [
          {
            "strike": 130.0,
            "net_gex": -7434738,
            "call_oi": 1787,
            "put_oi": 6951
          },
          {
            "strike": 125.0,
            "net_gex": -5886613,
            "call_oi": 4180,
            "put_oi": 12820
          },
          {
            "strike": 128.0,
            "net_gex": -5559669,
            "call_oi": 564,
            "put_oi": 6735
          },
          {
            "strike": 120.0,
            "net_gex": -5528379,
            "call_oi": 3613,
            "put_oi": 18526
          },
          {
            "strike": 144.0,
            "net_gex": 5412271,
            "call_oi": 20032,
            "put_oi": 299
          },
          {
            "strike": 124.0,
            "net_gex": -5316793,
            "call_oi": 284,
            "put_oi": 10409
          }
        ]
      },
      "flagged_count": 12,
      "flagged_call_premium": 2014885,
      "flagged_put_premium": 1107508,
      "ok": true,
      "slug": "oil",
      "name": "WTI Crude Oil ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-02-19",
          "type": "call",
          "strike": 132.0,
          "volume": 665,
          "open_interest": 25,
          "ratio": 26.6,
          "price": 5.7,
          "premium": 379050,
          "iv": 0.3502,
          "dte": 51
        },
        {
          "expiry": "2027-02-05",
          "type": "call",
          "strike": 145.0,
          "volume": 2711,
          "open_interest": 21,
          "ratio": 129.1,
          "price": 1.3,
          "premium": 352430,
          "iv": 0.3612,
          "dte": 37
        },
        {
          "expiry": "2027-02-05",
          "type": "put",
          "strike": 115.0,
          "volume": 2699,
          "open_interest": 6,
          "ratio": 449.8,
          "price": 1.28,
          "premium": 345472,
          "iv": 0.3801,
          "dte": 37
        },
        {
          "expiry": "2027-01-22",
          "type": "put",
          "strike": 118.0,
          "volume": 2702,
          "open_interest": 5,
          "ratio": 540.4,
          "price": 1.06,
          "premium": 286412,
          "iv": 0.3784,
          "dte": 23
        },
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 132.0,
          "volume": 1810,
          "open_interest": 35,
          "ratio": 51.7,
          "price": 1.56,
          "premium": 282360,
          "iv": 0.3372,
          "dte": 9
        },
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 150.0,
          "volume": 4520,
          "open_interest": 380,
          "ratio": 11.9,
          "price": 0.62,
          "premium": 280240,
          "iv": 0.3824,
          "dte": 30
        },
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 110.0,
          "volume": 4549,
          "open_interest": 304,
          "ratio": 15.0,
          "price": 0.56,
          "premium": 254744,
          "iv": 0.4146,
          "dte": 30
        },
        {
          "expiry": "2027-01-22",
          "type": "call",
          "strike": 142.0,
          "volume": 2679,
          "open_interest": 117,
          "ratio": 22.9,
          "price": 0.95,
          "premium": 254505,
          "iv": 0.3553,
          "dte": 23
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 122.0,
          "volume": 4016,
          "open_interest": 62,
          "ratio": 64.8,
          "price": 0.55,
          "premium": 220880,
          "iv": 0.3848,
          "dte": 9
        },
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 137.5,
          "volume": 4025,
          "open_interest": 102,
          "ratio": 39.5,
          "price": 0.49,
          "premium": 197225,
          "iv": 0.3589,
          "dte": 9
        }
      ]
    },
    "SLV": {
      "price": 36.385,
      "price_change": -0.69,
      "price_change_pct": -1.87,
      "iv30": 44.59,
      "iv30_change": -0.03,
      "as_of": "2026-12-30 20:21:34",
      "contracts": 4704,
      "total_call_oi": 4063555,
      "total_put_oi": 1378568,
      "total_call_vol": 161017,
      "total_put_vol": 112124,
      "put_call_oi_ratio": 0.34,
      "put_call_vol_ratio": 0.7,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-04",
          "dte": 5,
          "atm_strike": 36.5,
          "straddle": 1.12,
          "expected_move": 0.96,
          "expected_move_pct": 2.63,
          "upper": 37.34,
          "lower": 35.43,
          "atm_iv": 32.8
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 30,
          "atm_strike": 36.5,
          "straddle": 3.73,
          "expected_move": 3.17,
          "expected_move_pct": 8.71,
          "upper": 39.56,
          "lower": 33.21,
          "atm_iv": 44.7
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 79,
          "atm_strike": 36.0,
          "straddle": 5.91,
          "expected_move": 5.02,
          "expected_move_pct": 13.81,
          "upper": 41.41,
          "lower": 31.36,
          "atm_iv": 43.9
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 210.0,
          "oi": 105772,
          "vol": 12
        },
        "put_wall": {
          "strike": 30.0,
          "oi": 38136,
          "vol": 171
        },
        "max_pain": 40.0,
        "top_call_oi": [
          {
            "strike": 210.0,
            "oi": 105772
          },
          {
            "strike": 100.0,
            "oi": 87875
          },
          {
            "strike": 50.0,
            "oi": 82271
          },
          {
            "strike": 40.0,
            "oi": 74774
          },
          {
            "strike": 55.0,
            "oi": 72467
          }
        ],
        "top_put_oi": [
          {
            "strike": 30.0,
            "oi": 38136
          },
          {
            "strike": 40.0,
            "oi": 36587
          },
          {
            "strike": 35.0,
            "oi": 36159
          },
          {
            "strike": 45.0,
            "oi": 34766
          },
          {
            "strike": 36.5,
            "oi": 28406
          }
        ],
        "gamma_walls": [
          {
            "strike": 36.5,
            "net_gex": -8145363,
            "call_oi": 1242,
            "put_oi": 28406
          },
          {
            "strike": 40.0,
            "net_gex": 3232317,
            "call_oi": 74774,
            "put_oi": 36587
          },
          {
            "strike": 36.0,
            "net_gex": -3157942,
            "call_oi": 3549,
            "put_oi": 16320
          },
          {
            "strike": 43.5,
            "net_gex": 2331500,
            "call_oi": 63417,
            "put_oi": 2002
          },
          {
            "strike": 37.0,
            "net_gex": -2273630,
            "call_oi": 14944,
            "put_oi": 16859
          },
          {
            "strike": 35.0,
            "net_gex": -1733972,
            "call_oi": 25310,
            "put_oi": 36159
          }
        ]
      },
      "flagged_count": 5,
      "flagged_call_premium": 924633,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "xagusd",
      "name": "Silver ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 41.0,
          "volume": 6013,
          "open_interest": 678,
          "ratio": 8.9,
          "price": 0.56,
          "premium": 336728,
          "iv": 0.46,
          "dte": 30
        },
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 36.5,
          "volume": 920,
          "open_interest": 101,
          "ratio": 9.1,
          "price": 1.94,
          "premium": 178480,
          "iv": 0.4454,
          "dte": 30
        },
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 43.0,
          "volume": 5713,
          "open_interest": 729,
          "ratio": 7.8,
          "price": 0.31,
          "premium": 177103,
          "iv": 0.4757,
          "dte": 30
        },
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 36.0,
          "volume": 612,
          "open_interest": 37,
          "ratio": 16.5,
          "price": 2.16,
          "premium": 132192,
          "iv": 0.447,
          "dte": 30
        },
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 37.0,
          "volume": 589,
          "open_interest": 151,
          "ratio": 3.9,
          "price": 1.7,
          "premium": 100130,
          "iv": 0.4459,
          "dte": 30
        }
      ]
    }
  }
};
