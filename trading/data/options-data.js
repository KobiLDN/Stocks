window.OPTIONS_DATA = {
  "generated": "2026-12-23T15:03:46Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 731.29,
      "price_change": 2.59,
      "price_change_pct": 0.36,
      "iv30": 13.05,
      "iv30_change": -0.48,
      "as_of": "2026-12-23 15:03:19",
      "contracts": 13544,
      "total_call_oi": 6820880,
      "total_put_oi": 9174792,
      "total_call_vol": 655804,
      "total_put_vol": 399790,
      "put_call_oi_ratio": 1.35,
      "put_call_vol_ratio": 0.61,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-28",
          "dte": 5,
          "atm_strike": 731.0,
          "straddle": 6.5,
          "expected_move": 5.52,
          "expected_move_pct": 0.76,
          "upper": 736.81,
          "lower": 725.76,
          "atm_iv": 9.2
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 30,
          "atm_strike": 731.0,
          "straddle": 23.08,
          "expected_move": 19.62,
          "expected_move_pct": 2.68,
          "upper": 750.91,
          "lower": 711.67,
          "atm_iv": 13.5
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 65,
          "atm_strike": 731.0,
          "straddle": 37.75,
          "expected_move": 32.09,
          "expected_move_pct": 4.39,
          "upper": 763.38,
          "lower": 699.2,
          "atm_iv": 15.0
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 750.0,
          "oi": 313126,
          "vol": 7015
        },
        "put_wall": {
          "strike": 700.0,
          "oi": 137591,
          "vol": 2973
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
            "strike": 750.0,
            "net_gex": 1877420938,
            "call_oi": 313126,
            "put_oi": 27354
          },
          {
            "strike": 735.0,
            "net_gex": 1417637768,
            "call_oi": 112736,
            "put_oi": 48069
          },
          {
            "strike": 734.0,
            "net_gex": 1238073148,
            "call_oi": 43602,
            "put_oi": 3519
          },
          {
            "strike": 740.0,
            "net_gex": 957526935,
            "call_oi": 114104,
            "put_oi": 27972
          },
          {
            "strike": 755.0,
            "net_gex": 843023142,
            "call_oi": 186269,
            "put_oi": 8380
          },
          {
            "strike": 730.0,
            "net_gex": 730741756,
            "call_oi": 86988,
            "put_oi": 71809
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 1832000,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 752.0,
          "volume": 4000,
          "open_interest": 415,
          "ratio": 9.6,
          "price": 4.58,
          "premium": 1832000,
          "iv": 0.1185,
          "dte": 37
        }
      ]
    },
    "QQQ": {
      "price": 672.85,
      "price_change": 3.66,
      "price_change_pct": 0.55,
      "iv30": 18.91,
      "iv30_change": -0.93,
      "as_of": "2026-12-23 15:03:30",
      "contracts": 11234,
      "total_call_oi": 5605095,
      "total_put_oi": 6822323,
      "total_call_vol": 410861,
      "total_put_vol": 326422,
      "put_call_oi_ratio": 1.22,
      "put_call_vol_ratio": 0.79,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-28",
          "dte": 5,
          "atm_strike": 673.0,
          "straddle": 9.15,
          "expected_move": 7.78,
          "expected_move_pct": 1.16,
          "upper": 680.63,
          "lower": 665.07,
          "atm_iv": 14.2
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 30,
          "atm_strike": 673.0,
          "straddle": 30.06,
          "expected_move": 25.55,
          "expected_move_pct": 3.8,
          "upper": 698.4,
          "lower": 647.3,
          "atm_iv": 19.2
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 65,
          "atm_strike": 673.0,
          "straddle": 48.64,
          "expected_move": 41.34,
          "expected_move_pct": 6.14,
          "upper": 714.19,
          "lower": 631.51,
          "atm_iv": 21.2
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 700.0,
          "oi": 138729,
          "vol": 3804
        },
        "put_wall": {
          "strike": 600.0,
          "oi": 149607,
          "vol": 4060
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
            "strike": 680.0,
            "net_gex": 745842265,
            "call_oi": 135245,
            "put_oi": 52703
          },
          {
            "strike": 670.0,
            "net_gex": 607611681,
            "call_oi": 93435,
            "put_oi": 45105
          },
          {
            "strike": 685.0,
            "net_gex": 412726508,
            "call_oi": 72698,
            "put_oi": 8486
          },
          {
            "strike": 675.0,
            "net_gex": 357614587,
            "call_oi": 63321,
            "put_oi": 43448
          },
          {
            "strike": 665.0,
            "net_gex": -329252364,
            "call_oi": 46450,
            "put_oi": 79802
          },
          {
            "strike": 660.0,
            "net_gex": -328844729,
            "call_oi": 45225,
            "put_oi": 103205
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 0,
      "flagged_put_premium": 10110546,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-04-16",
          "type": "put",
          "strike": 825.0,
          "volume": 646,
          "open_interest": 0,
          "ratio": null,
          "price": 156.51,
          "premium": 10110546,
          "iv": 0.2706,
          "dte": 114
        }
      ]
    },
    "IWM": {
      "price": 266.545,
      "price_change": 0.96,
      "price_change_pct": 0.36,
      "iv30": 15.67,
      "iv30_change": -0.27,
      "as_of": "2026-12-23 15:03:31",
      "contracts": 5930,
      "total_call_oi": 2488196,
      "total_put_oi": 5321561,
      "total_call_vol": 70687,
      "total_put_vol": 46283,
      "put_call_oi_ratio": 2.14,
      "put_call_vol_ratio": 0.65,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-28",
          "dte": 5,
          "atm_strike": 267.0,
          "straddle": 2.72,
          "expected_move": 2.31,
          "expected_move_pct": 0.87,
          "upper": 268.86,
          "lower": 264.23,
          "atm_iv": 10.5
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 30,
          "atm_strike": 267.0,
          "straddle": 9.79,
          "expected_move": 8.32,
          "expected_move_pct": 3.12,
          "upper": 274.86,
          "lower": 258.23,
          "atm_iv": 15.8
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 86,
          "atm_strike": 265.0,
          "straddle": 19.55,
          "expected_move": 16.62,
          "expected_move_pct": 6.24,
          "upper": 283.17,
          "lower": 249.92,
          "atm_iv": 18.6
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 280.0,
          "oi": 75750,
          "vol": 62
        },
        "put_wall": {
          "strike": 250.0,
          "oi": 196627,
          "vol": 76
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
            "net_gex": -260306429,
            "call_oi": 18775,
            "put_oi": 148115
          },
          {
            "strike": 255.0,
            "net_gex": -195881111,
            "call_oi": 6839,
            "put_oi": 159989
          },
          {
            "strike": 250.0,
            "net_gex": -147392175,
            "call_oi": 7092,
            "put_oi": 196627
          },
          {
            "strike": 265.0,
            "net_gex": -122005230,
            "call_oi": 44639,
            "put_oi": 78090
          },
          {
            "strike": 262.0,
            "net_gex": -119603363,
            "call_oi": 8617,
            "put_oi": 56256
          },
          {
            "strike": 253.0,
            "net_gex": -80698721,
            "call_oi": 599,
            "put_oi": 76121
          }
        ]
      },
      "flagged_count": 0,
      "flagged_call_premium": 0,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "russell",
      "name": "Russell 2000 ETF",
      "min_premium": 500000,
      "flagged": []
    },
    "GLD": {
      "price": 328.5,
      "price_change": -1.18,
      "price_change_pct": -0.36,
      "iv30": 24.36,
      "iv30_change": -0.75,
      "as_of": "2026-12-23 15:03:22",
      "contracts": 7268,
      "total_call_oi": 3034689,
      "total_put_oi": 1371732,
      "total_call_vol": 14161,
      "total_put_vol": 5209,
      "put_call_oi_ratio": 0.45,
      "put_call_vol_ratio": 0.37,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-28",
          "dte": 5,
          "atm_strike": 328.0,
          "straddle": 5.69,
          "expected_move": 4.84,
          "expected_move_pct": 1.47,
          "upper": 333.34,
          "lower": 323.66,
          "atm_iv": 17.9
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 30,
          "atm_strike": 328.0,
          "straddle": 18.62,
          "expected_move": 15.83,
          "expected_move_pct": 4.82,
          "upper": 344.33,
          "lower": 312.67,
          "atm_iv": 24.5
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 86,
          "atm_strike": 330.0,
          "straddle": 31.65,
          "expected_move": 26.9,
          "expected_move_pct": 8.19,
          "upper": 355.4,
          "lower": 301.6,
          "atm_iv": 24.7
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 490.0,
          "oi": 81329,
          "vol": 0
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 80278,
          "vol": 131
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
            "net_gex": -174022575,
            "call_oi": 7237,
            "put_oi": 80278
          },
          {
            "strike": 335.0,
            "net_gex": -147550211,
            "call_oi": 7625,
            "put_oi": 78465
          },
          {
            "strike": 320.0,
            "net_gex": -64304662,
            "call_oi": 6107,
            "put_oi": 39499
          },
          {
            "strike": 340.0,
            "net_gex": 28698605,
            "call_oi": 30477,
            "put_oi": 11234
          },
          {
            "strike": 355.0,
            "net_gex": -21426948,
            "call_oi": 21618,
            "put_oi": 37055
          },
          {
            "strike": 325.0,
            "net_gex": -20917764,
            "call_oi": 3524,
            "put_oi": 7862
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
      "price": 137.03,
      "price_change": -5.56,
      "price_change_pct": -3.9,
      "iv30": 35.03,
      "iv30_change": -0.63,
      "as_of": "2026-12-23 15:03:29",
      "contracts": 5540,
      "total_call_oi": 572874,
      "total_put_oi": 702734,
      "total_call_vol": 3734,
      "total_put_vol": 3648,
      "put_call_oi_ratio": 1.23,
      "put_call_vol_ratio": 0.98,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-30",
          "dte": 7,
          "atm_strike": 137.0,
          "straddle": 4.57,
          "expected_move": 3.88,
          "expected_move_pct": 2.83,
          "upper": 140.91,
          "lower": 133.15,
          "atm_iv": 29.6
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 30,
          "atm_strike": 137.0,
          "straddle": 10.93,
          "expected_move": 9.29,
          "expected_move_pct": 6.78,
          "upper": 146.32,
          "lower": 127.74,
          "atm_iv": 34.7
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 86,
          "atm_strike": 137.0,
          "straddle": 20.5,
          "expected_move": 17.43,
          "expected_move_pct": 12.72,
          "upper": 154.46,
          "lower": 119.61,
          "atm_iv": 38.6
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 144.0,
          "oi": 21189,
          "vol": 111
        },
        "put_wall": {
          "strike": 120.0,
          "oi": 21773,
          "vol": 32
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
            "net_gex": 27689947,
            "call_oi": 10130,
            "put_oi": 1199
          },
          {
            "strike": 144.0,
            "net_gex": 10794925,
            "call_oi": 21189,
            "put_oi": 402
          },
          {
            "strike": 150.0,
            "net_gex": 5266152,
            "call_oi": 18241,
            "put_oi": 1732
          },
          {
            "strike": 145.0,
            "net_gex": 5056403,
            "call_oi": 14014,
            "put_oi": 1957
          },
          {
            "strike": 135.0,
            "net_gex": 3129017,
            "call_oi": 4953,
            "put_oi": 3224
          },
          {
            "strike": 139.0,
            "net_gex": 2944691,
            "call_oi": 3020,
            "put_oi": 1192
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
      "price": 37.09,
      "price_change": -0.33,
      "price_change_pct": -0.88,
      "iv30": 44.39,
      "iv30_change": -0.58,
      "as_of": "2026-12-23 15:03:23",
      "contracts": 4740,
      "total_call_oi": 4065362,
      "total_put_oi": 1424732,
      "total_call_vol": 19612,
      "total_put_vol": 5364,
      "put_call_oi_ratio": 0.35,
      "put_call_vol_ratio": 0.27,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-28",
          "dte": 5,
          "atm_strike": 37.0,
          "straddle": 1.24,
          "expected_move": 1.05,
          "expected_move_pct": 2.84,
          "upper": 38.14,
          "lower": 36.04,
          "atm_iv": 34.8
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 30,
          "atm_strike": 37.0,
          "straddle": 3.78,
          "expected_move": 3.21,
          "expected_move_pct": 8.66,
          "upper": 40.3,
          "lower": 33.88,
          "atm_iv": 44.4
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 86,
          "atm_strike": 37.0,
          "straddle": 6.4,
          "expected_move": 5.44,
          "expected_move_pct": 14.67,
          "upper": 42.53,
          "lower": 31.65,
          "atm_iv": 44.7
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
          "vol": 202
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
            "strike": 36.5,
            "net_gex": -5135611,
            "call_oi": 525,
            "put_oi": 28919
          },
          {
            "strike": 37.0,
            "net_gex": -4780828,
            "call_oi": 13217,
            "put_oi": 20795
          },
          {
            "strike": 40.0,
            "net_gex": 4744988,
            "call_oi": 87791,
            "put_oi": 37167
          },
          {
            "strike": 43.5,
            "net_gex": 3494142,
            "call_oi": 64863,
            "put_oi": 2097
          },
          {
            "strike": 36.0,
            "net_gex": -2129836,
            "call_oi": 3272,
            "put_oi": 17100
          },
          {
            "strike": 43.0,
            "net_gex": 2116806,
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
