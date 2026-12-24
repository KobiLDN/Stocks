window.OPTIONS_DATA = {
  "generated": "2026-12-24T15:00:56Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 738.455,
      "price_change": 4.01,
      "price_change_pct": 0.55,
      "iv30": 11.8,
      "iv30_change": -0.28,
      "as_of": "2026-12-24 15:00:23",
      "contracts": 13996,
      "total_call_oi": 6903055,
      "total_put_oi": 9296891,
      "total_call_vol": 817393,
      "total_put_vol": 274696,
      "put_call_oi_ratio": 1.35,
      "put_call_vol_ratio": 0.34,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-29",
          "dte": 5,
          "atm_strike": 738.0,
          "straddle": 5.7,
          "expected_move": 4.84,
          "expected_move_pct": 0.66,
          "upper": 743.3,
          "lower": 733.61,
          "atm_iv": 8.0
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 29,
          "atm_strike": 738.0,
          "straddle": 20.56,
          "expected_move": 17.48,
          "expected_move_pct": 2.37,
          "upper": 755.94,
          "lower": 720.97,
          "atm_iv": 12.1
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 85,
          "atm_strike": 740.0,
          "straddle": 42.3,
          "expected_move": 35.95,
          "expected_move_pct": 4.87,
          "upper": 774.41,
          "lower": 702.5,
          "atm_iv": 14.5
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 750.0,
          "oi": 317542,
          "vol": 13662
        },
        "put_wall": {
          "strike": 700.0,
          "oi": 143856,
          "vol": 3342
        },
        "max_pain": 725.0,
        "top_call_oi": [
          {
            "strike": 750.0,
            "oi": 317542
          },
          {
            "strike": 755.0,
            "oi": 191535
          },
          {
            "strike": 775.0,
            "oi": 174960
          },
          {
            "strike": 765.0,
            "oi": 146135
          },
          {
            "strike": 745.0,
            "oi": 124551
          }
        ],
        "top_put_oi": [
          {
            "strike": 700.0,
            "oi": 143856
          },
          {
            "strike": 650.0,
            "oi": 131653
          },
          {
            "strike": 660.0,
            "oi": 119043
          },
          {
            "strike": 550.0,
            "oi": 111228
          },
          {
            "strike": 605.0,
            "oi": 109525
          }
        ],
        "gamma_walls": [
          {
            "strike": 740.0,
            "net_gex": 3114359971,
            "call_oi": 112272,
            "put_oi": 31636
          },
          {
            "strike": 750.0,
            "net_gex": 2927621161,
            "call_oi": 317542,
            "put_oi": 25889
          },
          {
            "strike": 737.0,
            "net_gex": 1592012086,
            "call_oi": 46598,
            "put_oi": 5887
          },
          {
            "strike": 745.0,
            "net_gex": 1407193714,
            "call_oi": 124551,
            "put_oi": 34732
          },
          {
            "strike": 739.0,
            "net_gex": 1383795468,
            "call_oi": 27146,
            "put_oi": 2784
          },
          {
            "strike": 755.0,
            "net_gex": 1352904801,
            "call_oi": 191535,
            "put_oi": 8263
          }
        ]
      },
      "flagged_count": 4,
      "flagged_call_premium": 5840788,
      "flagged_put_premium": 3502796,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-09-30",
          "type": "call",
          "strike": 840.0,
          "volume": 4535,
          "open_interest": 1072,
          "ratio": 4.2,
          "price": 9.96,
          "premium": 4516860,
          "iv": 0.1322,
          "dte": 280
        },
        {
          "expiry": "2027-05-28",
          "type": "put",
          "strike": 725.0,
          "volume": 1000,
          "open_interest": 101,
          "ratio": 9.9,
          "price": 21.77,
          "premium": 2177000,
          "iv": 0.1727,
          "dte": 155
        },
        {
          "expiry": "2027-01-04",
          "type": "put",
          "strike": 734.0,
          "volume": 4556,
          "open_interest": 35,
          "ratio": 130.2,
          "price": 2.91,
          "premium": 1325796,
          "iv": 0.1004,
          "dte": 11
        },
        {
          "expiry": "2027-09-30",
          "type": "call",
          "strike": 890.0,
          "volume": 4534,
          "open_interest": 384,
          "ratio": 11.8,
          "price": 2.92,
          "premium": 1323928,
          "iv": 0.1237,
          "dte": 280
        }
      ]
    },
    "QQQ": {
      "price": 681.18,
      "price_change": 3.92,
      "price_change_pct": 0.58,
      "iv30": 17.14,
      "iv30_change": -0.5,
      "as_of": "2026-12-24 15:00:29",
      "contracts": 11664,
      "total_call_oi": 5691469,
      "total_put_oi": 6886910,
      "total_call_vol": 457984,
      "total_put_vol": 218824,
      "put_call_oi_ratio": 1.21,
      "put_call_vol_ratio": 0.48,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-29",
          "dte": 5,
          "atm_strike": 681.0,
          "straddle": 7.68,
          "expected_move": 6.53,
          "expected_move_pct": 0.96,
          "upper": 687.71,
          "lower": 674.65,
          "atm_iv": 11.7
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 29,
          "atm_strike": 681.0,
          "straddle": 26.84,
          "expected_move": 22.81,
          "expected_move_pct": 3.35,
          "upper": 703.99,
          "lower": 658.37,
          "atm_iv": 17.2
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 85,
          "atm_strike": 680.0,
          "straddle": 55.45,
          "expected_move": 47.14,
          "expected_move_pct": 6.92,
          "upper": 728.32,
          "lower": 634.04,
          "atm_iv": 20.8
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 700.0,
          "oi": 141293,
          "vol": 5278
        },
        "put_wall": {
          "strike": 600.0,
          "oi": 149827,
          "vol": 5816
        },
        "max_pain": 665.0,
        "top_call_oi": [
          {
            "strike": 700.0,
            "oi": 141293
          },
          {
            "strike": 680.0,
            "oi": 132741
          },
          {
            "strike": 690.0,
            "oi": 88908
          },
          {
            "strike": 670.0,
            "oi": 80438
          },
          {
            "strike": 685.0,
            "oi": 75210
          }
        ],
        "top_put_oi": [
          {
            "strike": 600.0,
            "oi": 149827
          },
          {
            "strike": 630.0,
            "oi": 141677
          },
          {
            "strike": 625.0,
            "oi": 115521
          },
          {
            "strike": 620.0,
            "oi": 112121
          },
          {
            "strike": 550.0,
            "oi": 108510
          }
        ],
        "gamma_walls": [
          {
            "strike": 680.0,
            "net_gex": 1495990533,
            "call_oi": 132741,
            "put_oi": 53244
          },
          {
            "strike": 685.0,
            "net_gex": 954388446,
            "call_oi": 75210,
            "put_oi": 12450
          },
          {
            "strike": 681.0,
            "net_gex": 819413777,
            "call_oi": 20741,
            "put_oi": 1441
          },
          {
            "strike": 690.0,
            "net_gex": 581995265,
            "call_oi": 88908,
            "put_oi": 18908
          },
          {
            "strike": 700.0,
            "net_gex": 496648842,
            "call_oi": 141293,
            "put_oi": 37979
          },
          {
            "strike": 682.0,
            "net_gex": 373375621,
            "call_oi": 14356,
            "put_oi": 1125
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
      "price": 268.29,
      "price_change": 1.52,
      "price_change_pct": 0.57,
      "iv30": 14.38,
      "iv30_change": -0.25,
      "as_of": "2026-12-24 15:00:24",
      "contracts": 6054,
      "total_call_oi": 2513466,
      "total_put_oi": 5336618,
      "total_call_vol": 95938,
      "total_put_vol": 42467,
      "put_call_oi_ratio": 2.12,
      "put_call_vol_ratio": 0.44,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-29",
          "dte": 5,
          "atm_strike": 268.0,
          "straddle": 2.55,
          "expected_move": 2.17,
          "expected_move_pct": 0.81,
          "upper": 270.46,
          "lower": 266.12,
          "atm_iv": 9.8
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 29,
          "atm_strike": 268.0,
          "straddle": 8.97,
          "expected_move": 7.62,
          "expected_move_pct": 2.84,
          "upper": 275.91,
          "lower": 260.67,
          "atm_iv": 14.6
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 85,
          "atm_strike": 270.0,
          "straddle": 18.0,
          "expected_move": 15.3,
          "expected_move_pct": 5.7,
          "upper": 283.59,
          "lower": 252.99,
          "atm_iv": 17.2
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 280.0,
          "oi": 76181,
          "vol": 127
        },
        "put_wall": {
          "strike": 250.0,
          "oi": 189813,
          "vol": 205
        },
        "max_pain": 266.0,
        "top_call_oi": [
          {
            "strike": 280.0,
            "oi": 76181
          },
          {
            "strike": 290.0,
            "oi": 69990
          },
          {
            "strike": 295.0,
            "oi": 67131
          },
          {
            "strike": 300.0,
            "oi": 53482
          },
          {
            "strike": 285.0,
            "oi": 52466
          }
        ],
        "top_put_oi": [
          {
            "strike": 250.0,
            "oi": 189813
          },
          {
            "strike": 255.0,
            "oi": 152513
          },
          {
            "strike": 260.0,
            "oi": 137089
          },
          {
            "strike": 240.0,
            "oi": 103709
          },
          {
            "strike": 253.0,
            "oi": 83891
          }
        ],
        "gamma_walls": [
          {
            "strike": 260.0,
            "net_gex": -192433486,
            "call_oi": 18465,
            "put_oi": 137089
          },
          {
            "strike": 255.0,
            "net_gex": -153604168,
            "call_oi": 6518,
            "put_oi": 152513
          },
          {
            "strike": 268.0,
            "net_gex": 145354753,
            "call_oi": 17710,
            "put_oi": 7707
          },
          {
            "strike": 269.0,
            "net_gex": 123622659,
            "call_oi": 15879,
            "put_oi": 4028
          },
          {
            "strike": 250.0,
            "net_gex": -113773549,
            "call_oi": 7036,
            "put_oi": 189813
          },
          {
            "strike": 262.0,
            "net_gex": -113377043,
            "call_oi": 8043,
            "put_oi": 57741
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
      "price": 332.6,
      "price_change": 1.29,
      "price_change_pct": 0.39,
      "iv30": 23.8,
      "iv30_change": -0.35,
      "as_of": "2026-12-24 15:00:24",
      "contracts": 7408,
      "total_call_oi": 3047643,
      "total_put_oi": 1365928,
      "total_call_vol": 13733,
      "total_put_vol": 4028,
      "put_call_oi_ratio": 0.45,
      "put_call_vol_ratio": 0.29,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-29",
          "dte": 5,
          "atm_strike": 333.0,
          "straddle": 5.44,
          "expected_move": 4.62,
          "expected_move_pct": 1.39,
          "upper": 337.22,
          "lower": 327.98,
          "atm_iv": 17.1
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 29,
          "atm_strike": 333.0,
          "straddle": 18.05,
          "expected_move": 15.34,
          "expected_move_pct": 4.61,
          "upper": 347.94,
          "lower": 317.26,
          "atm_iv": 23.9
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 85,
          "atm_strike": 335.0,
          "straddle": 31.25,
          "expected_move": 26.56,
          "expected_move_pct": 7.99,
          "upper": 359.16,
          "lower": 306.04,
          "atm_iv": 24.1
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 490.0,
          "oi": 81324,
          "vol": 1
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 79885,
          "vol": 483
        },
        "max_pain": 343.0,
        "top_call_oi": [
          {
            "strike": 490.0,
            "oi": 81324
          },
          {
            "strike": 450.0,
            "oi": 80065
          },
          {
            "strike": 495.0,
            "oi": 79079
          },
          {
            "strike": 350.0,
            "oi": 57123
          },
          {
            "strike": 485.0,
            "oi": 52663
          }
        ],
        "top_put_oi": [
          {
            "strike": 330.0,
            "oi": 79885
          },
          {
            "strike": 335.0,
            "oi": 78099
          },
          {
            "strike": 350.0,
            "oi": 50116
          },
          {
            "strike": 320.0,
            "oi": 38817
          },
          {
            "strike": 280.0,
            "oi": 38117
          }
        ],
        "gamma_walls": [
          {
            "strike": 330.0,
            "net_gex": -169590366,
            "call_oi": 8981,
            "put_oi": 79885
          },
          {
            "strike": 335.0,
            "net_gex": -148923689,
            "call_oi": 8081,
            "put_oi": 78099
          },
          {
            "strike": 320.0,
            "net_gex": -54192741,
            "call_oi": 6202,
            "put_oi": 38817
          },
          {
            "strike": 336.0,
            "net_gex": 53954846,
            "call_oi": 11315,
            "put_oi": 1387
          },
          {
            "strike": 340.0,
            "net_gex": 47011310,
            "call_oi": 29357,
            "put_oi": 10650
          },
          {
            "strike": 355.0,
            "net_gex": -26491673,
            "call_oi": 21512,
            "put_oi": 36546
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
      "price": 136.17,
      "price_change": -1.3,
      "price_change_pct": -0.95,
      "iv30": 33.19,
      "iv30_change": -0.83,
      "as_of": "2026-12-24 15:00:31",
      "contracts": 5506,
      "total_call_oi": 560323,
      "total_put_oi": 691472,
      "total_call_vol": 3663,
      "total_put_vol": 1823,
      "put_call_oi_ratio": 1.23,
      "put_call_vol_ratio": 0.5,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-30",
          "dte": 6,
          "atm_strike": 136.0,
          "straddle": 3.96,
          "expected_move": 3.36,
          "expected_move_pct": 2.47,
          "upper": 139.53,
          "lower": 132.81,
          "atm_iv": 27.7
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 29,
          "atm_strike": 136.0,
          "straddle": 10.18,
          "expected_move": 8.65,
          "expected_move_pct": 6.35,
          "upper": 144.82,
          "lower": 127.52,
          "atm_iv": 33.1
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 85,
          "atm_strike": 136.0,
          "straddle": 19.8,
          "expected_move": 16.83,
          "expected_move_pct": 12.36,
          "upper": 153.0,
          "lower": 119.34,
          "atm_iv": 37.9
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 144.0,
          "oi": 19960,
          "vol": 10
        },
        "put_wall": {
          "strike": 120.0,
          "oi": 16939,
          "vol": 5
        },
        "max_pain": 130.0,
        "top_call_oi": [
          {
            "strike": 144.0,
            "oi": 19960
          },
          {
            "strike": 200.0,
            "oi": 18336
          },
          {
            "strike": 150.0,
            "oi": 17720
          },
          {
            "strike": 160.0,
            "oi": 15324
          },
          {
            "strike": 145.0,
            "oi": 12315
          }
        ],
        "top_put_oi": [
          {
            "strike": 120.0,
            "oi": 16939
          },
          {
            "strike": 100.0,
            "oi": 16005
          },
          {
            "strike": 80.0,
            "oi": 15397
          },
          {
            "strike": 125.0,
            "oi": 13656
          },
          {
            "strike": 115.0,
            "oi": 12655
          }
        ],
        "gamma_walls": [
          {
            "strike": 138.0,
            "net_gex": 10922882,
            "call_oi": 6641,
            "put_oi": 1043
          },
          {
            "strike": 144.0,
            "net_gex": 10768873,
            "call_oi": 19960,
            "put_oi": 336
          },
          {
            "strike": 145.0,
            "net_gex": 4843107,
            "call_oi": 12315,
            "put_oi": 1862
          },
          {
            "strike": 135.0,
            "net_gex": 4666277,
            "call_oi": 4566,
            "put_oi": 3216
          },
          {
            "strike": 150.0,
            "net_gex": 4568787,
            "call_oi": 17720,
            "put_oi": 1711
          },
          {
            "strike": 125.0,
            "net_gex": -3188775,
            "call_oi": 4207,
            "put_oi": 13656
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
      "price": 38.28,
      "price_change": 0.42,
      "price_change_pct": 1.11,
      "iv30": 42.37,
      "iv30_change": -1.81,
      "as_of": "2026-12-24 15:00:26",
      "contracts": 4712,
      "total_call_oi": 4073508,
      "total_put_oi": 1396235,
      "total_call_vol": 19563,
      "total_put_vol": 6065,
      "put_call_oi_ratio": 0.34,
      "put_call_vol_ratio": 0.31,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-28",
          "dte": 4,
          "atm_strike": 38.5,
          "straddle": 0.84,
          "expected_move": 0.71,
          "expected_move_pct": 1.87,
          "upper": 38.99,
          "lower": 37.57,
          "atm_iv": 24.8
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 29,
          "atm_strike": 38.5,
          "straddle": 3.67,
          "expected_move": 3.12,
          "expected_move_pct": 8.15,
          "upper": 41.4,
          "lower": 35.16,
          "atm_iv": 42.3
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 85,
          "atm_strike": 38.0,
          "straddle": 6.38,
          "expected_move": 5.43,
          "expected_move_pct": 14.18,
          "upper": 43.71,
          "lower": 32.85,
          "atm_iv": 43.4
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
          "oi": 41661,
          "vol": 889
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
            "oi": 84358
          },
          {
            "strike": 50.0,
            "oi": 83609
          },
          {
            "strike": 55.0,
            "oi": 72200
          }
        ],
        "top_put_oi": [
          {
            "strike": 35.0,
            "oi": 41661
          },
          {
            "strike": 30.0,
            "oi": 38855
          },
          {
            "strike": 45.0,
            "oi": 37547
          },
          {
            "strike": 40.0,
            "oi": 37078
          },
          {
            "strike": 50.0,
            "oi": 29079
          }
        ],
        "gamma_walls": [
          {
            "strike": 40.0,
            "net_gex": 6323764,
            "call_oi": 84358,
            "put_oi": 37078
          },
          {
            "strike": 38.5,
            "net_gex": 5204138,
            "call_oi": 9310,
            "put_oi": 4260
          },
          {
            "strike": 43.5,
            "net_gex": 4698295,
            "call_oi": 64468,
            "put_oi": 2046
          },
          {
            "strike": 36.5,
            "net_gex": -3293117,
            "call_oi": 686,
            "put_oi": 27487
          },
          {
            "strike": 39.0,
            "net_gex": 3150816,
            "call_oi": 19363,
            "put_oi": 10521
          },
          {
            "strike": 38.0,
            "net_gex": 3090695,
            "call_oi": 13379,
            "put_oi": 9810
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 473860,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "xagusd",
      "name": "Silver ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2029-01-19",
          "type": "call",
          "strike": 85.0,
          "volume": 1634,
          "open_interest": 98,
          "ratio": 16.7,
          "price": 2.9,
          "premium": 473860,
          "iv": 0.4885,
          "dte": 757
        }
      ]
    }
  }
};
