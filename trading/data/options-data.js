window.OPTIONS_DATA = {
  "generated": "2026-12-16T18:13:48Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 693.56,
      "price_change": 4.99,
      "price_change_pct": 0.72,
      "iv30": 20.28,
      "iv30_change": -1.23,
      "as_of": "2026-12-16 18:13:30",
      "contracts": 13958,
      "total_call_oi": 7308263,
      "total_put_oi": 10325037,
      "total_call_vol": 3799215,
      "total_put_vol": 4801398,
      "put_call_oi_ratio": 1.41,
      "put_call_vol_ratio": 1.26,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-21",
          "dte": 5,
          "atm_strike": 694.0,
          "straddle": 13.64,
          "expected_move": 11.59,
          "expected_move_pct": 1.67,
          "upper": 705.15,
          "lower": 681.97,
          "atm_iv": 20.5
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 30,
          "atm_strike": 694.0,
          "straddle": 32.52,
          "expected_move": 27.65,
          "expected_move_pct": 3.99,
          "upper": 721.21,
          "lower": 665.91,
          "atm_iv": 20.3
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 72,
          "atm_strike": 694.0,
          "straddle": 49.95,
          "expected_move": 42.46,
          "expected_move_pct": 6.12,
          "upper": 736.02,
          "lower": 651.1,
          "atm_iv": 20.1
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 750.0,
          "oi": 188033,
          "vol": 67811
        },
        "put_wall": {
          "strike": 700.0,
          "oi": 193972,
          "vol": 23371
        },
        "max_pain": 718.0,
        "top_call_oi": [
          {
            "strike": 750.0,
            "oi": 188033
          },
          {
            "strike": 775.0,
            "oi": 184476
          },
          {
            "strike": 800.0,
            "oi": 140840
          },
          {
            "strike": 780.0,
            "oi": 92564
          },
          {
            "strike": 730.0,
            "oi": 91708
          }
        ],
        "top_put_oi": [
          {
            "strike": 700.0,
            "oi": 193972
          },
          {
            "strike": 650.0,
            "oi": 166648
          },
          {
            "strike": 660.0,
            "oi": 159820
          },
          {
            "strike": 680.0,
            "oi": 154091
          },
          {
            "strike": 600.0,
            "oi": 139296
          }
        ],
        "gamma_walls": [
          {
            "strike": 700.0,
            "net_gex": -973161096,
            "call_oi": 66493,
            "put_oi": 193972
          },
          {
            "strike": 690.0,
            "net_gex": -888828239,
            "call_oi": 26455,
            "put_oi": 113470
          },
          {
            "strike": 685.0,
            "net_gex": -888673975,
            "call_oi": 9228,
            "put_oi": 119014
          },
          {
            "strike": 680.0,
            "net_gex": -880920806,
            "call_oi": 17332,
            "put_oi": 154091
          },
          {
            "strike": 695.0,
            "net_gex": -834113131,
            "call_oi": 25841,
            "put_oi": 122818
          },
          {
            "strike": 670.0,
            "net_gex": -515216620,
            "call_oi": 9689,
            "put_oi": 138786
          }
        ]
      },
      "flagged_count": 12,
      "flagged_call_premium": 11115084,
      "flagged_put_premium": 99164874,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2029-01-19",
          "type": "put",
          "strike": 680.0,
          "volume": 6462,
          "open_interest": 165,
          "ratio": 39.2,
          "price": 56.37,
          "premium": 36426294,
          "iv": 0.2139,
          "dte": 765
        },
        {
          "expiry": "2029-01-19",
          "type": "put",
          "strike": 725.0,
          "volume": 2680,
          "open_interest": 289,
          "ratio": 9.3,
          "price": 74.3,
          "premium": 19912400,
          "iv": 0.2018,
          "dte": 765
        },
        {
          "expiry": "2029-01-19",
          "type": "put",
          "strike": 745.0,
          "volume": 2166,
          "open_interest": 33,
          "ratio": 65.6,
          "price": 84.13,
          "premium": 18222558,
          "iv": 0.1968,
          "dte": 765
        },
        {
          "expiry": "2029-01-19",
          "type": "put",
          "strike": 710.0,
          "volume": 1095,
          "open_interest": 45,
          "ratio": 24.3,
          "price": 68.03,
          "premium": 7449285,
          "iv": 0.2069,
          "dte": 765
        },
        {
          "expiry": "2029-01-19",
          "type": "put",
          "strike": 675.0,
          "volume": 1116,
          "open_interest": 97,
          "ratio": 11.5,
          "price": 54.73,
          "premium": 6107868,
          "iv": 0.2152,
          "dte": 765
        },
        {
          "expiry": "2027-01-22",
          "type": "call",
          "strike": 750.0,
          "volume": 58448,
          "open_interest": 536,
          "ratio": 109.0,
          "price": 0.92,
          "premium": 5377216,
          "iv": 0.1537,
          "dte": 37
        },
        {
          "expiry": "2029-01-19",
          "type": "put",
          "strike": 685.0,
          "volume": 846,
          "open_interest": 78,
          "ratio": 10.8,
          "price": 58.44,
          "premium": 4944024,
          "iv": 0.2125,
          "dte": 765
        },
        {
          "expiry": "2027-01-22",
          "type": "call",
          "strike": 755.0,
          "volume": 58283,
          "open_interest": 499,
          "ratio": 116.8,
          "price": 0.6,
          "premium": 3496980,
          "iv": 0.1524,
          "dte": 37
        },
        {
          "expiry": "2026-12-31",
          "type": "put",
          "strike": 666.0,
          "volume": 5535,
          "open_interest": 589,
          "ratio": 9.4,
          "price": 5.03,
          "premium": 2784105,
          "iv": 0.2407,
          "dte": 15
        },
        {
          "expiry": "2026-12-24",
          "type": "call",
          "strike": 695.0,
          "volume": 3016,
          "open_interest": 995,
          "ratio": 3.0,
          "price": 7.43,
          "premium": 2240888,
          "iv": 0.2117,
          "dte": 8
        }
      ]
    },
    "QQQ": {
      "price": 634.16,
      "price_change": 7.63,
      "price_change_pct": 1.22,
      "iv30": 27.53,
      "iv30_change": -0.98,
      "as_of": "2026-12-16 18:12:33",
      "contracts": 12034,
      "total_call_oi": 7231000,
      "total_put_oi": 7770766,
      "total_call_vol": 2305517,
      "total_put_vol": 2770570,
      "put_call_oi_ratio": 1.07,
      "put_call_vol_ratio": 1.2,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-21",
          "dte": 5,
          "atm_strike": 634.0,
          "straddle": 17.48,
          "expected_move": 14.86,
          "expected_move_pct": 2.34,
          "upper": 649.02,
          "lower": 619.3,
          "atm_iv": 28.6
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 30,
          "atm_strike": 635.0,
          "straddle": 40.2,
          "expected_move": 34.17,
          "expected_move_pct": 5.39,
          "upper": 668.33,
          "lower": 599.99,
          "atm_iv": 27.5
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 72,
          "atm_strike": 634.0,
          "straddle": 61.97,
          "expected_move": 52.67,
          "expected_move_pct": 8.31,
          "upper": 686.83,
          "lower": 581.49,
          "atm_iv": 27.4
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 680.0,
          "oi": 209447,
          "vol": 19457
        },
        "put_wall": {
          "strike": 550.0,
          "oi": 204186,
          "vol": 8123
        },
        "max_pain": 650.0,
        "top_call_oi": [
          {
            "strike": 680.0,
            "oi": 209447
          },
          {
            "strike": 700.0,
            "oi": 207877
          },
          {
            "strike": 715.0,
            "oi": 140713
          },
          {
            "strike": 800.0,
            "oi": 138611
          },
          {
            "strike": 720.0,
            "oi": 134096
          }
        ],
        "top_put_oi": [
          {
            "strike": 550.0,
            "oi": 204186
          },
          {
            "strike": 600.0,
            "oi": 174914
          },
          {
            "strike": 630.0,
            "oi": 153615
          },
          {
            "strike": 610.0,
            "oi": 147710
          },
          {
            "strike": 620.0,
            "oi": 147693
          }
        ],
        "gamma_walls": [
          {
            "strike": 630.0,
            "net_gex": -758822499,
            "call_oi": 27346,
            "put_oi": 153615
          },
          {
            "strike": 620.0,
            "net_gex": -572998462,
            "call_oi": 17571,
            "put_oi": 147693
          },
          {
            "strike": 625.0,
            "net_gex": -529258010,
            "call_oi": 8824,
            "put_oi": 109482
          },
          {
            "strike": 640.0,
            "net_gex": -427376923,
            "call_oi": 62184,
            "put_oi": 128280
          },
          {
            "strike": 610.0,
            "net_gex": -411680983,
            "call_oi": 17629,
            "put_oi": 147710
          },
          {
            "strike": 635.0,
            "net_gex": -377527316,
            "call_oi": 22029,
            "put_oi": 87877
          }
        ]
      },
      "flagged_count": 7,
      "flagged_call_premium": 136219947,
      "flagged_put_premium": 117708066,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-03-19",
          "type": "call",
          "strike": 650.0,
          "volume": 42692,
          "open_interest": 6915,
          "ratio": 6.2,
          "price": 29.68,
          "premium": 126709856,
          "iv": 0.2646,
          "dte": 93
        },
        {
          "expiry": "2027-05-21",
          "type": "put",
          "strike": 600.0,
          "volume": 40617,
          "open_interest": 2633,
          "ratio": 15.4,
          "price": 28.98,
          "premium": 117708066,
          "iv": 0.2927,
          "dte": 156
        },
        {
          "expiry": "2028-03-17",
          "type": "call",
          "strike": 790.0,
          "volume": 1810,
          "open_interest": 91,
          "ratio": 19.9,
          "price": 25.72,
          "premium": 4655320,
          "iv": 0.221,
          "dte": 457
        },
        {
          "expiry": "2028-03-17",
          "type": "call",
          "strike": 795.0,
          "volume": 573,
          "open_interest": 75,
          "ratio": 7.6,
          "price": 23.8,
          "premium": 1363740,
          "iv": 0.2199,
          "dte": 457
        },
        {
          "expiry": "2026-12-29",
          "type": "call",
          "strike": 640.0,
          "volume": 1349,
          "open_interest": 161,
          "ratio": 8.4,
          "price": 10.05,
          "premium": 1355745,
          "iv": 0.2653,
          "dte": 13
        },
        {
          "expiry": "2026-12-24",
          "type": "call",
          "strike": 655.0,
          "volume": 3676,
          "open_interest": 1108,
          "ratio": 3.3,
          "price": 3.0,
          "premium": 1102800,
          "iv": 0.2704,
          "dte": 8
        },
        {
          "expiry": "2028-03-17",
          "type": "call",
          "strike": 855.0,
          "volume": 793,
          "open_interest": 103,
          "ratio": 7.7,
          "price": 13.02,
          "premium": 1032486,
          "iv": 0.2118,
          "dte": 457
        }
      ]
    },
    "IWM": {
      "price": 257.47,
      "price_change": 0.9,
      "price_change_pct": 0.35,
      "iv30": 21.69,
      "iv30_change": -0.97,
      "as_of": "2026-12-16 18:13:34",
      "contracts": 6142,
      "total_call_oi": 3256371,
      "total_put_oi": 7120970,
      "total_call_vol": 378829,
      "total_put_vol": 658149,
      "put_call_oi_ratio": 2.19,
      "put_call_vol_ratio": 1.74,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-21",
          "dte": 5,
          "atm_strike": 257.0,
          "straddle": 5.27,
          "expected_move": 4.48,
          "expected_move_pct": 1.74,
          "upper": 261.95,
          "lower": 252.99,
          "atm_iv": 21.5
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 30,
          "atm_strike": 257.0,
          "straddle": 13.14,
          "expected_move": 11.17,
          "expected_move_pct": 4.34,
          "upper": 268.64,
          "lower": 246.3,
          "atm_iv": 22.0
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 65,
          "atm_strike": 257.0,
          "straddle": 19.3,
          "expected_move": 16.41,
          "expected_move_pct": 6.37,
          "upper": 273.88,
          "lower": 241.06,
          "atm_iv": 22.1
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 300.0,
          "oi": 132668,
          "vol": 203
        },
        "put_wall": {
          "strike": 250.0,
          "oi": 267707,
          "vol": 33396
        },
        "max_pain": 270.0,
        "top_call_oi": [
          {
            "strike": 300.0,
            "oi": 132668
          },
          {
            "strike": 290.0,
            "oi": 127241
          },
          {
            "strike": 295.0,
            "oi": 116525
          },
          {
            "strike": 280.0,
            "oi": 110634
          },
          {
            "strike": 275.0,
            "oi": 97808
          }
        ],
        "top_put_oi": [
          {
            "strike": 250.0,
            "oi": 267707
          },
          {
            "strike": 260.0,
            "oi": 256301
          },
          {
            "strike": 255.0,
            "oi": 231867
          },
          {
            "strike": 240.0,
            "oi": 218265
          },
          {
            "strike": 265.0,
            "oi": 132068
          }
        ],
        "gamma_walls": [
          {
            "strike": 260.0,
            "net_gex": -715782553,
            "call_oi": 36439,
            "put_oi": 256301
          },
          {
            "strike": 255.0,
            "net_gex": -614328002,
            "call_oi": 9226,
            "put_oi": 231867
          },
          {
            "strike": 250.0,
            "net_gex": -416032084,
            "call_oi": 7420,
            "put_oi": 267707
          },
          {
            "strike": 256.0,
            "net_gex": -355716265,
            "call_oi": 2413,
            "put_oi": 76676
          },
          {
            "strike": 257.0,
            "net_gex": -315718219,
            "call_oi": 4166,
            "put_oi": 73030
          },
          {
            "strike": 258.0,
            "net_gex": -278421715,
            "call_oi": 4594,
            "put_oi": 60275
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 1124488,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "russell",
      "name": "Russell 2000 ETF",
      "min_premium": 500000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 257.0,
          "volume": 1532,
          "open_interest": 323,
          "ratio": 4.7,
          "price": 7.34,
          "premium": 1124488,
          "iv": 0.2204,
          "dte": 30
        }
      ]
    },
    "GLD": {
      "price": 331.64,
      "price_change": -7.49,
      "price_change_pct": -2.21,
      "iv30": 26.72,
      "iv30_change": 0.35,
      "as_of": "2026-12-16 18:13:37",
      "contracts": 7812,
      "total_call_oi": 3677618,
      "total_put_oi": 1511079,
      "total_call_vol": 89950,
      "total_put_vol": 58104,
      "put_call_oi_ratio": 0.41,
      "put_call_vol_ratio": 0.65,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-21",
          "dte": 5,
          "atm_strike": 332.0,
          "straddle": 7.68,
          "expected_move": 6.52,
          "expected_move_pct": 1.97,
          "upper": 338.16,
          "lower": 325.12,
          "atm_iv": 24.4
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 30,
          "atm_strike": 332.0,
          "straddle": 20.58,
          "expected_move": 17.49,
          "expected_move_pct": 5.27,
          "upper": 349.13,
          "lower": 314.15,
          "atm_iv": 26.9
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 65,
          "atm_strike": 330.0,
          "straddle": 29.55,
          "expected_move": 25.12,
          "expected_move_pct": 7.57,
          "upper": 356.76,
          "lower": 306.52,
          "atm_iv": 26.3
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 450.0,
          "oi": 154040,
          "vol": 42
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 84606,
          "vol": 4424
        },
        "max_pain": 350.0,
        "top_call_oi": [
          {
            "strike": 450.0,
            "oi": 154040
          },
          {
            "strike": 490.0,
            "oi": 139087
          },
          {
            "strike": 485.0,
            "oi": 115667
          },
          {
            "strike": 495.0,
            "oi": 83478
          },
          {
            "strike": 400.0,
            "oi": 80708
          }
        ],
        "top_put_oi": [
          {
            "strike": 330.0,
            "oi": 84606
          },
          {
            "strike": 335.0,
            "oi": 83032
          },
          {
            "strike": 350.0,
            "oi": 61309
          },
          {
            "strike": 320.0,
            "oi": 44687
          },
          {
            "strike": 355.0,
            "oi": 40428
          }
        ],
        "gamma_walls": [
          {
            "strike": 335.0,
            "net_gex": -162169374,
            "call_oi": 4451,
            "put_oi": 83032
          },
          {
            "strike": 330.0,
            "net_gex": -152434286,
            "call_oi": 7894,
            "put_oi": 84606
          },
          {
            "strike": 320.0,
            "net_gex": -61469094,
            "call_oi": 6353,
            "put_oi": 44687
          },
          {
            "strike": 332.0,
            "net_gex": -41595701,
            "call_oi": 571,
            "put_oi": 3612
          },
          {
            "strike": 355.0,
            "net_gex": -39331757,
            "call_oi": 17550,
            "put_oi": 40428
          },
          {
            "strike": 315.0,
            "net_gex": -23795065,
            "call_oi": 765,
            "put_oi": 23418
          }
        ]
      },
      "flagged_count": 0,
      "flagged_call_premium": 0,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "xauusd",
      "name": "Gold ETF",
      "min_premium": 250000,
      "flagged": []
    },
    "USO": {
      "price": 131.65,
      "price_change": 4.26,
      "price_change_pct": 3.34,
      "iv30": 35.32,
      "iv30_change": -0.84,
      "as_of": "2026-12-16 18:13:28",
      "contracts": 5552,
      "total_call_oi": 661569,
      "total_put_oi": 787352,
      "total_call_vol": 32327,
      "total_put_vol": 25235,
      "put_call_oi_ratio": 1.19,
      "put_call_vol_ratio": 0.78,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-23",
          "dte": 7,
          "atm_strike": 132.0,
          "straddle": 4.92,
          "expected_move": 4.18,
          "expected_move_pct": 3.18,
          "upper": 135.83,
          "lower": 127.47,
          "atm_iv": 33.4
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 30,
          "atm_strike": 132.0,
          "straddle": 10.65,
          "expected_move": 9.05,
          "expected_move_pct": 6.88,
          "upper": 140.7,
          "lower": 122.6,
          "atm_iv": 35.2
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 65,
          "atm_strike": 130.0,
          "straddle": 16.38,
          "expected_move": 13.92,
          "expected_move_pct": 10.57,
          "upper": 145.57,
          "lower": 117.73,
          "atm_iv": 37.1
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 145.0,
          "oi": 23639,
          "vol": 388
        },
        "put_wall": {
          "strike": 120.0,
          "oi": 37380,
          "vol": 2064
        },
        "max_pain": 130.0,
        "top_call_oi": [
          {
            "strike": 145.0,
            "oi": 23639
          },
          {
            "strike": 144.0,
            "oi": 21644
          },
          {
            "strike": 200.0,
            "oi": 19986
          },
          {
            "strike": 170.0,
            "oi": 17220
          },
          {
            "strike": 160.0,
            "oi": 16183
          }
        ],
        "top_put_oi": [
          {
            "strike": 120.0,
            "oi": 37380
          },
          {
            "strike": 100.0,
            "oi": 25372
          },
          {
            "strike": 80.0,
            "oi": 23727
          },
          {
            "strike": 115.0,
            "oi": 18384
          },
          {
            "strike": 110.0,
            "oi": 14811
          }
        ],
        "gamma_walls": [
          {
            "strike": 138.0,
            "net_gex": 9155534,
            "call_oi": 15615,
            "put_oi": 1442
          },
          {
            "strike": 120.0,
            "net_gex": -7765470,
            "call_oi": 4507,
            "put_oi": 37380
          },
          {
            "strike": 130.0,
            "net_gex": -7357847,
            "call_oi": 6401,
            "put_oi": 12367
          },
          {
            "strike": 144.0,
            "net_gex": 7232524,
            "call_oi": 21644,
            "put_oi": 620
          },
          {
            "strike": 145.0,
            "net_gex": 5154030,
            "call_oi": 23639,
            "put_oi": 2777
          },
          {
            "strike": 135.0,
            "net_gex": 5097884,
            "call_oi": 13904,
            "put_oi": 7320
          }
        ]
      },
      "flagged_count": 0,
      "flagged_call_premium": 0,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "oil",
      "name": "WTI Crude Oil ETF",
      "min_premium": 100000,
      "flagged": []
    },
    "SLV": {
      "price": 37.5899,
      "price_change": -0.99,
      "price_change_pct": -2.57,
      "iv30": 50.57,
      "iv30_change": 0.35,
      "as_of": "2026-12-16 18:13:25",
      "contracts": 4900,
      "total_call_oi": 4414545,
      "total_put_oi": 1568320,
      "total_call_vol": 111339,
      "total_put_vol": 70706,
      "put_call_oi_ratio": 0.36,
      "put_call_vol_ratio": 0.64,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-21",
          "dte": 5,
          "atm_strike": 37.5,
          "straddle": 1.73,
          "expected_move": 1.47,
          "expected_move_pct": 3.91,
          "upper": 39.06,
          "lower": 36.12,
          "atm_iv": 48.6
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 30,
          "atm_strike": 37.5,
          "straddle": 4.37,
          "expected_move": 3.71,
          "expected_move_pct": 9.87,
          "upper": 41.3,
          "lower": 33.88,
          "atm_iv": 50.7
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 65,
          "atm_strike": 38.0,
          "straddle": 6.25,
          "expected_move": 5.31,
          "expected_move_pct": 14.13,
          "upper": 42.9,
          "lower": 32.28,
          "atm_iv": 49.2
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 60.0,
          "oi": 122766,
          "vol": 393
        },
        "put_wall": {
          "strike": 35.0,
          "oi": 66003,
          "vol": 12756
        },
        "max_pain": 42.0,
        "top_call_oi": [
          {
            "strike": 60.0,
            "oi": 122766
          },
          {
            "strike": 100.0,
            "oi": 116185
          },
          {
            "strike": 50.0,
            "oi": 107142
          },
          {
            "strike": 210.0,
            "oi": 105772
          },
          {
            "strike": 55.0,
            "oi": 102394
          }
        ],
        "top_put_oi": [
          {
            "strike": 35.0,
            "oi": 66003
          },
          {
            "strike": 30.0,
            "oi": 52985
          },
          {
            "strike": 45.0,
            "oi": 52894
          },
          {
            "strike": 50.0,
            "oi": 41893
          },
          {
            "strike": 28.0,
            "oi": 33287
          }
        ],
        "gamma_walls": [
          {
            "strike": 37.0,
            "net_gex": -4845634,
            "call_oi": 4419,
            "put_oi": 23692
          },
          {
            "strike": 35.0,
            "net_gex": -4351403,
            "call_oi": 25653,
            "put_oi": 66003
          },
          {
            "strike": 40.0,
            "net_gex": 4341206,
            "call_oi": 72972,
            "put_oi": 31794
          },
          {
            "strike": 43.5,
            "net_gex": 4147710,
            "call_oi": 64589,
            "put_oi": 2296
          },
          {
            "strike": 36.5,
            "net_gex": -4058947,
            "call_oi": 1026,
            "put_oi": 32275
          },
          {
            "strike": 37.5,
            "net_gex": -2415112,
            "call_oi": 4363,
            "put_oi": 7591
          }
        ]
      },
      "flagged_count": 2,
      "flagged_call_premium": 0,
      "flagged_put_premium": 1532629,
      "ok": true,
      "slug": "xagusd",
      "name": "Silver ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2028-12-15",
          "type": "put",
          "strike": 30.0,
          "volume": 2500,
          "open_interest": 440,
          "ratio": 5.7,
          "price": 3.55,
          "premium": 887500,
          "iv": 0.4136,
          "dte": 730
        },
        {
          "expiry": "2027-01-22",
          "type": "put",
          "strike": 35.0,
          "volume": 5001,
          "open_interest": 180,
          "ratio": 27.8,
          "price": 1.29,
          "premium": 645129,
          "iv": 0.5174,
          "dte": 37
        }
      ]
    }
  }
};
