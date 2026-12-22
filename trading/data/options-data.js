window.OPTIONS_DATA = {
  "generated": "2026-12-22T19:59:13Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 727.665,
      "price_change": -3.81,
      "price_change_pct": -0.52,
      "iv30": 13.64,
      "iv30_change": 0.48,
      "as_of": "2026-12-22 19:58:34",
      "contracts": 13568,
      "total_call_oi": 6668914,
      "total_put_oi": 8991741,
      "total_call_vol": 5239465,
      "total_put_vol": 6174438,
      "put_call_oi_ratio": 1.35,
      "put_call_vol_ratio": 1.18,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-28",
          "dte": 6,
          "atm_strike": 728.0,
          "straddle": 7.5,
          "expected_move": 6.38,
          "expected_move_pct": 0.88,
          "upper": 734.04,
          "lower": 721.29,
          "atm_iv": 10.0
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 31,
          "atm_strike": 728.0,
          "straddle": 24.19,
          "expected_move": 20.56,
          "expected_move_pct": 2.83,
          "upper": 748.23,
          "lower": 707.1,
          "atm_iv": 14.0
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 66,
          "atm_strike": 728.0,
          "straddle": 38.86,
          "expected_move": 33.03,
          "expected_move_pct": 4.54,
          "upper": 760.7,
          "lower": 694.63,
          "atm_iv": 15.4
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 750.0,
          "oi": 307916,
          "vol": 25850
        },
        "put_wall": {
          "strike": 700.0,
          "oi": 137047,
          "vol": 46209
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
            "net_gex": 1503088390,
            "call_oi": 307916,
            "put_oi": 32196
          },
          {
            "strike": 755.0,
            "net_gex": 686932191,
            "call_oi": 185512,
            "put_oi": 10303
          },
          {
            "strike": 740.0,
            "net_gex": 599946901,
            "call_oi": 118056,
            "put_oi": 29649
          },
          {
            "strike": 734.0,
            "net_gex": 579077067,
            "call_oi": 40274,
            "put_oi": 4088
          },
          {
            "strike": 745.0,
            "net_gex": 504293491,
            "call_oi": 117642,
            "put_oi": 32549
          },
          {
            "strike": 733.0,
            "net_gex": 493576696,
            "call_oi": 41299,
            "put_oi": 5595
          }
        ]
      },
      "flagged_count": 16,
      "flagged_call_premium": 148263516,
      "flagged_put_premium": 41698615,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 50.0,
          "volume": 1016,
          "open_interest": 3,
          "ratio": 338.7,
          "price": 679.08,
          "premium": 68994528,
          "iv": 3.4588,
          "dte": 24
        },
        {
          "expiry": "2028-06-16",
          "type": "put",
          "strike": 745.0,
          "volume": 4183,
          "open_interest": 354,
          "ratio": 11.8,
          "price": 57.84,
          "premium": 24194472,
          "iv": 0.1889,
          "dte": 542
        },
        {
          "expiry": "2027-03-19",
          "type": "call",
          "strike": 490.0,
          "volume": 502,
          "open_interest": 33,
          "ratio": 15.2,
          "price": 244.31,
          "premium": 12264362,
          "iv": 0.4107,
          "dte": 87
        },
        {
          "expiry": "2027-03-19",
          "type": "call",
          "strike": 495.0,
          "volume": 500,
          "open_interest": 86,
          "ratio": 5.8,
          "price": 239.19,
          "premium": 11959500,
          "iv": 0.4042,
          "dte": 87
        },
        {
          "expiry": "2027-03-19",
          "type": "call",
          "strike": 510.0,
          "volume": 504,
          "open_interest": 106,
          "ratio": 4.8,
          "price": 224.87,
          "premium": 11333448,
          "iv": 0.3853,
          "dte": 87
        },
        {
          "expiry": "2027-09-17",
          "type": "call",
          "strike": 830.0,
          "volume": 11382,
          "open_interest": 2435,
          "ratio": 4.7,
          "price": 9.77,
          "premium": 11120214,
          "iv": 0.1363,
          "dte": 269
        },
        {
          "expiry": "2026-12-30",
          "type": "call",
          "strike": 560.0,
          "volume": 504,
          "open_interest": 0,
          "ratio": null,
          "price": 168.45,
          "premium": 8489880,
          "iv": 0.0,
          "dte": 8
        },
        {
          "expiry": "2027-02-19",
          "type": "put",
          "strike": 780.0,
          "volume": 1574,
          "open_interest": 11,
          "ratio": 143.1,
          "price": 52.84,
          "premium": 8317016,
          "iv": 0.0,
          "dte": 59
        },
        {
          "expiry": "2027-04-16",
          "type": "call",
          "strike": 670.0,
          "volume": 1072,
          "open_interest": 85,
          "ratio": 12.6,
          "price": 76.27,
          "premium": 8176144,
          "iv": 0.2125,
          "dte": 115
        },
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 735.0,
          "volume": 15027,
          "open_interest": 2482,
          "ratio": 6.1,
          "price": 5.43,
          "premium": 8159661,
          "iv": 0.1242,
          "dte": 17
        }
      ]
    },
    "QQQ": {
      "price": 668.31,
      "price_change": -9.68,
      "price_change_pct": -1.43,
      "iv30": 20.07,
      "iv30_change": 1.15,
      "as_of": "2026-12-22 19:58:29",
      "contracts": 11354,
      "total_call_oi": 5585728,
      "total_put_oi": 6822500,
      "total_call_vol": 3225271,
      "total_put_vol": 3396587,
      "put_call_oi_ratio": 1.22,
      "put_call_vol_ratio": 1.05,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-28",
          "dte": 6,
          "atm_strike": 668.0,
          "straddle": 10.54,
          "expected_move": 8.96,
          "expected_move_pct": 1.34,
          "upper": 677.27,
          "lower": 659.35,
          "atm_iv": 15.3
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 31,
          "atm_strike": 668.0,
          "straddle": 32.08,
          "expected_move": 27.27,
          "expected_move_pct": 4.08,
          "upper": 695.58,
          "lower": 641.04,
          "atm_iv": 20.4
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 66,
          "atm_strike": 668.0,
          "straddle": 50.72,
          "expected_move": 43.11,
          "expected_move_pct": 6.45,
          "upper": 711.42,
          "lower": 625.2,
          "atm_iv": 22.1
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 700.0,
          "oi": 139330,
          "vol": 35373
        },
        "put_wall": {
          "strike": 600.0,
          "oi": 150938,
          "vol": 17958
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
            "strike": 669.0,
            "net_gex": -988400099,
            "call_oi": 4715,
            "put_oi": 15978
          },
          {
            "strike": 680.0,
            "net_gex": 518957699,
            "call_oi": 137947,
            "put_oi": 52415
          },
          {
            "strike": 665.0,
            "net_gex": -359440221,
            "call_oi": 42284,
            "put_oi": 67098
          },
          {
            "strike": 685.0,
            "net_gex": 331108661,
            "call_oi": 84057,
            "put_oi": 8754
          },
          {
            "strike": 660.0,
            "net_gex": -284951545,
            "call_oi": 47670,
            "put_oi": 84134
          },
          {
            "strike": 700.0,
            "net_gex": 233416547,
            "call_oi": 139330,
            "put_oi": 44480
          }
        ]
      },
      "flagged_count": 10,
      "flagged_call_premium": 7318491,
      "flagged_put_premium": 17312116,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 642.0,
          "volume": 10230,
          "open_interest": 8,
          "ratio": 1278.8,
          "price": 5.91,
          "premium": 6045930,
          "iv": 0.2434,
          "dte": 24
        },
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 665.0,
          "volume": 2194,
          "open_interest": 369,
          "ratio": 5.9,
          "price": 14.29,
          "premium": 3135226,
          "iv": 0.2032,
          "dte": 17
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 666.0,
          "volume": 2278,
          "open_interest": 39,
          "ratio": 58.4,
          "price": 12.21,
          "premium": 2781438,
          "iv": 0.2083,
          "dte": 24
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 632.0,
          "volume": 6035,
          "open_interest": 29,
          "ratio": 208.1,
          "price": 4.52,
          "premium": 2727820,
          "iv": 0.2591,
          "dte": 24
        },
        {
          "expiry": "2028-12-15",
          "type": "put",
          "strike": 515.0,
          "volume": 1000,
          "open_interest": 171,
          "ratio": 5.8,
          "price": 26.8,
          "premium": 2680000,
          "iv": 0.2959,
          "dte": 724
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 667.0,
          "volume": 1608,
          "open_interest": 164,
          "ratio": 9.8,
          "price": 12.56,
          "premium": 2019648,
          "iv": 0.2069,
          "dte": 24
        },
        {
          "expiry": "2027-04-16",
          "type": "call",
          "strike": 685.0,
          "volume": 545,
          "open_interest": 137,
          "ratio": 4.0,
          "price": 29.2,
          "premium": 1591400,
          "iv": 0.2194,
          "dte": 115
        },
        {
          "expiry": "2027-01-05",
          "type": "call",
          "strike": 665.0,
          "volume": 1197,
          "open_interest": 0,
          "ratio": null,
          "price": 11.93,
          "premium": 1428021,
          "iv": 0.1894,
          "dte": 14
        },
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 687.0,
          "volume": 2939,
          "open_interest": 160,
          "ratio": 18.4,
          "price": 3.96,
          "premium": 1163844,
          "iv": 0.1756,
          "dte": 17
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 630.0,
          "volume": 4130,
          "open_interest": 1254,
          "ratio": 3.3,
          "price": 2.56,
          "premium": 1057280,
          "iv": 0.26,
          "dte": 17
        }
      ]
    },
    "IWM": {
      "price": 265.62,
      "price_change": -1.97,
      "price_change_pct": -0.74,
      "iv30": 16.21,
      "iv30_change": 0.83,
      "as_of": "2026-12-22 19:58:33",
      "contracts": 5936,
      "total_call_oi": 2427062,
      "total_put_oi": 5194318,
      "total_call_vol": 475584,
      "total_put_vol": 698605,
      "put_call_oi_ratio": 2.14,
      "put_call_vol_ratio": 1.47,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-28",
          "dte": 6,
          "atm_strike": 266.0,
          "straddle": 3.24,
          "expected_move": 2.75,
          "expected_move_pct": 1.04,
          "upper": 268.37,
          "lower": 262.87,
          "atm_iv": 11.8
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 31,
          "atm_strike": 266.0,
          "straddle": 10.26,
          "expected_move": 8.72,
          "expected_move_pct": 3.28,
          "upper": 274.34,
          "lower": 256.9,
          "atm_iv": 16.4
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 87,
          "atm_strike": 265.0,
          "straddle": 19.65,
          "expected_move": 16.7,
          "expected_move_pct": 6.29,
          "upper": 282.32,
          "lower": 248.92,
          "atm_iv": 18.7
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 280.0,
          "oi": 70453,
          "vol": 8973
        },
        "put_wall": {
          "strike": 250.0,
          "oi": 197683,
          "vol": 3133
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
            "net_gex": -276619109,
            "call_oi": 19104,
            "put_oi": 141514
          },
          {
            "strike": 255.0,
            "net_gex": -213694345,
            "call_oi": 6904,
            "put_oi": 161779
          },
          {
            "strike": 266.0,
            "net_gex": -168954469,
            "call_oi": 9833,
            "put_oi": 16138
          },
          {
            "strike": 250.0,
            "net_gex": -164368503,
            "call_oi": 7122,
            "put_oi": 197683
          },
          {
            "strike": 265.0,
            "net_gex": -124492569,
            "call_oi": 44049,
            "put_oi": 75789
          },
          {
            "strike": 262.0,
            "net_gex": -113603909,
            "call_oi": 8316,
            "put_oi": 55193
          }
        ]
      },
      "flagged_count": 7,
      "flagged_call_premium": 4389342,
      "flagged_put_premium": 13233302,
      "ok": true,
      "slug": "russell",
      "name": "Russell 2000 ETF",
      "min_premium": 500000,
      "flagged": [
        {
          "expiry": "2028-12-15",
          "type": "put",
          "strike": 285.0,
          "volume": 3000,
          "open_interest": 628,
          "ratio": 4.8,
          "price": 33.58,
          "premium": 10074000,
          "iv": 0.2145,
          "dte": 724
        },
        {
          "expiry": "2027-02-19",
          "type": "put",
          "strike": 283.0,
          "volume": 1019,
          "open_interest": 86,
          "ratio": 11.8,
          "price": 17.62,
          "premium": 1795478,
          "iv": 0.1524,
          "dte": 59
        },
        {
          "expiry": "2028-06-16",
          "type": "call",
          "strike": 305.0,
          "volume": 1000,
          "open_interest": 269,
          "ratio": 3.7,
          "price": 16.19,
          "premium": 1619000,
          "iv": 0.1958,
          "dte": 542
        },
        {
          "expiry": "2027-02-19",
          "type": "put",
          "strike": 266.0,
          "volume": 1968,
          "open_interest": 360,
          "ratio": 5.5,
          "price": 6.93,
          "premium": 1363824,
          "iv": 0.1774,
          "dte": 59
        },
        {
          "expiry": "2028-12-15",
          "type": "call",
          "strike": 425.0,
          "volume": 6000,
          "open_interest": 271,
          "ratio": 22.1,
          "price": 2.24,
          "premium": 1344000,
          "iv": 0.181,
          "dte": 724
        },
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 282.0,
          "volume": 9785,
          "open_interest": 342,
          "ratio": 28.6,
          "price": 0.83,
          "premium": 812155,
          "iv": 0.1508,
          "dte": 38
        },
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 284.0,
          "volume": 9749,
          "open_interest": 581,
          "ratio": 16.8,
          "price": 0.63,
          "premium": 614187,
          "iv": 0.1511,
          "dte": 38
        }
      ]
    },
    "GLD": {
      "price": 329.38,
      "price_change": -1.91,
      "price_change_pct": -0.58,
      "iv30": 24.91,
      "iv30_change": -0.02,
      "as_of": "2026-12-22 19:58:34",
      "contracts": 7326,
      "total_call_oi": 2973007,
      "total_put_oi": 1369828,
      "total_call_vol": 141938,
      "total_put_vol": 56857,
      "put_call_oi_ratio": 0.46,
      "put_call_vol_ratio": 0.4,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-28",
          "dte": 6,
          "atm_strike": 329.0,
          "straddle": 6.9,
          "expected_move": 5.87,
          "expected_move_pct": 1.78,
          "upper": 335.25,
          "lower": 323.51,
          "atm_iv": 20.3
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 31,
          "atm_strike": 329.0,
          "straddle": 19.25,
          "expected_move": 16.36,
          "expected_move_pct": 4.97,
          "upper": 345.74,
          "lower": 313.02,
          "atm_iv": 25.0
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 87,
          "atm_strike": 330.0,
          "straddle": 32.3,
          "expected_move": 27.46,
          "expected_move_pct": 8.34,
          "upper": 356.83,
          "lower": 301.93,
          "atm_iv": 25.0
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 490.0,
          "oi": 81322,
          "vol": 9
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 81266,
          "vol": 6236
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
            "net_gex": -195901707,
            "call_oi": 5564,
            "put_oi": 81266
          },
          {
            "strike": 335.0,
            "net_gex": -149828213,
            "call_oi": 5655,
            "put_oi": 78236
          },
          {
            "strike": 329.0,
            "net_gex": -84487369,
            "call_oi": 841,
            "put_oi": 4971
          },
          {
            "strike": 320.0,
            "net_gex": -60874273,
            "call_oi": 6095,
            "put_oi": 38928
          },
          {
            "strike": 355.0,
            "net_gex": -35210987,
            "call_oi": 10504,
            "put_oi": 37189
          },
          {
            "strike": 353.0,
            "net_gex": 19105927,
            "call_oi": 17648,
            "put_oi": 638
          }
        ]
      },
      "flagged_count": 3,
      "flagged_call_premium": 983322,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "xauusd",
      "name": "Gold ETF",
      "min_premium": 250000,
      "flagged": [
        {
          "expiry": "2027-01-22",
          "type": "call",
          "strike": 346.0,
          "volume": 1002,
          "open_interest": 44,
          "ratio": 22.8,
          "price": 3.7,
          "premium": 370740,
          "iv": 0.2441,
          "dte": 31
        },
        {
          "expiry": "2027-01-22",
          "type": "call",
          "strike": 340.0,
          "volume": 649,
          "open_interest": 124,
          "ratio": 5.2,
          "price": 5.35,
          "premium": 347215,
          "iv": 0.245,
          "dte": 31
        },
        {
          "expiry": "2027-01-22",
          "type": "call",
          "strike": 351.0,
          "volume": 1009,
          "open_interest": 270,
          "ratio": 3.7,
          "price": 2.63,
          "premium": 265367,
          "iv": 0.2454,
          "dte": 31
        }
      ]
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
      "price": 37.35,
      "price_change": -0.55,
      "price_change_pct": -1.45,
      "iv30": 44.45,
      "iv30_change": -0.73,
      "as_of": "2026-12-22 19:58:37",
      "contracts": 4688,
      "total_call_oi": 3995108,
      "total_put_oi": 1435846,
      "total_call_vol": 139927,
      "total_put_vol": 43163,
      "put_call_oi_ratio": 0.36,
      "put_call_vol_ratio": 0.31,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-28",
          "dte": 6,
          "atm_strike": 37.5,
          "straddle": 1.48,
          "expected_move": 1.26,
          "expected_move_pct": 3.37,
          "upper": 38.61,
          "lower": 36.09,
          "atm_iv": 38.3
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 31,
          "atm_strike": 37.5,
          "straddle": 3.87,
          "expected_move": 3.29,
          "expected_move_pct": 8.81,
          "upper": 40.64,
          "lower": 34.06,
          "atm_iv": 44.4
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 87,
          "atm_strike": 37.0,
          "straddle": 6.45,
          "expected_move": 5.48,
          "expected_move_pct": 14.67,
          "upper": 42.83,
          "lower": 31.87,
          "atm_iv": 44.5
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
          "vol": 2794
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
            "net_gex": 5066973,
            "call_oi": 85376,
            "put_oi": 37031
          },
          {
            "strike": 36.5,
            "net_gex": -4202765,
            "call_oi": 508,
            "put_oi": 28114
          },
          {
            "strike": 37.0,
            "net_gex": -3838156,
            "call_oi": 4258,
            "put_oi": 18965
          },
          {
            "strike": 43.5,
            "net_gex": 3779344,
            "call_oi": 64789,
            "put_oi": 2131
          },
          {
            "strike": 43.0,
            "net_gex": 2273014,
            "call_oi": 45115,
            "put_oi": 3349
          },
          {
            "strike": 37.5,
            "net_gex": -2216699,
            "call_oi": 1824,
            "put_oi": 9839
          }
        ]
      },
      "flagged_count": 6,
      "flagged_call_premium": 2801372,
      "flagged_put_premium": 259475,
      "ok": true,
      "slug": "xagusd",
      "name": "Silver ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 37.0,
          "volume": 8985,
          "open_interest": 2833,
          "ratio": 3.2,
          "price": 1.96,
          "premium": 1761060,
          "iv": 0.4514,
          "dte": 24
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 31.0,
          "volume": 530,
          "open_interest": 24,
          "ratio": 22.1,
          "price": 6.4,
          "premium": 339200,
          "iv": 0.4751,
          "dte": 9
        },
        {
          "expiry": "2027-01-22",
          "type": "call",
          "strike": 42.0,
          "volume": 5766,
          "open_interest": 865,
          "ratio": 6.7,
          "price": 0.54,
          "premium": 311364,
          "iv": 0.4501,
          "dte": 31
        },
        {
          "expiry": "2027-07-16",
          "type": "put",
          "strike": 38.0,
          "volume": 535,
          "open_interest": 12,
          "ratio": 44.6,
          "price": 4.85,
          "premium": 259475,
          "iv": 0.4369,
          "dte": 206
        },
        {
          "expiry": "2027-01-22",
          "type": "call",
          "strike": 37.0,
          "volume": 1083,
          "open_interest": 147,
          "ratio": 7.4,
          "price": 2.06,
          "premium": 223098,
          "iv": 0.4414,
          "dte": 31
        },
        {
          "expiry": "2027-01-22",
          "type": "call",
          "strike": 44.0,
          "volume": 5555,
          "open_interest": 679,
          "ratio": 8.2,
          "price": 0.3,
          "premium": 166650,
          "iv": 0.463,
          "dte": 31
        }
      ]
    }
  }
};
