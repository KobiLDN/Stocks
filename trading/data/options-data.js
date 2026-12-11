window.OPTIONS_DATA = {
  "generated": "2026-12-11T11:01:58Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 704.06,
      "price_change": 0.56,
      "price_change_pct": 0.08,
      "iv30": 21.68,
      "iv30_change": 0.05,
      "as_of": "2026-12-11 11:01:12",
      "contracts": 13660,
      "total_call_oi": 7187467,
      "total_put_oi": 10256675,
      "total_call_vol": 2526637,
      "total_put_vol": 3021992,
      "put_call_oi_ratio": 1.43,
      "put_call_vol_ratio": 1.2,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-16",
          "dte": 5,
          "atm_strike": 704.0,
          "straddle": 18.04,
          "expected_move": 15.33,
          "expected_move_pct": 2.18,
          "upper": 719.39,
          "lower": 688.73,
          "atm_iv": 25.0
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 28,
          "atm_strike": 704.0,
          "straddle": 34.38,
          "expected_move": 29.22,
          "expected_move_pct": 4.15,
          "upper": 733.28,
          "lower": 674.84,
          "atm_iv": 21.6
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 77,
          "atm_strike": 704.0,
          "straddle": 54.05,
          "expected_move": 45.95,
          "expected_move_pct": 6.53,
          "upper": 750.01,
          "lower": 658.11,
          "atm_iv": 20.7
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 750.0,
          "oi": 197143,
          "vol": 77553
        },
        "put_wall": {
          "strike": 700.0,
          "oi": 206093,
          "vol": 242000
        },
        "max_pain": 723.0,
        "top_call_oi": [
          {
            "strike": 750.0,
            "oi": 197143
          },
          {
            "strike": 775.0,
            "oi": 186416
          },
          {
            "strike": 800.0,
            "oi": 129626
          },
          {
            "strike": 730.0,
            "oi": 101337
          },
          {
            "strike": 770.0,
            "oi": 98313
          }
        ],
        "top_put_oi": [
          {
            "strike": 700.0,
            "oi": 206093
          },
          {
            "strike": 680.0,
            "oi": 197003
          },
          {
            "strike": 650.0,
            "oi": 166362
          },
          {
            "strike": 690.0,
            "oi": 140841
          },
          {
            "strike": 660.0,
            "oi": 138450
          }
        ],
        "gamma_walls": [
          {
            "strike": 700.0,
            "net_gex": -1253455754,
            "call_oi": 28745,
            "put_oi": 206093
          },
          {
            "strike": 680.0,
            "net_gex": -766519751,
            "call_oi": 15820,
            "put_oi": 197003
          },
          {
            "strike": 690.0,
            "net_gex": -742494735,
            "call_oi": 10069,
            "put_oi": 140841
          },
          {
            "strike": 695.0,
            "net_gex": -653966495,
            "call_oi": 8978,
            "put_oi": 116437
          },
          {
            "strike": 685.0,
            "net_gex": -616054776,
            "call_oi": 7858,
            "put_oi": 130974
          },
          {
            "strike": 710.0,
            "net_gex": -447511754,
            "call_oi": 47934,
            "put_oi": 119362
          }
        ]
      },
      "flagged_count": 4,
      "flagged_call_premium": 0,
      "flagged_put_premium": 23908922,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2026-12-31",
          "type": "put",
          "strike": 701.0,
          "volume": 5673,
          "open_interest": 1472,
          "ratio": 3.9,
          "price": 14.22,
          "premium": 8067006,
          "iv": 0.2272,
          "dte": 20
        },
        {
          "expiry": "2027-05-28",
          "type": "put",
          "strike": 680.0,
          "volume": 2402,
          "open_interest": 788,
          "ratio": 3.0,
          "price": 27.23,
          "premium": 6540646,
          "iv": 0.2221,
          "dte": 168
        },
        {
          "expiry": "2026-12-31",
          "type": "put",
          "strike": 717.0,
          "volume": 2362,
          "open_interest": 720,
          "ratio": 3.3,
          "price": 22.39,
          "premium": 5288518,
          "iv": 0.2013,
          "dte": 20
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 680.0,
          "volume": 4078,
          "open_interest": 1186,
          "ratio": 3.4,
          "price": 9.84,
          "premium": 4012752,
          "iv": 0.2503,
          "dte": 28
        }
      ]
    },
    "QQQ": {
      "price": 634.09,
      "price_change": 1.54,
      "price_change_pct": 0.24,
      "iv30": 30.73,
      "iv30_change": 0.08,
      "as_of": "2026-12-11 11:01:12",
      "contracts": 12708,
      "total_call_oi": 7132921,
      "total_put_oi": 7980793,
      "total_call_vol": 1477917,
      "total_put_vol": 1642250,
      "put_call_oi_ratio": 1.12,
      "put_call_vol_ratio": 1.11,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-16",
          "dte": 5,
          "atm_strike": 634.0,
          "straddle": 22.88,
          "expected_move": 19.45,
          "expected_move_pct": 3.07,
          "upper": 653.54,
          "lower": 614.64,
          "atm_iv": 35.2
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 28,
          "atm_strike": 634.0,
          "straddle": 43.72,
          "expected_move": 37.16,
          "expected_move_pct": 5.86,
          "upper": 671.25,
          "lower": 596.93,
          "atm_iv": 30.6
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 77,
          "atm_strike": 634.0,
          "straddle": 67.77,
          "expected_move": 57.6,
          "expected_move_pct": 9.08,
          "upper": 691.69,
          "lower": 576.49,
          "atm_iv": 28.9
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 680.0,
          "oi": 209911,
          "vol": 60219
        },
        "put_wall": {
          "strike": 550.0,
          "oi": 180758,
          "vol": 34608
        },
        "max_pain": 660.0,
        "top_call_oi": [
          {
            "strike": 680.0,
            "oi": 209911
          },
          {
            "strike": 700.0,
            "oi": 208949
          },
          {
            "strike": 715.0,
            "oi": 144883
          },
          {
            "strike": 720.0,
            "oi": 138559
          },
          {
            "strike": 800.0,
            "oi": 136302
          }
        ],
        "top_put_oi": [
          {
            "strike": 550.0,
            "oi": 180758
          },
          {
            "strike": 600.0,
            "oi": 176061
          },
          {
            "strike": 620.0,
            "oi": 175794
          },
          {
            "strike": 640.0,
            "oi": 164074
          },
          {
            "strike": 610.0,
            "oi": 151948
          }
        ],
        "gamma_walls": [
          {
            "strike": 640.0,
            "net_gex": -743112162,
            "call_oi": 33408,
            "put_oi": 164074
          },
          {
            "strike": 620.0,
            "net_gex": -673125826,
            "call_oi": 15883,
            "put_oi": 175794
          },
          {
            "strike": 630.0,
            "net_gex": -500817707,
            "call_oi": 20527,
            "put_oi": 135374
          },
          {
            "strike": 635.0,
            "net_gex": -495198174,
            "call_oi": 15547,
            "put_oi": 115964
          },
          {
            "strike": 625.0,
            "net_gex": -416079417,
            "call_oi": 9001,
            "put_oi": 119294
          },
          {
            "strike": 610.0,
            "net_gex": -412031094,
            "call_oi": 16498,
            "put_oi": 151948
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 0,
      "flagged_put_premium": 1433276,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2026-12-23",
          "type": "put",
          "strike": 655.0,
          "volume": 559,
          "open_interest": 69,
          "ratio": 8.1,
          "price": 25.64,
          "premium": 1433276,
          "iv": 0.3006,
          "dte": 12
        }
      ]
    },
    "IWM": {
      "price": 264.06,
      "price_change": -0.07,
      "price_change_pct": -0.03,
      "iv30": 23.2,
      "iv30_change": 0.03,
      "as_of": "2026-12-11 11:01:14",
      "contracts": 6438,
      "total_call_oi": 3377775,
      "total_put_oi": 7411897,
      "total_call_vol": 390771,
      "total_put_vol": 1112157,
      "put_call_oi_ratio": 2.19,
      "put_call_vol_ratio": 2.85,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-16",
          "dte": 5,
          "atm_strike": 264.0,
          "straddle": 7.01,
          "expected_move": 5.96,
          "expected_move_pct": 2.26,
          "upper": 270.02,
          "lower": 258.1,
          "atm_iv": 24.6
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 28,
          "atm_strike": 264.0,
          "straddle": 13.71,
          "expected_move": 11.65,
          "expected_move_pct": 4.41,
          "upper": 275.71,
          "lower": 252.41,
          "atm_iv": 23.2
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 70,
          "atm_strike": 265.0,
          "straddle": 20.75,
          "expected_move": 17.63,
          "expected_move_pct": 6.68,
          "upper": 281.69,
          "lower": 246.43,
          "atm_iv": 22.2
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 300.0,
          "oi": 133140,
          "vol": 1121
        },
        "put_wall": {
          "strike": 250.0,
          "oi": 280210,
          "vol": 48533
        },
        "max_pain": 275.0,
        "top_call_oi": [
          {
            "strike": 300.0,
            "oi": 133140
          },
          {
            "strike": 290.0,
            "oi": 128807
          },
          {
            "strike": 280.0,
            "oi": 118249
          },
          {
            "strike": 295.0,
            "oi": 112993
          },
          {
            "strike": 275.0,
            "oi": 97726
          }
        ],
        "top_put_oi": [
          {
            "strike": 250.0,
            "oi": 280210
          },
          {
            "strike": 260.0,
            "oi": 276816
          },
          {
            "strike": 240.0,
            "oi": 210894
          },
          {
            "strike": 255.0,
            "oi": 195471
          },
          {
            "strike": 290.0,
            "oi": 164614
          }
        ],
        "gamma_walls": [
          {
            "strike": 260.0,
            "net_gex": -514156620,
            "call_oi": 31326,
            "put_oi": 276816
          },
          {
            "strike": 250.0,
            "net_gex": -279917254,
            "call_oi": 22253,
            "put_oi": 280210
          },
          {
            "strike": 255.0,
            "net_gex": -274869687,
            "call_oi": 8677,
            "put_oi": 195471
          },
          {
            "strike": 262.0,
            "net_gex": -269347708,
            "call_oi": 1857,
            "put_oi": 87203
          },
          {
            "strike": 265.0,
            "net_gex": -231588180,
            "call_oi": 47290,
            "put_oi": 149712
          },
          {
            "strike": 270.0,
            "net_gex": -203145108,
            "call_oi": 55720,
            "put_oi": 158613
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
      "price": 341.82,
      "price_change": 3.76,
      "price_change_pct": 1.11,
      "iv30": 27.86,
      "iv30_change": 0.01,
      "as_of": "2026-12-11 11:01:21",
      "contracts": 8270,
      "total_call_oi": 3676195,
      "total_put_oi": 1534935,
      "total_call_vol": 145245,
      "total_put_vol": 135270,
      "put_call_oi_ratio": 0.42,
      "put_call_vol_ratio": 0.93,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-16",
          "dte": 5,
          "atm_strike": 342.0,
          "straddle": 10.6,
          "expected_move": 9.01,
          "expected_move_pct": 2.64,
          "upper": 350.83,
          "lower": 332.81,
          "atm_iv": 29.2
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 28,
          "atm_strike": 342.0,
          "straddle": 21.45,
          "expected_move": 18.23,
          "expected_move_pct": 5.33,
          "upper": 360.05,
          "lower": 323.59,
          "atm_iv": 27.8
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 70,
          "atm_strike": 340.0,
          "straddle": 32.23,
          "expected_move": 27.39,
          "expected_move_pct": 8.01,
          "upper": 369.21,
          "lower": 314.43,
          "atm_iv": 26.9
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 450.0,
          "oi": 154096,
          "vol": 658
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 89168,
          "vol": 5258
        },
        "max_pain": 350.0,
        "top_call_oi": [
          {
            "strike": 450.0,
            "oi": 154096
          },
          {
            "strike": 490.0,
            "oi": 139083
          },
          {
            "strike": 485.0,
            "oi": 115558
          },
          {
            "strike": 495.0,
            "oi": 83707
          },
          {
            "strike": 400.0,
            "oi": 80273
          }
        ],
        "top_put_oi": [
          {
            "strike": 330.0,
            "oi": 89168
          },
          {
            "strike": 335.0,
            "oi": 82732
          },
          {
            "strike": 350.0,
            "oi": 61827
          },
          {
            "strike": 355.0,
            "oi": 40567
          },
          {
            "strike": 320.0,
            "oi": 40555
          }
        ],
        "gamma_walls": [
          {
            "strike": 330.0,
            "net_gex": -132241912,
            "call_oi": 8412,
            "put_oi": 89168
          },
          {
            "strike": 335.0,
            "net_gex": -131539873,
            "call_oi": 6242,
            "put_oi": 82732
          },
          {
            "strike": 320.0,
            "net_gex": -41989399,
            "call_oi": 6401,
            "put_oi": 40555
          },
          {
            "strike": 340.0,
            "net_gex": -38530955,
            "call_oi": 13299,
            "put_oi": 25367
          },
          {
            "strike": 353.0,
            "net_gex": 31981110,
            "call_oi": 21818,
            "put_oi": 967
          },
          {
            "strike": 355.0,
            "net_gex": -31483602,
            "call_oi": 19867,
            "put_oi": 40567
          }
        ]
      },
      "flagged_count": 5,
      "flagged_call_premium": 0,
      "flagged_put_premium": 234979236,
      "ok": true,
      "slug": "xauusd",
      "name": "Gold ETF",
      "min_premium": 250000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 425.0,
          "volume": 18149,
          "open_interest": 3686,
          "ratio": 4.9,
          "price": 86.7,
          "premium": 157351830,
          "iv": 0.0,
          "dte": 35
        },
        {
          "expiry": "2026-12-31",
          "type": "put",
          "strike": 400.0,
          "volume": 7284,
          "open_interest": 1522,
          "ratio": 4.8,
          "price": 60.84,
          "premium": 44315856,
          "iv": 0.0,
          "dte": 20
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 475.0,
          "volume": 1285,
          "open_interest": 250,
          "ratio": 5.1,
          "price": 137.55,
          "premium": 17675175,
          "iv": 0.0,
          "dte": 35
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 420.0,
          "volume": 1025,
          "open_interest": 190,
          "ratio": 5.4,
          "price": 82.35,
          "premium": 8440875,
          "iv": 0.0,
          "dte": 35
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 430.0,
          "volume": 780,
          "open_interest": 120,
          "ratio": 6.5,
          "price": 92.25,
          "premium": 7195500,
          "iv": 0.0,
          "dte": 35
        }
      ]
    },
    "USO": {
      "price": 135.44,
      "price_change": -0.89,
      "price_change_pct": -0.65,
      "iv30": 32.66,
      "iv30_change": -0.68,
      "as_of": "2026-12-11 01:04:55",
      "contracts": 5616,
      "total_call_oi": 631488,
      "total_put_oi": 757062,
      "total_call_vol": 46085,
      "total_put_vol": 22514,
      "put_call_oi_ratio": 1.2,
      "put_call_vol_ratio": 0.49,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-16",
          "dte": 5,
          "atm_strike": 135.0,
          "straddle": 4.59,
          "expected_move": 3.91,
          "expected_move_pct": 2.88,
          "upper": 139.35,
          "lower": 131.53,
          "atm_iv": 32.1
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 28,
          "atm_strike": 135.5,
          "straddle": 10.05,
          "expected_move": 8.54,
          "expected_move_pct": 6.31,
          "upper": 143.98,
          "lower": 126.9,
          "atm_iv": 32.7
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 70,
          "atm_strike": 135.0,
          "straddle": 17.1,
          "expected_move": 14.54,
          "expected_move_pct": 10.73,
          "upper": 149.97,
          "lower": 120.91,
          "atm_iv": 35.7
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 145.0,
          "oi": 24727,
          "vol": 1041
        },
        "put_wall": {
          "strike": 100.0,
          "oi": 25671,
          "vol": 60
        },
        "max_pain": 135.0,
        "top_call_oi": [
          {
            "strike": 145.0,
            "oi": 24727
          },
          {
            "strike": 200.0,
            "oi": 19245
          },
          {
            "strike": 170.0,
            "oi": 18648
          },
          {
            "strike": 185.0,
            "oi": 17841
          },
          {
            "strike": 160.0,
            "oi": 16362
          }
        ],
        "top_put_oi": [
          {
            "strike": 100.0,
            "oi": 25671
          },
          {
            "strike": 80.0,
            "oi": 23791
          },
          {
            "strike": 130.0,
            "oi": 23631
          },
          {
            "strike": 120.0,
            "oi": 16043
          },
          {
            "strike": 90.0,
            "oi": 12539
          }
        ],
        "gamma_walls": [
          {
            "strike": 130.0,
            "net_gex": -9550035,
            "call_oi": 4014,
            "put_oi": 23631
          },
          {
            "strike": 145.0,
            "net_gex": 9199054,
            "call_oi": 24727,
            "put_oi": 3021
          },
          {
            "strike": 135.0,
            "net_gex": -4726420,
            "call_oi": 4546,
            "put_oi": 8313
          },
          {
            "strike": 138.0,
            "net_gex": 4365331,
            "call_oi": 3521,
            "put_oi": 1689
          },
          {
            "strike": 144.0,
            "net_gex": 4167480,
            "call_oi": 10239,
            "put_oi": 693
          },
          {
            "strike": 148.0,
            "net_gex": 4115159,
            "call_oi": 14154,
            "put_oi": 793
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 451000,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "oil",
      "name": "WTI Crude Oil ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2026-12-24",
          "type": "call",
          "strike": 135.0,
          "volume": 1000,
          "open_interest": 60,
          "ratio": 16.7,
          "price": 4.51,
          "premium": 451000,
          "iv": 0.3231,
          "dte": 13
        }
      ]
    },
    "SLV": {
      "price": 39.74,
      "price_change": 0.43,
      "price_change_pct": 1.1,
      "iv30": 51.52,
      "iv30_change": 0.09,
      "as_of": "2026-12-11 11:01:22",
      "contracts": 5008,
      "total_call_oi": 4389928,
      "total_put_oi": 1611475,
      "total_call_vol": 242543,
      "total_put_vol": 142436,
      "put_call_oi_ratio": 0.37,
      "put_call_vol_ratio": 0.59,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-16",
          "dte": 5,
          "atm_strike": 39.5,
          "straddle": 2.33,
          "expected_move": 1.98,
          "expected_move_pct": 4.99,
          "upper": 41.72,
          "lower": 37.76,
          "atm_iv": 57.8
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 28,
          "atm_strike": 39.5,
          "straddle": 4.55,
          "expected_move": 3.87,
          "expected_move_pct": 9.73,
          "upper": 43.61,
          "lower": 35.87,
          "atm_iv": 51.3
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 70,
          "atm_strike": 40.0,
          "straddle": 6.85,
          "expected_move": 5.82,
          "expected_move_pct": 14.65,
          "upper": 45.56,
          "lower": 33.92,
          "atm_iv": 49.2
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 60.0,
          "oi": 123226,
          "vol": 2070
        },
        "put_wall": {
          "strike": 35.0,
          "oi": 68961,
          "vol": 5184
        },
        "max_pain": 43.0,
        "top_call_oi": [
          {
            "strike": 60.0,
            "oi": 123226
          },
          {
            "strike": 100.0,
            "oi": 115316
          },
          {
            "strike": 210.0,
            "oi": 106272
          },
          {
            "strike": 55.0,
            "oi": 103061
          },
          {
            "strike": 50.0,
            "oi": 94917
          }
        ],
        "top_put_oi": [
          {
            "strike": 35.0,
            "oi": 68961
          },
          {
            "strike": 30.0,
            "oi": 60097
          },
          {
            "strike": 45.0,
            "oi": 54384
          },
          {
            "strike": 40.0,
            "oi": 45785
          },
          {
            "strike": 50.0,
            "oi": 42398
          }
        ],
        "gamma_walls": [
          {
            "strike": 43.5,
            "net_gex": 3479953,
            "call_oi": 43553,
            "put_oi": 2391
          },
          {
            "strike": 35.0,
            "net_gex": -3056628,
            "call_oi": 25722,
            "put_oi": 68961
          },
          {
            "strike": 36.5,
            "net_gex": -2697504,
            "call_oi": 436,
            "put_oi": 30649
          },
          {
            "strike": 41.0,
            "net_gex": 2466599,
            "call_oi": 25246,
            "put_oi": 13123
          },
          {
            "strike": 43.0,
            "net_gex": 2406561,
            "call_oi": 44761,
            "put_oi": 15855
          },
          {
            "strike": 39.0,
            "net_gex": -2180148,
            "call_oi": 10195,
            "put_oi": 21364
          }
        ]
      },
      "flagged_count": 2,
      "flagged_call_premium": 0,
      "flagged_put_premium": 34528430,
      "ok": true,
      "slug": "xagusd",
      "name": "Silver ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 70.0,
          "volume": 10077,
          "open_interest": 3358,
          "ratio": 3.0,
          "price": 30.7,
          "premium": 30936390,
          "iv": 1.024,
          "dte": 35
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 75.0,
          "volume": 1009,
          "open_interest": 335,
          "ratio": 3.0,
          "price": 35.6,
          "premium": 3592040,
          "iv": 0.0,
          "dte": 35
        }
      ]
    }
  }
};
