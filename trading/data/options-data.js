window.OPTIONS_DATA = {
  "generated": "2026-12-17T14:32:21Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 704.24,
      "price_change": 8.12,
      "price_change_pct": 1.17,
      "iv30": 18.63,
      "iv30_change": -1.33,
      "as_of": "2026-12-17 14:31:29",
      "contracts": 14204,
      "total_call_oi": 7598910,
      "total_put_oi": 10393429,
      "total_call_vol": 2114882,
      "total_put_vol": 1909592,
      "put_call_oi_ratio": 1.37,
      "put_call_vol_ratio": 0.9,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-22",
          "dte": 5,
          "atm_strike": 704.0,
          "straddle": 12.91,
          "expected_move": 10.97,
          "expected_move_pct": 1.56,
          "upper": 715.21,
          "lower": 693.27,
          "atm_iv": 18.9
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 29,
          "atm_strike": 704.0,
          "straddle": 30.0,
          "expected_move": 25.5,
          "expected_move_pct": 3.62,
          "upper": 729.74,
          "lower": 678.74,
          "atm_iv": 18.7
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 71,
          "atm_strike": 704.0,
          "straddle": 47.48,
          "expected_move": 40.36,
          "expected_move_pct": 5.73,
          "upper": 744.6,
          "lower": 663.88,
          "atm_iv": 18.9
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 750.0,
          "oi": 249429,
          "vol": 78469
        },
        "put_wall": {
          "strike": 650.0,
          "oi": 178799,
          "vol": 45101
        },
        "max_pain": 715.0,
        "top_call_oi": [
          {
            "strike": 750.0,
            "oi": 249429
          },
          {
            "strike": 775.0,
            "oi": 186513
          },
          {
            "strike": 800.0,
            "oi": 139612
          },
          {
            "strike": 755.0,
            "oi": 104436
          },
          {
            "strike": 725.0,
            "oi": 100437
          }
        ],
        "top_put_oi": [
          {
            "strike": 650.0,
            "oi": 178799
          },
          {
            "strike": 700.0,
            "oi": 165347
          },
          {
            "strike": 660.0,
            "oi": 161218
          },
          {
            "strike": 600.0,
            "oi": 140676
          },
          {
            "strike": 680.0,
            "oi": 137059
          }
        ],
        "gamma_walls": [
          {
            "strike": 695.0,
            "net_gex": -719229483,
            "call_oi": 28763,
            "put_oi": 118266
          },
          {
            "strike": 690.0,
            "net_gex": -611152580,
            "call_oi": 28315,
            "put_oi": 123436
          },
          {
            "strike": 685.0,
            "net_gex": -589172991,
            "call_oi": 10793,
            "put_oi": 118335
          },
          {
            "strike": 700.0,
            "net_gex": -531825932,
            "call_oi": 79152,
            "put_oi": 165347
          },
          {
            "strike": 680.0,
            "net_gex": -487363360,
            "call_oi": 17781,
            "put_oi": 137059
          },
          {
            "strike": 707.0,
            "net_gex": 461089454,
            "call_oi": 24415,
            "put_oi": 6553
          }
        ]
      },
      "flagged_count": 5,
      "flagged_call_premium": 40637054,
      "flagged_put_premium": 1015200,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 600.0,
          "volume": 3695,
          "open_interest": 1021,
          "ratio": 3.6,
          "price": 98.21,
          "premium": 36288595,
          "iv": 0.3449,
          "dte": 29
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 711.0,
          "volume": 3223,
          "open_interest": 884,
          "ratio": 3.6,
          "price": 4.93,
          "premium": 1588939,
          "iv": 0.1787,
          "dte": 14
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 709.0,
          "volume": 2824,
          "open_interest": 657,
          "ratio": 4.3,
          "price": 4.9,
          "premium": 1383760,
          "iv": 0.1812,
          "dte": 14
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 712.0,
          "volume": 2965,
          "open_interest": 955,
          "ratio": 3.1,
          "price": 4.64,
          "premium": 1375760,
          "iv": 0.1778,
          "dte": 14
        },
        {
          "expiry": "2026-12-28",
          "type": "put",
          "strike": 689.0,
          "volume": 1410,
          "open_interest": 319,
          "ratio": 4.4,
          "price": 7.2,
          "premium": 1015200,
          "iv": 0.1913,
          "dte": 11
        }
      ]
    },
    "QQQ": {
      "price": 649.85,
      "price_change": 10.93,
      "price_change_pct": 1.71,
      "iv30": 26.02,
      "iv30_change": -1.31,
      "as_of": "2026-12-17 14:31:29",
      "contracts": 12378,
      "total_call_oi": 7397952,
      "total_put_oi": 7935160,
      "total_call_vol": 1194086,
      "total_put_vol": 1409871,
      "put_call_oi_ratio": 1.07,
      "put_call_vol_ratio": 1.18,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-22",
          "dte": 5,
          "atm_strike": 650.0,
          "straddle": 17.47,
          "expected_move": 14.85,
          "expected_move_pct": 2.28,
          "upper": 664.7,
          "lower": 635.0,
          "atm_iv": 27.6
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 29,
          "atm_strike": 650.0,
          "straddle": 38.73,
          "expected_move": 32.92,
          "expected_move_pct": 5.07,
          "upper": 682.77,
          "lower": 616.93,
          "atm_iv": 26.3
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 71,
          "atm_strike": 650.0,
          "straddle": 60.46,
          "expected_move": 51.4,
          "expected_move_pct": 7.91,
          "upper": 701.25,
          "lower": 598.45,
          "atm_iv": 26.3
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 700.0,
          "oi": 210530,
          "vol": 19399
        },
        "put_wall": {
          "strike": 550.0,
          "oi": 201188,
          "vol": 12800
        },
        "max_pain": 650.0,
        "top_call_oi": [
          {
            "strike": 700.0,
            "oi": 210530
          },
          {
            "strike": 680.0,
            "oi": 201418
          },
          {
            "strike": 715.0,
            "oi": 140548
          },
          {
            "strike": 800.0,
            "oi": 138675
          },
          {
            "strike": 720.0,
            "oi": 133666
          }
        ],
        "top_put_oi": [
          {
            "strike": 550.0,
            "oi": 201188
          },
          {
            "strike": 600.0,
            "oi": 175695
          },
          {
            "strike": 630.0,
            "oi": 153966
          },
          {
            "strike": 610.0,
            "oi": 148084
          },
          {
            "strike": 620.0,
            "oi": 144644
          }
        ],
        "gamma_walls": [
          {
            "strike": 630.0,
            "net_gex": -484464057,
            "call_oi": 33581,
            "put_oi": 153966
          },
          {
            "strike": 635.0,
            "net_gex": -361917896,
            "call_oi": 21114,
            "put_oi": 89821
          },
          {
            "strike": 625.0,
            "net_gex": -356589927,
            "call_oi": 8464,
            "put_oi": 117062
          },
          {
            "strike": 640.0,
            "net_gex": -353605244,
            "call_oi": 66190,
            "put_oi": 123801
          },
          {
            "strike": 670.0,
            "net_gex": 331000945,
            "call_oi": 115471,
            "put_oi": 33342
          },
          {
            "strike": 680.0,
            "net_gex": 328977344,
            "call_oi": 201418,
            "put_oi": 59053
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 2643542,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2026-12-29",
          "type": "call",
          "strike": 640.0,
          "volume": 2246,
          "open_interest": 664,
          "ratio": 3.4,
          "price": 11.77,
          "premium": 2643542,
          "iv": 0.2567,
          "dte": 12
        }
      ]
    },
    "IWM": {
      "price": 260.34,
      "price_change": 1.8,
      "price_change_pct": 0.7,
      "iv30": 20.63,
      "iv30_change": -0.68,
      "as_of": "2026-12-17 14:31:23",
      "contracts": 6460,
      "total_call_oi": 3342230,
      "total_put_oi": 7127636,
      "total_call_vol": 304440,
      "total_put_vol": 802248,
      "put_call_oi_ratio": 2.13,
      "put_call_vol_ratio": 2.64,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-22",
          "dte": 5,
          "atm_strike": 260.0,
          "straddle": 5.17,
          "expected_move": 4.39,
          "expected_move_pct": 1.69,
          "upper": 264.73,
          "lower": 255.95,
          "atm_iv": 20.6
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 29,
          "atm_strike": 260.0,
          "straddle": 12.48,
          "expected_move": 10.61,
          "expected_move_pct": 4.08,
          "upper": 270.95,
          "lower": 249.73,
          "atm_iv": 21.0
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 64,
          "atm_strike": 260.0,
          "straddle": 18.66,
          "expected_move": 15.86,
          "expected_move_pct": 6.09,
          "upper": 276.2,
          "lower": 244.48,
          "atm_iv": 21.2
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 300.0,
          "oi": 132579,
          "vol": 285
        },
        "put_wall": {
          "strike": 250.0,
          "oi": 264061,
          "vol": 44809
        },
        "max_pain": 267.0,
        "top_call_oi": [
          {
            "strike": 300.0,
            "oi": 132579
          },
          {
            "strike": 290.0,
            "oi": 129170
          },
          {
            "strike": 295.0,
            "oi": 116025
          },
          {
            "strike": 280.0,
            "oi": 108275
          },
          {
            "strike": 275.0,
            "oi": 100307
          }
        ],
        "top_put_oi": [
          {
            "strike": 250.0,
            "oi": 264061
          },
          {
            "strike": 255.0,
            "oi": 236770
          },
          {
            "strike": 260.0,
            "oi": 225507
          },
          {
            "strike": 240.0,
            "oi": 210651
          },
          {
            "strike": 265.0,
            "oi": 131971
          }
        ],
        "gamma_walls": [
          {
            "strike": 260.0,
            "net_gex": -715811559,
            "call_oi": 47669,
            "put_oi": 225507
          },
          {
            "strike": 255.0,
            "net_gex": -493507573,
            "call_oi": 10192,
            "put_oi": 236770
          },
          {
            "strike": 250.0,
            "net_gex": -303306130,
            "call_oi": 7581,
            "put_oi": 264061
          },
          {
            "strike": 262.0,
            "net_gex": -296019529,
            "call_oi": 14791,
            "put_oi": 65187
          },
          {
            "strike": 263.0,
            "net_gex": -274184456,
            "call_oi": 10873,
            "put_oi": 63729
          },
          {
            "strike": 257.0,
            "net_gex": -251431095,
            "call_oi": 7518,
            "put_oi": 71144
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
      "price": 336.0449,
      "price_change": 1.03,
      "price_change_pct": 0.31,
      "iv30": 25.6,
      "iv30_change": -1.07,
      "as_of": "2026-12-17 14:31:31",
      "contracts": 7998,
      "total_call_oi": 3715623,
      "total_put_oi": 1504165,
      "total_call_vol": 126044,
      "total_put_vol": 57247,
      "put_call_oi_ratio": 0.4,
      "put_call_vol_ratio": 0.45,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-22",
          "dte": 5,
          "atm_strike": 336.0,
          "straddle": 7.9,
          "expected_move": 6.71,
          "expected_move_pct": 2.0,
          "upper": 342.76,
          "lower": 329.33,
          "atm_iv": 24.4
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 29,
          "atm_strike": 336.0,
          "straddle": 19.62,
          "expected_move": 16.68,
          "expected_move_pct": 4.96,
          "upper": 352.73,
          "lower": 319.36,
          "atm_iv": 25.7
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 64,
          "atm_strike": 335.0,
          "straddle": 28.88,
          "expected_move": 24.54,
          "expected_move_pct": 7.3,
          "upper": 360.59,
          "lower": 311.5,
          "atm_iv": 25.5
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 450.0,
          "oi": 154175,
          "vol": 184
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 85550,
          "vol": 4382
        },
        "max_pain": 350.0,
        "top_call_oi": [
          {
            "strike": 450.0,
            "oi": 154175
          },
          {
            "strike": 490.0,
            "oi": 139075
          },
          {
            "strike": 485.0,
            "oi": 115652
          },
          {
            "strike": 495.0,
            "oi": 83479
          },
          {
            "strike": 400.0,
            "oi": 81406
          }
        ],
        "top_put_oi": [
          {
            "strike": 330.0,
            "oi": 85550
          },
          {
            "strike": 335.0,
            "oi": 82628
          },
          {
            "strike": 350.0,
            "oi": 61144
          },
          {
            "strike": 320.0,
            "oi": 44808
          },
          {
            "strike": 280.0,
            "oi": 40182
          }
        ],
        "gamma_walls": [
          {
            "strike": 335.0,
            "net_gex": -172187742,
            "call_oi": 5208,
            "put_oi": 82628
          },
          {
            "strike": 330.0,
            "net_gex": -149497723,
            "call_oi": 8005,
            "put_oi": 85550
          },
          {
            "strike": 320.0,
            "net_gex": -49025069,
            "call_oi": 6205,
            "put_oi": 44808
          },
          {
            "strike": 355.0,
            "net_gex": -41850971,
            "call_oi": 17028,
            "put_oi": 38359
          },
          {
            "strike": 353.0,
            "net_gex": 26817437,
            "call_oi": 21965,
            "put_oi": 857
          },
          {
            "strike": 370.0,
            "net_gex": 21114744,
            "call_oi": 59286,
            "put_oi": 11326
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
      "price": 135.92,
      "price_change": 3.6,
      "price_change_pct": 2.72,
      "iv30": 35.04,
      "iv30_change": 0.08,
      "as_of": "2026-12-17 14:31:25",
      "contracts": 5640,
      "total_call_oi": 652824,
      "total_put_oi": 782430,
      "total_call_vol": 33763,
      "total_put_vol": 29290,
      "put_call_oi_ratio": 1.2,
      "put_call_vol_ratio": 0.87,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-23",
          "dte": 6,
          "atm_strike": 136.0,
          "straddle": 5.89,
          "expected_move": 5.01,
          "expected_move_pct": 3.69,
          "upper": 140.93,
          "lower": 130.91,
          "atm_iv": 34.4
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 29,
          "atm_strike": 136.0,
          "straddle": 11.1,
          "expected_move": 9.43,
          "expected_move_pct": 6.94,
          "upper": 145.35,
          "lower": 126.48,
          "atm_iv": 35.1
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 64,
          "atm_strike": 135.0,
          "straddle": 16.65,
          "expected_move": 14.15,
          "expected_move_pct": 10.41,
          "upper": 150.07,
          "lower": 121.77,
          "atm_iv": 36.9
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 145.0,
          "oi": 22100,
          "vol": 688
        },
        "put_wall": {
          "strike": 120.0,
          "oi": 36630,
          "vol": 1528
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
            "net_gex": 11186871,
            "call_oi": 15626,
            "put_oi": 1427
          },
          {
            "strike": 144.0,
            "net_gex": 8038704,
            "call_oi": 21252,
            "put_oi": 618
          },
          {
            "strike": 120.0,
            "net_gex": -7657084,
            "call_oi": 4390,
            "put_oi": 36630
          },
          {
            "strike": 130.0,
            "net_gex": -5695472,
            "call_oi": 5634,
            "put_oi": 11163
          },
          {
            "strike": 135.0,
            "net_gex": 5394279,
            "call_oi": 13286,
            "put_oi": 7140
          },
          {
            "strike": 145.0,
            "net_gex": 5375496,
            "call_oi": 22100,
            "put_oi": 2723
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
      "price": 39.03,
      "price_change": 0.8,
      "price_change_pct": 2.08,
      "iv30": 49.92,
      "iv30_change": 0.11,
      "as_of": "2026-12-17 14:31:17",
      "contracts": 4908,
      "total_call_oi": 4428300,
      "total_put_oi": 1570731,
      "total_call_vol": 139235,
      "total_put_vol": 86692,
      "put_call_oi_ratio": 0.35,
      "put_call_vol_ratio": 0.62,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-21",
          "dte": 4,
          "atm_strike": 39.0,
          "straddle": 1.86,
          "expected_move": 1.59,
          "expected_move_pct": 4.06,
          "upper": 40.62,
          "lower": 37.44,
          "atm_iv": 48.2
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 29,
          "atm_strike": 39.0,
          "straddle": 4.45,
          "expected_move": 3.78,
          "expected_move_pct": 9.69,
          "upper": 42.81,
          "lower": 35.25,
          "atm_iv": 50.0
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 64,
          "atm_strike": 39.0,
          "straddle": 6.26,
          "expected_move": 5.33,
          "expected_move_pct": 13.64,
          "upper": 44.36,
          "lower": 33.7,
          "atm_iv": 48.2
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 60.0,
          "oi": 122434,
          "vol": 692
        },
        "put_wall": {
          "strike": 35.0,
          "oi": 66180,
          "vol": 19125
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
            "net_gex": 5730991,
            "call_oi": 71496,
            "put_oi": 31072
          },
          {
            "strike": 43.5,
            "net_gex": 4940883,
            "call_oi": 66597,
            "put_oi": 2176
          },
          {
            "strike": 37.0,
            "net_gex": -3581437,
            "call_oi": 4492,
            "put_oi": 21750
          },
          {
            "strike": 36.5,
            "net_gex": -3567751,
            "call_oi": 1067,
            "put_oi": 30594
          },
          {
            "strike": 35.0,
            "net_gex": -3511088,
            "call_oi": 25657,
            "put_oi": 66180
          },
          {
            "strike": 43.0,
            "net_gex": 2607103,
            "call_oi": 45927,
            "put_oi": 15985
          }
        ]
      },
      "flagged_count": 2,
      "flagged_call_premium": 156672,
      "flagged_put_premium": 1046888,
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
          "open_interest": 2314,
          "ratio": 4.2,
          "price": 1.07,
          "premium": 1046888,
          "iv": 0.51,
          "dte": 36
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 36.0,
          "volume": 544,
          "open_interest": 176,
          "ratio": 3.1,
          "price": 2.88,
          "premium": 156672,
          "iv": 0.5212,
          "dte": 14
        }
      ]
    }
  }
};
