window.OPTIONS_DATA = {
  "generated": "2026-12-16T21:52:10Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 697.0,
      "price_change": 7.58,
      "price_change_pct": 1.1,
      "iv30": 19.96,
      "iv30_change": 0.0,
      "as_of": "2026-12-16 21:51:37",
      "contracts": 13958,
      "total_call_oi": 7308263,
      "total_put_oi": 10325037,
      "total_call_vol": 6811249,
      "total_put_vol": 7851503,
      "put_call_oi_ratio": 1.41,
      "put_call_vol_ratio": 1.15,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-21",
          "dte": 5,
          "atm_strike": 697.0,
          "straddle": 13.39,
          "expected_move": 11.39,
          "expected_move_pct": 1.63,
          "upper": 708.39,
          "lower": 685.61,
          "atm_iv": 20.1
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 30,
          "atm_strike": 697.0,
          "straddle": 32.1,
          "expected_move": 27.29,
          "expected_move_pct": 3.91,
          "upper": 724.28,
          "lower": 669.72,
          "atm_iv": 20.0
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 72,
          "atm_strike": 697.0,
          "straddle": 49.37,
          "expected_move": 41.96,
          "expected_move_pct": 6.02,
          "upper": 738.96,
          "lower": 655.04,
          "atm_iv": 19.8
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 750.0,
          "oi": 188033,
          "vol": 78475
        },
        "put_wall": {
          "strike": 700.0,
          "oi": 193972,
          "vol": 49291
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
            "net_gex": -1075797068,
            "call_oi": 66493,
            "put_oi": 193972
          },
          {
            "strike": 695.0,
            "net_gex": -871484749,
            "call_oi": 25841,
            "put_oi": 122818
          },
          {
            "strike": 685.0,
            "net_gex": -768966079,
            "call_oi": 9228,
            "put_oi": 119014
          },
          {
            "strike": 680.0,
            "net_gex": -753531441,
            "call_oi": 17332,
            "put_oi": 154091
          },
          {
            "strike": 690.0,
            "net_gex": -684516103,
            "call_oi": 26455,
            "put_oi": 113470
          },
          {
            "strike": 697.0,
            "net_gex": 647460099,
            "call_oi": 12826,
            "put_oi": 16298
          }
        ]
      },
      "flagged_count": 41,
      "flagged_call_premium": 74444358,
      "flagged_put_premium": 173233098,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2029-01-19",
          "type": "put",
          "strike": 680.0,
          "volume": 6466,
          "open_interest": 165,
          "ratio": 39.2,
          "price": 55.29,
          "premium": 35750514,
          "iv": 0.214,
          "dte": 765
        },
        {
          "expiry": "2029-01-19",
          "type": "put",
          "strike": 760.0,
          "volume": 2485,
          "open_interest": 153,
          "ratio": 16.2,
          "price": 89.4,
          "premium": 22215900,
          "iv": 0.1935,
          "dte": 765
        },
        {
          "expiry": "2029-01-19",
          "type": "put",
          "strike": 710.0,
          "volume": 3131,
          "open_interest": 45,
          "ratio": 69.6,
          "price": 66.16,
          "premium": 20714696,
          "iv": 0.2069,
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
          "iv": 0.2017,
          "dte": 765
        },
        {
          "expiry": "2029-01-19",
          "type": "put",
          "strike": 745.0,
          "volume": 2174,
          "open_interest": 33,
          "ratio": 65.9,
          "price": 81.42,
          "premium": 17700708,
          "iv": 0.1964,
          "dte": 765
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 646.0,
          "volume": 2368,
          "open_interest": 26,
          "ratio": 91.1,
          "price": 50.09,
          "premium": 11861312,
          "iv": 0.2812,
          "dte": 15
        },
        {
          "expiry": "2027-02-19",
          "type": "put",
          "strike": 630.0,
          "volume": 13130,
          "open_interest": 4285,
          "ratio": 3.1,
          "price": 6.71,
          "premium": 8810230,
          "iv": 0.2615,
          "dte": 65
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 644.0,
          "volume": 1605,
          "open_interest": 235,
          "ratio": 6.8,
          "price": 52.29,
          "premium": 8392545,
          "iv": 0.2856,
          "dte": 15
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 643.0,
          "volume": 1523,
          "open_interest": 234,
          "ratio": 6.5,
          "price": 53.45,
          "premium": 8140435,
          "iv": 0.2879,
          "dte": 15
        },
        {
          "expiry": "2029-01-19",
          "type": "put",
          "strike": 750.0,
          "volume": 776,
          "open_interest": 111,
          "ratio": 7.0,
          "price": 84.18,
          "premium": 6532368,
          "iv": 0.1954,
          "dte": 765
        }
      ]
    },
    "QQQ": {
      "price": 639.92,
      "price_change": 12.41,
      "price_change_pct": 1.98,
      "iv30": 27.33,
      "iv30_change": 0.0,
      "as_of": "2026-12-16 21:51:40",
      "contracts": 12034,
      "total_call_oi": 7231000,
      "total_put_oi": 7770766,
      "total_call_vol": 4070981,
      "total_put_vol": 5011065,
      "put_call_oi_ratio": 1.07,
      "put_call_vol_ratio": 1.23,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-21",
          "dte": 5,
          "atm_strike": 640.0,
          "straddle": 17.06,
          "expected_move": 14.51,
          "expected_move_pct": 2.27,
          "upper": 654.43,
          "lower": 625.41,
          "atm_iv": 27.8
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 30,
          "atm_strike": 640.0,
          "straddle": 40.19,
          "expected_move": 34.16,
          "expected_move_pct": 5.34,
          "upper": 674.08,
          "lower": 605.76,
          "atm_iv": 27.4
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 72,
          "atm_strike": 640.0,
          "straddle": 61.69,
          "expected_move": 52.43,
          "expected_move_pct": 8.19,
          "upper": 692.35,
          "lower": 587.49,
          "atm_iv": 27.1
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 680.0,
          "oi": 209447,
          "vol": 52449
        },
        "put_wall": {
          "strike": 550.0,
          "oi": 204186,
          "vol": 12851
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
            "net_gex": -665389958,
            "call_oi": 27346,
            "put_oi": 153615
          },
          {
            "strike": 620.0,
            "net_gex": -483022124,
            "call_oi": 17571,
            "put_oi": 147693
          },
          {
            "strike": 625.0,
            "net_gex": -462028287,
            "call_oi": 8824,
            "put_oi": 109482
          },
          {
            "strike": 635.0,
            "net_gex": -438696055,
            "call_oi": 22029,
            "put_oi": 87877
          },
          {
            "strike": 639.0,
            "net_gex": 349990643,
            "call_oi": 6320,
            "put_oi": 3749
          },
          {
            "strike": 640.0,
            "net_gex": -346706267,
            "call_oi": 62184,
            "put_oi": 128280
          }
        ]
      },
      "flagged_count": 9,
      "flagged_call_premium": 169675913,
      "flagged_put_premium": 110848420,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-03-19",
          "type": "call",
          "strike": 650.0,
          "volume": 43576,
          "open_interest": 6915,
          "ratio": 6.3,
          "price": 32.05,
          "premium": 139661080,
          "iv": 0.2651,
          "dte": 93
        },
        {
          "expiry": "2027-05-21",
          "type": "put",
          "strike": 600.0,
          "volume": 40622,
          "open_interest": 2633,
          "ratio": 15.4,
          "price": 26.1,
          "premium": 106023420,
          "iv": 0.2936,
          "dte": 156
        },
        {
          "expiry": "2027-02-19",
          "type": "call",
          "strike": 695.0,
          "volume": 20683,
          "open_interest": 2595,
          "ratio": 8.0,
          "price": 8.08,
          "premium": 16711864,
          "iv": 0.2337,
          "dte": 65
        },
        {
          "expiry": "2028-03-17",
          "type": "call",
          "strike": 790.0,
          "volume": 2262,
          "open_interest": 91,
          "ratio": 24.9,
          "price": 28.56,
          "premium": 6460272,
          "iv": 0.2205,
          "dte": 457
        },
        {
          "expiry": "2029-01-19",
          "type": "put",
          "strike": 575.0,
          "volume": 1000,
          "open_interest": 50,
          "ratio": 20.0,
          "price": 48.25,
          "premium": 4825000,
          "iv": 0.2749,
          "dte": 765
        },
        {
          "expiry": "2026-12-29",
          "type": "call",
          "strike": 640.0,
          "volume": 2246,
          "open_interest": 161,
          "ratio": 14.0,
          "price": 11.77,
          "premium": 2643542,
          "iv": 0.2692,
          "dte": 13
        },
        {
          "expiry": "2026-12-24",
          "type": "call",
          "strike": 655.0,
          "volume": 4111,
          "open_interest": 1108,
          "ratio": 3.7,
          "price": 4.3,
          "premium": 1767730,
          "iv": 0.2744,
          "dte": 8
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
          "iv": 0.2197,
          "dte": 457
        },
        {
          "expiry": "2028-03-17",
          "type": "call",
          "strike": 855.0,
          "volume": 795,
          "open_interest": 103,
          "ratio": 7.7,
          "price": 13.43,
          "premium": 1067685,
          "iv": 0.2105,
          "dte": 457
        }
      ]
    },
    "IWM": {
      "price": 258.8567,
      "price_change": 1.97,
      "price_change_pct": 0.77,
      "iv30": 21.31,
      "iv30_change": 0.0,
      "as_of": "2026-12-16 21:51:41",
      "contracts": 6142,
      "total_call_oi": 3256371,
      "total_put_oi": 7120970,
      "total_call_vol": 645236,
      "total_put_vol": 1245790,
      "put_call_oi_ratio": 2.19,
      "put_call_vol_ratio": 1.93,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-21",
          "dte": 5,
          "atm_strike": 259.0,
          "straddle": 4.99,
          "expected_move": 4.25,
          "expected_move_pct": 1.64,
          "upper": 263.1,
          "lower": 254.61,
          "atm_iv": 20.6
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 30,
          "atm_strike": 259.0,
          "straddle": 12.81,
          "expected_move": 10.89,
          "expected_move_pct": 4.21,
          "upper": 269.75,
          "lower": 247.97,
          "atm_iv": 21.5
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 65,
          "atm_strike": 259.0,
          "straddle": 18.98,
          "expected_move": 16.13,
          "expected_move_pct": 6.23,
          "upper": 274.99,
          "lower": 242.72,
          "atm_iv": 21.6
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 300.0,
          "oi": 132668,
          "vol": 285
        },
        "put_wall": {
          "strike": 250.0,
          "oi": 267707,
          "vol": 46196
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
            "net_gex": -778501128,
            "call_oi": 36439,
            "put_oi": 256301
          },
          {
            "strike": 255.0,
            "net_gex": -563188709,
            "call_oi": 9226,
            "put_oi": 231867
          },
          {
            "strike": 250.0,
            "net_gex": -366199243,
            "call_oi": 7420,
            "put_oi": 267707
          },
          {
            "strike": 256.0,
            "net_gex": -303965037,
            "call_oi": 2413,
            "put_oi": 76676
          },
          {
            "strike": 257.0,
            "net_gex": -290937343,
            "call_oi": 4166,
            "put_oi": 73030
          },
          {
            "strike": 258.0,
            "net_gex": -282272962,
            "call_oi": 4594,
            "put_oi": 60275
          }
        ]
      },
      "flagged_count": 11,
      "flagged_call_premium": 17570437,
      "flagged_put_premium": 13886252,
      "ok": true,
      "slug": "russell",
      "name": "Russell 2000 ETF",
      "min_premium": 500000,
      "flagged": [
        {
          "expiry": "2027-12-17",
          "type": "call",
          "strike": 90.0,
          "volume": 717,
          "open_interest": 66,
          "ratio": 10.9,
          "price": 169.21,
          "premium": 12132357,
          "iv": 0.5719,
          "dte": 366
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 247.0,
          "volume": 35313,
          "open_interest": 4632,
          "ratio": 7.6,
          "price": 2.54,
          "premium": 8969502,
          "iv": 0.2474,
          "dte": 30
        },
        {
          "expiry": "2026-12-31",
          "type": "put",
          "strike": 273.0,
          "volume": 1869,
          "open_interest": 486,
          "ratio": 3.8,
          "price": 14.36,
          "premium": 2683884,
          "iv": 0.1882,
          "dte": 15
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 257.0,
          "volume": 1615,
          "open_interest": 323,
          "ratio": 5.0,
          "price": 8.26,
          "premium": 1333990,
          "iv": 0.2207,
          "dte": 30
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 259.0,
          "volume": 1968,
          "open_interest": 397,
          "ratio": 5.0,
          "price": 6.73,
          "premium": 1324464,
          "iv": 0.2147,
          "dte": 30
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 261.0,
          "volume": 1886,
          "open_interest": 474,
          "ratio": 4.0,
          "price": 5.64,
          "premium": 1063704,
          "iv": 0.21,
          "dte": 30
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 260.0,
          "volume": 2626,
          "open_interest": 732,
          "ratio": 3.6,
          "price": 4.05,
          "premium": 1063530,
          "iv": 0.2083,
          "dte": 15
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 243.0,
          "volume": 4359,
          "open_interest": 1126,
          "ratio": 3.9,
          "price": 1.99,
          "premium": 867441,
          "iv": 0.2596,
          "dte": 30
        },
        {
          "expiry": "2027-05-21",
          "type": "put",
          "strike": 230.0,
          "volume": 1301,
          "open_interest": 215,
          "ratio": 6.1,
          "price": 5.25,
          "premium": 683025,
          "iv": 0.2658,
          "dte": 156
        },
        {
          "expiry": "2027-02-19",
          "type": "put",
          "strike": 259.0,
          "volume": 800,
          "open_interest": 199,
          "ratio": 4.0,
          "price": 8.53,
          "premium": 682400,
          "iv": 0.2162,
          "dte": 65
        }
      ]
    },
    "GLD": {
      "price": 335.24,
      "price_change": -4.04,
      "price_change_pct": -1.19,
      "iv30": 26.67,
      "iv30_change": 0.0,
      "as_of": "2026-12-16 21:51:45",
      "contracts": 7812,
      "total_call_oi": 3677618,
      "total_put_oi": 1511079,
      "total_call_vol": 161513,
      "total_put_vol": 91868,
      "put_call_oi_ratio": 0.41,
      "put_call_vol_ratio": 0.57,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-21",
          "dte": 5,
          "atm_strike": 335.0,
          "straddle": 7.68,
          "expected_move": 6.52,
          "expected_move_pct": 1.95,
          "upper": 341.76,
          "lower": 328.72,
          "atm_iv": 24.5
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 30,
          "atm_strike": 335.0,
          "straddle": 20.68,
          "expected_move": 17.57,
          "expected_move_pct": 5.24,
          "upper": 352.81,
          "lower": 317.67,
          "atm_iv": 26.8
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 65,
          "atm_strike": 335.0,
          "straddle": 29.6,
          "expected_move": 25.16,
          "expected_move_pct": 7.51,
          "upper": 360.4,
          "lower": 310.08,
          "atm_iv": 26.1
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 450.0,
          "oi": 154040,
          "vol": 198
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 84606,
          "vol": 6984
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
            "net_gex": -179979500,
            "call_oi": 4451,
            "put_oi": 83032
          },
          {
            "strike": 330.0,
            "net_gex": -142806248,
            "call_oi": 7894,
            "put_oi": 84606
          },
          {
            "strike": 320.0,
            "net_gex": -52598312,
            "call_oi": 6353,
            "put_oi": 44687
          },
          {
            "strike": 355.0,
            "net_gex": -41675070,
            "call_oi": 17550,
            "put_oi": 40428
          },
          {
            "strike": 353.0,
            "net_gex": 26002120,
            "call_oi": 23932,
            "put_oi": 961
          },
          {
            "strike": 334.0,
            "net_gex": -25686631,
            "call_oi": 1632,
            "put_oi": 5892
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 5916222,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "xauusd",
      "name": "Gold ETF",
      "min_premium": 250000,
      "flagged": [
        {
          "expiry": "2027-09-17",
          "type": "call",
          "strike": 425.0,
          "volume": 7527,
          "open_interest": 1840,
          "ratio": 4.1,
          "price": 7.86,
          "premium": 5916222,
          "iv": 0.2627,
          "dte": 275
        }
      ]
    },
    "USO": {
      "price": 132.31,
      "price_change": 4.95,
      "price_change_pct": 3.89,
      "iv30": 34.96,
      "iv30_change": -1.21,
      "as_of": "2026-12-16 21:51:36",
      "contracts": 5552,
      "total_call_oi": 661569,
      "total_put_oi": 787352,
      "total_call_vol": 54166,
      "total_put_vol": 36185,
      "put_call_oi_ratio": 1.19,
      "put_call_vol_ratio": 0.67,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-23",
          "dte": 7,
          "atm_strike": 132.0,
          "straddle": 4.97,
          "expected_move": 4.23,
          "expected_move_pct": 3.2,
          "upper": 136.54,
          "lower": 128.08,
          "atm_iv": 33.5
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 30,
          "atm_strike": 132.0,
          "straddle": 10.55,
          "expected_move": 8.97,
          "expected_move_pct": 6.78,
          "upper": 141.28,
          "lower": 123.34,
          "atm_iv": 34.9
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 65,
          "atm_strike": 130.0,
          "straddle": 16.52,
          "expected_move": 14.05,
          "expected_move_pct": 10.62,
          "upper": 146.36,
          "lower": 118.26,
          "atm_iv": 37.2
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 145.0,
          "oi": 23639,
          "vol": 692
        },
        "put_wall": {
          "strike": 120.0,
          "oi": 37380,
          "vol": 2454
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
            "net_gex": 10464474,
            "call_oi": 15615,
            "put_oi": 1442
          },
          {
            "strike": 144.0,
            "net_gex": 7623735,
            "call_oi": 21644,
            "put_oi": 620
          },
          {
            "strike": 120.0,
            "net_gex": -7095623,
            "call_oi": 4507,
            "put_oi": 37380
          },
          {
            "strike": 145.0,
            "net_gex": 5482644,
            "call_oi": 23639,
            "put_oi": 2777
          },
          {
            "strike": 130.0,
            "net_gex": -5297267,
            "call_oi": 6401,
            "put_oi": 12367
          },
          {
            "strike": 135.0,
            "net_gex": 5138847,
            "call_oi": 13904,
            "put_oi": 7320
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 381234,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "oil",
      "name": "WTI Crude Oil ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 141.0,
          "volume": 2191,
          "open_interest": 5,
          "ratio": 438.2,
          "price": 1.74,
          "premium": 381234,
          "iv": 0.3483,
          "dte": 23
        }
      ]
    },
    "SLV": {
      "price": 38.27,
      "price_change": -0.33,
      "price_change_pct": -0.86,
      "iv30": 49.81,
      "iv30_change": -0.41,
      "as_of": "2026-12-16 21:51:32",
      "contracts": 4900,
      "total_call_oi": 4414545,
      "total_put_oi": 1568320,
      "total_call_vol": 167091,
      "total_put_vol": 110616,
      "put_call_oi_ratio": 0.36,
      "put_call_vol_ratio": 0.66,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-21",
          "dte": 5,
          "atm_strike": 38.5,
          "straddle": 1.76,
          "expected_move": 1.5,
          "expected_move_pct": 3.91,
          "upper": 39.77,
          "lower": 36.77,
          "atm_iv": 48.5
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 30,
          "atm_strike": 38.5,
          "straddle": 4.38,
          "expected_move": 3.73,
          "expected_move_pct": 9.74,
          "upper": 42.0,
          "lower": 34.54,
          "atm_iv": 50.0
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 65,
          "atm_strike": 38.0,
          "straddle": 6.21,
          "expected_move": 5.28,
          "expected_move_pct": 13.79,
          "upper": 43.55,
          "lower": 32.99,
          "atm_iv": 48.5
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 60.0,
          "oi": 122766,
          "vol": 692
        },
        "put_wall": {
          "strike": 35.0,
          "oi": 66003,
          "vol": 19145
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
            "strike": 40.0,
            "net_gex": 4896934,
            "call_oi": 72972,
            "put_oi": 31794
          },
          {
            "strike": 43.5,
            "net_gex": 4649812,
            "call_oi": 64589,
            "put_oi": 2296
          },
          {
            "strike": 38.0,
            "net_gex": -3774927,
            "call_oi": 10808,
            "put_oi": 13378
          },
          {
            "strike": 36.5,
            "net_gex": -3638222,
            "call_oi": 1026,
            "put_oi": 32275
          },
          {
            "strike": 35.0,
            "net_gex": -3364767,
            "call_oi": 25653,
            "put_oi": 66003
          },
          {
            "strike": 37.0,
            "net_gex": -3353397,
            "call_oi": 4419,
            "put_oi": 23692
          }
        ]
      },
      "flagged_count": 2,
      "flagged_call_premium": 0,
      "flagged_put_premium": 1934388,
      "ok": true,
      "slug": "xagusd",
      "name": "Silver ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-01-22",
          "type": "put",
          "strike": 35.0,
          "volume": 9784,
          "open_interest": 180,
          "ratio": 54.4,
          "price": 1.07,
          "premium": 1046888,
          "iv": 0.51,
          "dte": 37
        },
        {
          "expiry": "2028-12-15",
          "type": "put",
          "strike": 30.0,
          "volume": 2500,
          "open_interest": 440,
          "ratio": 5.7,
          "price": 3.55,
          "premium": 887500,
          "iv": 0.4119,
          "dte": 730
        }
      ]
    }
  }
};
