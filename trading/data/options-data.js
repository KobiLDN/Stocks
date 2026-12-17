window.OPTIONS_DATA = {
  "generated": "2026-12-17T18:32:57Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 717.25,
      "price_change": 21.1,
      "price_change_pct": 3.03,
      "iv30": 16.96,
      "iv30_change": -3.0,
      "as_of": "2026-12-17 18:32:37",
      "contracts": 13834,
      "total_call_oi": 7598910,
      "total_put_oi": 10393429,
      "total_call_vol": 5846968,
      "total_put_vol": 4395582,
      "put_call_oi_ratio": 1.37,
      "put_call_vol_ratio": 0.75,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-22",
          "dte": 5,
          "atm_strike": 717.0,
          "straddle": 11.56,
          "expected_move": 9.83,
          "expected_move_pct": 1.37,
          "upper": 727.08,
          "lower": 707.42,
          "atm_iv": 16.9
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 29,
          "atm_strike": 717.0,
          "straddle": 27.89,
          "expected_move": 23.71,
          "expected_move_pct": 3.31,
          "upper": 740.96,
          "lower": 693.54,
          "atm_iv": 17.1
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 71,
          "atm_strike": 717.0,
          "straddle": 45.13,
          "expected_move": 38.36,
          "expected_move_pct": 5.35,
          "upper": 755.61,
          "lower": 678.89,
          "atm_iv": 17.7
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 750.0,
          "oi": 249429,
          "vol": 43164
        },
        "put_wall": {
          "strike": 650.0,
          "oi": 178799,
          "vol": 31749
        },
        "max_pain": 715.0,
        "top_call_oi": [
          {
            "strike": 750.0,
            "oi": 249429
          },
          {
            "strike": 775.0,
            "oi": 186513
          },
          {
            "strike": 800.0,
            "oi": 139612
          },
          {
            "strike": 755.0,
            "oi": 104436
          },
          {
            "strike": 725.0,
            "oi": 100437
          }
        ],
        "top_put_oi": [
          {
            "strike": 650.0,
            "oi": 178799
          },
          {
            "strike": 700.0,
            "oi": 165347
          },
          {
            "strike": 660.0,
            "oi": 161218
          },
          {
            "strike": 600.0,
            "oi": 140676
          },
          {
            "strike": 680.0,
            "oi": 137059
          }
        ],
        "gamma_walls": [
          {
            "strike": 700.0,
            "net_gex": -643986591,
            "call_oi": 79152,
            "put_oi": 165347
          },
          {
            "strike": 725.0,
            "net_gex": 604517505,
            "call_oi": 100437,
            "put_oi": 47291
          },
          {
            "strike": 750.0,
            "net_gex": 574177960,
            "call_oi": 249429,
            "put_oi": 52922
          },
          {
            "strike": 695.0,
            "net_gex": -436667155,
            "call_oi": 28763,
            "put_oi": 118266
          },
          {
            "strike": 715.0,
            "net_gex": 432894094,
            "call_oi": 67818,
            "put_oi": 67586
          },
          {
            "strike": 720.0,
            "net_gex": 364822855,
            "call_oi": 81197,
            "put_oi": 83313
          }
        ]
      },
      "flagged_count": 25,
      "flagged_call_premium": 120513110,
      "flagged_put_premium": 55621251,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-04-16",
          "type": "put",
          "strike": 525.0,
          "volume": 125118,
          "open_interest": 265,
          "ratio": 472.1,
          "price": 2.64,
          "premium": 33031152,
          "iv": 0.345,
          "dte": 120
        },
        {
          "expiry": "2026-12-29",
          "type": "call",
          "strike": 715.0,
          "volume": 18846,
          "open_interest": 615,
          "ratio": 30.6,
          "price": 8.93,
          "premium": 16829478,
          "iv": 0.1621,
          "dte": 12
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 714.0,
          "volume": 9895,
          "open_interest": 1574,
          "ratio": 6.3,
          "price": 11.05,
          "premium": 10933975,
          "iv": 0.1744,
          "dte": 14
        },
        {
          "expiry": "2027-04-16",
          "type": "put",
          "strike": 405.0,
          "volume": 125049,
          "open_interest": 4138,
          "ratio": 30.2,
          "price": 0.87,
          "premium": 10879263,
          "iv": 0.4786,
          "dte": 120
        },
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 720.0,
          "volume": 10130,
          "open_interest": 2895,
          "ratio": 3.5,
          "price": 10.19,
          "premium": 10322470,
          "iv": 0.1654,
          "dte": 22
        },
        {
          "expiry": "2026-12-29",
          "type": "call",
          "strike": 722.0,
          "volume": 18195,
          "open_interest": 5,
          "ratio": 3639.0,
          "price": 5.08,
          "premium": 9243060,
          "iv": 0.1533,
          "dte": 12
        },
        {
          "expiry": "2027-02-26",
          "type": "call",
          "strike": 745.0,
          "volume": 9153,
          "open_interest": 382,
          "ratio": 24.0,
          "price": 10.03,
          "premium": 9180459,
          "iv": 0.1524,
          "dte": 71
        },
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 735.0,
          "volume": 10052,
          "open_interest": 2353,
          "ratio": 4.3,
          "price": 8.59,
          "premium": 8634668,
          "iv": 0.1546,
          "dte": 43
        },
        {
          "expiry": "2026-12-28",
          "type": "call",
          "strike": 715.0,
          "volume": 10137,
          "open_interest": 382,
          "ratio": 26.5,
          "price": 8.18,
          "premium": 8292066,
          "iv": 0.1578,
          "dte": 11
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 722.0,
          "volume": 11846,
          "open_interest": 1877,
          "ratio": 6.3,
          "price": 6.75,
          "premium": 7996050,
          "iv": 0.1638,
          "dte": 14
        }
      ]
    },
    "QQQ": {
      "price": 664.8,
      "price_change": 25.86,
      "price_change_pct": 4.05,
      "iv30": 24.36,
      "iv30_change": -2.97,
      "as_of": "2026-12-17 18:32:37",
      "contracts": 11992,
      "total_call_oi": 7397952,
      "total_put_oi": 7935160,
      "total_call_vol": 2855642,
      "total_put_vol": 3249789,
      "put_call_oi_ratio": 1.07,
      "put_call_vol_ratio": 1.14,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-22",
          "dte": 5,
          "atm_strike": 665.0,
          "straddle": 15.29,
          "expected_move": 13.0,
          "expected_move_pct": 1.96,
          "upper": 677.8,
          "lower": 651.8,
          "atm_iv": 24.0
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 29,
          "atm_strike": 665.0,
          "straddle": 37.0,
          "expected_move": 31.45,
          "expected_move_pct": 4.73,
          "upper": 696.25,
          "lower": 633.35,
          "atm_iv": 24.6
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 71,
          "atm_strike": 665.0,
          "straddle": 59.12,
          "expected_move": 50.25,
          "expected_move_pct": 7.56,
          "upper": 715.05,
          "lower": 614.55,
          "atm_iv": 25.1
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 700.0,
          "oi": 210530,
          "vol": 44565
        },
        "put_wall": {
          "strike": 550.0,
          "oi": 201188,
          "vol": 56730
        },
        "max_pain": 650.0,
        "top_call_oi": [
          {
            "strike": 700.0,
            "oi": 210530
          },
          {
            "strike": 680.0,
            "oi": 201418
          },
          {
            "strike": 715.0,
            "oi": 140548
          },
          {
            "strike": 800.0,
            "oi": 138675
          },
          {
            "strike": 720.0,
            "oi": 133666
          }
        ],
        "top_put_oi": [
          {
            "strike": 550.0,
            "oi": 201188
          },
          {
            "strike": 600.0,
            "oi": 175695
          },
          {
            "strike": 630.0,
            "oi": 153966
          },
          {
            "strike": 610.0,
            "oi": 148084
          },
          {
            "strike": 620.0,
            "oi": 144644
          }
        ],
        "gamma_walls": [
          {
            "strike": 680.0,
            "net_gex": 838374068,
            "call_oi": 201418,
            "put_oi": 59053
          },
          {
            "strike": 670.0,
            "net_gex": 824072583,
            "call_oi": 115471,
            "put_oi": 33342
          },
          {
            "strike": 660.0,
            "net_gex": 277702797,
            "call_oi": 104769,
            "put_oi": 78535
          },
          {
            "strike": 675.0,
            "net_gex": 275978582,
            "call_oi": 65042,
            "put_oi": 30636
          },
          {
            "strike": 630.0,
            "net_gex": -258438333,
            "call_oi": 33581,
            "put_oi": 153966
          },
          {
            "strike": 700.0,
            "net_gex": 247490963,
            "call_oi": 210530,
            "put_oi": 54918
          }
        ]
      },
      "flagged_count": 9,
      "flagged_call_premium": 17389977,
      "flagged_put_premium": 11662860,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2028-03-17",
          "type": "call",
          "strike": 845.0,
          "volume": 2754,
          "open_interest": 486,
          "ratio": 5.7,
          "price": 20.75,
          "premium": 5714550,
          "iv": 0.2108,
          "dte": 456
        },
        {
          "expiry": "2028-03-17",
          "type": "call",
          "strike": 835.0,
          "volume": 2481,
          "open_interest": 309,
          "ratio": 8.0,
          "price": 22.18,
          "premium": 5502858,
          "iv": 0.2126,
          "dte": 456
        },
        {
          "expiry": "2027-03-19",
          "type": "put",
          "strike": 395.0,
          "volume": 50007,
          "open_interest": 3366,
          "ratio": 14.9,
          "price": 0.92,
          "premium": 4600644,
          "iv": 0.5138,
          "dte": 92
        },
        {
          "expiry": "2027-05-21",
          "type": "call",
          "strike": 680.0,
          "volume": 888,
          "open_interest": 153,
          "ratio": 5.8,
          "price": 40.23,
          "premium": 3572424,
          "iv": 0.2489,
          "dte": 155
        },
        {
          "expiry": "2027-05-21",
          "type": "put",
          "strike": 660.0,
          "volume": 896,
          "open_interest": 255,
          "ratio": 3.5,
          "price": 37.41,
          "premium": 3351936,
          "iv": 0.2589,
          "dte": 155
        },
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 665.0,
          "volume": 861,
          "open_interest": 146,
          "ratio": 5.9,
          "price": 21.68,
          "premium": 1866648,
          "iv": 0.2478,
          "dte": 43
        },
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 666.0,
          "volume": 826,
          "open_interest": 75,
          "ratio": 11.0,
          "price": 22.32,
          "premium": 1843632,
          "iv": 0.247,
          "dte": 43
        },
        {
          "expiry": "2027-09-30",
          "type": "call",
          "strike": 775.0,
          "volume": 629,
          "open_interest": 35,
          "ratio": 18.0,
          "price": 21.65,
          "premium": 1361785,
          "iv": 0.2229,
          "dte": 287
        },
        {
          "expiry": "2027-09-17",
          "type": "call",
          "strike": 910.0,
          "volume": 3320,
          "open_interest": 756,
          "ratio": 4.4,
          "price": 3.73,
          "premium": 1238360,
          "iv": 0.2109,
          "dte": 274
        }
      ]
    },
    "IWM": {
      "price": 264.425,
      "price_change": 5.88,
      "price_change_pct": 2.28,
      "iv30": 18.84,
      "iv30_change": -2.48,
      "as_of": "2026-12-17 18:32:31",
      "contracts": 6308,
      "total_call_oi": 3342230,
      "total_put_oi": 7127636,
      "total_call_vol": 631303,
      "total_put_vol": 611189,
      "put_call_oi_ratio": 2.13,
      "put_call_vol_ratio": 0.97,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-22",
          "dte": 5,
          "atm_strike": 264.0,
          "straddle": 4.48,
          "expected_move": 3.81,
          "expected_move_pct": 1.44,
          "upper": 268.23,
          "lower": 260.62,
          "atm_iv": 17.9
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 29,
          "atm_strike": 264.0,
          "straddle": 11.55,
          "expected_move": 9.82,
          "expected_move_pct": 3.71,
          "upper": 274.24,
          "lower": 254.61,
          "atm_iv": 19.2
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 64,
          "atm_strike": 264.0,
          "straddle": 17.83,
          "expected_move": 15.15,
          "expected_move_pct": 5.73,
          "upper": 279.58,
          "lower": 249.27,
          "atm_iv": 20.0
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 300.0,
          "oi": 132579,
          "vol": 100
        },
        "put_wall": {
          "strike": 250.0,
          "oi": 264061,
          "vol": 19936
        },
        "max_pain": 267.0,
        "top_call_oi": [
          {
            "strike": 300.0,
            "oi": 132579
          },
          {
            "strike": 290.0,
            "oi": 129170
          },
          {
            "strike": 295.0,
            "oi": 116025
          },
          {
            "strike": 280.0,
            "oi": 108275
          },
          {
            "strike": 275.0,
            "oi": 100307
          }
        ],
        "top_put_oi": [
          {
            "strike": 250.0,
            "oi": 264061
          },
          {
            "strike": 255.0,
            "oi": 236770
          },
          {
            "strike": 260.0,
            "oi": 225507
          },
          {
            "strike": 240.0,
            "oi": 210651
          },
          {
            "strike": 265.0,
            "oi": 131971
          }
        ],
        "gamma_walls": [
          {
            "strike": 260.0,
            "net_gex": -503759394,
            "call_oi": 47669,
            "put_oi": 225507
          },
          {
            "strike": 263.0,
            "net_gex": -337048880,
            "call_oi": 10873,
            "put_oi": 63729
          },
          {
            "strike": 255.0,
            "net_gex": -290403693,
            "call_oi": 10192,
            "put_oi": 236770
          },
          {
            "strike": 262.0,
            "net_gex": -282934049,
            "call_oi": 14791,
            "put_oi": 65187
          },
          {
            "strike": 265.0,
            "net_gex": -236646121,
            "call_oi": 76567,
            "put_oi": 131971
          },
          {
            "strike": 250.0,
            "net_gex": -214816336,
            "call_oi": 7581,
            "put_oi": 264061
          }
        ]
      },
      "flagged_count": 2,
      "flagged_call_premium": 4353420,
      "flagged_put_premium": 7010302,
      "ok": true,
      "slug": "russell",
      "name": "Russell 2000 ETF",
      "min_premium": 500000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 249.0,
          "volume": 44369,
          "open_interest": 10430,
          "ratio": 4.3,
          "price": 1.58,
          "premium": 7010302,
          "iv": 0.2372,
          "dte": 29
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 265.0,
          "volume": 11766,
          "open_interest": 2115,
          "ratio": 5.6,
          "price": 3.7,
          "premium": 4353420,
          "iv": 0.1817,
          "dte": 14
        }
      ]
    },
    "GLD": {
      "price": 340.15,
      "price_change": 5.06,
      "price_change_pct": 1.51,
      "iv30": 24.87,
      "iv30_change": -1.8,
      "as_of": "2026-12-17 18:32:39",
      "contracts": 7736,
      "total_call_oi": 3715623,
      "total_put_oi": 1504165,
      "total_call_vol": 117214,
      "total_put_vol": 63817,
      "put_call_oi_ratio": 0.4,
      "put_call_vol_ratio": 0.54,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-22",
          "dte": 5,
          "atm_strike": 340.0,
          "straddle": 7.58,
          "expected_move": 6.44,
          "expected_move_pct": 1.89,
          "upper": 346.59,
          "lower": 333.71,
          "atm_iv": 23.6
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 29,
          "atm_strike": 340.0,
          "straddle": 19.35,
          "expected_move": 16.45,
          "expected_move_pct": 4.84,
          "upper": 356.6,
          "lower": 323.7,
          "atm_iv": 25.1
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 64,
          "atm_strike": 340.0,
          "straddle": 28.35,
          "expected_move": 24.1,
          "expected_move_pct": 7.08,
          "upper": 364.25,
          "lower": 316.05,
          "atm_iv": 24.8
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 450.0,
          "oi": 154175,
          "vol": 92
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 85550,
          "vol": 3841
        },
        "max_pain": 350.0,
        "top_call_oi": [
          {
            "strike": 450.0,
            "oi": 154175
          },
          {
            "strike": 490.0,
            "oi": 139075
          },
          {
            "strike": 485.0,
            "oi": 115652
          },
          {
            "strike": 495.0,
            "oi": 83479
          },
          {
            "strike": 400.0,
            "oi": 81406
          }
        ],
        "top_put_oi": [
          {
            "strike": 330.0,
            "oi": 85550
          },
          {
            "strike": 335.0,
            "oi": 82628
          },
          {
            "strike": 350.0,
            "oi": 61144
          },
          {
            "strike": 320.0,
            "oi": 44808
          },
          {
            "strike": 280.0,
            "oi": 40182
          }
        ],
        "gamma_walls": [
          {
            "strike": 335.0,
            "net_gex": -159643070,
            "call_oi": 5208,
            "put_oi": 82628
          },
          {
            "strike": 330.0,
            "net_gex": -132693478,
            "call_oi": 8005,
            "put_oi": 85550
          },
          {
            "strike": 339.0,
            "net_gex": 48819520,
            "call_oi": 4356,
            "put_oi": 2815
          },
          {
            "strike": 355.0,
            "net_gex": -44745790,
            "call_oi": 17028,
            "put_oi": 38359
          },
          {
            "strike": 320.0,
            "net_gex": -40194385,
            "call_oi": 6205,
            "put_oi": 44808
          },
          {
            "strike": 353.0,
            "net_gex": 31779539,
            "call_oi": 21965,
            "put_oi": 857
          }
        ]
      },
      "flagged_count": 4,
      "flagged_call_premium": 8232630,
      "flagged_put_premium": 7540000,
      "ok": true,
      "slug": "xauusd",
      "name": "Gold ETF",
      "min_premium": 250000,
      "flagged": [
        {
          "expiry": "2027-09-30",
          "type": "put",
          "strike": 360.0,
          "volume": 2000,
          "open_interest": 30,
          "ratio": 66.7,
          "price": 37.7,
          "premium": 7540000,
          "iv": 0.2485,
          "dte": 287
        },
        {
          "expiry": "2027-09-17",
          "type": "call",
          "strike": 335.0,
          "volume": 1500,
          "open_interest": 153,
          "ratio": 9.8,
          "price": 35.6,
          "premium": 5340000,
          "iv": 0.2516,
          "dte": 274
        },
        {
          "expiry": "2027-05-21",
          "type": "call",
          "strike": 380.0,
          "volume": 2318,
          "open_interest": 90,
          "ratio": 25.8,
          "price": 10.35,
          "premium": 2399130,
          "iv": 0.2505,
          "dte": 155
        },
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 339.0,
          "volume": 564,
          "open_interest": 65,
          "ratio": 8.7,
          "price": 8.75,
          "premium": 493500,
          "iv": 0.2512,
          "dte": 22
        }
      ]
    },
    "USO": {
      "price": 136.4,
      "price_change": 4.06,
      "price_change_pct": 3.07,
      "iv30": 35.92,
      "iv30_change": 0.96,
      "as_of": "2026-12-17 18:32:33",
      "contracts": 5534,
      "total_call_oi": 652824,
      "total_put_oi": 782430,
      "total_call_vol": 72755,
      "total_put_vol": 51417,
      "put_call_oi_ratio": 1.2,
      "put_call_vol_ratio": 0.71,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-23",
          "dte": 6,
          "atm_strike": 136.0,
          "straddle": 4.79,
          "expected_move": 4.07,
          "expected_move_pct": 2.98,
          "upper": 140.47,
          "lower": 132.33,
          "atm_iv": 33.9
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 29,
          "atm_strike": 136.0,
          "straddle": 11.05,
          "expected_move": 9.39,
          "expected_move_pct": 6.89,
          "upper": 145.79,
          "lower": 127.01,
          "atm_iv": 36.0
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 64,
          "atm_strike": 136.0,
          "straddle": 17.35,
          "expected_move": 14.75,
          "expected_move_pct": 10.81,
          "upper": 151.15,
          "lower": 121.65,
          "atm_iv": 38.2
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 145.0,
          "oi": 22100,
          "vol": 2446
        },
        "put_wall": {
          "strike": 120.0,
          "oi": 36630,
          "vol": 17906
        },
        "max_pain": 130.0,
        "top_call_oi": [
          {
            "strike": 145.0,
            "oi": 22100
          },
          {
            "strike": 144.0,
            "oi": 21252
          },
          {
            "strike": 200.0,
            "oi": 19987
          },
          {
            "strike": 160.0,
            "oi": 17085
          },
          {
            "strike": 170.0,
            "oi": 15857
          }
        ],
        "top_put_oi": [
          {
            "strike": 120.0,
            "oi": 36630
          },
          {
            "strike": 100.0,
            "oi": 26321
          },
          {
            "strike": 80.0,
            "oi": 23727
          },
          {
            "strike": 115.0,
            "oi": 17576
          },
          {
            "strike": 110.0,
            "oi": 13778
          }
        ],
        "gamma_walls": [
          {
            "strike": 138.0,
            "net_gex": 22319768,
            "call_oi": 15626,
            "put_oi": 1427
          },
          {
            "strike": 144.0,
            "net_gex": 9614441,
            "call_oi": 21252,
            "put_oi": 618
          },
          {
            "strike": 145.0,
            "net_gex": 7133531,
            "call_oi": 22100,
            "put_oi": 2723
          },
          {
            "strike": 136.0,
            "net_gex": 5678837,
            "call_oi": 4240,
            "put_oi": 2081
          },
          {
            "strike": 135.0,
            "net_gex": 5168800,
            "call_oi": 13286,
            "put_oi": 7140
          },
          {
            "strike": 120.0,
            "net_gex": -4268233,
            "call_oi": 4390,
            "put_oi": 36630
          }
        ]
      },
      "flagged_count": 4,
      "flagged_call_premium": 955695,
      "flagged_put_premium": 779339,
      "ok": true,
      "slug": "oil",
      "name": "WTI Crude Oil ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 150.0,
          "volume": 5265,
          "open_interest": 162,
          "ratio": 32.5,
          "price": 1.11,
          "premium": 584415,
          "iv": 0.3766,
          "dte": 22
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 125.0,
          "volume": 5269,
          "open_interest": 322,
          "ratio": 16.4,
          "price": 0.95,
          "premium": 500555,
          "iv": 0.3753,
          "dte": 22
        },
        {
          "expiry": "2027-02-19",
          "type": "call",
          "strike": 144.0,
          "volume": 595,
          "open_interest": 53,
          "ratio": 11.2,
          "price": 6.24,
          "premium": 371280,
          "iv": 0.3819,
          "dte": 64
        },
        {
          "expiry": "2027-01-22",
          "type": "put",
          "strike": 125.0,
          "volume": 1452,
          "open_interest": 102,
          "ratio": 14.2,
          "price": 1.92,
          "premium": 278784,
          "iv": 0.3727,
          "dte": 36
        }
      ]
    },
    "SLV": {
      "price": 39.32,
      "price_change": 1.07,
      "price_change_pct": 2.8,
      "iv30": 47.38,
      "iv30_change": -2.42,
      "as_of": "2026-12-17 18:32:25",
      "contracts": 4796,
      "total_call_oi": 4428300,
      "total_put_oi": 1570731,
      "total_call_vol": 169057,
      "total_put_vol": 83999,
      "put_call_oi_ratio": 0.35,
      "put_call_vol_ratio": 0.5,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-21",
          "dte": 4,
          "atm_strike": 39.5,
          "straddle": 1.48,
          "expected_move": 1.26,
          "expected_move_pct": 3.2,
          "upper": 40.58,
          "lower": 38.06,
          "atm_iv": 44.2
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 29,
          "atm_strike": 39.5,
          "straddle": 4.23,
          "expected_move": 3.6,
          "expected_move_pct": 9.16,
          "upper": 42.92,
          "lower": 35.72,
          "atm_iv": 47.6
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 64,
          "atm_strike": 39.0,
          "straddle": 6.12,
          "expected_move": 5.2,
          "expected_move_pct": 13.22,
          "upper": 44.52,
          "lower": 34.12,
          "atm_iv": 46.7
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 60.0,
          "oi": 122434,
          "vol": 240
        },
        "put_wall": {
          "strike": 35.0,
          "oi": 66180,
          "vol": 3186
        },
        "max_pain": 42.5,
        "top_call_oi": [
          {
            "strike": 60.0,
            "oi": 122434
          },
          {
            "strike": 100.0,
            "oi": 116096
          },
          {
            "strike": 50.0,
            "oi": 107056
          },
          {
            "strike": 210.0,
            "oi": 105772
          },
          {
            "strike": 55.0,
            "oi": 102171
          }
        ],
        "top_put_oi": [
          {
            "strike": 35.0,
            "oi": 66180
          },
          {
            "strike": 45.0,
            "oi": 52733
          },
          {
            "strike": 30.0,
            "oi": 52382
          },
          {
            "strike": 50.0,
            "oi": 41805
          },
          {
            "strike": 28.0,
            "oi": 33398
          }
        ],
        "gamma_walls": [
          {
            "strike": 40.0,
            "net_gex": 7915841,
            "call_oi": 71496,
            "put_oi": 31072
          },
          {
            "strike": 43.5,
            "net_gex": 5874302,
            "call_oi": 66597,
            "put_oi": 2176
          },
          {
            "strike": 43.0,
            "net_gex": 3206900,
            "call_oi": 45927,
            "put_oi": 15985
          },
          {
            "strike": 36.5,
            "net_gex": -2712291,
            "call_oi": 1067,
            "put_oi": 30594
          },
          {
            "strike": 41.0,
            "net_gex": 2123476,
            "call_oi": 22309,
            "put_oi": 11116
          },
          {
            "strike": 37.0,
            "net_gex": -2010243,
            "call_oi": 4492,
            "put_oi": 21750
          }
        ]
      },
      "flagged_count": 4,
      "flagged_call_premium": 4032176,
      "flagged_put_premium": 1060222,
      "ok": true,
      "slug": "xagusd",
      "name": "Silver ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-02-19",
          "type": "call",
          "strike": 43.0,
          "volume": 18177,
          "open_interest": 2519,
          "ratio": 7.2,
          "price": 1.78,
          "premium": 3235506,
          "iv": 0.4655,
          "dte": 64
        },
        {
          "expiry": "2027-02-19",
          "type": "put",
          "strike": 31.0,
          "volume": 18713,
          "open_interest": 409,
          "ratio": 45.8,
          "price": 0.5,
          "premium": 935650,
          "iv": 0.5213,
          "dte": 64
        },
        {
          "expiry": "2027-02-19",
          "type": "call",
          "strike": 53.0,
          "volume": 20965,
          "open_interest": 1354,
          "ratio": 15.5,
          "price": 0.38,
          "premium": 796670,
          "iv": 0.5091,
          "dte": 64
        },
        {
          "expiry": "2027-02-19",
          "type": "put",
          "strike": 21.0,
          "volume": 17796,
          "open_interest": 204,
          "ratio": 87.2,
          "price": 0.07,
          "premium": 124572,
          "iv": 0.7214,
          "dte": 64
        }
      ]
    }
  }
};
