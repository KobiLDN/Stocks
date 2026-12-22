window.OPTIONS_DATA = {
  "generated": "2026-12-22T15:14:06Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 727.19,
      "price_change": -4.29,
      "price_change_pct": -0.59,
      "iv30": 13.79,
      "iv30_change": 0.62,
      "as_of": "2026-12-22 15:13:24",
      "contracts": 13568,
      "total_call_oi": 6668914,
      "total_put_oi": 8991741,
      "total_call_vol": 583260,
      "total_put_vol": 801580,
      "put_call_oi_ratio": 1.35,
      "put_call_vol_ratio": 1.37,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-28",
          "dte": 6,
          "atm_strike": 727.0,
          "straddle": 8.5,
          "expected_move": 7.22,
          "expected_move_pct": 0.99,
          "upper": 734.42,
          "lower": 719.97,
          "atm_iv": 11.1
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 31,
          "atm_strike": 727.0,
          "straddle": 24.59,
          "expected_move": 20.91,
          "expected_move_pct": 2.87,
          "upper": 748.1,
          "lower": 706.28,
          "atm_iv": 14.2
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 66,
          "atm_strike": 727.0,
          "straddle": 39.34,
          "expected_move": 33.44,
          "expected_move_pct": 4.6,
          "upper": 760.63,
          "lower": 693.75,
          "atm_iv": 15.6
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 750.0,
          "oi": 307916,
          "vol": 5812
        },
        "put_wall": {
          "strike": 700.0,
          "oi": 137047,
          "vol": 3287
        },
        "max_pain": 724.0,
        "top_call_oi": [
          {
            "strike": 750.0,
            "oi": 307916
          },
          {
            "strike": 755.0,
            "oi": 185512
          },
          {
            "strike": 775.0,
            "oi": 178556
          },
          {
            "strike": 765.0,
            "oi": 145617
          },
          {
            "strike": 740.0,
            "oi": 118056
          }
        ],
        "top_put_oi": [
          {
            "strike": 700.0,
            "oi": 137047
          },
          {
            "strike": 650.0,
            "oi": 135407
          },
          {
            "strike": 660.0,
            "oi": 128442
          },
          {
            "strike": 690.0,
            "oi": 115658
          },
          {
            "strike": 685.0,
            "oi": 115045
          }
        ],
        "gamma_walls": [
          {
            "strike": 750.0,
            "net_gex": 1458827809,
            "call_oi": 307916,
            "put_oi": 32196
          },
          {
            "strike": 755.0,
            "net_gex": 674897965,
            "call_oi": 185512,
            "put_oi": 10303
          },
          {
            "strike": 733.0,
            "net_gex": 648635379,
            "call_oi": 41299,
            "put_oi": 5595
          },
          {
            "strike": 740.0,
            "net_gex": 613749618,
            "call_oi": 118056,
            "put_oi": 29649
          },
          {
            "strike": 734.0,
            "net_gex": 583779789,
            "call_oi": 40274,
            "put_oi": 4088
          },
          {
            "strike": 745.0,
            "net_gex": 494079498,
            "call_oi": 117642,
            "put_oi": 32549
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 8889320,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-09-17",
          "type": "call",
          "strike": 830.0,
          "volume": 9080,
          "open_interest": 2435,
          "ratio": 3.7,
          "price": 9.79,
          "premium": 8889320,
          "iv": 0.1368,
          "dte": 269
        }
      ]
    },
    "QQQ": {
      "price": 667.42,
      "price_change": -10.57,
      "price_change_pct": -1.56,
      "iv30": 20.05,
      "iv30_change": 1.14,
      "as_of": "2026-12-22 15:13:18",
      "contracts": 11354,
      "total_call_oi": 5585728,
      "total_put_oi": 6822500,
      "total_call_vol": 441598,
      "total_put_vol": 584697,
      "put_call_oi_ratio": 1.22,
      "put_call_vol_ratio": 1.32,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-28",
          "dte": 6,
          "atm_strike": 667.0,
          "straddle": 11.63,
          "expected_move": 9.89,
          "expected_move_pct": 1.48,
          "upper": 677.31,
          "lower": 657.53,
          "atm_iv": 16.6
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 31,
          "atm_strike": 667.0,
          "straddle": 32.14,
          "expected_move": 27.32,
          "expected_move_pct": 4.09,
          "upper": 694.74,
          "lower": 640.1,
          "atm_iv": 20.4
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 66,
          "atm_strike": 667.0,
          "straddle": 50.55,
          "expected_move": 42.97,
          "expected_move_pct": 6.44,
          "upper": 710.39,
          "lower": 624.45,
          "atm_iv": 22.0
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 700.0,
          "oi": 139330,
          "vol": 8821
        },
        "put_wall": {
          "strike": 600.0,
          "oi": 150938,
          "vol": 7793
        },
        "max_pain": 669.0,
        "top_call_oi": [
          {
            "strike": 700.0,
            "oi": 139330
          },
          {
            "strike": 680.0,
            "oi": 137947
          },
          {
            "strike": 715.0,
            "oi": 109494
          },
          {
            "strike": 670.0,
            "oi": 84628
          },
          {
            "strike": 685.0,
            "oi": 84057
          }
        ],
        "top_put_oi": [
          {
            "strike": 600.0,
            "oi": 150938
          },
          {
            "strike": 625.0,
            "oi": 122133
          },
          {
            "strike": 550.0,
            "oi": 119226
          },
          {
            "strike": 630.0,
            "oi": 115458
          },
          {
            "strike": 620.0,
            "oi": 110260
          }
        ],
        "gamma_walls": [
          {
            "strike": 680.0,
            "net_gex": 515081269,
            "call_oi": 137947,
            "put_oi": 52415
          },
          {
            "strike": 669.0,
            "net_gex": -357084890,
            "call_oi": 4715,
            "put_oi": 15978
          },
          {
            "strike": 665.0,
            "net_gex": -344642463,
            "call_oi": 42284,
            "put_oi": 67098
          },
          {
            "strike": 685.0,
            "net_gex": 329695094,
            "call_oi": 84057,
            "put_oi": 8754
          },
          {
            "strike": 660.0,
            "net_gex": -291603152,
            "call_oi": 47670,
            "put_oi": 84134
          },
          {
            "strike": 663.0,
            "net_gex": -250596278,
            "call_oi": 2709,
            "put_oi": 16260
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
      "price": 265.715,
      "price_change": -1.88,
      "price_change_pct": -0.7,
      "iv30": 16.1,
      "iv30_change": 0.73,
      "as_of": "2026-12-22 15:13:22",
      "contracts": 5936,
      "total_call_oi": 2427062,
      "total_put_oi": 5194318,
      "total_call_vol": 67245,
      "total_put_vol": 137871,
      "put_call_oi_ratio": 2.14,
      "put_call_vol_ratio": 2.05,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-28",
          "dte": 6,
          "atm_strike": 266.0,
          "straddle": 3.4,
          "expected_move": 2.89,
          "expected_move_pct": 1.09,
          "upper": 268.6,
          "lower": 262.82,
          "atm_iv": 12.2
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 31,
          "atm_strike": 266.0,
          "straddle": 10.27,
          "expected_move": 8.73,
          "expected_move_pct": 3.28,
          "upper": 274.44,
          "lower": 256.99,
          "atm_iv": 16.4
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 87,
          "atm_strike": 265.0,
          "straddle": 19.5,
          "expected_move": 16.57,
          "expected_move_pct": 6.24,
          "upper": 282.29,
          "lower": 249.14,
          "atm_iv": 18.6
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 280.0,
          "oi": 70453,
          "vol": 48
        },
        "put_wall": {
          "strike": 250.0,
          "oi": 197683,
          "vol": 307
        },
        "max_pain": 267.0,
        "top_call_oi": [
          {
            "strike": 280.0,
            "oi": 70453
          },
          {
            "strike": 290.0,
            "oi": 69772
          },
          {
            "strike": 295.0,
            "oi": 68280
          },
          {
            "strike": 300.0,
            "oi": 53497
          },
          {
            "strike": 285.0,
            "oi": 52967
          }
        ],
        "top_put_oi": [
          {
            "strike": 250.0,
            "oi": 197683
          },
          {
            "strike": 255.0,
            "oi": 161779
          },
          {
            "strike": 260.0,
            "oi": 141514
          },
          {
            "strike": 240.0,
            "oi": 103789
          },
          {
            "strike": 265.0,
            "oi": 75789
          }
        ],
        "gamma_walls": [
          {
            "strike": 260.0,
            "net_gex": -274753236,
            "call_oi": 19104,
            "put_oi": 141514
          },
          {
            "strike": 255.0,
            "net_gex": -212552718,
            "call_oi": 6904,
            "put_oi": 161779
          },
          {
            "strike": 250.0,
            "net_gex": -162172312,
            "call_oi": 7122,
            "put_oi": 197683
          },
          {
            "strike": 262.0,
            "net_gex": -114467222,
            "call_oi": 8316,
            "put_oi": 55193
          },
          {
            "strike": 265.0,
            "net_gex": -101537476,
            "call_oi": 44049,
            "put_oi": 75789
          },
          {
            "strike": 266.0,
            "net_gex": -87149755,
            "call_oi": 9833,
            "put_oi": 16138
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
      "price": 330.66,
      "price_change": -0.63,
      "price_change_pct": -0.19,
      "iv30": 24.85,
      "iv30_change": -0.07,
      "as_of": "2026-12-22 15:13:23",
      "contracts": 7326,
      "total_call_oi": 2973007,
      "total_put_oi": 1369828,
      "total_call_vol": 27764,
      "total_put_vol": 9155,
      "put_call_oi_ratio": 0.46,
      "put_call_vol_ratio": 0.33,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-28",
          "dte": 6,
          "atm_strike": 331.0,
          "straddle": 7.17,
          "expected_move": 6.1,
          "expected_move_pct": 1.84,
          "upper": 336.76,
          "lower": 324.56,
          "atm_iv": 20.7
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 31,
          "atm_strike": 331.0,
          "straddle": 19.35,
          "expected_move": 16.45,
          "expected_move_pct": 4.97,
          "upper": 347.11,
          "lower": 314.21,
          "atm_iv": 25.0
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 87,
          "atm_strike": 330.0,
          "straddle": 32.4,
          "expected_move": 27.54,
          "expected_move_pct": 8.33,
          "upper": 358.2,
          "lower": 303.12,
          "atm_iv": 24.9
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 490.0,
          "oi": 81322,
          "vol": 0
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 81266,
          "vol": 742
        },
        "max_pain": 348.0,
        "top_call_oi": [
          {
            "strike": 490.0,
            "oi": 81322
          },
          {
            "strike": 450.0,
            "oi": 80473
          },
          {
            "strike": 495.0,
            "oi": 79069
          },
          {
            "strike": 485.0,
            "oi": 52668
          },
          {
            "strike": 350.0,
            "oi": 48709
          }
        ],
        "top_put_oi": [
          {
            "strike": 330.0,
            "oi": 81266
          },
          {
            "strike": 335.0,
            "oi": 78236
          },
          {
            "strike": 350.0,
            "oi": 51610
          },
          {
            "strike": 320.0,
            "oi": 38928
          },
          {
            "strike": 280.0,
            "oi": 38002
          }
        ],
        "gamma_walls": [
          {
            "strike": 330.0,
            "net_gex": -180276087,
            "call_oi": 5564,
            "put_oi": 81266
          },
          {
            "strike": 335.0,
            "net_gex": -148072853,
            "call_oi": 5655,
            "put_oi": 78236
          },
          {
            "strike": 320.0,
            "net_gex": -57981457,
            "call_oi": 6095,
            "put_oi": 38928
          },
          {
            "strike": 355.0,
            "net_gex": -36747087,
            "call_oi": 10504,
            "put_oi": 37189
          },
          {
            "strike": 329.0,
            "net_gex": -34815939,
            "call_oi": 841,
            "put_oi": 4971
          },
          {
            "strike": 353.0,
            "net_gex": 20417378,
            "call_oi": 17648,
            "put_oi": 638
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
      "price": 138.1148,
      "price_change": 1.32,
      "price_change_pct": 0.97,
      "iv30": 34.63,
      "iv30_change": 0.76,
      "as_of": "2026-12-22 01:04:49",
      "contracts": 5446,
      "total_call_oi": 549043,
      "total_put_oi": 683302,
      "total_call_vol": 25489,
      "total_put_vol": 22104,
      "put_call_oi_ratio": 1.24,
      "put_call_vol_ratio": 0.87,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-24",
          "dte": 2,
          "atm_strike": 138.0,
          "straddle": 3.31,
          "expected_move": 2.82,
          "expected_move_pct": 2.04,
          "upper": 140.93,
          "lower": 135.3,
          "atm_iv": 33.7
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 31,
          "atm_strike": 138.0,
          "straddle": 11.38,
          "expected_move": 9.67,
          "expected_move_pct": 7.0,
          "upper": 147.78,
          "lower": 128.45,
          "atm_iv": 34.9
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 87,
          "atm_strike": 138.0,
          "straddle": 20.62,
          "expected_move": 17.53,
          "expected_move_pct": 12.69,
          "upper": 155.65,
          "lower": 120.58,
          "atm_iv": 38.3
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 144.0,
          "oi": 19694,
          "vol": 267
        },
        "put_wall": {
          "strike": 120.0,
          "oi": 21937,
          "vol": 448
        },
        "max_pain": 130.0,
        "top_call_oi": [
          {
            "strike": 144.0,
            "oi": 19694
          },
          {
            "strike": 200.0,
            "oi": 17839
          },
          {
            "strike": 150.0,
            "oi": 16151
          },
          {
            "strike": 160.0,
            "oi": 13751
          },
          {
            "strike": 145.0,
            "oi": 12382
          }
        ],
        "top_put_oi": [
          {
            "strike": 120.0,
            "oi": 21937
          },
          {
            "strike": 100.0,
            "oi": 16419
          },
          {
            "strike": 80.0,
            "oi": 15397
          },
          {
            "strike": 125.0,
            "oi": 13345
          },
          {
            "strike": 115.0,
            "oi": 12743
          }
        ],
        "gamma_walls": [
          {
            "strike": 138.0,
            "net_gex": 18306209,
            "call_oi": 10005,
            "put_oi": 725
          },
          {
            "strike": 144.0,
            "net_gex": 10934152,
            "call_oi": 19694,
            "put_oi": 301
          },
          {
            "strike": 150.0,
            "net_gex": 5724695,
            "call_oi": 16151,
            "put_oi": 1735
          },
          {
            "strike": 145.0,
            "net_gex": 5355214,
            "call_oi": 12382,
            "put_oi": 1946
          },
          {
            "strike": 142.0,
            "net_gex": 3471909,
            "call_oi": 3299,
            "put_oi": 288
          },
          {
            "strike": 139.0,
            "net_gex": 3317552,
            "call_oi": 2681,
            "put_oi": 472
          }
        ]
      },
      "flagged_count": 3,
      "flagged_call_premium": 565824,
      "flagged_put_premium": 274230,
      "ok": true,
      "slug": "oil",
      "name": "WTI Crude Oil ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-03-19",
          "type": "call",
          "strike": 152.0,
          "volume": 546,
          "open_interest": 29,
          "ratio": 18.8,
          "price": 5.61,
          "premium": 306306,
          "iv": 0.392,
          "dte": 87
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 140.0,
          "volume": 554,
          "open_interest": 31,
          "ratio": 17.9,
          "price": 4.95,
          "premium": 274230,
          "iv": 0.3236,
          "dte": 17
        },
        {
          "expiry": "2027-01-22",
          "type": "call",
          "strike": 138.0,
          "volume": 501,
          "open_interest": 50,
          "ratio": 10.0,
          "price": 5.18,
          "premium": 259518,
          "iv": 0.349,
          "dte": 31
        }
      ]
    },
    "SLV": {
      "price": 37.435,
      "price_change": -0.47,
      "price_change_pct": -1.23,
      "iv30": 44.45,
      "iv30_change": -0.72,
      "as_of": "2026-12-22 15:13:26",
      "contracts": 4688,
      "total_call_oi": 3995108,
      "total_put_oi": 1435846,
      "total_call_vol": 33182,
      "total_put_vol": 7690,
      "put_call_oi_ratio": 0.36,
      "put_call_vol_ratio": 0.23,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-28",
          "dte": 6,
          "atm_strike": 37.5,
          "straddle": 1.5,
          "expected_move": 1.27,
          "expected_move_pct": 3.39,
          "upper": 38.71,
          "lower": 36.16,
          "atm_iv": 38.1
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 31,
          "atm_strike": 37.5,
          "straddle": 3.89,
          "expected_move": 3.31,
          "expected_move_pct": 8.83,
          "upper": 40.74,
          "lower": 34.13,
          "atm_iv": 44.4
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 87,
          "atm_strike": 37.0,
          "straddle": 6.53,
          "expected_move": 5.55,
          "expected_move_pct": 14.82,
          "upper": 42.98,
          "lower": 31.89,
          "atm_iv": 44.9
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
          "oi": 39909,
          "vol": 440
        },
        "max_pain": 40.5,
        "top_call_oi": [
          {
            "strike": 210.0,
            "oi": 105772
          },
          {
            "strike": 100.0,
            "oi": 87618
          },
          {
            "strike": 40.0,
            "oi": 85376
          },
          {
            "strike": 50.0,
            "oi": 84668
          },
          {
            "strike": 55.0,
            "oi": 72071
          }
        ],
        "top_put_oi": [
          {
            "strike": 35.0,
            "oi": 39909
          },
          {
            "strike": 45.0,
            "oi": 37547
          },
          {
            "strike": 40.0,
            "oi": 37031
          },
          {
            "strike": 50.0,
            "oi": 36980
          },
          {
            "strike": 30.0,
            "oi": 36652
          }
        ],
        "gamma_walls": [
          {
            "strike": 40.0,
            "net_gex": 5410418,
            "call_oi": 85376,
            "put_oi": 37031
          },
          {
            "strike": 36.5,
            "net_gex": -4084048,
            "call_oi": 508,
            "put_oi": 28114
          },
          {
            "strike": 43.5,
            "net_gex": 3905421,
            "call_oi": 64789,
            "put_oi": 2131
          },
          {
            "strike": 37.0,
            "net_gex": -3697043,
            "call_oi": 4258,
            "put_oi": 18965
          },
          {
            "strike": 43.0,
            "net_gex": 2377006,
            "call_oi": 45115,
            "put_oi": 3349
          },
          {
            "strike": 37.5,
            "net_gex": -2073155,
            "call_oi": 1824,
            "put_oi": 9839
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
