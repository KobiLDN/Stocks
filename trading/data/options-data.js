window.OPTIONS_DATA = {
  "generated": "2026-12-23T19:40:29Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 732.365,
      "price_change": 3.67,
      "price_change_pct": 0.5,
      "iv30": 12.14,
      "iv30_change": -1.39,
      "as_of": "2026-12-23 19:39:29",
      "contracts": 13544,
      "total_call_oi": 6820880,
      "total_put_oi": 9174792,
      "total_call_vol": 5452215,
      "total_put_vol": 4055255,
      "put_call_oi_ratio": 1.35,
      "put_call_vol_ratio": 0.74,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-28",
          "dte": 5,
          "atm_strike": 732.0,
          "straddle": 5.12,
          "expected_move": 4.35,
          "expected_move_pct": 0.59,
          "upper": 736.71,
          "lower": 728.02,
          "atm_iv": 7.3
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 30,
          "atm_strike": 732.0,
          "straddle": 21.56,
          "expected_move": 18.33,
          "expected_move_pct": 2.5,
          "upper": 750.69,
          "lower": 714.04,
          "atm_iv": 12.6
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 65,
          "atm_strike": 732.0,
          "straddle": 36.42,
          "expected_move": 30.96,
          "expected_move_pct": 4.23,
          "upper": 763.33,
          "lower": 701.4,
          "atm_iv": 14.4
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 750.0,
          "oi": 313126,
          "vol": 43109
        },
        "put_wall": {
          "strike": 700.0,
          "oi": 137591,
          "vol": 27789
        },
        "max_pain": 725.0,
        "top_call_oi": [
          {
            "strike": 750.0,
            "oi": 313126
          },
          {
            "strike": 755.0,
            "oi": 186269
          },
          {
            "strike": 775.0,
            "oi": 180222
          },
          {
            "strike": 765.0,
            "oi": 145433
          },
          {
            "strike": 745.0,
            "oi": 125250
          }
        ],
        "top_put_oi": [
          {
            "strike": 700.0,
            "oi": 137591
          },
          {
            "strike": 650.0,
            "oi": 133474
          },
          {
            "strike": 660.0,
            "oi": 124831
          },
          {
            "strike": 550.0,
            "oi": 110845
          },
          {
            "strike": 690.0,
            "oi": 110646
          }
        ],
        "gamma_walls": [
          {
            "strike": 734.0,
            "net_gex": 1988824856,
            "call_oi": 43602,
            "put_oi": 3519
          },
          {
            "strike": 750.0,
            "net_gex": 1982072960,
            "call_oi": 313126,
            "put_oi": 27354
          },
          {
            "strike": 735.0,
            "net_gex": 1735505743,
            "call_oi": 112736,
            "put_oi": 48069
          },
          {
            "strike": 733.0,
            "net_gex": 1385622631,
            "call_oi": 25842,
            "put_oi": 4300
          },
          {
            "strike": 732.0,
            "net_gex": 1084886424,
            "call_oi": 28315,
            "put_oi": 8848
          },
          {
            "strike": 740.0,
            "net_gex": 987609659,
            "call_oi": 114104,
            "put_oi": 27972
          }
        ]
      },
      "flagged_count": 4,
      "flagged_call_premium": 1809900,
      "flagged_put_premium": 25108774,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-09-30",
          "type": "put",
          "strike": 810.0,
          "volume": 2855,
          "open_interest": 98,
          "ratio": 29.1,
          "price": 77.48,
          "premium": 22120540,
          "iv": 0.1338,
          "dte": 281
        },
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 752.0,
          "volume": 4022,
          "open_interest": 415,
          "ratio": 9.7,
          "price": 4.5,
          "premium": 1809900,
          "iv": 0.112,
          "dte": 37
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 710.0,
          "volume": 7970,
          "open_interest": 1481,
          "ratio": 5.4,
          "price": 1.89,
          "premium": 1506330,
          "iv": 0.155,
          "dte": 16
        },
        {
          "expiry": "2027-04-30",
          "type": "put",
          "strike": 670.0,
          "volume": 1476,
          "open_interest": 255,
          "ratio": 5.8,
          "price": 10.04,
          "premium": 1481904,
          "iv": 0.2116,
          "dte": 128
        }
      ]
    },
    "QQQ": {
      "price": 674.35,
      "price_change": 5.16,
      "price_change_pct": 0.77,
      "iv30": 17.64,
      "iv30_change": -2.2,
      "as_of": "2026-12-23 19:39:40",
      "contracts": 11234,
      "total_call_oi": 5605095,
      "total_put_oi": 6822323,
      "total_call_vol": 2813123,
      "total_put_vol": 2408618,
      "put_call_oi_ratio": 1.22,
      "put_call_vol_ratio": 0.86,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-28",
          "dte": 5,
          "atm_strike": 674.0,
          "straddle": 6.88,
          "expected_move": 5.84,
          "expected_move_pct": 0.87,
          "upper": 680.19,
          "lower": 668.51,
          "atm_iv": 10.8
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 30,
          "atm_strike": 674.0,
          "straddle": 28.05,
          "expected_move": 23.84,
          "expected_move_pct": 3.54,
          "upper": 698.19,
          "lower": 650.51,
          "atm_iv": 18.0
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 65,
          "atm_strike": 674.0,
          "straddle": 46.93,
          "expected_move": 39.89,
          "expected_move_pct": 5.92,
          "upper": 714.24,
          "lower": 634.46,
          "atm_iv": 20.4
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 700.0,
          "oi": 138729,
          "vol": 30489
        },
        "put_wall": {
          "strike": 600.0,
          "oi": 149607,
          "vol": 14008
        },
        "max_pain": 665.0,
        "top_call_oi": [
          {
            "strike": 700.0,
            "oi": 138729
          },
          {
            "strike": 680.0,
            "oi": 135245
          },
          {
            "strike": 670.0,
            "oi": 93435
          },
          {
            "strike": 690.0,
            "oi": 77205
          },
          {
            "strike": 685.0,
            "oi": 72698
          }
        ],
        "top_put_oi": [
          {
            "strike": 600.0,
            "oi": 149607
          },
          {
            "strike": 630.0,
            "oi": 137771
          },
          {
            "strike": 550.0,
            "oi": 118518
          },
          {
            "strike": 625.0,
            "oi": 117078
          },
          {
            "strike": 620.0,
            "oi": 112090
          }
        ],
        "gamma_walls": [
          {
            "strike": 675.0,
            "net_gex": 809527518,
            "call_oi": 63321,
            "put_oi": 43448
          },
          {
            "strike": 680.0,
            "net_gex": 782240278,
            "call_oi": 135245,
            "put_oi": 52703
          },
          {
            "strike": 670.0,
            "net_gex": 573453274,
            "call_oi": 93435,
            "put_oi": 45105
          },
          {
            "strike": 685.0,
            "net_gex": 379172183,
            "call_oi": 72698,
            "put_oi": 8486
          },
          {
            "strike": 676.0,
            "net_gex": 333180206,
            "call_oi": 10888,
            "put_oi": 4087
          },
          {
            "strike": 700.0,
            "net_gex": 310307249,
            "call_oi": 138729,
            "put_oi": 38146
          }
        ]
      },
      "flagged_count": 13,
      "flagged_call_premium": 62477746,
      "flagged_put_premium": 35772209,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 672.0,
          "volume": 19189,
          "open_interest": 161,
          "ratio": 119.2,
          "price": 14.66,
          "premium": 28131074,
          "iv": 0.1806,
          "dte": 23
        },
        {
          "expiry": "2028-03-17",
          "type": "call",
          "strike": 760.0,
          "volume": 4382,
          "open_interest": 116,
          "ratio": 37.8,
          "price": 48.1,
          "premium": 21077420,
          "iv": 0.2193,
          "dte": 450
        },
        {
          "expiry": "2027-04-16",
          "type": "put",
          "strike": 825.0,
          "volume": 646,
          "open_interest": 0,
          "ratio": null,
          "price": 156.51,
          "premium": 10110546,
          "iv": 0.0,
          "dte": 114
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 672.0,
          "volume": 7770,
          "open_interest": 423,
          "ratio": 18.4,
          "price": 10.23,
          "premium": 7948710,
          "iv": 0.181,
          "dte": 23
        },
        {
          "expiry": "2027-03-19",
          "type": "put",
          "strike": 790.0,
          "volume": 556,
          "open_interest": 0,
          "ratio": null,
          "price": 117.58,
          "premium": 6537448,
          "iv": 0.0,
          "dte": 86
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 685.0,
          "volume": 4086,
          "open_interest": 92,
          "ratio": 44.4,
          "price": 14.35,
          "premium": 5863410,
          "iv": 0.1541,
          "dte": 16
        },
        {
          "expiry": "2027-03-19",
          "type": "put",
          "strike": 780.0,
          "volume": 505,
          "open_interest": 0,
          "ratio": null,
          "price": 105.19,
          "premium": 5312095,
          "iv": 0.0,
          "dte": 86
        },
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 695.0,
          "volume": 5338,
          "open_interest": 768,
          "ratio": 7.0,
          "price": 7.75,
          "premium": 4136950,
          "iv": 0.1696,
          "dte": 37
        },
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 674.0,
          "volume": 2115,
          "open_interest": 266,
          "ratio": 8.0,
          "price": 10.55,
          "premium": 2231325,
          "iv": 0.1686,
          "dte": 16
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 676.0,
          "volume": 1745,
          "open_interest": 319,
          "ratio": 5.5,
          "price": 12.2,
          "premium": 2128900,
          "iv": 0.1754,
          "dte": 23
        }
      ]
    },
    "IWM": {
      "price": 266.37,
      "price_change": 0.79,
      "price_change_pct": 0.3,
      "iv30": 14.7,
      "iv30_change": -1.24,
      "as_of": "2026-12-23 19:39:41",
      "contracts": 5930,
      "total_call_oi": 2488196,
      "total_put_oi": 5321561,
      "total_call_vol": 484166,
      "total_put_vol": 546524,
      "put_call_oi_ratio": 2.14,
      "put_call_vol_ratio": 1.13,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-28",
          "dte": 5,
          "atm_strike": 266.0,
          "straddle": 2.34,
          "expected_move": 1.99,
          "expected_move_pct": 0.75,
          "upper": 268.36,
          "lower": 264.38,
          "atm_iv": 9.2
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 30,
          "atm_strike": 266.0,
          "straddle": 9.31,
          "expected_move": 7.91,
          "expected_move_pct": 2.97,
          "upper": 274.28,
          "lower": 258.46,
          "atm_iv": 15.0
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 86,
          "atm_strike": 265.0,
          "straddle": 18.9,
          "expected_move": 16.07,
          "expected_move_pct": 6.03,
          "upper": 282.44,
          "lower": 250.31,
          "atm_iv": 18.0
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 280.0,
          "oi": 75750,
          "vol": 1003
        },
        "put_wall": {
          "strike": 250.0,
          "oi": 196627,
          "vol": 4455
        },
        "max_pain": 266.0,
        "top_call_oi": [
          {
            "strike": 280.0,
            "oi": 75750
          },
          {
            "strike": 290.0,
            "oi": 69561
          },
          {
            "strike": 295.0,
            "oi": 67086
          },
          {
            "strike": 300.0,
            "oi": 53473
          },
          {
            "strike": 285.0,
            "oi": 52806
          }
        ],
        "top_put_oi": [
          {
            "strike": 250.0,
            "oi": 196627
          },
          {
            "strike": 255.0,
            "oi": 159989
          },
          {
            "strike": 260.0,
            "oi": 148115
          },
          {
            "strike": 240.0,
            "oi": 103476
          },
          {
            "strike": 245.0,
            "oi": 83265
          }
        ],
        "gamma_walls": [
          {
            "strike": 260.0,
            "net_gex": -265233367,
            "call_oi": 18775,
            "put_oi": 148115
          },
          {
            "strike": 255.0,
            "net_gex": -196508009,
            "call_oi": 6839,
            "put_oi": 159989
          },
          {
            "strike": 250.0,
            "net_gex": -143137861,
            "call_oi": 7092,
            "put_oi": 196627
          },
          {
            "strike": 265.0,
            "net_gex": -139498441,
            "call_oi": 44639,
            "put_oi": 78090
          },
          {
            "strike": 262.0,
            "net_gex": -128466729,
            "call_oi": 8617,
            "put_oi": 56256
          },
          {
            "strike": 267.0,
            "net_gex": 96626723,
            "call_oi": 21800,
            "put_oi": 14267
          }
        ]
      },
      "flagged_count": 6,
      "flagged_call_premium": 8747925,
      "flagged_put_premium": 43402360,
      "ok": true,
      "slug": "russell",
      "name": "Russell 2000 ETF",
      "min_premium": 500000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 285.0,
          "volume": 8890,
          "open_interest": 2300,
          "ratio": 3.9,
          "price": 18.64,
          "premium": 16570960,
          "iv": 0.1665,
          "dte": 23
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 295.0,
          "volume": 5270,
          "open_interest": 686,
          "ratio": 7.7,
          "price": 28.6,
          "premium": 15072200,
          "iv": 0.2312,
          "dte": 23
        },
        {
          "expiry": "2026-12-31",
          "type": "put",
          "strike": 290.0,
          "volume": 4270,
          "open_interest": 661,
          "ratio": 6.5,
          "price": 23.6,
          "premium": 10077200,
          "iv": 0.2853,
          "dte": 8
        },
        {
          "expiry": "2028-12-15",
          "type": "call",
          "strike": 285.0,
          "volume": 2550,
          "open_interest": 301,
          "ratio": 8.5,
          "price": 31.76,
          "premium": 8098800,
          "iv": 0.2107,
          "dte": 723
        },
        {
          "expiry": "2027-02-19",
          "type": "put",
          "strike": 300.0,
          "volume": 500,
          "open_interest": 70,
          "ratio": 7.1,
          "price": 33.64,
          "premium": 1682000,
          "iv": 0.0,
          "dte": 58
        },
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 259.0,
          "volume": 577,
          "open_interest": 56,
          "ratio": 10.3,
          "price": 11.25,
          "premium": 649125,
          "iv": 0.1766,
          "dte": 37
        }
      ]
    },
    "GLD": {
      "price": 330.03,
      "price_change": 0.35,
      "price_change_pct": 0.11,
      "iv30": 23.8,
      "iv30_change": -1.32,
      "as_of": "2026-12-23 19:39:32",
      "contracts": 7268,
      "total_call_oi": 3034689,
      "total_put_oi": 1371732,
      "total_call_vol": 147357,
      "total_put_vol": 108887,
      "put_call_oi_ratio": 0.45,
      "put_call_vol_ratio": 0.74,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-28",
          "dte": 5,
          "atm_strike": 330.0,
          "straddle": 5.04,
          "expected_move": 4.28,
          "expected_move_pct": 1.3,
          "upper": 334.31,
          "lower": 325.75,
          "atm_iv": 16.2
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 30,
          "atm_strike": 330.0,
          "straddle": 18.1,
          "expected_move": 15.39,
          "expected_move_pct": 4.66,
          "upper": 345.41,
          "lower": 314.64,
          "atm_iv": 23.8
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 86,
          "atm_strike": 330.0,
          "straddle": 31.33,
          "expected_move": 26.63,
          "expected_move_pct": 8.07,
          "upper": 356.66,
          "lower": 303.4,
          "atm_iv": 24.3
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 490.0,
          "oi": 81329,
          "vol": 111
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 80278,
          "vol": 3494
        },
        "max_pain": 345.0,
        "top_call_oi": [
          {
            "strike": 490.0,
            "oi": 81329
          },
          {
            "strike": 450.0,
            "oi": 80485
          },
          {
            "strike": 495.0,
            "oi": 79080
          },
          {
            "strike": 350.0,
            "oi": 57478
          },
          {
            "strike": 485.0,
            "oi": 52670
          }
        ],
        "top_put_oi": [
          {
            "strike": 330.0,
            "oi": 80278
          },
          {
            "strike": 335.0,
            "oi": 78465
          },
          {
            "strike": 350.0,
            "oi": 51334
          },
          {
            "strike": 320.0,
            "oi": 39499
          },
          {
            "strike": 280.0,
            "oi": 38010
          }
        ],
        "gamma_walls": [
          {
            "strike": 330.0,
            "net_gex": -182867131,
            "call_oi": 7237,
            "put_oi": 80278
          },
          {
            "strike": 335.0,
            "net_gex": -153423277,
            "call_oi": 7625,
            "put_oi": 78465
          },
          {
            "strike": 320.0,
            "net_gex": -61344133,
            "call_oi": 6107,
            "put_oi": 39499
          },
          {
            "strike": 340.0,
            "net_gex": 31881000,
            "call_oi": 30477,
            "put_oi": 11234
          },
          {
            "strike": 355.0,
            "net_gex": -23351926,
            "call_oi": 21618,
            "put_oi": 37055
          },
          {
            "strike": 329.0,
            "net_gex": -20478447,
            "call_oi": 1197,
            "put_oi": 3787
          }
        ]
      },
      "flagged_count": 14,
      "flagged_call_premium": 1215784,
      "flagged_put_premium": 323585990,
      "ok": true,
      "slug": "xauusd",
      "name": "Gold ETF",
      "min_premium": 250000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 425.0,
          "volume": 10990,
          "open_interest": 2686,
          "ratio": 4.1,
          "price": 94.95,
          "premium": 104350050,
          "iv": 0.0,
          "dte": 23
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 400.0,
          "volume": 11207,
          "open_interest": 2684,
          "ratio": 4.2,
          "price": 70.05,
          "premium": 78505035,
          "iv": 0.4019,
          "dte": 23
        },
        {
          "expiry": "2026-12-31",
          "type": "put",
          "strike": 400.0,
          "volume": 6230,
          "open_interest": 1521,
          "ratio": 4.1,
          "price": 70.0,
          "premium": 43610000,
          "iv": 0.6003,
          "dte": 8
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 380.0,
          "volume": 5934,
          "open_interest": 1371,
          "ratio": 4.3,
          "price": 49.7,
          "premium": 29491980,
          "iv": 0.0,
          "dte": 23
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 395.0,
          "volume": 2150,
          "open_interest": 512,
          "ratio": 4.2,
          "price": 65.15,
          "premium": 14007250,
          "iv": 0.3934,
          "dte": 23
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 475.0,
          "volume": 960,
          "open_interest": 250,
          "ratio": 3.8,
          "price": 145.0,
          "premium": 13920000,
          "iv": 0.7338,
          "dte": 23
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 390.0,
          "volume": 1590,
          "open_interest": 394,
          "ratio": 4.0,
          "price": 60.2,
          "premium": 9571800,
          "iv": 0.0,
          "dte": 23
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 405.0,
          "volume": 1110,
          "open_interest": 261,
          "ratio": 4.3,
          "price": 75.05,
          "premium": 8330550,
          "iv": 0.4496,
          "dte": 23
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 420.0,
          "volume": 780,
          "open_interest": 190,
          "ratio": 4.1,
          "price": 90.0,
          "premium": 7020000,
          "iv": 0.5259,
          "dte": 23
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 430.0,
          "volume": 540,
          "open_interest": 120,
          "ratio": 4.5,
          "price": 99.5,
          "premium": 5373000,
          "iv": 0.0,
          "dte": 23
        }
      ]
    },
    "USO": {
      "price": 136.83,
      "price_change": -5.76,
      "price_change_pct": -4.04,
      "iv30": 34.15,
      "iv30_change": -1.51,
      "as_of": "2026-12-23 19:39:39",
      "contracts": 5540,
      "total_call_oi": 572874,
      "total_put_oi": 702734,
      "total_call_vol": 32789,
      "total_put_vol": 26834,
      "put_call_oi_ratio": 1.23,
      "put_call_vol_ratio": 0.82,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-30",
          "dte": 7,
          "atm_strike": 137.0,
          "straddle": 4.36,
          "expected_move": 3.71,
          "expected_move_pct": 2.71,
          "upper": 140.54,
          "lower": 133.12,
          "atm_iv": 28.6
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 30,
          "atm_strike": 137.0,
          "straddle": 10.7,
          "expected_move": 9.09,
          "expected_move_pct": 6.65,
          "upper": 145.93,
          "lower": 127.74,
          "atm_iv": 34.1
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 86,
          "atm_strike": 137.0,
          "straddle": 20.23,
          "expected_move": 17.19,
          "expected_move_pct": 12.56,
          "upper": 154.02,
          "lower": 119.64,
          "atm_iv": 38.3
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 144.0,
          "oi": 21189,
          "vol": 659
        },
        "put_wall": {
          "strike": 120.0,
          "oi": 21773,
          "vol": 340
        },
        "max_pain": 131.0,
        "top_call_oi": [
          {
            "strike": 144.0,
            "oi": 21189
          },
          {
            "strike": 200.0,
            "oi": 18292
          },
          {
            "strike": 150.0,
            "oi": 18241
          },
          {
            "strike": 160.0,
            "oi": 14761
          },
          {
            "strike": 145.0,
            "oi": 14014
          }
        ],
        "top_put_oi": [
          {
            "strike": 120.0,
            "oi": 21773
          },
          {
            "strike": 100.0,
            "oi": 16341
          },
          {
            "strike": 80.0,
            "oi": 15397
          },
          {
            "strike": 125.0,
            "oi": 13298
          },
          {
            "strike": 115.0,
            "oi": 12795
          }
        ],
        "gamma_walls": [
          {
            "strike": 138.0,
            "net_gex": 27444891,
            "call_oi": 10130,
            "put_oi": 1199
          },
          {
            "strike": 144.0,
            "net_gex": 10973405,
            "call_oi": 21189,
            "put_oi": 402
          },
          {
            "strike": 150.0,
            "net_gex": 5099319,
            "call_oi": 18241,
            "put_oi": 1732
          },
          {
            "strike": 145.0,
            "net_gex": 5077094,
            "call_oi": 14014,
            "put_oi": 1957
          },
          {
            "strike": 135.0,
            "net_gex": 3484985,
            "call_oi": 4953,
            "put_oi": 3224
          },
          {
            "strike": 125.0,
            "net_gex": -2672682,
            "call_oi": 4343,
            "put_oi": 13298
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 0,
      "flagged_put_premium": 1882240,
      "ok": true,
      "slug": "oil",
      "name": "WTI Crude Oil ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2028-01-21",
          "type": "put",
          "strike": 131.0,
          "volume": 1088,
          "open_interest": 80,
          "ratio": 13.6,
          "price": 17.3,
          "premium": 1882240,
          "iv": 0.4116,
          "dte": 394
        }
      ]
    },
    "SLV": {
      "price": 37.555,
      "price_change": 0.14,
      "price_change_pct": 0.36,
      "iv30": 43.92,
      "iv30_change": -1.06,
      "as_of": "2026-12-23 19:39:33",
      "contracts": 4740,
      "total_call_oi": 4065362,
      "total_put_oi": 1424732,
      "total_call_vol": 142053,
      "total_put_vol": 50515,
      "put_call_oi_ratio": 0.35,
      "put_call_vol_ratio": 0.36,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-28",
          "dte": 5,
          "atm_strike": 37.5,
          "straddle": 1.14,
          "expected_move": 0.96,
          "expected_move_pct": 2.57,
          "upper": 38.52,
          "lower": 36.59,
          "atm_iv": 32.0
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 30,
          "atm_strike": 37.5,
          "straddle": 3.78,
          "expected_move": 3.22,
          "expected_move_pct": 8.57,
          "upper": 40.77,
          "lower": 34.34,
          "atm_iv": 44.0
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 86,
          "atm_strike": 38.0,
          "straddle": 6.42,
          "expected_move": 5.46,
          "expected_move_pct": 14.54,
          "upper": 43.02,
          "lower": 32.09,
          "atm_iv": 44.0
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 210.0,
          "oi": 105772,
          "vol": 0
        },
        "put_wall": {
          "strike": 35.0,
          "oi": 41887,
          "vol": 1822
        },
        "max_pain": 40.0,
        "top_call_oi": [
          {
            "strike": 210.0,
            "oi": 105772
          },
          {
            "strike": 100.0,
            "oi": 87893
          },
          {
            "strike": 40.0,
            "oi": 87791
          },
          {
            "strike": 50.0,
            "oi": 83909
          },
          {
            "strike": 55.0,
            "oi": 72019
          }
        ],
        "top_put_oi": [
          {
            "strike": 35.0,
            "oi": 41887
          },
          {
            "strike": 45.0,
            "oi": 37679
          },
          {
            "strike": 30.0,
            "oi": 37607
          },
          {
            "strike": 40.0,
            "oi": 37167
          },
          {
            "strike": 50.0,
            "oi": 30630
          }
        ],
        "gamma_walls": [
          {
            "strike": 40.0,
            "net_gex": 5214175,
            "call_oi": 87791,
            "put_oi": 37167
          },
          {
            "strike": 36.5,
            "net_gex": -3978739,
            "call_oi": 525,
            "put_oi": 28919
          },
          {
            "strike": 43.5,
            "net_gex": 3957395,
            "call_oi": 64863,
            "put_oi": 2097
          },
          {
            "strike": 37.0,
            "net_gex": -3874049,
            "call_oi": 13217,
            "put_oi": 20795
          },
          {
            "strike": 38.0,
            "net_gex": 3357324,
            "call_oi": 16894,
            "put_oi": 10343
          },
          {
            "strike": 43.0,
            "net_gex": 2432747,
            "call_oi": 46172,
            "put_oi": 3313
          }
        ]
      },
      "flagged_count": 0,
      "flagged_call_premium": 0,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "xagusd",
      "name": "Silver ETF",
      "min_premium": 100000,
      "flagged": []
    }
  }
};
