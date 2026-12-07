window.OPTIONS_DATA = {
  "generated": "2026-12-07T19:45:59Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 719.74,
      "price_change": -8.34,
      "price_change_pct": -1.15,
      "iv30": 19.14,
      "iv30_change": 2.15,
      "as_of": "2026-12-07 19:44:38",
      "contracts": 13894,
      "total_call_oi": 6541237,
      "total_put_oi": 10084231,
      "total_call_vol": 4264602,
      "total_put_vol": 6002769,
      "put_call_oi_ratio": 1.54,
      "put_call_vol_ratio": 1.41,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-11",
          "dte": 4,
          "atm_strike": 720.0,
          "straddle": 14.95,
          "expected_move": 12.71,
          "expected_move_pct": 1.77,
          "upper": 732.45,
          "lower": 707.03,
          "atm_iv": 24.5
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 32,
          "atm_strike": 720.0,
          "straddle": 32.74,
          "expected_move": 27.83,
          "expected_move_pct": 3.87,
          "upper": 747.57,
          "lower": 691.91,
          "atm_iv": 19.1
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 74,
          "atm_strike": 720.0,
          "straddle": 49.28,
          "expected_move": 41.88,
          "expected_move_pct": 5.82,
          "upper": 761.62,
          "lower": 677.86,
          "atm_iv": 18.8
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 775.0,
          "oi": 302725,
          "vol": 11117
        },
        "put_wall": {
          "strike": 700.0,
          "oi": 215178,
          "vol": 90852
        },
        "max_pain": 734.0,
        "top_call_oi": [
          {
            "strike": 775.0,
            "oi": 302725
          },
          {
            "strike": 750.0,
            "oi": 147520
          },
          {
            "strike": 800.0,
            "oi": 126040
          },
          {
            "strike": 760.0,
            "oi": 108260
          },
          {
            "strike": 770.0,
            "oi": 102228
          }
        ],
        "top_put_oi": [
          {
            "strike": 700.0,
            "oi": 215178
          },
          {
            "strike": 660.0,
            "oi": 183728
          },
          {
            "strike": 685.0,
            "oi": 164154
          },
          {
            "strike": 730.0,
            "oi": 163099
          },
          {
            "strike": 650.0,
            "oi": 154672
          }
        ],
        "gamma_walls": [
          {
            "strike": 720.0,
            "net_gex": -1554720080,
            "call_oi": 33466,
            "put_oi": 115883
          },
          {
            "strike": 715.0,
            "net_gex": -1020250827,
            "call_oi": 13019,
            "put_oi": 111310
          },
          {
            "strike": 730.0,
            "net_gex": -947537015,
            "call_oi": 51082,
            "put_oi": 163099
          },
          {
            "strike": 710.0,
            "net_gex": -862223108,
            "call_oi": 18809,
            "put_oi": 149268
          },
          {
            "strike": 700.0,
            "net_gex": -851040281,
            "call_oi": 26474,
            "put_oi": 215178
          },
          {
            "strike": 725.0,
            "net_gex": -583927287,
            "call_oi": 27280,
            "put_oi": 88114
          }
        ]
      },
      "flagged_count": 14,
      "flagged_call_premium": 12138562,
      "flagged_put_premium": 28781510,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-05-28",
          "type": "put",
          "strike": 680.0,
          "volume": 2650,
          "open_interest": 194,
          "ratio": 13.7,
          "price": 21.73,
          "premium": 5758450,
          "iv": 0.2214,
          "dte": 172
        },
        {
          "expiry": "2026-12-17",
          "type": "put",
          "strike": 718.0,
          "volume": 5424,
          "open_interest": 10,
          "ratio": 542.4,
          "price": 9.47,
          "premium": 5136528,
          "iv": 0.2226,
          "dte": 10
        },
        {
          "expiry": "2026-12-18",
          "type": "call",
          "strike": 724.0,
          "volume": 5095,
          "open_interest": 816,
          "ratio": 6.2,
          "price": 8.59,
          "premium": 4376605,
          "iv": 0.2079,
          "dte": 11
        },
        {
          "expiry": "2026-12-18",
          "type": "put",
          "strike": 692.0,
          "volume": 10393,
          "open_interest": 0,
          "ratio": null,
          "price": 4.01,
          "premium": 4167593,
          "iv": 0.2708,
          "dte": 11
        },
        {
          "expiry": "2026-12-31",
          "type": "put",
          "strike": 701.0,
          "volume": 4578,
          "open_interest": 688,
          "ratio": 6.7,
          "price": 8.0,
          "premium": 3662400,
          "iv": 0.2242,
          "dte": 24
        },
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 715.0,
          "volume": 1367,
          "open_interest": 186,
          "ratio": 7.3,
          "price": 25.27,
          "premium": 3454409,
          "iv": 0.195,
          "dte": 53
        },
        {
          "expiry": "2026-12-31",
          "type": "put",
          "strike": 688.0,
          "volume": 5189,
          "open_interest": 1010,
          "ratio": 5.1,
          "price": 6.11,
          "premium": 3170479,
          "iv": 0.244,
          "dte": 24
        },
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 716.0,
          "volume": 1571,
          "open_interest": 47,
          "ratio": 33.4,
          "price": 19.38,
          "premium": 3044598,
          "iv": 0.1959,
          "dte": 32
        },
        {
          "expiry": "2027-01-22",
          "type": "put",
          "strike": 726.0,
          "volume": 986,
          "open_interest": 12,
          "ratio": 82.2,
          "price": 20.57,
          "premium": 2028202,
          "iv": 0.1816,
          "dte": 46
        },
        {
          "expiry": "2026-12-16",
          "type": "put",
          "strike": 680.0,
          "volume": 7252,
          "open_interest": 155,
          "ratio": 46.8,
          "price": 1.97,
          "premium": 1428644,
          "iv": 0.2967,
          "dte": 9
        }
      ]
    },
    "QQQ": {
      "price": 642.58,
      "price_change": -11.83,
      "price_change_pct": -1.81,
      "iv30": 29.05,
      "iv30_change": 2.76,
      "as_of": "2026-12-07 19:44:30",
      "contracts": 12840,
      "total_call_oi": 6891690,
      "total_put_oi": 7891899,
      "total_call_vol": 2947882,
      "total_put_vol": 3154954,
      "put_call_oi_ratio": 1.15,
      "put_call_vol_ratio": 1.07,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-11",
          "dte": 4,
          "atm_strike": 643.0,
          "straddle": 20.8,
          "expected_move": 17.68,
          "expected_move_pct": 2.75,
          "upper": 660.26,
          "lower": 624.9,
          "atm_iv": 38.3
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 32,
          "atm_strike": 643.0,
          "straddle": 44.14,
          "expected_move": 37.52,
          "expected_move_pct": 5.84,
          "upper": 680.1,
          "lower": 605.06,
          "atm_iv": 28.9
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 74,
          "atm_strike": 645.0,
          "straddle": 63.82,
          "expected_move": 54.24,
          "expected_move_pct": 8.44,
          "upper": 696.82,
          "lower": 588.34,
          "atm_iv": 27.5
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 700.0,
          "oi": 216036,
          "vol": 16231
        },
        "put_wall": {
          "strike": 600.0,
          "oi": 191648,
          "vol": 47489
        },
        "max_pain": 670.0,
        "top_call_oi": [
          {
            "strike": 700.0,
            "oi": 216036
          },
          {
            "strike": 715.0,
            "oi": 213228
          },
          {
            "strike": 680.0,
            "oi": 197489
          },
          {
            "strike": 720.0,
            "oi": 138799
          },
          {
            "strike": 800.0,
            "oi": 134735
          }
        ],
        "top_put_oi": [
          {
            "strike": 600.0,
            "oi": 191648
          },
          {
            "strike": 650.0,
            "oi": 182800
          },
          {
            "strike": 550.0,
            "oi": 175011
          },
          {
            "strike": 620.0,
            "oi": 169180
          },
          {
            "strike": 580.0,
            "oi": 144248
          }
        ],
        "gamma_walls": [
          {
            "strike": 640.0,
            "net_gex": -640811733,
            "call_oi": 23099,
            "put_oi": 126225
          },
          {
            "strike": 650.0,
            "net_gex": -568185819,
            "call_oi": 49250,
            "put_oi": 182800
          },
          {
            "strike": 645.0,
            "net_gex": -558994877,
            "call_oi": 20566,
            "put_oi": 87827
          },
          {
            "strike": 620.0,
            "net_gex": -470953458,
            "call_oi": 16876,
            "put_oi": 169180
          },
          {
            "strike": 635.0,
            "net_gex": -415479663,
            "call_oi": 11047,
            "put_oi": 112194
          },
          {
            "strike": 630.0,
            "net_gex": -394749151,
            "call_oi": 19667,
            "put_oi": 134442
          }
        ]
      },
      "flagged_count": 25,
      "flagged_call_premium": 6971349,
      "flagged_put_premium": 174672014,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-03-19",
          "type": "put",
          "strike": 800.0,
          "volume": 1762,
          "open_interest": 0,
          "ratio": null,
          "price": 155.95,
          "premium": 27478390,
          "iv": 0.0,
          "dte": 102
        },
        {
          "expiry": "2027-02-19",
          "type": "put",
          "strike": 800.0,
          "volume": 1356,
          "open_interest": 1,
          "ratio": 1356.0,
          "price": 158.65,
          "premium": 21512940,
          "iv": 0.0,
          "dte": 74
        },
        {
          "expiry": "2027-02-19",
          "type": "put",
          "strike": 805.0,
          "volume": 1280,
          "open_interest": 0,
          "ratio": null,
          "price": 161.65,
          "premium": 20691200,
          "iv": 0.0,
          "dte": 74
        },
        {
          "expiry": "2026-12-21",
          "type": "put",
          "strike": 720.0,
          "volume": 1761,
          "open_interest": 0,
          "ratio": null,
          "price": 78.22,
          "premium": 13774542,
          "iv": 0.0,
          "dte": 14
        },
        {
          "expiry": "2027-02-19",
          "type": "put",
          "strike": 810.0,
          "volume": 694,
          "open_interest": 0,
          "ratio": null,
          "price": 167.07,
          "premium": 11594658,
          "iv": 0.0,
          "dte": 74
        },
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 778.0,
          "volume": 816,
          "open_interest": 0,
          "ratio": null,
          "price": 134.92,
          "premium": 11009472,
          "iv": 0.0,
          "dte": 53
        },
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 795.0,
          "volume": 664,
          "open_interest": 0,
          "ratio": null,
          "price": 151.69,
          "premium": 10072216,
          "iv": 0.0,
          "dte": 53
        },
        {
          "expiry": "2026-12-21",
          "type": "put",
          "strike": 715.0,
          "volume": 1340,
          "open_interest": 0,
          "ratio": null,
          "price": 71.88,
          "premium": 9631920,
          "iv": 0.0,
          "dte": 14
        },
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 753.0,
          "volume": 816,
          "open_interest": 0,
          "ratio": null,
          "price": 109.99,
          "premium": 8975184,
          "iv": 0.2154,
          "dte": 53
        },
        {
          "expiry": "2026-12-21",
          "type": "put",
          "strike": 725.0,
          "volume": 1030,
          "open_interest": 0,
          "ratio": null,
          "price": 81.73,
          "premium": 8418190,
          "iv": 0.0,
          "dte": 14
        }
      ]
    },
    "IWM": {
      "price": 271.31,
      "price_change": -4.49,
      "price_change_pct": -1.63,
      "iv30": 20.94,
      "iv30_change": 1.88,
      "as_of": "2026-12-07 19:44:27",
      "contracts": 5214,
      "total_call_oi": 3141765,
      "total_put_oi": 7269275,
      "total_call_vol": 514403,
      "total_put_vol": 1150919,
      "put_call_oi_ratio": 2.31,
      "put_call_vol_ratio": 2.24,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-11",
          "dte": 4,
          "atm_strike": 271.0,
          "straddle": 6.45,
          "expected_move": 5.48,
          "expected_move_pct": 2.02,
          "upper": 276.79,
          "lower": 265.83,
          "atm_iv": 28.1
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 32,
          "atm_strike": 271.0,
          "straddle": 13.53,
          "expected_move": 11.5,
          "expected_move_pct": 4.24,
          "upper": 282.81,
          "lower": 259.81,
          "atm_iv": 21.0
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 74,
          "atm_strike": 270.0,
          "straddle": 20.78,
          "expected_move": 17.66,
          "expected_move_pct": 6.51,
          "upper": 288.97,
          "lower": 253.65,
          "atm_iv": 21.2
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 300.0,
          "oi": 133904,
          "vol": 1629
        },
        "put_wall": {
          "strike": 250.0,
          "oi": 247193,
          "vol": 72464
        },
        "max_pain": 276.0,
        "top_call_oi": [
          {
            "strike": 300.0,
            "oi": 133904
          },
          {
            "strike": 290.0,
            "oi": 126376
          },
          {
            "strike": 295.0,
            "oi": 109519
          },
          {
            "strike": 280.0,
            "oi": 100624
          },
          {
            "strike": 285.0,
            "oi": 98511
          }
        ],
        "top_put_oi": [
          {
            "strike": 250.0,
            "oi": 247193
          },
          {
            "strike": 260.0,
            "oi": 233126
          },
          {
            "strike": 270.0,
            "oi": 207586
          },
          {
            "strike": 240.0,
            "oi": 205354
          },
          {
            "strike": 290.0,
            "oi": 165603
          }
        ],
        "gamma_walls": [
          {
            "strike": 270.0,
            "net_gex": -425962345,
            "call_oi": 46780,
            "put_oi": 207586
          },
          {
            "strike": 260.0,
            "net_gex": -293456057,
            "call_oi": 30764,
            "put_oi": 233126
          },
          {
            "strike": 265.0,
            "net_gex": -209744605,
            "call_oi": 39873,
            "put_oi": 154405
          },
          {
            "strike": 275.0,
            "net_gex": -191276534,
            "call_oi": 68329,
            "put_oi": 148498
          },
          {
            "strike": 268.0,
            "net_gex": -181359804,
            "call_oi": 3493,
            "put_oi": 64110
          },
          {
            "strike": 250.0,
            "net_gex": -170532300,
            "call_oi": 22129,
            "put_oi": 247193
          }
        ]
      },
      "flagged_count": 3,
      "flagged_call_premium": 0,
      "flagged_put_premium": 7477630,
      "ok": true,
      "slug": "russell",
      "name": "Russell 2000 ETF",
      "min_premium": 500000,
      "flagged": [
        {
          "expiry": "2026-12-18",
          "type": "put",
          "strike": 299.0,
          "volume": 1396,
          "open_interest": 97,
          "ratio": 14.4,
          "price": 27.11,
          "premium": 3784556,
          "iv": 0.0,
          "dte": 11
        },
        {
          "expiry": "2027-04-16",
          "type": "put",
          "strike": 220.0,
          "volume": 11500,
          "open_interest": 1986,
          "ratio": 5.8,
          "price": 2.33,
          "premium": 2679500,
          "iv": 0.3055,
          "dte": 130
        },
        {
          "expiry": "2026-12-17",
          "type": "put",
          "strike": 287.0,
          "volume": 646,
          "open_interest": 2,
          "ratio": 323.0,
          "price": 15.69,
          "premium": 1013574,
          "iv": 0.0,
          "dte": 10
        }
      ]
    },
    "GLD": {
      "price": 344.83,
      "price_change": -2.08,
      "price_change_pct": -0.6,
      "iv30": 27.2,
      "iv30_change": 0.06,
      "as_of": "2026-12-07 19:44:33",
      "contracts": 8230,
      "total_call_oi": 3523572,
      "total_put_oi": 1480042,
      "total_call_vol": 153738,
      "total_put_vol": 79207,
      "put_call_oi_ratio": 0.42,
      "put_call_vol_ratio": 0.52,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-11",
          "dte": 4,
          "atm_strike": 345.0,
          "straddle": 10.55,
          "expected_move": 8.97,
          "expected_move_pct": 2.6,
          "upper": 353.8,
          "lower": 335.86,
          "atm_iv": 36.2
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 32,
          "atm_strike": 345.0,
          "straddle": 22.23,
          "expected_move": 18.89,
          "expected_move_pct": 5.48,
          "upper": 363.72,
          "lower": 325.94,
          "atm_iv": 27.1
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 74,
          "atm_strike": 345.0,
          "straddle": 32.45,
          "expected_move": 27.58,
          "expected_move_pct": 8.0,
          "upper": 372.41,
          "lower": 317.25,
          "atm_iv": 26.0
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 450.0,
          "oi": 154914,
          "vol": 257
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 83682,
          "vol": 2879
        },
        "max_pain": 350.0,
        "top_call_oi": [
          {
            "strike": 450.0,
            "oi": 154914
          },
          {
            "strike": 490.0,
            "oi": 139068
          },
          {
            "strike": 485.0,
            "oi": 115553
          },
          {
            "strike": 495.0,
            "oi": 83691
          },
          {
            "strike": 400.0,
            "oi": 78866
          }
        ],
        "top_put_oi": [
          {
            "strike": 330.0,
            "oi": 83682
          },
          {
            "strike": 335.0,
            "oi": 78044
          },
          {
            "strike": 350.0,
            "oi": 63023
          },
          {
            "strike": 355.0,
            "oi": 40726
          },
          {
            "strike": 280.0,
            "oi": 39551
          }
        ],
        "gamma_walls": [
          {
            "strike": 330.0,
            "net_gex": -99136774,
            "call_oi": 9147,
            "put_oi": 83682
          },
          {
            "strike": 335.0,
            "net_gex": -98068341,
            "call_oi": 8927,
            "put_oi": 78044
          },
          {
            "strike": 353.0,
            "net_gex": 40102452,
            "call_oi": 21721,
            "put_oi": 989
          },
          {
            "strike": 355.0,
            "net_gex": -38266933,
            "call_oi": 18611,
            "put_oi": 40726
          },
          {
            "strike": 345.0,
            "net_gex": 33086147,
            "call_oi": 17711,
            "put_oi": 16873
          },
          {
            "strike": 320.0,
            "net_gex": -30960267,
            "call_oi": 6482,
            "put_oi": 38074
          }
        ]
      },
      "flagged_count": 2,
      "flagged_call_premium": 2475550,
      "flagged_put_premium": 252108,
      "ok": true,
      "slug": "xauusd",
      "name": "Gold ETF",
      "min_premium": 250000,
      "flagged": [
        {
          "expiry": "2027-09-17",
          "type": "call",
          "strike": 475.0,
          "volume": 4501,
          "open_interest": 255,
          "ratio": 17.7,
          "price": 5.5,
          "premium": 2475550,
          "iv": 0.2732,
          "dte": 284
        },
        {
          "expiry": "2027-01-22",
          "type": "put",
          "strike": 320.0,
          "volume": 596,
          "open_interest": 5,
          "ratio": 119.2,
          "price": 4.23,
          "premium": 252108,
          "iv": 0.2834,
          "dte": 46
        }
      ]
    },
    "USO": {
      "price": 136.03,
      "price_change": -2.55,
      "price_change_pct": -1.84,
      "iv30": 36.11,
      "iv30_change": -0.69,
      "as_of": "2026-12-07 19:44:34",
      "contracts": 5592,
      "total_call_oi": 611973,
      "total_put_oi": 742314,
      "total_call_vol": 47310,
      "total_put_vol": 34515,
      "put_call_oi_ratio": 1.21,
      "put_call_vol_ratio": 0.73,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-11",
          "dte": 4,
          "atm_strike": 136.0,
          "straddle": 4.65,
          "expected_move": 3.95,
          "expected_move_pct": 2.91,
          "upper": 139.98,
          "lower": 132.08,
          "atm_iv": 40.4
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 32,
          "atm_strike": 136.0,
          "straddle": 11.7,
          "expected_move": 9.94,
          "expected_move_pct": 7.31,
          "upper": 145.97,
          "lower": 126.09,
          "atm_iv": 36.3
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 74,
          "atm_strike": 135.0,
          "straddle": 18.82,
          "expected_move": 16.0,
          "expected_move_pct": 11.76,
          "upper": 152.03,
          "lower": 120.03,
          "atm_iv": 38.6
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 152.0,
          "oi": 22446,
          "vol": 3395
        },
        "put_wall": {
          "strike": 100.0,
          "oi": 24885,
          "vol": 326
        },
        "max_pain": 135.0,
        "top_call_oi": [
          {
            "strike": 152.0,
            "oi": 22446
          },
          {
            "strike": 170.0,
            "oi": 20800
          },
          {
            "strike": 200.0,
            "oi": 18353
          },
          {
            "strike": 145.0,
            "oi": 18277
          },
          {
            "strike": 155.0,
            "oi": 17340
          }
        ],
        "top_put_oi": [
          {
            "strike": 100.0,
            "oi": 24885
          },
          {
            "strike": 80.0,
            "oi": 24028
          },
          {
            "strike": 130.0,
            "oi": 17915
          },
          {
            "strike": 120.0,
            "oi": 16259
          },
          {
            "strike": 125.0,
            "oi": 12700
          }
        ],
        "gamma_walls": [
          {
            "strike": 130.0,
            "net_gex": -9060505,
            "call_oi": 2619,
            "put_oi": 17915
          },
          {
            "strike": 145.0,
            "net_gex": 7089020,
            "call_oi": 18277,
            "put_oi": 3157
          },
          {
            "strike": 152.0,
            "net_gex": 5475392,
            "call_oi": 22446,
            "put_oi": 514
          },
          {
            "strike": 140.0,
            "net_gex": 5221811,
            "call_oi": 12228,
            "put_oi": 7833
          },
          {
            "strike": 135.0,
            "net_gex": -5099985,
            "call_oi": 3694,
            "put_oi": 8543
          },
          {
            "strike": 132.0,
            "net_gex": -3851147,
            "call_oi": 740,
            "put_oi": 4916
          }
        ]
      },
      "flagged_count": 3,
      "flagged_call_premium": 451646,
      "flagged_put_premium": 263650,
      "ok": true,
      "slug": "oil",
      "name": "WTI Crude Oil ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2026-12-16",
          "type": "put",
          "strike": 126.0,
          "volume": 5273,
          "open_interest": 40,
          "ratio": 131.8,
          "price": 0.5,
          "premium": 263650,
          "iv": 0.4246,
          "dte": 9
        },
        {
          "expiry": "2026-12-16",
          "type": "call",
          "strike": 148.0,
          "volume": 5278,
          "open_interest": 5,
          "ratio": 1055.6,
          "price": 0.47,
          "premium": 248066,
          "iv": 0.4223,
          "dte": 9
        },
        {
          "expiry": "2026-12-24",
          "type": "call",
          "strike": 143.5,
          "volume": 1131,
          "open_interest": 354,
          "ratio": 3.2,
          "price": 1.8,
          "premium": 203580,
          "iv": 0.3753,
          "dte": 17
        }
      ]
    },
    "SLV": {
      "price": 40.605,
      "price_change": -1.11,
      "price_change_pct": -2.67,
      "iv30": 48.95,
      "iv30_change": 1.0,
      "as_of": "2026-12-07 19:44:33",
      "contracts": 4946,
      "total_call_oi": 4247756,
      "total_put_oi": 1579836,
      "total_call_vol": 127895,
      "total_put_vol": 52598,
      "put_call_oi_ratio": 0.37,
      "put_call_vol_ratio": 0.41,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-11",
          "dte": 4,
          "atm_strike": 40.5,
          "straddle": 2.16,
          "expected_move": 1.84,
          "expected_move_pct": 4.52,
          "upper": 42.44,
          "lower": 38.77,
          "atm_iv": 63.0
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 32,
          "atm_strike": 40.5,
          "straddle": 4.69,
          "expected_move": 3.99,
          "expected_move_pct": 9.83,
          "upper": 44.6,
          "lower": 36.61,
          "atm_iv": 48.9
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 74,
          "atm_strike": 41.0,
          "straddle": 6.9,
          "expected_move": 5.87,
          "expected_move_pct": 14.44,
          "upper": 46.47,
          "lower": 34.74,
          "atm_iv": 47.2
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 60.0,
          "oi": 122330,
          "vol": 566
        },
        "put_wall": {
          "strike": 35.0,
          "oi": 71907,
          "vol": 1846
        },
        "max_pain": 43.5,
        "top_call_oi": [
          {
            "strike": 60.0,
            "oi": 122330
          },
          {
            "strike": 100.0,
            "oi": 110552
          },
          {
            "strike": 210.0,
            "oi": 106271
          },
          {
            "strike": 55.0,
            "oi": 97787
          },
          {
            "strike": 50.0,
            "oi": 93698
          }
        ],
        "top_put_oi": [
          {
            "strike": 35.0,
            "oi": 71907
          },
          {
            "strike": 50.0,
            "oi": 57668
          },
          {
            "strike": 45.0,
            "oi": 54960
          },
          {
            "strike": 30.0,
            "oi": 49782
          },
          {
            "strike": 40.0,
            "oi": 44562
          }
        ],
        "gamma_walls": [
          {
            "strike": 43.0,
            "net_gex": 2654632,
            "call_oi": 42758,
            "put_oi": 15842
          },
          {
            "strike": 35.0,
            "net_gex": -2407943,
            "call_oi": 25604,
            "put_oi": 71907
          },
          {
            "strike": 41.0,
            "net_gex": 2264700,
            "call_oi": 21479,
            "put_oi": 11911
          },
          {
            "strike": 36.5,
            "net_gex": -2138106,
            "call_oi": 591,
            "put_oi": 28970
          },
          {
            "strike": 44.0,
            "net_gex": 1706986,
            "call_oi": 22449,
            "put_oi": 6801
          },
          {
            "strike": 55.0,
            "net_gex": 1685055,
            "call_oi": 97787,
            "put_oi": 22029
          }
        ]
      },
      "flagged_count": 2,
      "flagged_call_premium": 493910,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "xagusd",
      "name": "Silver ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 42.0,
          "volume": 1555,
          "open_interest": 311,
          "ratio": 5.0,
          "price": 1.78,
          "premium": 276790,
          "iv": 0.4872,
          "dte": 32
        },
        {
          "expiry": "2027-01-22",
          "type": "call",
          "strike": 43.0,
          "volume": 1180,
          "open_interest": 33,
          "ratio": 35.8,
          "price": 1.84,
          "premium": 217120,
          "iv": 0.4767,
          "dte": 46
        }
      ]
    }
  }
};
