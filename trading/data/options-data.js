window.OPTIONS_DATA = {
  "generated": "2026-12-09T22:42:07Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 725.3,
      "price_change": 0.39,
      "price_change_pct": 0.05,
      "iv30": 17.04,
      "iv30_change": 0.0,
      "as_of": "2026-12-09 22:41:42",
      "contracts": 13818,
      "total_call_oi": 6730558,
      "total_put_oi": 10312121,
      "total_call_vol": 5318958,
      "total_put_vol": 6357237,
      "put_call_oi_ratio": 1.53,
      "put_call_vol_ratio": 1.2,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-14",
          "dte": 5,
          "atm_strike": 725.0,
          "straddle": 12.39,
          "expected_move": 10.53,
          "expected_move_pct": 1.45,
          "upper": 735.83,
          "lower": 714.77,
          "atm_iv": 18.3
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 30,
          "atm_strike": 725.0,
          "straddle": 28.57,
          "expected_move": 24.28,
          "expected_move_pct": 3.35,
          "upper": 749.58,
          "lower": 701.02,
          "atm_iv": 17.0
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 72,
          "atm_strike": 725.0,
          "straddle": 45.21,
          "expected_move": 38.43,
          "expected_move_pct": 5.3,
          "upper": 763.73,
          "lower": 686.87,
          "atm_iv": 17.4
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 775.0,
          "oi": 203738,
          "vol": 11190
        },
        "put_wall": {
          "strike": 700.0,
          "oi": 218205,
          "vol": 178853
        },
        "max_pain": 730.0,
        "top_call_oi": [
          {
            "strike": 775.0,
            "oi": 203738
          },
          {
            "strike": 750.0,
            "oi": 183362
          },
          {
            "strike": 800.0,
            "oi": 126331
          },
          {
            "strike": 760.0,
            "oi": 108920
          },
          {
            "strike": 770.0,
            "oi": 102995
          }
        ],
        "top_put_oi": [
          {
            "strike": 700.0,
            "oi": 218205
          },
          {
            "strike": 705.0,
            "oi": 174266
          },
          {
            "strike": 715.0,
            "oi": 162012
          },
          {
            "strike": 660.0,
            "oi": 160900
          },
          {
            "strike": 650.0,
            "oi": 158217
          }
        ],
        "gamma_walls": [
          {
            "strike": 730.0,
            "net_gex": -848264162,
            "call_oi": 62881,
            "put_oi": 138182
          },
          {
            "strike": 715.0,
            "net_gex": -812397332,
            "call_oi": 15062,
            "put_oi": 162012
          },
          {
            "strike": 700.0,
            "net_gex": -811003799,
            "call_oi": 26979,
            "put_oi": 218205
          },
          {
            "strike": 720.0,
            "net_gex": -748329368,
            "call_oi": 40842,
            "put_oi": 114915
          },
          {
            "strike": 710.0,
            "net_gex": -696401188,
            "call_oi": 21835,
            "put_oi": 135033
          },
          {
            "strike": 750.0,
            "net_gex": 515110149,
            "call_oi": 183362,
            "put_oi": 52495
          }
        ]
      },
      "flagged_count": 20,
      "flagged_call_premium": 70048433,
      "flagged_put_premium": 13602114,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2026-12-23",
          "type": "call",
          "strike": 665.0,
          "volume": 1594,
          "open_interest": 0,
          "ratio": null,
          "price": 58.24,
          "premium": 9283456,
          "iv": 0.2865,
          "dte": 14
        },
        {
          "expiry": "2026-12-23",
          "type": "call",
          "strike": 655.0,
          "volume": 1245,
          "open_interest": 0,
          "ratio": null,
          "price": 63.25,
          "premium": 7874625,
          "iv": 0.2846,
          "dte": 14
        },
        {
          "expiry": "2027-05-28",
          "type": "put",
          "strike": 700.0,
          "volume": 2711,
          "open_interest": 561,
          "ratio": 4.8,
          "price": 25.9,
          "premium": 7021490,
          "iv": 0.2007,
          "dte": 170
        },
        {
          "expiry": "2026-12-18",
          "type": "call",
          "strike": 727.0,
          "volume": 9097,
          "open_interest": 1550,
          "ratio": 5.9,
          "price": 7.45,
          "premium": 6777265,
          "iv": 0.1871,
          "dte": 9
        },
        {
          "expiry": "2026-12-22",
          "type": "call",
          "strike": 620.0,
          "volume": 609,
          "open_interest": 0,
          "ratio": null,
          "price": 106.3,
          "premium": 6473670,
          "iv": 0.346,
          "dte": 13
        },
        {
          "expiry": "2027-06-17",
          "type": "call",
          "strike": 625.0,
          "volume": 548,
          "open_interest": 158,
          "ratio": 3.5,
          "price": 114.49,
          "premium": 6274052,
          "iv": 0.2489,
          "dte": 190
        },
        {
          "expiry": "2026-12-22",
          "type": "call",
          "strike": 625.0,
          "volume": 598,
          "open_interest": 0,
          "ratio": null,
          "price": 102.82,
          "premium": 6148636,
          "iv": 0.0,
          "dte": 13
        },
        {
          "expiry": "2026-12-22",
          "type": "call",
          "strike": 640.0,
          "volume": 531,
          "open_interest": 0,
          "ratio": null,
          "price": 87.02,
          "premium": 4620762,
          "iv": 0.304,
          "dte": 13
        },
        {
          "expiry": "2026-12-23",
          "type": "call",
          "strike": 670.0,
          "volume": 805,
          "open_interest": 0,
          "ratio": null,
          "price": 52.62,
          "premium": 4235910,
          "iv": 0.2789,
          "dte": 14
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 723.0,
          "volume": 2940,
          "open_interest": 528,
          "ratio": 5.6,
          "price": 13.8,
          "premium": 4057200,
          "iv": 0.1751,
          "dte": 22
        }
      ]
    },
    "QQQ": {
      "price": 655.12,
      "price_change": 3.96,
      "price_change_pct": 0.61,
      "iv30": 26.25,
      "iv30_change": 0.0,
      "as_of": "2026-12-09 22:41:52",
      "contracts": 12668,
      "total_call_oi": 7037146,
      "total_put_oi": 8015350,
      "total_call_vol": 3209995,
      "total_put_vol": 3547330,
      "put_call_oi_ratio": 1.14,
      "put_call_vol_ratio": 1.11,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-14",
          "dte": 5,
          "atm_strike": 655.0,
          "straddle": 18.28,
          "expected_move": 15.54,
          "expected_move_pct": 2.37,
          "upper": 670.66,
          "lower": 639.58,
          "atm_iv": 30.6
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 30,
          "atm_strike": 655.0,
          "straddle": 39.27,
          "expected_move": 33.38,
          "expected_move_pct": 5.09,
          "upper": 688.5,
          "lower": 621.74,
          "atm_iv": 26.5
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 72,
          "atm_strike": 655.0,
          "straddle": 60.38,
          "expected_move": 51.33,
          "expected_move_pct": 7.83,
          "upper": 706.45,
          "lower": 603.79,
          "atm_iv": 25.9
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 715.0,
          "oi": 215946,
          "vol": 5214
        },
        "put_wall": {
          "strike": 600.0,
          "oi": 180839,
          "vol": 53697
        },
        "max_pain": 665.0,
        "top_call_oi": [
          {
            "strike": 715.0,
            "oi": 215946
          },
          {
            "strike": 700.0,
            "oi": 212767
          },
          {
            "strike": 680.0,
            "oi": 196761
          },
          {
            "strike": 720.0,
            "oi": 139089
          },
          {
            "strike": 800.0,
            "oi": 135216
          }
        ],
        "top_put_oi": [
          {
            "strike": 600.0,
            "oi": 180839
          },
          {
            "strike": 550.0,
            "oi": 172702
          },
          {
            "strike": 650.0,
            "oi": 169216
          },
          {
            "strike": 620.0,
            "oi": 165938
          },
          {
            "strike": 580.0,
            "oi": 143368
          }
        ],
        "gamma_walls": [
          {
            "strike": 635.0,
            "net_gex": -439806491,
            "call_oi": 10974,
            "put_oi": 119726
          },
          {
            "strike": 640.0,
            "net_gex": -425507256,
            "call_oi": 25014,
            "put_oi": 123993
          },
          {
            "strike": 620.0,
            "net_gex": -387602183,
            "call_oi": 15908,
            "put_oi": 165938
          },
          {
            "strike": 630.0,
            "net_gex": -386583047,
            "call_oi": 19588,
            "put_oi": 138740
          },
          {
            "strike": 650.0,
            "net_gex": -369505973,
            "call_oi": 65506,
            "put_oi": 169216
          },
          {
            "strike": 645.0,
            "net_gex": -323051333,
            "call_oi": 27513,
            "put_oi": 87967
          }
        ]
      },
      "flagged_count": 4,
      "flagged_call_premium": 3460522,
      "flagged_put_premium": 24334620,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2028-06-16",
          "type": "put",
          "strike": 560.0,
          "volume": 4506,
          "open_interest": 646,
          "ratio": 7.0,
          "price": 35.7,
          "premium": 16086420,
          "iv": 0.2807,
          "dte": 555
        },
        {
          "expiry": "2027-02-26",
          "type": "put",
          "strike": 650.0,
          "volume": 2796,
          "open_interest": 447,
          "ratio": 6.3,
          "price": 29.5,
          "premium": 8248200,
          "iv": 0.2619,
          "dte": 79
        },
        {
          "expiry": "2027-01-22",
          "type": "call",
          "strike": 650.0,
          "volume": 753,
          "open_interest": 75,
          "ratio": 10.0,
          "price": 26.5,
          "premium": 1995450,
          "iv": 0.2612,
          "dte": 44
        },
        {
          "expiry": "2026-12-21",
          "type": "call",
          "strike": 650.0,
          "volume": 889,
          "open_interest": 172,
          "ratio": 5.2,
          "price": 16.48,
          "premium": 1465072,
          "iv": 0.2906,
          "dte": 12
        }
      ]
    },
    "IWM": {
      "price": 272.86,
      "price_change": 1.95,
      "price_change_pct": 0.72,
      "iv30": 19.63,
      "iv30_change": 0.0,
      "as_of": "2026-12-09 22:41:48",
      "contracts": 5170,
      "total_call_oi": 3240739,
      "total_put_oi": 7366799,
      "total_call_vol": 760787,
      "total_put_vol": 1065121,
      "put_call_oi_ratio": 2.27,
      "put_call_vol_ratio": 1.4,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-14",
          "dte": 5,
          "atm_strike": 273.0,
          "straddle": 5.59,
          "expected_move": 4.75,
          "expected_move_pct": 1.74,
          "upper": 277.61,
          "lower": 268.11,
          "atm_iv": 21.9
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 30,
          "atm_strike": 273.0,
          "straddle": 12.19,
          "expected_move": 10.36,
          "expected_move_pct": 3.8,
          "upper": 283.22,
          "lower": 262.5,
          "atm_iv": 19.4
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 72,
          "atm_strike": 275.0,
          "straddle": 19.28,
          "expected_move": 16.39,
          "expected_move_pct": 6.01,
          "upper": 289.25,
          "lower": 256.47,
          "atm_iv": 19.5
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 300.0,
          "oi": 133466,
          "vol": 2237
        },
        "put_wall": {
          "strike": 260.0,
          "oi": 241369,
          "vol": 98018
        },
        "max_pain": 275.0,
        "top_call_oi": [
          {
            "strike": 300.0,
            "oi": 133466
          },
          {
            "strike": 290.0,
            "oi": 131518
          },
          {
            "strike": 295.0,
            "oi": 110740
          },
          {
            "strike": 280.0,
            "oi": 103961
          },
          {
            "strike": 285.0,
            "oi": 100882
          }
        ],
        "top_put_oi": [
          {
            "strike": 260.0,
            "oi": 241369
          },
          {
            "strike": 250.0,
            "oi": 230457
          },
          {
            "strike": 240.0,
            "oi": 209650
          },
          {
            "strike": 270.0,
            "oi": 208968
          },
          {
            "strike": 255.0,
            "oi": 189395
          }
        ],
        "gamma_walls": [
          {
            "strike": 270.0,
            "net_gex": -431932635,
            "call_oi": 49017,
            "put_oi": 208968
          },
          {
            "strike": 260.0,
            "net_gex": -296880748,
            "call_oi": 30840,
            "put_oi": 241369
          },
          {
            "strike": 265.0,
            "net_gex": -234910724,
            "call_oi": 40231,
            "put_oi": 162861
          },
          {
            "strike": 269.0,
            "net_gex": -172106809,
            "call_oi": 5111,
            "put_oi": 51746
          },
          {
            "strike": 255.0,
            "net_gex": -169218384,
            "call_oi": 8046,
            "put_oi": 189395
          },
          {
            "strike": 275.0,
            "net_gex": -148168726,
            "call_oi": 85775,
            "put_oi": 142979
          }
        ]
      },
      "flagged_count": 3,
      "flagged_call_premium": 19241442,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "russell",
      "name": "Russell 2000 ETF",
      "min_premium": 500000,
      "flagged": [
        {
          "expiry": "2028-12-15",
          "type": "call",
          "strike": 270.0,
          "volume": 4000,
          "open_interest": 232,
          "ratio": 17.2,
          "price": 42.89,
          "premium": 17156000,
          "iv": 0.223,
          "dte": 737
        },
        {
          "expiry": "2027-04-16",
          "type": "call",
          "strike": 275.0,
          "volume": 1208,
          "open_interest": 144,
          "ratio": 8.4,
          "price": 11.6,
          "premium": 1401280,
          "iv": 0.201,
          "dte": 128
        },
        {
          "expiry": "2026-12-17",
          "type": "call",
          "strike": 275.0,
          "volume": 3438,
          "open_interest": 155,
          "ratio": 22.2,
          "price": 1.99,
          "premium": 684162,
          "iv": 0.2068,
          "dte": 8
        }
      ]
    },
    "GLD": {
      "price": 351.4,
      "price_change": 8.1,
      "price_change_pct": 2.35,
      "iv30": 26.91,
      "iv30_change": 0.0,
      "as_of": "2026-12-09 22:41:42",
      "contracts": 8212,
      "total_call_oi": 3581567,
      "total_put_oi": 1503289,
      "total_call_vol": 315799,
      "total_put_vol": 154614,
      "put_call_oi_ratio": 0.42,
      "put_call_vol_ratio": 0.49,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-14",
          "dte": 5,
          "atm_strike": 351.0,
          "straddle": 9.88,
          "expected_move": 8.39,
          "expected_move_pct": 2.39,
          "upper": 359.79,
          "lower": 343.01,
          "atm_iv": 30.0
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 30,
          "atm_strike": 350.0,
          "straddle": 21.8,
          "expected_move": 18.53,
          "expected_move_pct": 5.27,
          "upper": 369.93,
          "lower": 332.87,
          "atm_iv": 27.0
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 72,
          "atm_strike": 350.0,
          "straddle": 32.55,
          "expected_move": 27.67,
          "expected_move_pct": 7.87,
          "upper": 379.07,
          "lower": 323.73,
          "atm_iv": 26.0
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 450.0,
          "oi": 154953,
          "vol": 659
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 86335,
          "vol": 8578
        },
        "max_pain": 350.0,
        "top_call_oi": [
          {
            "strike": 450.0,
            "oi": 154953
          },
          {
            "strike": 490.0,
            "oi": 139073
          },
          {
            "strike": 485.0,
            "oi": 115562
          },
          {
            "strike": 495.0,
            "oi": 83693
          },
          {
            "strike": 400.0,
            "oi": 79442
          }
        ],
        "top_put_oi": [
          {
            "strike": 330.0,
            "oi": 86335
          },
          {
            "strike": 335.0,
            "oi": 78733
          },
          {
            "strike": 350.0,
            "oi": 62943
          },
          {
            "strike": 355.0,
            "oi": 40932
          },
          {
            "strike": 280.0,
            "oi": 39737
          }
        ],
        "gamma_walls": [
          {
            "strike": 335.0,
            "net_gex": -95703137,
            "call_oi": 6637,
            "put_oi": 78733
          },
          {
            "strike": 352.0,
            "net_gex": 94005137,
            "call_oi": 8021,
            "put_oi": 3896
          },
          {
            "strike": 330.0,
            "net_gex": -87498144,
            "call_oi": 8902,
            "put_oi": 86335
          },
          {
            "strike": 353.0,
            "net_gex": 51274118,
            "call_oi": 20409,
            "put_oi": 988
          },
          {
            "strike": 350.0,
            "net_gex": 49654269,
            "call_oi": 55303,
            "put_oi": 62943
          },
          {
            "strike": 370.0,
            "net_gex": 47276525,
            "call_oi": 50927,
            "put_oi": 20159
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 1053000,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "xauusd",
      "name": "Gold ETF",
      "min_premium": 250000,
      "flagged": [
        {
          "expiry": "2027-09-17",
          "type": "call",
          "strike": 530.0,
          "volume": 3510,
          "open_interest": 65,
          "ratio": 54.0,
          "price": 3.0,
          "premium": 1053000,
          "iv": 0.2892,
          "dte": 282
        }
      ]
    },
    "USO": {
      "price": 137.5,
      "price_change": 0.05,
      "price_change_pct": 0.04,
      "iv30": 33.34,
      "iv30_change": -1.71,
      "as_of": "2026-12-09 22:41:48",
      "contracts": 5682,
      "total_call_oi": 639943,
      "total_put_oi": 757861,
      "total_call_vol": 53965,
      "total_put_vol": 38711,
      "put_call_oi_ratio": 1.18,
      "put_call_vol_ratio": 0.72,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-16",
          "dte": 7,
          "atm_strike": 137.0,
          "straddle": 5.04,
          "expected_move": 4.28,
          "expected_move_pct": 3.11,
          "upper": 141.78,
          "lower": 133.22,
          "atm_iv": 33.1
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 30,
          "atm_strike": 137.5,
          "straddle": 10.4,
          "expected_move": 8.84,
          "expected_move_pct": 6.43,
          "upper": 146.34,
          "lower": 128.66,
          "atm_iv": 33.1
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 72,
          "atm_strike": 135.0,
          "straddle": 17.5,
          "expected_move": 14.88,
          "expected_move_pct": 10.82,
          "upper": 152.38,
          "lower": 122.62,
          "atm_iv": 36.1
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 145.0,
          "oi": 25007,
          "vol": 1721
        },
        "put_wall": {
          "strike": 100.0,
          "oi": 25741,
          "vol": 520
        },
        "max_pain": 135.0,
        "top_call_oi": [
          {
            "strike": 145.0,
            "oi": 25007
          },
          {
            "strike": 170.0,
            "oi": 20876
          },
          {
            "strike": 200.0,
            "oi": 19055
          },
          {
            "strike": 185.0,
            "oi": 17375
          },
          {
            "strike": 152.0,
            "oi": 16994
          }
        ],
        "top_put_oi": [
          {
            "strike": 100.0,
            "oi": 25741
          },
          {
            "strike": 80.0,
            "oi": 24030
          },
          {
            "strike": 130.0,
            "oi": 23099
          },
          {
            "strike": 120.0,
            "oi": 16161
          },
          {
            "strike": 125.0,
            "oi": 13122
          }
        ],
        "gamma_walls": [
          {
            "strike": 145.0,
            "net_gex": 11050185,
            "call_oi": 25007,
            "put_oi": 3021
          },
          {
            "strike": 130.0,
            "net_gex": -7987605,
            "call_oi": 3602,
            "put_oi": 23099
          },
          {
            "strike": 138.0,
            "net_gex": 4335736,
            "call_oi": 3386,
            "put_oi": 1761
          },
          {
            "strike": 140.0,
            "net_gex": 4320314,
            "call_oi": 12895,
            "put_oi": 7677
          },
          {
            "strike": 152.0,
            "net_gex": 4044007,
            "call_oi": 16994,
            "put_oi": 536
          },
          {
            "strike": 150.0,
            "net_gex": 3754157,
            "call_oi": 15029,
            "put_oi": 3593
          }
        ]
      },
      "flagged_count": 4,
      "flagged_call_premium": 723948,
      "flagged_put_premium": 499847,
      "ok": true,
      "slug": "oil",
      "name": "WTI Crude Oil ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 147.0,
          "volume": 2021,
          "open_interest": 156,
          "ratio": 13.0,
          "price": 2.44,
          "premium": 493124,
          "iv": 0.3419,
          "dte": 37
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 130.0,
          "volume": 1154,
          "open_interest": 48,
          "ratio": 24.0,
          "price": 2.23,
          "premium": 257342,
          "iv": 0.3451,
          "dte": 30
        },
        {
          "expiry": "2026-12-18",
          "type": "put",
          "strike": 128.0,
          "volume": 5389,
          "open_interest": 507,
          "ratio": 10.6,
          "price": 0.45,
          "premium": 242505,
          "iv": 0.3986,
          "dte": 9
        },
        {
          "expiry": "2026-12-18",
          "type": "call",
          "strike": 148.0,
          "volume": 5368,
          "open_interest": 540,
          "ratio": 9.9,
          "price": 0.43,
          "premium": 230824,
          "iv": 0.394,
          "dte": 9
        }
      ]
    },
    "SLV": {
      "price": 42.4,
      "price_change": 1.79,
      "price_change_pct": 4.4,
      "iv30": 50.91,
      "iv30_change": 1.79,
      "as_of": "2026-12-09 22:41:43",
      "contracts": 4988,
      "total_call_oi": 4304990,
      "total_put_oi": 1600234,
      "total_call_vol": 305472,
      "total_put_vol": 106996,
      "put_call_oi_ratio": 0.37,
      "put_call_vol_ratio": 0.35,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-14",
          "dte": 5,
          "atm_strike": 42.5,
          "straddle": 2.39,
          "expected_move": 2.03,
          "expected_move_pct": 4.79,
          "upper": 44.43,
          "lower": 40.37,
          "atm_iv": 60.2
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 30,
          "atm_strike": 42.0,
          "straddle": 4.96,
          "expected_move": 4.21,
          "expected_move_pct": 9.93,
          "upper": 46.61,
          "lower": 38.19,
          "atm_iv": 51.1
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 72,
          "atm_strike": 42.0,
          "straddle": 7.17,
          "expected_move": 6.1,
          "expected_move_pct": 14.38,
          "upper": 48.5,
          "lower": 36.3,
          "atm_iv": 47.9
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 60.0,
          "oi": 122444,
          "vol": 2468
        },
        "put_wall": {
          "strike": 35.0,
          "oi": 70902,
          "vol": 4243
        },
        "max_pain": 43.5,
        "top_call_oi": [
          {
            "strike": 60.0,
            "oi": 122444
          },
          {
            "strike": 100.0,
            "oi": 110625
          },
          {
            "strike": 210.0,
            "oi": 106271
          },
          {
            "strike": 55.0,
            "oi": 101182
          },
          {
            "strike": 50.0,
            "oi": 93435
          }
        ],
        "top_put_oi": [
          {
            "strike": 35.0,
            "oi": 70902
          },
          {
            "strike": 50.0,
            "oi": 57668
          },
          {
            "strike": 45.0,
            "oi": 54802
          },
          {
            "strike": 30.0,
            "oi": 50960
          },
          {
            "strike": 40.0,
            "oi": 45109
          }
        ],
        "gamma_walls": [
          {
            "strike": 42.5,
            "net_gex": 9952218,
            "call_oi": 14212,
            "put_oi": 2564
          },
          {
            "strike": 43.0,
            "net_gex": 3992482,
            "call_oi": 43530,
            "put_oi": 15904
          },
          {
            "strike": 45.0,
            "net_gex": 3230845,
            "call_oi": 78069,
            "put_oi": 54802
          },
          {
            "strike": 44.0,
            "net_gex": 3091661,
            "call_oi": 27425,
            "put_oi": 6784
          },
          {
            "strike": 46.0,
            "net_gex": 2962281,
            "call_oi": 47517,
            "put_oi": 20920
          },
          {
            "strike": 42.0,
            "net_gex": 2923015,
            "call_oi": 31815,
            "put_oi": 20846
          }
        ]
      },
      "flagged_count": 3,
      "flagged_call_premium": 628888,
      "flagged_put_premium": 130624,
      "ok": true,
      "slug": "xagusd",
      "name": "Silver ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2026-12-21",
          "type": "call",
          "strike": 42.0,
          "volume": 2115,
          "open_interest": 32,
          "ratio": 66.1,
          "price": 1.96,
          "premium": 414540,
          "iv": 0.5661,
          "dte": 12
        },
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 48.0,
          "volume": 2614,
          "open_interest": 811,
          "ratio": 3.2,
          "price": 0.82,
          "premium": 214348,
          "iv": 0.5265,
          "dte": 30
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 40.5,
          "volume": 628,
          "open_interest": 18,
          "ratio": 34.9,
          "price": 2.08,
          "premium": 130624,
          "iv": 0.5193,
          "dte": 30
        }
      ]
    }
  }
};
