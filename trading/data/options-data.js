window.OPTIONS_DATA = {
  "generated": "2026-12-30T15:26:36Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 736.09,
      "price_change": -0.18,
      "price_change_pct": -0.02,
      "iv30": 12.22,
      "iv30_change": -0.05,
      "as_of": "2026-12-30 15:25:30",
      "contracts": 14368,
      "total_call_oi": 6984335,
      "total_put_oi": 9362792,
      "total_call_vol": 781515,
      "total_put_vol": 858301,
      "put_call_oi_ratio": 1.34,
      "put_call_vol_ratio": 1.1,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-04",
          "dte": 5,
          "atm_strike": 736.0,
          "straddle": 6.18,
          "expected_move": 5.26,
          "expected_move_pct": 0.71,
          "upper": 741.35,
          "lower": 730.83,
          "atm_iv": 8.7
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 30,
          "atm_strike": 736.0,
          "straddle": 21.74,
          "expected_move": 18.48,
          "expected_move_pct": 2.51,
          "upper": 754.57,
          "lower": 717.61,
          "atm_iv": 12.6
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 79,
          "atm_strike": 735.0,
          "straddle": 40.92,
          "expected_move": 34.78,
          "expected_move_pct": 4.73,
          "upper": 770.87,
          "lower": 701.31,
          "atm_iv": 14.6
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 750.0,
          "oi": 357136,
          "vol": 11601
        },
        "put_wall": {
          "strike": 700.0,
          "oi": 136162,
          "vol": 3380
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
            "strike": 750.0,
            "net_gex": 2876772525,
            "call_oi": 357136,
            "put_oi": 27461
          },
          {
            "strike": 740.0,
            "net_gex": 2234218609,
            "call_oi": 124851,
            "put_oi": 40702
          },
          {
            "strike": 755.0,
            "net_gex": 1123221834,
            "call_oi": 194161,
            "put_oi": 10243
          },
          {
            "strike": 737.0,
            "net_gex": 1098633387,
            "call_oi": 61861,
            "put_oi": 27087
          },
          {
            "strike": 738.0,
            "net_gex": 1041009331,
            "call_oi": 40756,
            "put_oi": 17978
          },
          {
            "strike": 745.0,
            "net_gex": 1028594306,
            "call_oi": 123434,
            "put_oi": 32316
          }
        ]
      },
      "flagged_count": 2,
      "flagged_call_premium": 0,
      "flagged_put_premium": 2740500,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-02-05",
          "type": "put",
          "strike": 765.0,
          "volume": 504,
          "open_interest": 4,
          "ratio": 126.0,
          "price": 28.8,
          "premium": 1451520,
          "iv": 0.1035,
          "dte": 37
        },
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 737.0,
          "volume": 1302,
          "open_interest": 365,
          "ratio": 3.6,
          "price": 9.9,
          "premium": 1288980,
          "iv": 0.1248,
          "dte": 30
        }
      ]
    },
    "QQQ": {
      "price": 676.62,
      "price_change": 1.9,
      "price_change_pct": 0.28,
      "iv30": 18.1,
      "iv30_change": -0.27,
      "as_of": "2026-12-30 15:25:27",
      "contracts": 11634,
      "total_call_oi": 5639831,
      "total_put_oi": 6837478,
      "total_call_vol": 544260,
      "total_put_vol": 466250,
      "put_call_oi_ratio": 1.21,
      "put_call_vol_ratio": 0.86,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-04",
          "dte": 5,
          "atm_strike": 677.0,
          "straddle": 8.36,
          "expected_move": 7.11,
          "expected_move_pct": 1.05,
          "upper": 683.73,
          "lower": 669.51,
          "atm_iv": 12.9
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 30,
          "atm_strike": 677.0,
          "straddle": 28.78,
          "expected_move": 24.47,
          "expected_move_pct": 3.62,
          "upper": 701.09,
          "lower": 652.15,
          "atm_iv": 18.3
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 79,
          "atm_strike": 675.0,
          "straddle": 53.41,
          "expected_move": 45.39,
          "expected_move_pct": 6.71,
          "upper": 722.01,
          "lower": 631.23,
          "atm_iv": 21.0
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 700.0,
          "oi": 137338,
          "vol": 4235
        },
        "put_wall": {
          "strike": 600.0,
          "oi": 151273,
          "vol": 2614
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
            "strike": 680.0,
            "net_gex": 965927556,
            "call_oi": 132448,
            "put_oi": 59048
          },
          {
            "strike": 690.0,
            "net_gex": 467402316,
            "call_oi": 86298,
            "put_oi": 17289
          },
          {
            "strike": 685.0,
            "net_gex": 400355043,
            "call_oi": 62248,
            "put_oi": 14654
          },
          {
            "strike": 695.0,
            "net_gex": 345084320,
            "call_oi": 71734,
            "put_oi": 5185
          },
          {
            "strike": 700.0,
            "net_gex": 323079368,
            "call_oi": 137338,
            "put_oi": 38464
          },
          {
            "strike": 660.0,
            "net_gex": -317795272,
            "call_oi": 39830,
            "put_oi": 117390
          }
        ]
      },
      "flagged_count": 0,
      "flagged_call_premium": 0,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": []
    },
    "IWM": {
      "price": 265.04,
      "price_change": -1.54,
      "price_change_pct": -0.58,
      "iv30": 15.45,
      "iv30_change": 0.19,
      "as_of": "2026-12-30 15:26:32",
      "contracts": 6228,
      "total_call_oi": 2485737,
      "total_put_oi": 5482818,
      "total_call_vol": 101164,
      "total_put_vol": 200354,
      "put_call_oi_ratio": 2.21,
      "put_call_vol_ratio": 1.98,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-04",
          "dte": 5,
          "atm_strike": 265.0,
          "straddle": 2.79,
          "expected_move": 2.37,
          "expected_move_pct": 0.89,
          "upper": 267.41,
          "lower": 262.67,
          "atm_iv": 10.9
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 30,
          "atm_strike": 265.0,
          "straddle": 9.69,
          "expected_move": 8.23,
          "expected_move_pct": 3.11,
          "upper": 273.27,
          "lower": 256.81,
          "atm_iv": 15.7
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 79,
          "atm_strike": 265.0,
          "straddle": 17.5,
          "expected_move": 14.88,
          "expected_move_pct": 5.61,
          "upper": 279.92,
          "lower": 250.17,
          "atm_iv": 17.5
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 280.0,
          "oi": 75919,
          "vol": 288
        },
        "put_wall": {
          "strike": 255.0,
          "oi": 195400,
          "vol": 733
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
            "strike": 265.0,
            "net_gex": -425797765,
            "call_oi": 37817,
            "put_oi": 90822
          },
          {
            "strike": 260.0,
            "net_gex": -292460591,
            "call_oi": 17343,
            "put_oi": 141145
          },
          {
            "strike": 255.0,
            "net_gex": -262398736,
            "call_oi": 6092,
            "put_oi": 195400
          },
          {
            "strike": 262.0,
            "net_gex": -204160224,
            "call_oi": 2930,
            "put_oi": 57269
          },
          {
            "strike": 266.0,
            "net_gex": -146842878,
            "call_oi": 7218,
            "put_oi": 20249
          },
          {
            "strike": 250.0,
            "net_gex": -132844341,
            "call_oi": 6977,
            "put_oi": 178117
          }
        ]
      },
      "flagged_count": 2,
      "flagged_call_premium": 3128000,
      "flagged_put_premium": 2307000,
      "ok": true,
      "slug": "russell",
      "name": "Russell 2000 ETF",
      "min_premium": 500000,
      "flagged": [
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
          "volume": 1000,
          "open_interest": 56,
          "ratio": 17.9,
          "price": 23.07,
          "premium": 2307000,
          "iv": 0.2109,
          "dte": 534
        }
      ]
    },
    "GLD": {
      "price": 325.06,
      "price_change": 0.82,
      "price_change_pct": 0.25,
      "iv30": 24.88,
      "iv30_change": -0.08,
      "as_of": "2026-12-30 15:26:26",
      "contracts": 7446,
      "total_call_oi": 3052564,
      "total_put_oi": 1359208,
      "total_call_vol": 29792,
      "total_put_vol": 18288,
      "put_call_oi_ratio": 0.45,
      "put_call_vol_ratio": 0.61,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-04",
          "dte": 5,
          "atm_strike": 325.0,
          "straddle": 5.85,
          "expected_move": 4.97,
          "expected_move_pct": 1.53,
          "upper": 330.03,
          "lower": 320.09,
          "atm_iv": 18.7
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 30,
          "atm_strike": 325.0,
          "straddle": 18.7,
          "expected_move": 15.9,
          "expected_move_pct": 4.89,
          "upper": 340.95,
          "lower": 309.17,
          "atm_iv": 24.9
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 79,
          "atm_strike": 325.0,
          "straddle": 29.92,
          "expected_move": 25.44,
          "expected_move_pct": 7.83,
          "upper": 350.5,
          "lower": 299.62,
          "atm_iv": 24.6
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 490.0,
          "oi": 81344,
          "vol": 0
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 77335,
          "vol": 99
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
            "net_gex": -158973786,
            "call_oi": 11401,
            "put_oi": 77335
          },
          {
            "strike": 335.0,
            "net_gex": -151235832,
            "call_oi": 6962,
            "put_oi": 74976
          },
          {
            "strike": 320.0,
            "net_gex": -84278592,
            "call_oi": 6547,
            "put_oi": 39025
          },
          {
            "strike": 325.0,
            "net_gex": -58810577,
            "call_oi": 5548,
            "put_oi": 12793
          },
          {
            "strike": 326.0,
            "net_gex": -22821058,
            "call_oi": 948,
            "put_oi": 2959
          },
          {
            "strike": 323.0,
            "net_gex": -22007730,
            "call_oi": 428,
            "put_oi": 3553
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
      "price": 129.82,
      "price_change": -3.31,
      "price_change_pct": -2.49,
      "iv30": 33.02,
      "iv30_change": -0.23,
      "as_of": "2026-12-30 15:25:24",
      "contracts": 5556,
      "total_call_oi": 562591,
      "total_put_oi": 691543,
      "total_call_vol": 14975,
      "total_put_vol": 14779,
      "put_call_oi_ratio": 1.23,
      "put_call_vol_ratio": 0.99,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-06",
          "dte": 7,
          "atm_strike": 130.0,
          "straddle": 4.41,
          "expected_move": 3.75,
          "expected_move_pct": 2.89,
          "upper": 133.57,
          "lower": 126.07,
          "atm_iv": 30.1
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 30,
          "atm_strike": 130.0,
          "straddle": 9.9,
          "expected_move": 8.42,
          "expected_move_pct": 6.48,
          "upper": 138.23,
          "lower": 121.4,
          "atm_iv": 33.1
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 79,
          "atm_strike": 130.0,
          "straddle": 17.5,
          "expected_move": 14.88,
          "expected_move_pct": 11.46,
          "upper": 144.69,
          "lower": 114.94,
          "atm_iv": 36.3
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 144.0,
          "oi": 20032,
          "vol": 120
        },
        "put_wall": {
          "strike": 120.0,
          "oi": 18526,
          "vol": 114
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
            "net_gex": -7627771,
            "call_oi": 1787,
            "put_oi": 6951
          },
          {
            "strike": 144.0,
            "net_gex": 5838946,
            "call_oi": 20032,
            "put_oi": 299
          },
          {
            "strike": 125.0,
            "net_gex": -5672265,
            "call_oi": 4180,
            "put_oi": 12820
          },
          {
            "strike": 128.0,
            "net_gex": -5247540,
            "call_oi": 564,
            "put_oi": 6735
          },
          {
            "strike": 124.0,
            "net_gex": -5224923,
            "call_oi": 284,
            "put_oi": 10409
          },
          {
            "strike": 120.0,
            "net_gex": -5169808,
            "call_oi": 3613,
            "put_oi": 18526
          }
        ]
      },
      "flagged_count": 2,
      "flagged_call_premium": 492366,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "oil",
      "name": "WTI Crude Oil ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 132.0,
          "volume": 1802,
          "open_interest": 35,
          "ratio": 51.5,
          "price": 1.89,
          "premium": 340578,
          "iv": 0.3205,
          "dte": 9
        },
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 136.0,
          "volume": 1807,
          "open_interest": 127,
          "ratio": 14.2,
          "price": 0.84,
          "premium": 151788,
          "iv": 0.3315,
          "dte": 9
        }
      ]
    },
    "SLV": {
      "price": 37.105,
      "price_change": 0.03,
      "price_change_pct": 0.07,
      "iv30": 43.73,
      "iv30_change": -0.89,
      "as_of": "2026-12-30 15:26:24",
      "contracts": 4704,
      "total_call_oi": 4063555,
      "total_put_oi": 1378568,
      "total_call_vol": 20411,
      "total_put_vol": 8635,
      "put_call_oi_ratio": 0.34,
      "put_call_vol_ratio": 0.42,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-04",
          "dte": 5,
          "atm_strike": 37.0,
          "straddle": 1.15,
          "expected_move": 0.98,
          "expected_move_pct": 2.63,
          "upper": 38.08,
          "lower": 36.13,
          "atm_iv": 32.3
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 30,
          "atm_strike": 37.0,
          "straddle": 3.74,
          "expected_move": 3.18,
          "expected_move_pct": 8.57,
          "upper": 40.28,
          "lower": 33.93,
          "atm_iv": 43.9
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 79,
          "atm_strike": 37.0,
          "straddle": 5.96,
          "expected_move": 5.06,
          "expected_move_pct": 13.64,
          "upper": 42.17,
          "lower": 32.04,
          "atm_iv": 43.3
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
          "strike": 30.0,
          "oi": 38136,
          "vol": 11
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
            "net_gex": -5143331,
            "call_oi": 1242,
            "put_oi": 28406
          },
          {
            "strike": 37.0,
            "net_gex": -4260892,
            "call_oi": 14944,
            "put_oi": 16859
          },
          {
            "strike": 40.0,
            "net_gex": 4080901,
            "call_oi": 74774,
            "put_oi": 36587
          },
          {
            "strike": 43.5,
            "net_gex": 3069486,
            "call_oi": 63417,
            "put_oi": 2002
          },
          {
            "strike": 36.0,
            "net_gex": -2374661,
            "call_oi": 3549,
            "put_oi": 16320
          },
          {
            "strike": 43.0,
            "net_gex": 1507237,
            "call_oi": 40815,
            "put_oi": 2693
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
