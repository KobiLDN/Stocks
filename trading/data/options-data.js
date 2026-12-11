window.OPTIONS_DATA = {
  "generated": "2026-12-11T06:44:06Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 702.22,
      "price_change": -21.25,
      "price_change_pct": -2.93,
      "iv30": 21.62,
      "iv30_change": 0.0,
      "as_of": "2026-12-11 01:05:02",
      "contracts": 13472,
      "total_call_oi": 6666969,
      "total_put_oi": 9891307,
      "total_call_vol": 2526637,
      "total_put_vol": 3021992,
      "put_call_oi_ratio": 1.48,
      "put_call_vol_ratio": 1.2,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-16",
          "dte": 5,
          "atm_strike": 702.0,
          "straddle": 18.43,
          "expected_move": 15.67,
          "expected_move_pct": 2.23,
          "upper": 717.89,
          "lower": 686.55,
          "atm_iv": 25.5
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 28,
          "atm_strike": 702.0,
          "straddle": 34.77,
          "expected_move": 29.56,
          "expected_move_pct": 4.21,
          "upper": 731.78,
          "lower": 672.66,
          "atm_iv": 21.9
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 77,
          "atm_strike": 702.0,
          "straddle": 54.58,
          "expected_move": 46.39,
          "expected_move_pct": 6.61,
          "upper": 748.61,
          "lower": 655.83,
          "atm_iv": 20.9
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 750.0,
          "oi": 207335,
          "vol": 77553
        },
        "put_wall": {
          "strike": 700.0,
          "oi": 215228,
          "vol": 242000
        },
        "max_pain": 730.0,
        "top_call_oi": [
          {
            "strike": 750.0,
            "oi": 207335
          },
          {
            "strike": 775.0,
            "oi": 202146
          },
          {
            "strike": 800.0,
            "oi": 127676
          },
          {
            "strike": 770.0,
            "oi": 93957
          },
          {
            "strike": 780.0,
            "oi": 89872
          }
        ],
        "top_put_oi": [
          {
            "strike": 700.0,
            "oi": 215228
          },
          {
            "strike": 680.0,
            "oi": 166432
          },
          {
            "strike": 650.0,
            "oi": 158891
          },
          {
            "strike": 480.0,
            "oi": 127564
          },
          {
            "strike": 550.0,
            "oi": 123193
          }
        ],
        "gamma_walls": [
          {
            "strike": 700.0,
            "net_gex": -1354975754,
            "call_oi": 26754,
            "put_oi": 215228
          },
          {
            "strike": 710.0,
            "net_gex": -775819501,
            "call_oi": 23601,
            "put_oi": 123164
          },
          {
            "strike": 680.0,
            "net_gex": -637792064,
            "call_oi": 15370,
            "put_oi": 166432
          },
          {
            "strike": 705.0,
            "net_gex": -612794740,
            "call_oi": 17131,
            "put_oi": 85404
          },
          {
            "strike": 690.0,
            "net_gex": -583217728,
            "call_oi": 9627,
            "put_oi": 115677
          },
          {
            "strike": 685.0,
            "net_gex": -568792153,
            "call_oi": 7744,
            "put_oi": 120655
          }
        ]
      },
      "flagged_count": 45,
      "flagged_call_premium": 23382839,
      "flagged_put_premium": 227991904,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2026-12-31",
          "type": "put",
          "strike": 686.0,
          "volume": 18452,
          "open_interest": 3937,
          "ratio": 4.7,
          "price": 9.53,
          "premium": 17584756,
          "iv": 0.25,
          "dte": 20
        },
        {
          "expiry": "2027-02-26",
          "type": "put",
          "strike": 690.0,
          "volume": 8856,
          "open_interest": 736,
          "ratio": 12.0,
          "price": 19.52,
          "premium": 17286912,
          "iv": 0.2198,
          "dte": 77
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 585.0,
          "volume": 63835,
          "open_interest": 6838,
          "ratio": 9.3,
          "price": 2.01,
          "premium": 12830835,
          "iv": 0.383,
          "dte": 35
        },
        {
          "expiry": "2027-01-22",
          "type": "put",
          "strike": 685.0,
          "volume": 9389,
          "open_interest": 660,
          "ratio": 14.2,
          "price": 13.48,
          "premium": 12656372,
          "iv": 0.2336,
          "dte": 42
        },
        {
          "expiry": "2026-12-31",
          "type": "put",
          "strike": 698.0,
          "volume": 8601,
          "open_interest": 1912,
          "ratio": 4.5,
          "price": 13.21,
          "premium": 11361921,
          "iv": 0.2319,
          "dte": 20
        },
        {
          "expiry": "2027-04-16",
          "type": "put",
          "strike": 640.0,
          "volume": 7501,
          "open_interest": 93,
          "ratio": 80.7,
          "price": 14.38,
          "premium": 10786438,
          "iv": 0.2557,
          "dte": 126
        },
        {
          "expiry": "2026-12-31",
          "type": "put",
          "strike": 682.0,
          "volume": 12037,
          "open_interest": 1164,
          "ratio": 10.3,
          "price": 8.7,
          "premium": 10472190,
          "iv": 0.256,
          "dte": 20
        },
        {
          "expiry": "2026-12-24",
          "type": "put",
          "strike": 680.0,
          "volume": 14118,
          "open_interest": 1820,
          "ratio": 7.8,
          "price": 6.28,
          "premium": 8866104,
          "iv": 0.2749,
          "dte": 13
        },
        {
          "expiry": "2027-05-28",
          "type": "put",
          "strike": 700.0,
          "volume": 2578,
          "open_interest": 667,
          "ratio": 3.9,
          "price": 33.02,
          "premium": 8512556,
          "iv": 0.2088,
          "dte": 168
        },
        {
          "expiry": "2026-12-31",
          "type": "put",
          "strike": 684.0,
          "volume": 9327,
          "open_interest": 1009,
          "ratio": 9.2,
          "price": 9.0,
          "premium": 8394300,
          "iv": 0.253,
          "dte": 20
        }
      ]
    },
    "QQQ": {
      "price": 629.3119,
      "price_change": -21.09,
      "price_change_pct": -3.23,
      "iv30": 30.64,
      "iv30_change": 0.0,
      "as_of": "2026-12-11 01:04:59",
      "contracts": 12520,
      "total_call_oi": 6923251,
      "total_put_oi": 7895228,
      "total_call_vol": 1477917,
      "total_put_vol": 1642250,
      "put_call_oi_ratio": 1.14,
      "put_call_vol_ratio": 1.11,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-16",
          "dte": 5,
          "atm_strike": 629.0,
          "straddle": 23.51,
          "expected_move": 19.98,
          "expected_move_pct": 3.17,
          "upper": 649.29,
          "lower": 609.33,
          "atm_iv": 36.1
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 28,
          "atm_strike": 629.0,
          "straddle": 44.51,
          "expected_move": 37.83,
          "expected_move_pct": 6.01,
          "upper": 667.15,
          "lower": 591.48,
          "atm_iv": 31.2
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 77,
          "atm_strike": 629.0,
          "straddle": 68.64,
          "expected_move": 58.35,
          "expected_move_pct": 9.27,
          "upper": 687.66,
          "lower": 570.96,
          "atm_iv": 29.3
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 700.0,
          "oi": 216602,
          "vol": 63693
        },
        "put_wall": {
          "strike": 640.0,
          "oi": 175955,
          "vol": 92167
        },
        "max_pain": 668.0,
        "top_call_oi": [
          {
            "strike": 700.0,
            "oi": 216602
          },
          {
            "strike": 680.0,
            "oi": 202313
          },
          {
            "strike": 715.0,
            "oi": 155014
          },
          {
            "strike": 720.0,
            "oi": 137768
          },
          {
            "strike": 800.0,
            "oi": 135703
          }
        ],
        "top_put_oi": [
          {
            "strike": 640.0,
            "oi": 175955
          },
          {
            "strike": 600.0,
            "oi": 171031
          },
          {
            "strike": 550.0,
            "oi": 170694
          },
          {
            "strike": 620.0,
            "oi": 168042
          },
          {
            "strike": 650.0,
            "oi": 156972
          }
        ],
        "gamma_walls": [
          {
            "strike": 640.0,
            "net_gex": -887870203,
            "call_oi": 23857,
            "put_oi": 175955
          },
          {
            "strike": 620.0,
            "net_gex": -636658452,
            "call_oi": 15722,
            "put_oi": 168042
          },
          {
            "strike": 635.0,
            "net_gex": -548287940,
            "call_oi": 10712,
            "put_oi": 119063
          },
          {
            "strike": 630.0,
            "net_gex": -478909966,
            "call_oi": 19231,
            "put_oi": 130715
          },
          {
            "strike": 610.0,
            "net_gex": -402286678,
            "call_oi": 16552,
            "put_oi": 151381
          },
          {
            "strike": 625.0,
            "net_gex": -383960664,
            "call_oi": 8763,
            "put_oi": 114884
          }
        ]
      },
      "flagged_count": 15,
      "flagged_call_premium": 24791247,
      "flagged_put_premium": 44274532,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2028-03-17",
          "type": "put",
          "strike": 570.0,
          "volume": 5001,
          "open_interest": 178,
          "ratio": 28.1,
          "price": 37.7,
          "premium": 18853770,
          "iv": 0.2851,
          "dte": 462
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 620.0,
          "volume": 8932,
          "open_interest": 628,
          "ratio": 14.2,
          "price": 16.81,
          "premium": 15014692,
          "iv": 0.3242,
          "dte": 28
        },
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 650.0,
          "volume": 8967,
          "open_interest": 373,
          "ratio": 24.0,
          "price": 13.6,
          "premium": 12195120,
          "iv": 0.2867,
          "dte": 28
        },
        {
          "expiry": "2027-05-21",
          "type": "call",
          "strike": 635.0,
          "volume": 813,
          "open_interest": 26,
          "ratio": 31.3,
          "price": 50.69,
          "premium": 4121097,
          "iv": 0.2785,
          "dte": 161
        },
        {
          "expiry": "2027-05-21",
          "type": "put",
          "strike": 635.0,
          "volume": 824,
          "open_interest": 76,
          "ratio": 10.8,
          "price": 43.2,
          "premium": 3559680,
          "iv": 0.277,
          "dte": 161
        },
        {
          "expiry": "2027-09-17",
          "type": "call",
          "strike": 915.0,
          "volume": 10576,
          "open_interest": 468,
          "ratio": 22.6,
          "price": 2.3,
          "premium": 2432480,
          "iv": 0.2157,
          "dte": 280
        },
        {
          "expiry": "2027-05-21",
          "type": "call",
          "strike": 665.0,
          "volume": 552,
          "open_interest": 66,
          "ratio": 8.4,
          "price": 36.15,
          "premium": 1995480,
          "iv": 0.2623,
          "dte": 161
        },
        {
          "expiry": "2026-12-23",
          "type": "put",
          "strike": 645.0,
          "volume": 801,
          "open_interest": 99,
          "ratio": 8.1,
          "price": 20.73,
          "premium": 1660473,
          "iv": 0.3167,
          "dte": 12
        },
        {
          "expiry": "2026-12-23",
          "type": "put",
          "strike": 640.0,
          "volume": 795,
          "open_interest": 36,
          "ratio": 22.1,
          "price": 19.72,
          "premium": 1567740,
          "iv": 0.3244,
          "dte": 12
        },
        {
          "expiry": "2026-12-23",
          "type": "call",
          "strike": 640.0,
          "volume": 1241,
          "open_interest": 15,
          "ratio": 82.7,
          "price": 12.02,
          "premium": 1491682,
          "iv": 0.3251,
          "dte": 12
        }
      ]
    },
    "IWM": {
      "price": 263.7,
      "price_change": -8.31,
      "price_change_pct": -3.05,
      "iv30": 23.16,
      "iv30_change": 0.0,
      "as_of": "2026-12-11 01:05:04",
      "contracts": 5096,
      "total_call_oi": 3275499,
      "total_put_oi": 7343430,
      "total_call_vol": 390771,
      "total_put_vol": 1112157,
      "put_call_oi_ratio": 2.24,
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
          "upper": 269.66,
          "lower": 257.74,
          "atm_iv": 24.6
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 28,
          "atm_strike": 264.0,
          "straddle": 13.71,
          "expected_move": 11.65,
          "expected_move_pct": 4.42,
          "upper": 275.35,
          "lower": 252.05,
          "atm_iv": 23.2
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 70,
          "atm_strike": 265.0,
          "straddle": 20.75,
          "expected_move": 17.63,
          "expected_move_pct": 6.69,
          "upper": 281.33,
          "lower": 246.07,
          "atm_iv": 22.2
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 300.0,
          "oi": 132849,
          "vol": 1121
        },
        "put_wall": {
          "strike": 260.0,
          "oi": 261079,
          "vol": 177533
        },
        "max_pain": 275.0,
        "top_call_oi": [
          {
            "strike": 300.0,
            "oi": 132849
          },
          {
            "strike": 290.0,
            "oi": 128215
          },
          {
            "strike": 295.0,
            "oi": 111185
          },
          {
            "strike": 280.0,
            "oi": 110605
          },
          {
            "strike": 285.0,
            "oi": 98126
          }
        ],
        "top_put_oi": [
          {
            "strike": 260.0,
            "oi": 261079
          },
          {
            "strike": 250.0,
            "oi": 254703
          },
          {
            "strike": 240.0,
            "oi": 212781
          },
          {
            "strike": 255.0,
            "oi": 194994
          },
          {
            "strike": 270.0,
            "oi": 190494
          }
        ],
        "gamma_walls": [
          {
            "strike": 260.0,
            "net_gex": -489460815,
            "call_oi": 30998,
            "put_oi": 261079
          },
          {
            "strike": 270.0,
            "net_gex": -289651779,
            "call_oi": 49144,
            "put_oi": 190494
          },
          {
            "strike": 255.0,
            "net_gex": -274294582,
            "call_oi": 7960,
            "put_oi": 194994
          },
          {
            "strike": 265.0,
            "net_gex": -255400983,
            "call_oi": 41846,
            "put_oi": 154993
          },
          {
            "strike": 250.0,
            "net_gex": -252628696,
            "call_oi": 22230,
            "put_oi": 254703
          },
          {
            "strike": 262.0,
            "net_gex": -237255791,
            "call_oi": 1655,
            "put_oi": 81106
          }
        ]
      },
      "flagged_count": 9,
      "flagged_call_premium": 647759,
      "flagged_put_premium": 33758663,
      "ok": true,
      "slug": "russell",
      "name": "Russell 2000 ETF",
      "min_premium": 500000,
      "flagged": [
        {
          "expiry": "2026-12-31",
          "type": "put",
          "strike": 260.0,
          "volume": 38051,
          "open_interest": 10933,
          "ratio": 3.5,
          "price": 4.63,
          "premium": 17617613,
          "iv": 0.2481,
          "dte": 20
        },
        {
          "expiry": "2028-06-16",
          "type": "put",
          "strike": 290.0,
          "volume": 1411,
          "open_interest": 411,
          "ratio": 3.4,
          "price": 35.96,
          "premium": 5073956,
          "iv": 0.2182,
          "dte": 553
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 267.0,
          "volume": 5395,
          "open_interest": 498,
          "ratio": 10.8,
          "price": 8.4,
          "premium": 4531800,
          "iv": 0.2227,
          "dte": 28
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 257.0,
          "volume": 5021,
          "open_interest": 168,
          "ratio": 29.9,
          "price": 4.33,
          "premium": 2174093,
          "iv": 0.2521,
          "dte": 28
        },
        {
          "expiry": "2026-12-24",
          "type": "put",
          "strike": 263.0,
          "volume": 3856,
          "open_interest": 383,
          "ratio": 10.1,
          "price": 4.79,
          "premium": 1847024,
          "iv": 0.248,
          "dte": 13
        },
        {
          "expiry": "2026-12-24",
          "type": "put",
          "strike": 256.0,
          "volume": 4101,
          "open_interest": 509,
          "ratio": 8.1,
          "price": 2.37,
          "premium": 971937,
          "iv": 0.2763,
          "dte": 13
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 265.0,
          "volume": 1285,
          "open_interest": 281,
          "ratio": 4.6,
          "price": 7.14,
          "premium": 917490,
          "iv": 0.2284,
          "dte": 28
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 270.0,
          "volume": 2257,
          "open_interest": 744,
          "ratio": 3.0,
          "price": 2.87,
          "premium": 647759,
          "iv": 0.2164,
          "dte": 20
        },
        {
          "expiry": "2026-12-24",
          "type": "put",
          "strike": 251.0,
          "volume": 3570,
          "open_interest": 414,
          "ratio": 8.6,
          "price": 1.75,
          "premium": 624750,
          "iv": 0.2958,
          "dte": 13
        }
      ]
    },
    "GLD": {
      "price": 335.39,
      "price_change": -14.57,
      "price_change_pct": -4.13,
      "iv30": 27.84,
      "iv30_change": 0.0,
      "as_of": "2026-12-11 01:04:58",
      "contracts": 8016,
      "total_call_oi": 3641607,
      "total_put_oi": 1515270,
      "total_call_vol": 145245,
      "total_put_vol": 135270,
      "put_call_oi_ratio": 0.42,
      "put_call_vol_ratio": 0.93,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-16",
          "dte": 5,
          "atm_strike": 335.0,
          "straddle": 10.88,
          "expected_move": 9.24,
          "expected_move_pct": 2.76,
          "upper": 344.63,
          "lower": 326.15,
          "atm_iv": 30.6
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 28,
          "atm_strike": 335.0,
          "straddle": 21.8,
          "expected_move": 18.53,
          "expected_move_pct": 5.52,
          "upper": 353.92,
          "lower": 316.86,
          "atm_iv": 28.4
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 70,
          "atm_strike": 335.0,
          "straddle": 32.58,
          "expected_move": 27.69,
          "expected_move_pct": 8.26,
          "upper": 363.08,
          "lower": 307.7,
          "atm_iv": 27.2
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 450.0,
          "oi": 154388,
          "vol": 658
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 87867,
          "vol": 5258
        },
        "max_pain": 350.0,
        "top_call_oi": [
          {
            "strike": 450.0,
            "oi": 154388
          },
          {
            "strike": 490.0,
            "oi": 139079
          },
          {
            "strike": 485.0,
            "oi": 115555
          },
          {
            "strike": 495.0,
            "oi": 83697
          },
          {
            "strike": 400.0,
            "oi": 79983
          }
        ],
        "top_put_oi": [
          {
            "strike": 330.0,
            "oi": 87867
          },
          {
            "strike": 335.0,
            "oi": 79314
          },
          {
            "strike": 350.0,
            "oi": 62776
          },
          {
            "strike": 355.0,
            "oi": 40856
          },
          {
            "strike": 280.0,
            "oi": 39742
          }
        ],
        "gamma_walls": [
          {
            "strike": 330.0,
            "net_gex": -124094930,
            "call_oi": 8329,
            "put_oi": 87867
          },
          {
            "strike": 335.0,
            "net_gex": -113066151,
            "call_oi": 6234,
            "put_oi": 79314
          },
          {
            "strike": 340.0,
            "net_gex": -45691142,
            "call_oi": 12625,
            "put_oi": 25660
          },
          {
            "strike": 320.0,
            "net_gex": -39379561,
            "call_oi": 6383,
            "put_oi": 39500
          },
          {
            "strike": 355.0,
            "net_gex": -37604277,
            "call_oi": 15562,
            "put_oi": 40856
          },
          {
            "strike": 353.0,
            "net_gex": 28749906,
            "call_oi": 21522,
            "put_oi": 986
          }
        ]
      },
      "flagged_count": 7,
      "flagged_call_premium": 0,
      "flagged_put_premium": 238610051,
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
          "open_interest": 1523,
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
        },
        {
          "expiry": "2027-06-30",
          "type": "put",
          "strike": 342.0,
          "volume": 1101,
          "open_interest": 13,
          "ratio": 84.7,
          "price": 22.35,
          "premium": 2460735,
          "iv": 0.2614,
          "dte": 201
        },
        {
          "expiry": "2027-06-30",
          "type": "put",
          "strike": 335.0,
          "volume": 568,
          "open_interest": 54,
          "ratio": 10.5,
          "price": 20.6,
          "premium": 1170080,
          "iv": 0.2623,
          "dte": 201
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
      "price": 38.7037,
      "price_change": -3.24,
      "price_change_pct": -7.62,
      "iv30": 51.43,
      "iv30_change": 0.53,
      "as_of": "2026-12-11 01:04:52",
      "contracts": 4916,
      "total_call_oi": 4332408,
      "total_put_oi": 1601574,
      "total_call_vol": 242543,
      "total_put_vol": 142436,
      "put_call_oi_ratio": 0.37,
      "put_call_vol_ratio": 0.59,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-16",
          "dte": 5,
          "atm_strike": 38.5,
          "straddle": 2.46,
          "expected_move": 2.09,
          "expected_move_pct": 5.4,
          "upper": 40.79,
          "lower": 36.61,
          "atm_iv": 59.3
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 28,
          "atm_strike": 38.5,
          "straddle": 4.63,
          "expected_move": 3.94,
          "expected_move_pct": 10.18,
          "upper": 42.64,
          "lower": 34.76,
          "atm_iv": 52.3
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 70,
          "atm_strike": 39.0,
          "straddle": 6.82,
          "expected_move": 5.8,
          "expected_move_pct": 14.99,
          "upper": 44.5,
          "lower": 32.9,
          "atm_iv": 49.6
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 60.0,
          "oi": 122462,
          "vol": 2070
        },
        "put_wall": {
          "strike": 35.0,
          "oi": 68601,
          "vol": 5184
        },
        "max_pain": 43.5,
        "top_call_oi": [
          {
            "strike": 60.0,
            "oi": 122462
          },
          {
            "strike": 100.0,
            "oi": 115314
          },
          {
            "strike": 210.0,
            "oi": 106272
          },
          {
            "strike": 55.0,
            "oi": 102653
          },
          {
            "strike": 50.0,
            "oi": 93147
          }
        ],
        "top_put_oi": [
          {
            "strike": 35.0,
            "oi": 68601
          },
          {
            "strike": 50.0,
            "oi": 57559
          },
          {
            "strike": 45.0,
            "oi": 55060
          },
          {
            "strike": 30.0,
            "oi": 50488
          },
          {
            "strike": 40.0,
            "oi": 44430
          }
        ],
        "gamma_walls": [
          {
            "strike": 35.0,
            "net_gex": -2898760,
            "call_oi": 25585,
            "put_oi": 68601
          },
          {
            "strike": 36.5,
            "net_gex": -2497733,
            "call_oi": 440,
            "put_oi": 30097
          },
          {
            "strike": 43.5,
            "net_gex": 2286925,
            "call_oi": 31530,
            "put_oi": 2410
          },
          {
            "strike": 43.0,
            "net_gex": 2001247,
            "call_oi": 42552,
            "put_oi": 16172
          },
          {
            "strike": 39.0,
            "net_gex": -1893209,
            "call_oi": 10009,
            "put_oi": 20206
          },
          {
            "strike": 41.0,
            "net_gex": 1804165,
            "call_oi": 22142,
            "put_oi": 12670
          }
        ]
      },
      "flagged_count": 9,
      "flagged_call_premium": 1864479,
      "flagged_put_premium": 5490213,
      "ok": true,
      "slug": "xagusd",
      "name": "Silver ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 75.0,
          "volume": 1009,
          "open_interest": 336,
          "ratio": 3.0,
          "price": 35.6,
          "premium": 3592040,
          "iv": 0.0,
          "dte": 35
        },
        {
          "expiry": "2027-04-16",
          "type": "put",
          "strike": 36.0,
          "volume": 3007,
          "open_interest": 96,
          "ratio": 31.3,
          "price": 2.59,
          "premium": 778813,
          "iv": 0.49,
          "dte": 126
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 38.5,
          "volume": 3130,
          "open_interest": 64,
          "ratio": 48.9,
          "price": 2.44,
          "premium": 763720,
          "iv": 0.5307,
          "dte": 20
        },
        {
          "expiry": "2027-03-19",
          "type": "call",
          "strike": 41.0,
          "volume": 2022,
          "open_interest": 375,
          "ratio": 5.4,
          "price": 3.5,
          "premium": 707700,
          "iv": 0.4815,
          "dte": 98
        },
        {
          "expiry": "2027-04-16",
          "type": "put",
          "strike": 39.0,
          "volume": 1546,
          "open_interest": 100,
          "ratio": 15.5,
          "price": 3.9,
          "premium": 602940,
          "iv": 0.4808,
          "dte": 126
        },
        {
          "expiry": "2026-12-21",
          "type": "put",
          "strike": 40.5,
          "volume": 1566,
          "open_interest": 40,
          "ratio": 39.1,
          "price": 1.99,
          "premium": 311634,
          "iv": 0.5358,
          "dte": 10
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 36.0,
          "volume": 2202,
          "open_interest": 90,
          "ratio": 24.5,
          "price": 0.93,
          "premium": 204786,
          "iv": 0.5519,
          "dte": 28
        },
        {
          "expiry": "2027-03-31",
          "type": "call",
          "strike": 43.0,
          "volume": 679,
          "open_interest": 208,
          "ratio": 3.3,
          "price": 2.99,
          "premium": 203021,
          "iv": 0.4779,
          "dte": 110
        },
        {
          "expiry": "2026-12-21",
          "type": "call",
          "strike": 40.5,
          "volume": 1667,
          "open_interest": 4,
          "ratio": 416.8,
          "price": 1.14,
          "premium": 190038,
          "iv": 0.5328,
          "dte": 10
        }
      ]
    }
  }
};
