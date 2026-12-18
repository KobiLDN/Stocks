window.OPTIONS_DATA = {
  "generated": "2026-12-18T00:55:31Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 716.14,
      "price_change": 22.99,
      "price_change_pct": 3.3,
      "iv30": 16.79,
      "iv30_change": 0.0,
      "as_of": "2026-12-18 00:54:50",
      "contracts": 13834,
      "total_call_oi": 7371319,
      "total_put_oi": 10188454,
      "total_call_vol": 3583355,
      "total_put_vol": 2269364,
      "put_call_oi_ratio": 1.38,
      "put_call_vol_ratio": 0.63,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-23",
          "dte": 5,
          "atm_strike": 716.0,
          "straddle": 12.96,
          "expected_move": 11.02,
          "expected_move_pct": 1.54,
          "upper": 727.16,
          "lower": 705.12,
          "atm_iv": 17.6
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 28,
          "atm_strike": 716.0,
          "straddle": 28.09,
          "expected_move": 23.87,
          "expected_move_pct": 3.33,
          "upper": 740.01,
          "lower": 692.27,
          "atm_iv": 17.2
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 70,
          "atm_strike": 716.0,
          "straddle": 45.05,
          "expected_move": 38.29,
          "expected_move_pct": 5.35,
          "upper": 754.43,
          "lower": 677.85,
          "atm_iv": 17.6
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 750.0,
          "oi": 248498,
          "vol": 49671
        },
        "put_wall": {
          "strike": 650.0,
          "oi": 175710,
          "vol": 37315
        },
        "max_pain": 718.0,
        "top_call_oi": [
          {
            "strike": 750.0,
            "oi": 248498
          },
          {
            "strike": 775.0,
            "oi": 186414
          },
          {
            "strike": 800.0,
            "oi": 139335
          },
          {
            "strike": 755.0,
            "oi": 103882
          },
          {
            "strike": 725.0,
            "oi": 95206
          }
        ],
        "top_put_oi": [
          {
            "strike": 650.0,
            "oi": 175710
          },
          {
            "strike": 700.0,
            "oi": 163483
          },
          {
            "strike": 660.0,
            "oi": 159197
          },
          {
            "strike": 600.0,
            "oi": 140152
          },
          {
            "strike": 480.0,
            "oi": 128535
          }
        ],
        "gamma_walls": [
          {
            "strike": 700.0,
            "net_gex": -637344312,
            "call_oi": 72248,
            "put_oi": 163483
          },
          {
            "strike": 750.0,
            "net_gex": 605096049,
            "call_oi": 248498,
            "put_oi": 52919
          },
          {
            "strike": 725.0,
            "net_gex": 586876258,
            "call_oi": 95206,
            "put_oi": 47278
          },
          {
            "strike": 695.0,
            "net_gex": -430453282,
            "call_oi": 24179,
            "put_oi": 114770
          },
          {
            "strike": 690.0,
            "net_gex": -342977913,
            "call_oi": 25430,
            "put_oi": 107570
          },
          {
            "strike": 720.0,
            "net_gex": 312873595,
            "call_oi": 79186,
            "put_oi": 83308
          }
        ]
      },
      "flagged_count": 42,
      "flagged_call_premium": 184936680,
      "flagged_put_premium": 71003693,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-04-16",
          "type": "put",
          "strike": 525.0,
          "volume": 125161,
          "open_interest": 265,
          "ratio": 472.3,
          "price": 2.53,
          "premium": 31665733,
          "iv": 0.3441,
          "dte": 119
        },
        {
          "expiry": "2027-02-26",
          "type": "call",
          "strike": 530.0,
          "volume": 1000,
          "open_interest": 0,
          "ratio": null,
          "price": 191.58,
          "premium": 19158000,
          "iv": 0.368,
          "dte": 70
        },
        {
          "expiry": "2026-12-29",
          "type": "call",
          "strike": 715.0,
          "volume": 18994,
          "open_interest": 615,
          "ratio": 30.9,
          "price": 9.76,
          "premium": 18538144,
          "iv": 0.1641,
          "dte": 11
        },
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 570.0,
          "volume": 858,
          "open_interest": 6,
          "ratio": 143.0,
          "price": 150.13,
          "premium": 12881154,
          "iv": 0.3554,
          "dte": 42
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 714.0,
          "volume": 9923,
          "open_interest": 1574,
          "ratio": 6.3,
          "price": 11.52,
          "premium": 11431296,
          "iv": 0.1698,
          "dte": 13
        },
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 720.0,
          "volume": 10739,
          "open_interest": 2895,
          "ratio": 3.7,
          "price": 10.58,
          "premium": 11361862,
          "iv": 0.1651,
          "dte": 21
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
          "iv": 0.4785,
          "dte": 119
        },
        {
          "expiry": "2026-12-29",
          "type": "call",
          "strike": 722.0,
          "volume": 18392,
          "open_interest": 5,
          "ratio": 3678.4,
          "price": 5.64,
          "premium": 10373088,
          "iv": 0.153,
          "dte": 11
        },
        {
          "expiry": "2026-12-28",
          "type": "call",
          "strike": 715.0,
          "volume": 11569,
          "open_interest": 382,
          "ratio": 30.3,
          "price": 8.55,
          "premium": 9891495,
          "iv": 0.1584,
          "dte": 10
        },
        {
          "expiry": "2027-02-26",
          "type": "call",
          "strike": 745.0,
          "volume": 9173,
          "open_interest": 382,
          "ratio": 24.0,
          "price": 10.06,
          "premium": 9228038,
          "iv": 0.1518,
          "dte": 70
        }
      ]
    },
    "QQQ": {
      "price": 661.9999,
      "price_change": 28.45,
      "price_change_pct": 4.45,
      "iv30": 23.84,
      "iv30_change": 0.0,
      "as_of": "2026-12-18 00:54:51",
      "contracts": 11992,
      "total_call_oi": 7263312,
      "total_put_oi": 7785214,
      "total_call_vol": 1606426,
      "total_put_vol": 2177482,
      "put_call_oi_ratio": 1.07,
      "put_call_vol_ratio": 1.36,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-23",
          "dte": 5,
          "atm_strike": 662.0,
          "straddle": 17.27,
          "expected_move": 14.68,
          "expected_move_pct": 2.22,
          "upper": 676.68,
          "lower": 647.32,
          "atm_iv": 25.2
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 28,
          "atm_strike": 660.0,
          "straddle": 37.11,
          "expected_move": 31.55,
          "expected_move_pct": 4.77,
          "upper": 693.55,
          "lower": 630.45,
          "atm_iv": 24.6
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 70,
          "atm_strike": 662.0,
          "straddle": 58.62,
          "expected_move": 49.83,
          "expected_move_pct": 7.53,
          "upper": 711.83,
          "lower": 612.17,
          "atm_iv": 24.9
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 700.0,
          "oi": 209498,
          "vol": 64415
        },
        "put_wall": {
          "strike": 550.0,
          "oi": 200505,
          "vol": 61023
        },
        "max_pain": 652.0,
        "top_call_oi": [
          {
            "strike": 700.0,
            "oi": 209498
          },
          {
            "strike": 680.0,
            "oi": 199883
          },
          {
            "strike": 715.0,
            "oi": 139999
          },
          {
            "strike": 800.0,
            "oi": 138633
          },
          {
            "strike": 720.0,
            "oi": 133472
          }
        ],
        "top_put_oi": [
          {
            "strike": 550.0,
            "oi": 200505
          },
          {
            "strike": 600.0,
            "oi": 168781
          },
          {
            "strike": 630.0,
            "oi": 149395
          },
          {
            "strike": 610.0,
            "oi": 144548
          },
          {
            "strike": 620.0,
            "oi": 139860
          }
        ],
        "gamma_walls": [
          {
            "strike": 680.0,
            "net_gex": 803106429,
            "call_oi": 199883,
            "put_oi": 59053
          },
          {
            "strike": 670.0,
            "net_gex": 739539200,
            "call_oi": 110231,
            "put_oi": 33342
          },
          {
            "strike": 675.0,
            "net_gex": 270345981,
            "call_oi": 64351,
            "put_oi": 30627
          },
          {
            "strike": 630.0,
            "net_gex": -249724415,
            "call_oi": 32637,
            "put_oi": 149395
          },
          {
            "strike": 700.0,
            "net_gex": 235595652,
            "call_oi": 209498,
            "put_oi": 54918
          },
          {
            "strike": 690.0,
            "net_gex": 226393276,
            "call_oi": 104955,
            "put_oi": 21626
          }
        ]
      },
      "flagged_count": 17,
      "flagged_call_premium": 46617434,
      "flagged_put_premium": 24731218,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2028-06-16",
          "type": "call",
          "strike": 760.0,
          "volume": 2205,
          "open_interest": 577,
          "ratio": 3.8,
          "price": 56.77,
          "premium": 12517785,
          "iv": 0.2266,
          "dte": 546
        },
        {
          "expiry": "2028-03-17",
          "type": "put",
          "strike": 560.0,
          "volume": 3010,
          "open_interest": 173,
          "ratio": 17.4,
          "price": 28.04,
          "premium": 8440040,
          "iv": 0.2889,
          "dte": 455
        },
        {
          "expiry": "2028-03-17",
          "type": "call",
          "strike": 845.0,
          "volume": 2758,
          "open_interest": 486,
          "ratio": 5.7,
          "price": 20.46,
          "premium": 5642868,
          "iv": 0.2079,
          "dte": 455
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
          "iv": 0.2088,
          "dte": 455
        },
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 680.0,
          "volume": 5750,
          "open_interest": 1578,
          "ratio": 3.6,
          "price": 8.38,
          "premium": 4818500,
          "iv": 0.2214,
          "dte": 21
        },
        {
          "expiry": "2027-05-21",
          "type": "put",
          "strike": 580.0,
          "volume": 3039,
          "open_interest": 792,
          "ratio": 3.8,
          "price": 15.36,
          "premium": 4667904,
          "iv": 0.3043,
          "dte": 154
        },
        {
          "expiry": "2027-03-19",
          "type": "put",
          "strike": 395.0,
          "volume": 50009,
          "open_interest": 3366,
          "ratio": 14.9,
          "price": 0.9,
          "premium": 4500810,
          "iv": 0.5145,
          "dte": 91
        },
        {
          "expiry": "2028-03-17",
          "type": "call",
          "strike": 780.0,
          "volume": 1031,
          "open_interest": 131,
          "ratio": 7.9,
          "price": 38.17,
          "premium": 3935327,
          "iv": 0.2215,
          "dte": 455
        },
        {
          "expiry": "2027-05-21",
          "type": "call",
          "strike": 680.0,
          "volume": 891,
          "open_interest": 153,
          "ratio": 5.8,
          "price": 40.87,
          "premium": 3641517,
          "iv": 0.2466,
          "dte": 154
        },
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 710.0,
          "volume": 5738,
          "open_interest": 558,
          "ratio": 10.3,
          "price": 5.8,
          "premium": 3328040,
          "iv": 0.2086,
          "dte": 42
        }
      ]
    },
    "IWM": {
      "price": 264.65,
      "price_change": 6.38,
      "price_change_pct": 2.47,
      "iv30": 18.63,
      "iv30_change": 0.0,
      "as_of": "2026-12-18 00:54:45",
      "contracts": 6308,
      "total_call_oi": 3311517,
      "total_put_oi": 7101111,
      "total_call_vol": 345230,
      "total_put_vol": 895012,
      "put_call_oi_ratio": 2.14,
      "put_call_vol_ratio": 2.59,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-23",
          "dte": 5,
          "atm_strike": 265.0,
          "straddle": 4.9,
          "expected_move": 4.17,
          "expected_move_pct": 1.57,
          "upper": 268.81,
          "lower": 260.48,
          "atm_iv": 18.1
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 28,
          "atm_strike": 265.0,
          "straddle": 11.25,
          "expected_move": 9.56,
          "expected_move_pct": 3.61,
          "upper": 274.21,
          "lower": 255.09,
          "atm_iv": 18.9
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 63,
          "atm_strike": 265.0,
          "straddle": 17.52,
          "expected_move": 14.9,
          "expected_move_pct": 5.63,
          "upper": 279.55,
          "lower": 249.75,
          "atm_iv": 19.6
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 300.0,
          "oi": 132575,
          "vol": 170
        },
        "put_wall": {
          "strike": 250.0,
          "oi": 261185,
          "vol": 37281
        },
        "max_pain": 268.0,
        "top_call_oi": [
          {
            "strike": 300.0,
            "oi": 132575
          },
          {
            "strike": 290.0,
            "oi": 129047
          },
          {
            "strike": 295.0,
            "oi": 116024
          },
          {
            "strike": 280.0,
            "oi": 107782
          },
          {
            "strike": 275.0,
            "oi": 99287
          }
        ],
        "top_put_oi": [
          {
            "strike": 250.0,
            "oi": 261185
          },
          {
            "strike": 255.0,
            "oi": 234696
          },
          {
            "strike": 260.0,
            "oi": 223095
          },
          {
            "strike": 240.0,
            "oi": 209942
          },
          {
            "strike": 265.0,
            "oi": 130864
          }
        ],
        "gamma_walls": [
          {
            "strike": 260.0,
            "net_gex": -470111577,
            "call_oi": 44802,
            "put_oi": 223095
          },
          {
            "strike": 263.0,
            "net_gex": -328140569,
            "call_oi": 10104,
            "put_oi": 62942
          },
          {
            "strike": 255.0,
            "net_gex": -274937898,
            "call_oi": 9983,
            "put_oi": 234696
          },
          {
            "strike": 265.0,
            "net_gex": -273913932,
            "call_oi": 73881,
            "put_oi": 130864
          },
          {
            "strike": 262.0,
            "net_gex": -269322170,
            "call_oi": 14066,
            "put_oi": 64795
          },
          {
            "strike": 264.0,
            "net_gex": -230378634,
            "call_oi": 12483,
            "put_oi": 39890
          }
        ]
      },
      "flagged_count": 8,
      "flagged_call_premium": 6674433,
      "flagged_put_premium": 29144216,
      "ok": true,
      "slug": "russell",
      "name": "Russell 2000 ETF",
      "min_premium": 500000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 249.0,
          "volume": 72960,
          "open_interest": 10430,
          "ratio": 7.0,
          "price": 1.61,
          "premium": 11746560,
          "iv": 0.2374,
          "dte": 28
        },
        {
          "expiry": "2026-12-31",
          "type": "put",
          "strike": 290.0,
          "volume": 2091,
          "open_interest": 661,
          "ratio": 3.2,
          "price": 24.84,
          "premium": 5194044,
          "iv": 0.2482,
          "dte": 13
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 265.0,
          "volume": 12437,
          "open_interest": 2115,
          "ratio": 5.9,
          "price": 3.94,
          "premium": 4900178,
          "iv": 0.1796,
          "dte": 13
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 252.0,
          "volume": 25355,
          "open_interest": 8057,
          "ratio": 3.1,
          "price": 1.91,
          "premium": 4842805,
          "iv": 0.2274,
          "dte": 28
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 251.0,
          "volume": 20151,
          "open_interest": 3802,
          "ratio": 5.3,
          "price": 1.79,
          "premium": 3607029,
          "iv": 0.2307,
          "dte": 28
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 305.0,
          "volume": 784,
          "open_interest": 261,
          "ratio": 3.0,
          "price": 39.83,
          "premium": 3122672,
          "iv": 0.2817,
          "dte": 28
        },
        {
          "expiry": "2027-02-19",
          "type": "call",
          "strike": 267.0,
          "volume": 2177,
          "open_interest": 600,
          "ratio": 3.6,
          "price": 8.15,
          "premium": 1774255,
          "iv": 0.1926,
          "dte": 63
        },
        {
          "expiry": "2027-02-19",
          "type": "put",
          "strike": 263.0,
          "volume": 854,
          "open_interest": 283,
          "ratio": 3.0,
          "price": 7.39,
          "premium": 631106,
          "iv": 0.2003,
          "dte": 63
        }
      ]
    },
    "GLD": {
      "price": 337.7256,
      "price_change": 4.1,
      "price_change_pct": 1.22,
      "iv30": 25.08,
      "iv30_change": 0.0,
      "as_of": "2026-12-18 00:54:53",
      "contracts": 7736,
      "total_call_oi": 3698852,
      "total_put_oi": 1495171,
      "total_call_vol": 103313,
      "total_put_vol": 144165,
      "put_call_oi_ratio": 0.4,
      "put_call_vol_ratio": 1.4,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-23",
          "dte": 5,
          "atm_strike": 338.0,
          "straddle": 8.53,
          "expected_move": 7.25,
          "expected_move_pct": 2.15,
          "upper": 344.97,
          "lower": 330.48,
          "atm_iv": 24.5
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 28,
          "atm_strike": 338.0,
          "straddle": 19.35,
          "expected_move": 16.45,
          "expected_move_pct": 4.87,
          "upper": 354.17,
          "lower": 321.28,
          "atm_iv": 25.2
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 63,
          "atm_strike": 340.0,
          "straddle": 28.35,
          "expected_move": 24.1,
          "expected_move_pct": 7.14,
          "upper": 361.82,
          "lower": 313.63,
          "atm_iv": 24.9
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 450.0,
          "oi": 154175,
          "vol": 115
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 84982,
          "vol": 5046
        },
        "max_pain": 350.0,
        "top_call_oi": [
          {
            "strike": 450.0,
            "oi": 154175
          },
          {
            "strike": 490.0,
            "oi": 139074
          },
          {
            "strike": 485.0,
            "oi": 115644
          },
          {
            "strike": 495.0,
            "oi": 83475
          },
          {
            "strike": 400.0,
            "oi": 81403
          }
        ],
        "top_put_oi": [
          {
            "strike": 330.0,
            "oi": 84982
          },
          {
            "strike": 335.0,
            "oi": 82081
          },
          {
            "strike": 350.0,
            "oi": 61140
          },
          {
            "strike": 320.0,
            "oi": 44461
          },
          {
            "strike": 280.0,
            "oi": 40180
          }
        ],
        "gamma_walls": [
          {
            "strike": 335.0,
            "net_gex": -165247319,
            "call_oi": 4745,
            "put_oi": 82081
          },
          {
            "strike": 330.0,
            "net_gex": -138109874,
            "call_oi": 7956,
            "put_oi": 84982
          },
          {
            "strike": 355.0,
            "net_gex": -44167406,
            "call_oi": 16988,
            "put_oi": 38359
          },
          {
            "strike": 320.0,
            "net_gex": -42799479,
            "call_oi": 6205,
            "put_oi": 44461
          },
          {
            "strike": 353.0,
            "net_gex": 29458651,
            "call_oi": 19404,
            "put_oi": 857
          },
          {
            "strike": 370.0,
            "net_gex": 24122683,
            "call_oi": 59272,
            "put_oi": 11325
          }
        ]
      },
      "flagged_count": 13,
      "flagged_call_premium": 8442665,
      "flagged_put_premium": 357463408,
      "ok": true,
      "slug": "xauusd",
      "name": "Gold ETF",
      "min_premium": 250000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 425.0,
          "volume": 20790,
          "open_interest": 3686,
          "ratio": 5.6,
          "price": 86.2,
          "premium": 179209800,
          "iv": 0.0,
          "dte": 28
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 400.0,
          "volume": 9233,
          "open_interest": 2689,
          "ratio": 3.4,
          "price": 61.8,
          "premium": 57059940,
          "iv": 0.0,
          "dte": 28
        },
        {
          "expiry": "2026-12-31",
          "type": "put",
          "strike": 400.0,
          "volume": 8192,
          "open_interest": 1521,
          "ratio": 5.4,
          "price": 60.7,
          "premium": 49725440,
          "iv": 0.0,
          "dte": 13
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 475.0,
          "volume": 1445,
          "open_interest": 250,
          "ratio": 5.8,
          "price": 136.05,
          "premium": 19659225,
          "iv": 0.0,
          "dte": 28
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 395.0,
          "volume": 3546,
          "open_interest": 871,
          "ratio": 4.1,
          "price": 54.81,
          "premium": 19435626,
          "iv": 0.0,
          "dte": 28
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 420.0,
          "volume": 1155,
          "open_interest": 190,
          "ratio": 6.1,
          "price": 81.3,
          "premium": 9390150,
          "iv": 0.0,
          "dte": 28
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 405.0,
          "volume": 1270,
          "open_interest": 361,
          "ratio": 3.5,
          "price": 64.2,
          "premium": 8153400,
          "iv": 0.0,
          "dte": 28
        },
        {
          "expiry": "2027-09-30",
          "type": "put",
          "strike": 360.0,
          "volume": 2000,
          "open_interest": 30,
          "ratio": 66.7,
          "price": 37.7,
          "premium": 7540000,
          "iv": 0.2487,
          "dte": 286
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 430.0,
          "volume": 787,
          "open_interest": 120,
          "ratio": 6.6,
          "price": 89.35,
          "premium": 7031845,
          "iv": 0.0,
          "dte": 28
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
          "iv": 0.251,
          "dte": 273
        }
      ]
    },
    "USO": {
      "price": 135.98,
      "price_change": 3.68,
      "price_change_pct": 2.78,
      "iv30": 36.1,
      "iv30_change": 1.14,
      "as_of": "2026-12-18 00:54:46",
      "contracts": 5534,
      "total_call_oi": 652824,
      "total_put_oi": 782430,
      "total_call_vol": 92953,
      "total_put_vol": 68154,
      "put_call_oi_ratio": 1.2,
      "put_call_vol_ratio": 0.73,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-23",
          "dte": 5,
          "atm_strike": 136.0,
          "straddle": 4.78,
          "expected_move": 4.06,
          "expected_move_pct": 2.99,
          "upper": 140.04,
          "lower": 131.92,
          "atm_iv": 34.2
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 28,
          "atm_strike": 136.0,
          "straddle": 11.0,
          "expected_move": 9.35,
          "expected_move_pct": 6.88,
          "upper": 145.33,
          "lower": 126.63,
          "atm_iv": 36.0
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 63,
          "atm_strike": 136.0,
          "straddle": 17.3,
          "expected_move": 14.71,
          "expected_move_pct": 10.81,
          "upper": 150.69,
          "lower": 121.27,
          "atm_iv": 38.2
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 145.0,
          "oi": 22100,
          "vol": 8965
        },
        "put_wall": {
          "strike": 120.0,
          "oi": 36630,
          "vol": 18216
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
            "net_gex": 21338290,
            "call_oi": 15626,
            "put_oi": 1427
          },
          {
            "strike": 144.0,
            "net_gex": 9294654,
            "call_oi": 21252,
            "put_oi": 618
          },
          {
            "strike": 145.0,
            "net_gex": 6688646,
            "call_oi": 22100,
            "put_oi": 2723
          },
          {
            "strike": 136.0,
            "net_gex": 6072126,
            "call_oi": 4240,
            "put_oi": 2081
          },
          {
            "strike": 135.0,
            "net_gex": 4991519,
            "call_oi": 13286,
            "put_oi": 7140
          },
          {
            "strike": 120.0,
            "net_gex": -4343538,
            "call_oi": 4390,
            "put_oi": 36630
          }
        ]
      },
      "flagged_count": 6,
      "flagged_call_premium": 2044702,
      "flagged_put_premium": 1981951,
      "ok": true,
      "slug": "oil",
      "name": "WTI Crude Oil ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 124.0,
          "volume": 5238,
          "open_interest": 48,
          "ratio": 109.1,
          "price": 2.18,
          "premium": 1141884,
          "iv": 0.3777,
          "dte": 42
        },
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 154.0,
          "volume": 5235,
          "open_interest": 51,
          "ratio": 102.6,
          "price": 2.12,
          "premium": 1109820,
          "iv": 0.4051,
          "dte": 42
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 125.0,
          "volume": 5271,
          "open_interest": 322,
          "ratio": 16.4,
          "price": 1.07,
          "premium": 563997,
          "iv": 0.3706,
          "dte": 21
        },
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 150.0,
          "volume": 5317,
          "open_interest": 162,
          "ratio": 32.8,
          "price": 1.06,
          "premium": 563602,
          "iv": 0.3863,
          "dte": 21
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
          "iv": 0.3878,
          "dte": 63
        },
        {
          "expiry": "2027-01-22",
          "type": "put",
          "strike": 125.0,
          "volume": 1453,
          "open_interest": 102,
          "ratio": 14.2,
          "price": 1.9,
          "premium": 276070,
          "iv": 0.3694,
          "dte": 35
        }
      ]
    },
    "SLV": {
      "price": 38.9606,
      "price_change": 1.04,
      "price_change_pct": 2.72,
      "iv30": 46.87,
      "iv30_change": -2.93,
      "as_of": "2026-12-18 00:54:39",
      "contracts": 4796,
      "total_call_oi": 4428300,
      "total_put_oi": 1570731,
      "total_call_vol": 210318,
      "total_put_vol": 168485,
      "put_call_oi_ratio": 0.35,
      "put_call_vol_ratio": 0.8,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-23",
          "dte": 5,
          "atm_strike": 39.0,
          "straddle": 1.92,
          "expected_move": 1.63,
          "expected_move_pct": 4.19,
          "upper": 40.59,
          "lower": 37.33,
          "atm_iv": 47.7
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 28,
          "atm_strike": 39.0,
          "straddle": 4.17,
          "expected_move": 3.54,
          "expected_move_pct": 9.09,
          "upper": 42.5,
          "lower": 35.42,
          "atm_iv": 47.2
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 63,
          "atm_strike": 39.0,
          "straddle": 5.97,
          "expected_move": 5.08,
          "expected_move_pct": 13.04,
          "upper": 44.04,
          "lower": 33.88,
          "atm_iv": 46.2
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 60.0,
          "oi": 122434,
          "vol": 1021
        },
        "put_wall": {
          "strike": 35.0,
          "oi": 66180,
          "vol": 3957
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
            "net_gex": 7827533,
            "call_oi": 71496,
            "put_oi": 31072
          },
          {
            "strike": 43.5,
            "net_gex": 5720968,
            "call_oi": 66597,
            "put_oi": 2176
          },
          {
            "strike": 43.0,
            "net_gex": 3114096,
            "call_oi": 45927,
            "put_oi": 15985
          },
          {
            "strike": 36.5,
            "net_gex": -2736467,
            "call_oi": 1067,
            "put_oi": 30594
          },
          {
            "strike": 37.0,
            "net_gex": -2064121,
            "call_oi": 4492,
            "put_oi": 21750
          },
          {
            "strike": 41.0,
            "net_gex": 1976864,
            "call_oi": 22309,
            "put_oi": 11116
          }
        ]
      },
      "flagged_count": 7,
      "flagged_call_premium": 4128206,
      "flagged_put_premium": 89551459,
      "ok": true,
      "slug": "xagusd",
      "name": "Silver ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 95.0,
          "volume": 12028,
          "open_interest": 4009,
          "ratio": 3.0,
          "price": 55.44,
          "premium": 66683232,
          "iv": 0.0,
          "dte": 28
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 70.0,
          "volume": 7075,
          "open_interest": 2358,
          "ratio": 3.0,
          "price": 30.85,
          "premium": 21826375,
          "iv": 0.0,
          "dte": 28
        },
        {
          "expiry": "2027-02-19",
          "type": "call",
          "strike": 43.0,
          "volume": 18213,
          "open_interest": 2519,
          "ratio": 7.2,
          "price": 1.72,
          "premium": 3132636,
          "iv": 0.461,
          "dte": 63
        },
        {
          "expiry": "2027-02-19",
          "type": "put",
          "strike": 31.0,
          "volume": 18720,
          "open_interest": 409,
          "ratio": 45.8,
          "price": 0.49,
          "premium": 917280,
          "iv": 0.5169,
          "dte": 63
        },
        {
          "expiry": "2027-02-19",
          "type": "call",
          "strike": 53.0,
          "volume": 21070,
          "open_interest": 1354,
          "ratio": 15.6,
          "price": 0.38,
          "premium": 800660,
          "iv": 0.5077,
          "dte": 63
        },
        {
          "expiry": "2027-09-30",
          "type": "call",
          "strike": 49.0,
          "volume": 534,
          "open_interest": 120,
          "ratio": 4.5,
          "price": 3.65,
          "premium": 194910,
          "iv": 0.4598,
          "dte": 286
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
          "iv": 0.7098,
          "dte": 63
        }
      ]
    }
  }
};
