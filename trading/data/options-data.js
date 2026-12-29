window.OPTIONS_DATA = {
  "generated": "2026-12-29T15:55:37Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 737.575,
      "price_change": -1.0,
      "price_change_pct": -0.14,
      "iv30": 12.19,
      "iv30_change": 0.13,
      "as_of": "2026-12-29 15:54:26",
      "contracts": 14392,
      "total_call_oi": 6920174,
      "total_put_oi": 9297892,
      "total_call_vol": 1576055,
      "total_put_vol": 1396763,
      "put_call_oi_ratio": 1.34,
      "put_call_vol_ratio": 0.89,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-04",
          "dte": 6,
          "atm_strike": 738.0,
          "straddle": 7.08,
          "expected_move": 6.02,
          "expected_move_pct": 0.82,
          "upper": 743.59,
          "lower": 731.56,
          "atm_iv": 9.2
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 31,
          "atm_strike": 738.0,
          "straddle": 22.06,
          "expected_move": 18.76,
          "expected_move_pct": 2.54,
          "upper": 756.33,
          "lower": 718.82,
          "atm_iv": 12.6
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 80,
          "atm_strike": 740.0,
          "straddle": 40.16,
          "expected_move": 34.13,
          "expected_move_pct": 4.63,
          "upper": 771.71,
          "lower": 703.44,
          "atm_iv": 14.2
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 750.0,
          "oi": 359743,
          "vol": 16068
        },
        "put_wall": {
          "strike": 700.0,
          "oi": 131258,
          "vol": 6855
        },
        "max_pain": 730.0,
        "top_call_oi": [
          {
            "strike": 750.0,
            "oi": 359743
          },
          {
            "strike": 755.0,
            "oi": 223138
          },
          {
            "strike": 775.0,
            "oi": 197435
          },
          {
            "strike": 765.0,
            "oi": 176406
          },
          {
            "strike": 745.0,
            "oi": 136423
          }
        ],
        "top_put_oi": [
          {
            "strike": 700.0,
            "oi": 131258
          },
          {
            "strike": 650.0,
            "oi": 123631
          },
          {
            "strike": 605.0,
            "oi": 109861
          },
          {
            "strike": 660.0,
            "oi": 109746
          },
          {
            "strike": 550.0,
            "oi": 108279
          }
        ],
        "gamma_walls": [
          {
            "strike": 750.0,
            "net_gex": 3265953335,
            "call_oi": 359743,
            "put_oi": 27596
          },
          {
            "strike": 740.0,
            "net_gex": 2391421446,
            "call_oi": 114297,
            "put_oi": 40470
          },
          {
            "strike": 745.0,
            "net_gex": 1668711722,
            "call_oi": 136423,
            "put_oi": 32876
          },
          {
            "strike": 739.0,
            "net_gex": 1366821087,
            "call_oi": 40106,
            "put_oi": 16159
          },
          {
            "strike": 755.0,
            "net_gex": 1335276214,
            "call_oi": 223138,
            "put_oi": 10196
          },
          {
            "strike": 741.0,
            "net_gex": 933928250,
            "call_oi": 35825,
            "put_oi": 4761
          }
        ]
      },
      "flagged_count": 0,
      "flagged_call_premium": 0,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": []
    },
    "QQQ": {
      "price": 679.17,
      "price_change": 0.5,
      "price_change_pct": 0.07,
      "iv30": 17.66,
      "iv30_change": 0.05,
      "as_of": "2026-12-29 15:54:30",
      "contracts": 11714,
      "total_call_oi": 5618396,
      "total_put_oi": 6845554,
      "total_call_vol": 942384,
      "total_put_vol": 716337,
      "put_call_oi_ratio": 1.22,
      "put_call_vol_ratio": 0.76,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-04",
          "dte": 6,
          "atm_strike": 679.0,
          "straddle": 9.55,
          "expected_move": 8.12,
          "expected_move_pct": 1.2,
          "upper": 687.29,
          "lower": 671.05,
          "atm_iv": 13.4
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 31,
          "atm_strike": 679.0,
          "straddle": 28.96,
          "expected_move": 24.62,
          "expected_move_pct": 3.63,
          "upper": 703.79,
          "lower": 654.55,
          "atm_iv": 18.1
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 80,
          "atm_strike": 680.0,
          "straddle": 52.67,
          "expected_move": 44.77,
          "expected_move_pct": 6.59,
          "upper": 723.94,
          "lower": 634.4,
          "atm_iv": 20.5
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 700.0,
          "oi": 138395,
          "vol": 6223
        },
        "put_wall": {
          "strike": 600.0,
          "oi": 145218,
          "vol": 5549
        },
        "max_pain": 670.0,
        "top_call_oi": [
          {
            "strike": 700.0,
            "oi": 138395
          },
          {
            "strike": 680.0,
            "oi": 128447
          },
          {
            "strike": 690.0,
            "oi": 89954
          },
          {
            "strike": 695.0,
            "oi": 74382
          },
          {
            "strike": 670.0,
            "oi": 71131
          }
        ],
        "top_put_oi": [
          {
            "strike": 600.0,
            "oi": 145218
          },
          {
            "strike": 630.0,
            "oi": 132122
          },
          {
            "strike": 660.0,
            "oi": 118685
          },
          {
            "strike": 625.0,
            "oi": 115798
          },
          {
            "strike": 620.0,
            "oi": 109690
          }
        ],
        "gamma_walls": [
          {
            "strike": 680.0,
            "net_gex": 1184527252,
            "call_oi": 128447,
            "put_oi": 59683
          },
          {
            "strike": 690.0,
            "net_gex": 551545104,
            "call_oi": 89954,
            "put_oi": 19224
          },
          {
            "strike": 685.0,
            "net_gex": 535060215,
            "call_oi": 65963,
            "put_oi": 13985
          },
          {
            "strike": 700.0,
            "net_gex": 388768712,
            "call_oi": 138395,
            "put_oi": 38793
          },
          {
            "strike": 695.0,
            "net_gex": 380417569,
            "call_oi": 74382,
            "put_oi": 11899
          },
          {
            "strike": 660.0,
            "net_gex": -291624806,
            "call_oi": 40396,
            "put_oi": 118685
          }
        ]
      },
      "flagged_count": 4,
      "flagged_call_premium": 1902310,
      "flagged_put_premium": 6280475,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 703.0,
          "volume": 1043,
          "open_interest": 0,
          "ratio": null,
          "price": 25.49,
          "premium": 2658607,
          "iv": 0.1502,
          "dte": 17
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 682.0,
          "volume": 2102,
          "open_interest": 480,
          "ratio": 4.4,
          "price": 9.05,
          "premium": 1902310,
          "iv": 0.167,
          "dte": 17
        },
        {
          "expiry": "2028-03-17",
          "type": "put",
          "strike": 590.0,
          "volume": 626,
          "open_interest": 42,
          "ratio": 14.9,
          "price": 29.93,
          "premium": 1873618,
          "iv": 0.2731,
          "dte": 444
        },
        {
          "expiry": "2028-03-17",
          "type": "put",
          "strike": 595.0,
          "volume": 555,
          "open_interest": 4,
          "ratio": 138.8,
          "price": 31.5,
          "premium": 1748250,
          "iv": 0.2713,
          "dte": 444
        }
      ]
    },
    "IWM": {
      "price": 266.83,
      "price_change": -0.38,
      "price_change_pct": -0.14,
      "iv30": 15.15,
      "iv30_change": 0.28,
      "as_of": "2026-12-29 15:54:32",
      "contracts": 6228,
      "total_call_oi": 2473669,
      "total_put_oi": 5392153,
      "total_call_vol": 168639,
      "total_put_vol": 272630,
      "put_call_oi_ratio": 2.18,
      "put_call_vol_ratio": 1.62,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-04",
          "dte": 6,
          "atm_strike": 267.0,
          "straddle": 3.18,
          "expected_move": 2.7,
          "expected_move_pct": 1.01,
          "upper": 269.53,
          "lower": 264.13,
          "atm_iv": 11.3
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 31,
          "atm_strike": 267.0,
          "straddle": 9.73,
          "expected_move": 8.27,
          "expected_move_pct": 3.1,
          "upper": 275.1,
          "lower": 258.56,
          "atm_iv": 15.4
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 80,
          "atm_strike": 265.0,
          "straddle": 18.02,
          "expected_move": 15.31,
          "expected_move_pct": 5.74,
          "upper": 282.14,
          "lower": 251.52,
          "atm_iv": 17.7
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 280.0,
          "oi": 76520,
          "vol": 617
        },
        "put_wall": {
          "strike": 250.0,
          "oi": 178384,
          "vol": 165
        },
        "max_pain": 267.0,
        "top_call_oi": [
          {
            "strike": 280.0,
            "oi": 76520
          },
          {
            "strike": 290.0,
            "oi": 66494
          },
          {
            "strike": 295.0,
            "oi": 66394
          },
          {
            "strike": 300.0,
            "oi": 53293
          },
          {
            "strike": 285.0,
            "oi": 51029
          }
        ],
        "top_put_oi": [
          {
            "strike": 250.0,
            "oi": 178384
          },
          {
            "strike": 255.0,
            "oi": 155199
          },
          {
            "strike": 260.0,
            "oi": 118205
          },
          {
            "strike": 240.0,
            "oi": 101562
          },
          {
            "strike": 245.0,
            "oi": 80037
          }
        ],
        "gamma_walls": [
          {
            "strike": 260.0,
            "net_gex": -197209103,
            "call_oi": 17929,
            "put_oi": 118205
          },
          {
            "strike": 255.0,
            "net_gex": -175289875,
            "call_oi": 6333,
            "put_oi": 155199
          },
          {
            "strike": 265.0,
            "net_gex": -172368227,
            "call_oi": 37892,
            "put_oi": 79337
          },
          {
            "strike": 262.0,
            "net_gex": -160031094,
            "call_oi": 2916,
            "put_oi": 62276
          },
          {
            "strike": 250.0,
            "net_gex": -116338466,
            "call_oi": 6985,
            "put_oi": 178384
          },
          {
            "strike": 256.0,
            "net_gex": -101155382,
            "call_oi": 1660,
            "put_oi": 71752
          }
        ]
      },
      "flagged_count": 3,
      "flagged_call_premium": 553720,
      "flagged_put_premium": 10715841,
      "ok": true,
      "slug": "russell",
      "name": "Russell 2000 ETF",
      "min_premium": 500000,
      "flagged": [
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 255.0,
          "volume": 43467,
          "open_interest": 2314,
          "ratio": 18.8,
          "price": 1.57,
          "premium": 6824319,
          "iv": 0.1935,
          "dte": 31
        },
        {
          "expiry": "2027-01-22",
          "type": "put",
          "strike": 260.0,
          "volume": 21986,
          "open_interest": 541,
          "ratio": 40.6,
          "price": 1.77,
          "premium": 3891522,
          "iv": 0.169,
          "dte": 24
        },
        {
          "expiry": "2027-02-05",
          "type": "call",
          "strike": 270.0,
          "volume": 1270,
          "open_interest": 103,
          "ratio": 12.3,
          "price": 4.36,
          "premium": 553720,
          "iv": 0.1512,
          "dte": 38
        }
      ]
    },
    "GLD": {
      "price": 326.11,
      "price_change": -2.91,
      "price_change_pct": -0.88,
      "iv30": 24.79,
      "iv30_change": 0.2,
      "as_of": "2026-12-29 15:55:31",
      "contracts": 7502,
      "total_call_oi": 3030052,
      "total_put_oi": 1350895,
      "total_call_vol": 37263,
      "total_put_vol": 29398,
      "put_call_oi_ratio": 0.45,
      "put_call_vol_ratio": 0.79,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-04",
          "dte": 6,
          "atm_strike": 326.0,
          "straddle": 6.8,
          "expected_move": 5.78,
          "expected_move_pct": 1.77,
          "upper": 331.89,
          "lower": 320.33,
          "atm_iv": 19.8
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 31,
          "atm_strike": 326.0,
          "straddle": 19.02,
          "expected_move": 16.17,
          "expected_move_pct": 4.96,
          "upper": 342.28,
          "lower": 309.94,
          "atm_iv": 24.9
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 80,
          "atm_strike": 325.0,
          "straddle": 30.32,
          "expected_move": 25.78,
          "expected_move_pct": 7.9,
          "upper": 351.89,
          "lower": 300.33,
          "atm_iv": 24.7
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 490.0,
          "oi": 81320,
          "vol": 43
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 77627,
          "vol": 431
        },
        "max_pain": 345.0,
        "top_call_oi": [
          {
            "strike": 490.0,
            "oi": 81320
          },
          {
            "strike": 450.0,
            "oi": 80312
          },
          {
            "strike": 495.0,
            "oi": 79064
          },
          {
            "strike": 485.0,
            "oi": 52661
          },
          {
            "strike": 350.0,
            "oi": 50940
          }
        ],
        "top_put_oi": [
          {
            "strike": 330.0,
            "oi": 77627
          },
          {
            "strike": 335.0,
            "oi": 75591
          },
          {
            "strike": 350.0,
            "oi": 48788
          },
          {
            "strike": 280.0,
            "oi": 38253
          },
          {
            "strike": 320.0,
            "oi": 37718
          }
        ],
        "gamma_walls": [
          {
            "strike": 330.0,
            "net_gex": -159391312,
            "call_oi": 9891,
            "put_oi": 77627
          },
          {
            "strike": 335.0,
            "net_gex": -153855614,
            "call_oi": 7570,
            "put_oi": 75591
          },
          {
            "strike": 320.0,
            "net_gex": -78941315,
            "call_oi": 6199,
            "put_oi": 37718
          },
          {
            "strike": 325.0,
            "net_gex": -45663440,
            "call_oi": 3613,
            "put_oi": 11085
          },
          {
            "strike": 355.0,
            "net_gex": -21352189,
            "call_oi": 21385,
            "put_oi": 36434
          },
          {
            "strike": 315.0,
            "net_gex": -17975627,
            "call_oi": 528,
            "put_oi": 10767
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
      "price": 135.42,
      "price_change": -0.08,
      "price_change_pct": -0.06,
      "iv30": 32.5,
      "iv30_change": -0.27,
      "as_of": "2026-12-29 15:55:31",
      "contracts": 5512,
      "total_call_oi": 554644,
      "total_put_oi": 689748,
      "total_call_vol": 4443,
      "total_put_vol": 2760,
      "put_call_oi_ratio": 1.24,
      "put_call_vol_ratio": 0.62,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-31",
          "dte": 2,
          "atm_strike": 135.0,
          "straddle": 3.16,
          "expected_move": 2.68,
          "expected_move_pct": 1.98,
          "upper": 138.1,
          "lower": 132.74,
          "atm_iv": 37.1
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 31,
          "atm_strike": 135.5,
          "straddle": 10.33,
          "expected_move": 8.78,
          "expected_move_pct": 6.48,
          "upper": 144.2,
          "lower": 126.64,
          "atm_iv": 32.6
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 80,
          "atm_strike": 135.0,
          "straddle": 18.28,
          "expected_move": 15.53,
          "expected_move_pct": 11.47,
          "upper": 150.95,
          "lower": 119.89,
          "atm_iv": 36.2
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 144.0,
          "oi": 19923,
          "vol": 118
        },
        "put_wall": {
          "strike": 120.0,
          "oi": 18391,
          "vol": 63
        },
        "max_pain": 130.0,
        "top_call_oi": [
          {
            "strike": 144.0,
            "oi": 19923
          },
          {
            "strike": 200.0,
            "oi": 17808
          },
          {
            "strike": 150.0,
            "oi": 16016
          },
          {
            "strike": 160.0,
            "oi": 12928
          },
          {
            "strike": 145.0,
            "oi": 12348
          }
        ],
        "top_put_oi": [
          {
            "strike": 120.0,
            "oi": 18391
          },
          {
            "strike": 100.0,
            "oi": 16068
          },
          {
            "strike": 80.0,
            "oi": 15393
          },
          {
            "strike": 125.0,
            "oi": 13661
          },
          {
            "strike": 124.0,
            "oi": 10346
          }
        ],
        "gamma_walls": [
          {
            "strike": 144.0,
            "net_gex": 10669483,
            "call_oi": 19923,
            "put_oi": 314
          },
          {
            "strike": 138.0,
            "net_gex": 8668410,
            "call_oi": 6719,
            "put_oi": 924
          },
          {
            "strike": 145.0,
            "net_gex": 4599623,
            "call_oi": 12348,
            "put_oi": 1850
          },
          {
            "strike": 142.0,
            "net_gex": 3556037,
            "call_oi": 6512,
            "put_oi": 487
          },
          {
            "strike": 124.0,
            "net_gex": -3348749,
            "call_oi": 255,
            "put_oi": 10346
          },
          {
            "strike": 125.0,
            "net_gex": -3328899,
            "call_oi": 4172,
            "put_oi": 13661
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
      "price": 37.7,
      "price_change": -0.02,
      "price_change_pct": -0.05,
      "iv30": 43.47,
      "iv30_change": 1.27,
      "as_of": "2026-12-29 15:54:33",
      "contracts": 4654,
      "total_call_oi": 4047720,
      "total_put_oi": 1371027,
      "total_call_vol": 28734,
      "total_put_vol": 14514,
      "put_call_oi_ratio": 0.34,
      "put_call_vol_ratio": 0.51,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-04",
          "dte": 6,
          "atm_strike": 37.5,
          "straddle": 1.36,
          "expected_move": 1.16,
          "expected_move_pct": 3.07,
          "upper": 38.86,
          "lower": 36.54,
          "atm_iv": 34.4
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 31,
          "atm_strike": 37.5,
          "straddle": 3.83,
          "expected_move": 3.26,
          "expected_move_pct": 8.65,
          "upper": 40.96,
          "lower": 34.44,
          "atm_iv": 43.6
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 80,
          "atm_strike": 38.0,
          "straddle": 6.09,
          "expected_move": 5.18,
          "expected_move_pct": 13.74,
          "upper": 42.88,
          "lower": 32.52,
          "atm_iv": 43.2
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 210.0,
          "oi": 105772,
          "vol": 1
        },
        "put_wall": {
          "strike": 30.0,
          "oi": 38131,
          "vol": 36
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
            "strike": 50.0,
            "oi": 81490
          },
          {
            "strike": 40.0,
            "oi": 76805
          },
          {
            "strike": 55.0,
            "oi": 72363
          }
        ],
        "top_put_oi": [
          {
            "strike": 30.0,
            "oi": 38131
          },
          {
            "strike": 40.0,
            "oi": 36232
          },
          {
            "strike": 35.0,
            "oi": 34991
          },
          {
            "strike": 45.0,
            "oi": 34829
          },
          {
            "strike": 50.0,
            "oi": 27890
          }
        ],
        "gamma_walls": [
          {
            "strike": 40.0,
            "net_gex": 5347210,
            "call_oi": 76805,
            "put_oi": 36232
          },
          {
            "strike": 36.5,
            "net_gex": -4099344,
            "call_oi": 724,
            "put_oi": 26956
          },
          {
            "strike": 43.5,
            "net_gex": 3733700,
            "call_oi": 63224,
            "put_oi": 2005
          },
          {
            "strike": 39.0,
            "net_gex": 2409928,
            "call_oi": 18146,
            "put_oi": 9327
          },
          {
            "strike": 43.0,
            "net_gex": 1939098,
            "call_oi": 40816,
            "put_oi": 2993
          },
          {
            "strike": 36.0,
            "net_gex": -1695237,
            "call_oi": 3373,
            "put_oi": 14618
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 0,
      "flagged_put_premium": 563250,
      "ok": true,
      "slug": "xagusd",
      "name": "Silver ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-12-17",
          "type": "put",
          "strike": 35.0,
          "volume": 1502,
          "open_interest": 300,
          "ratio": 5.0,
          "price": 3.75,
          "premium": 563250,
          "iv": 0.4027,
          "dte": 353
        }
      ]
    }
  }
};
