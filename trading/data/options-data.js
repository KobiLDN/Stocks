window.OPTIONS_DATA = {
  "generated": "2026-12-18T18:15:47Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 725.99,
      "price_change": 6.85,
      "price_change_pct": 0.95,
      "iv30": 14.68,
      "iv30_change": -2.11,
      "as_of": "2026-12-18 18:15:36",
      "contracts": 13726,
      "total_call_oi": 7347646,
      "total_put_oi": 11066463,
      "total_call_vol": 6451983,
      "total_put_vol": 4222631,
      "put_call_oi_ratio": 1.51,
      "put_call_vol_ratio": 0.65,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-23",
          "dte": 5,
          "atm_strike": 726.0,
          "straddle": 9.07,
          "expected_move": 7.71,
          "expected_move_pct": 1.06,
          "upper": 733.7,
          "lower": 718.28,
          "atm_iv": 13.1
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 28,
          "atm_strike": 726.0,
          "straddle": 24.59,
          "expected_move": 20.91,
          "expected_move_pct": 2.88,
          "upper": 746.9,
          "lower": 705.08,
          "atm_iv": 15.1
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 70,
          "atm_strike": 726.0,
          "straddle": 41.98,
          "expected_move": 35.68,
          "expected_move_pct": 4.92,
          "upper": 761.67,
          "lower": 690.31,
          "atm_iv": 16.2
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 750.0,
          "oi": 246946,
          "vol": 49546
        },
        "put_wall": {
          "strike": 480.0,
          "oi": 218474,
          "vol": 266
        },
        "max_pain": 725.0,
        "top_call_oi": [
          {
            "strike": 750.0,
            "oi": 246946
          },
          {
            "strike": 775.0,
            "oi": 186181
          },
          {
            "strike": 800.0,
            "oi": 142588
          },
          {
            "strike": 725.0,
            "oi": 109945
          },
          {
            "strike": 730.0,
            "oi": 107830
          }
        ],
        "top_put_oi": [
          {
            "strike": 480.0,
            "oi": 218474
          },
          {
            "strike": 700.0,
            "oi": 193756
          },
          {
            "strike": 650.0,
            "oi": 187197
          },
          {
            "strike": 660.0,
            "oi": 158513
          },
          {
            "strike": 610.0,
            "oi": 145422
          }
        ],
        "gamma_walls": [
          {
            "strike": 725.0,
            "net_gex": 2058382847,
            "call_oi": 109945,
            "put_oi": 46906
          },
          {
            "strike": 727.0,
            "net_gex": 1186795508,
            "call_oi": 34909,
            "put_oi": 7763
          },
          {
            "strike": 728.0,
            "net_gex": 937489420,
            "call_oi": 32131,
            "put_oi": 13578
          },
          {
            "strike": 750.0,
            "net_gex": 824267970,
            "call_oi": 246946,
            "put_oi": 52736
          },
          {
            "strike": 726.0,
            "net_gex": 754568780,
            "call_oi": 26506,
            "put_oi": 10149
          },
          {
            "strike": 700.0,
            "net_gex": -502116609,
            "call_oi": 29063,
            "put_oi": 193756
          }
        ]
      },
      "flagged_count": 33,
      "flagged_call_premium": 60480758,
      "flagged_put_premium": 65428324,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2028-12-15",
          "type": "put",
          "strike": 865.0,
          "volume": 898,
          "open_interest": 20,
          "ratio": 44.9,
          "price": 136.88,
          "premium": 12291824,
          "iv": 0.1614,
          "dte": 728
        },
        {
          "expiry": "2027-05-28",
          "type": "put",
          "strike": 780.0,
          "volume": 2151,
          "open_interest": 1,
          "ratio": 2151.0,
          "price": 56.97,
          "premium": 12254247,
          "iv": 0.1445,
          "dte": 161
        },
        {
          "expiry": "2027-04-30",
          "type": "call",
          "strike": 775.0,
          "volume": 9077,
          "open_interest": 272,
          "ratio": 33.4,
          "price": 11.64,
          "premium": 10565628,
          "iv": 0.1417,
          "dte": 133
        },
        {
          "expiry": "2027-03-31",
          "type": "call",
          "strike": 765.0,
          "volume": 9121,
          "open_interest": 2259,
          "ratio": 4.0,
          "price": 10.2,
          "premium": 9303420,
          "iv": 0.1384,
          "dte": 103
        },
        {
          "expiry": "2028-12-15",
          "type": "put",
          "strike": 870.0,
          "volume": 570,
          "open_interest": 63,
          "ratio": 9.0,
          "price": 142.63,
          "premium": 8129910,
          "iv": 0.1648,
          "dte": 728
        },
        {
          "expiry": "2027-05-21",
          "type": "put",
          "strike": 780.0,
          "volume": 1128,
          "open_interest": 4,
          "ratio": 282.0,
          "price": 55.53,
          "premium": 6263784,
          "iv": 0.1426,
          "dte": 154
        },
        {
          "expiry": "2027-05-21",
          "type": "call",
          "strike": 780.0,
          "volume": 4611,
          "open_interest": 153,
          "ratio": 30.1,
          "price": 12.91,
          "premium": 5952801,
          "iv": 0.144,
          "dte": 154
        },
        {
          "expiry": "2027-03-31",
          "type": "call",
          "strike": 775.0,
          "volume": 7418,
          "open_interest": 675,
          "ratio": 11.0,
          "price": 7.21,
          "premium": 5348378,
          "iv": 0.1336,
          "dte": 103
        },
        {
          "expiry": "2027-05-28",
          "type": "call",
          "strike": 790.0,
          "volume": 4550,
          "open_interest": 375,
          "ratio": 12.1,
          "price": 10.65,
          "premium": 4845750,
          "iv": 0.1405,
          "dte": 161
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 684.0,
          "volume": 16261,
          "open_interest": 331,
          "ratio": 49.1,
          "price": 2.96,
          "premium": 4813256,
          "iv": 0.2096,
          "dte": 28
        }
      ]
    },
    "QQQ": {
      "price": 674.87,
      "price_change": 7.48,
      "price_change_pct": 1.12,
      "iv30": 20.49,
      "iv30_change": -3.35,
      "as_of": "2026-12-18 18:15:34",
      "contracts": 11734,
      "total_call_oi": 7448528,
      "total_put_oi": 8265737,
      "total_call_vol": 3235943,
      "total_put_vol": 2922459,
      "put_call_oi_ratio": 1.11,
      "put_call_vol_ratio": 0.9,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-23",
          "dte": 5,
          "atm_strike": 675.0,
          "straddle": 11.7,
          "expected_move": 9.94,
          "expected_move_pct": 1.47,
          "upper": 684.82,
          "lower": 664.92,
          "atm_iv": 18.1
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 28,
          "atm_strike": 675.0,
          "straddle": 31.06,
          "expected_move": 26.4,
          "expected_move_pct": 3.91,
          "upper": 701.27,
          "lower": 648.47,
          "atm_iv": 20.6
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 70,
          "atm_strike": 675.0,
          "straddle": 53.59,
          "expected_move": 45.55,
          "expected_move_pct": 6.75,
          "upper": 720.42,
          "lower": 629.32,
          "atm_iv": 22.5
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 700.0,
          "oi": 209654,
          "vol": 41491
        },
        "put_wall": {
          "strike": 600.0,
          "oi": 207101,
          "vol": 26756
        },
        "max_pain": 655.0,
        "top_call_oi": [
          {
            "strike": 700.0,
            "oi": 209654
          },
          {
            "strike": 680.0,
            "oi": 185222
          },
          {
            "strike": 715.0,
            "oi": 140739
          },
          {
            "strike": 800.0,
            "oi": 138281
          },
          {
            "strike": 720.0,
            "oi": 135564
          }
        ],
        "top_put_oi": [
          {
            "strike": 600.0,
            "oi": 207101
          },
          {
            "strike": 550.0,
            "oi": 194893
          },
          {
            "strike": 620.0,
            "oi": 158406
          },
          {
            "strike": 650.0,
            "oi": 156813
          },
          {
            "strike": 630.0,
            "oi": 145793
          }
        ],
        "gamma_walls": [
          {
            "strike": 680.0,
            "net_gex": 1554324317,
            "call_oi": 185222,
            "put_oi": 59100
          },
          {
            "strike": 675.0,
            "net_gex": 1231129506,
            "call_oi": 78796,
            "put_oi": 28518
          },
          {
            "strike": 670.0,
            "net_gex": 1215066849,
            "call_oi": 119346,
            "put_oi": 34363
          },
          {
            "strike": 677.0,
            "net_gex": 504935428,
            "call_oi": 14956,
            "put_oi": 611
          },
          {
            "strike": 678.0,
            "net_gex": 381532064,
            "call_oi": 13112,
            "put_oi": 932
          },
          {
            "strike": 685.0,
            "net_gex": 368498648,
            "call_oi": 74363,
            "put_oi": 9761
          }
        ]
      },
      "flagged_count": 12,
      "flagged_call_premium": 19858824,
      "flagged_put_premium": 15615057,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-09-17",
          "type": "put",
          "strike": 780.0,
          "volume": 684,
          "open_interest": 159,
          "ratio": 4.3,
          "price": 110.27,
          "premium": 7542468,
          "iv": 0.2153,
          "dte": 273
        },
        {
          "expiry": "2028-03-17",
          "type": "call",
          "strike": 775.0,
          "volume": 995,
          "open_interest": 175,
          "ratio": 5.7,
          "price": 45.75,
          "premium": 4552125,
          "iv": 0.2221,
          "dte": 455
        },
        {
          "expiry": "2027-01-22",
          "type": "call",
          "strike": 660.0,
          "volume": 1584,
          "open_interest": 390,
          "ratio": 4.1,
          "price": 28.6,
          "premium": 4530240,
          "iv": 0.2233,
          "dte": 35
        },
        {
          "expiry": "2027-01-22",
          "type": "call",
          "strike": 661.0,
          "volume": 1521,
          "open_interest": 113,
          "ratio": 13.5,
          "price": 27.94,
          "premium": 4249674,
          "iv": 0.2222,
          "dte": 35
        },
        {
          "expiry": "2027-04-16",
          "type": "put",
          "strike": 625.0,
          "volume": 1511,
          "open_interest": 424,
          "ratio": 3.6,
          "price": 17.51,
          "premium": 2645761,
          "iv": 0.2723,
          "dte": 119
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 660.0,
          "volume": 3148,
          "open_interest": 420,
          "ratio": 7.5,
          "price": 8.1,
          "premium": 2549880,
          "iv": 0.2192,
          "dte": 21
        },
        {
          "expiry": "2028-03-17",
          "type": "call",
          "strike": 895.0,
          "volume": 1492,
          "open_interest": 103,
          "ratio": 14.5,
          "price": 14.13,
          "premium": 2108196,
          "iv": 0.2009,
          "dte": 455
        },
        {
          "expiry": "2027-04-16",
          "type": "put",
          "strike": 675.0,
          "volume": 541,
          "open_interest": 35,
          "ratio": 15.5,
          "price": 33.08,
          "premium": 1789628,
          "iv": 0.2369,
          "dte": 119
        },
        {
          "expiry": "2028-03-17",
          "type": "call",
          "strike": 890.0,
          "volume": 1021,
          "open_interest": 324,
          "ratio": 3.2,
          "price": 15.41,
          "premium": 1573361,
          "iv": 0.201,
          "dte": 455
        },
        {
          "expiry": "2027-09-17",
          "type": "call",
          "strike": 930.0,
          "volume": 5359,
          "open_interest": 551,
          "ratio": 9.7,
          "price": 2.86,
          "premium": 1532674,
          "iv": 0.2023,
          "dte": 273
        }
      ]
    },
    "IWM": {
      "price": 266.8299,
      "price_change": 1.91,
      "price_change_pct": 0.72,
      "iv30": 16.66,
      "iv30_change": -1.97,
      "as_of": "2026-12-18 18:14:31",
      "contracts": 6142,
      "total_call_oi": 3386306,
      "total_put_oi": 7109337,
      "total_call_vol": 605795,
      "total_put_vol": 613025,
      "put_call_oi_ratio": 2.1,
      "put_call_vol_ratio": 1.01,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-23",
          "dte": 5,
          "atm_strike": 267.0,
          "straddle": 3.5,
          "expected_move": 2.98,
          "expected_move_pct": 1.11,
          "upper": 269.8,
          "lower": 263.85,
          "atm_iv": 13.8
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 28,
          "atm_strike": 267.0,
          "straddle": 10.04,
          "expected_move": 8.53,
          "expected_move_pct": 3.2,
          "upper": 275.36,
          "lower": 258.3,
          "atm_iv": 16.8
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 63,
          "atm_strike": 267.0,
          "straddle": 16.27,
          "expected_move": 13.83,
          "expected_move_pct": 5.18,
          "upper": 280.66,
          "lower": 253.0,
          "atm_iv": 18.2
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 300.0,
          "oi": 132564,
          "vol": 163
        },
        "put_wall": {
          "strike": 250.0,
          "oi": 258682,
          "vol": 3404
        },
        "max_pain": 267.0,
        "top_call_oi": [
          {
            "strike": 300.0,
            "oi": 132564
          },
          {
            "strike": 290.0,
            "oi": 132122
          },
          {
            "strike": 295.0,
            "oi": 116282
          },
          {
            "strike": 280.0,
            "oi": 113943
          },
          {
            "strike": 275.0,
            "oi": 99109
          }
        ],
        "top_put_oi": [
          {
            "strike": 250.0,
            "oi": 258682
          },
          {
            "strike": 255.0,
            "oi": 232386
          },
          {
            "strike": 260.0,
            "oi": 222151
          },
          {
            "strike": 240.0,
            "oi": 208471
          },
          {
            "strike": 265.0,
            "oi": 121723
          }
        ],
        "gamma_walls": [
          {
            "strike": 267.0,
            "net_gex": -386296931,
            "call_oi": 37442,
            "put_oi": 47816
          },
          {
            "strike": 266.0,
            "net_gex": -251524101,
            "call_oi": 15595,
            "put_oi": 26102
          },
          {
            "strike": 260.0,
            "net_gex": -240025749,
            "call_oi": 44719,
            "put_oi": 222151
          },
          {
            "strike": 265.0,
            "net_gex": -214264540,
            "call_oi": 77877,
            "put_oi": 121723
          },
          {
            "strike": 255.0,
            "net_gex": -186100919,
            "call_oi": 10353,
            "put_oi": 232386
          },
          {
            "strike": 268.0,
            "net_gex": -172546079,
            "call_oi": 13956,
            "put_oi": 23341
          }
        ]
      },
      "flagged_count": 11,
      "flagged_call_premium": 946570,
      "flagged_put_premium": 12960227,
      "ok": true,
      "slug": "russell",
      "name": "Russell 2000 ETF",
      "min_premium": 500000,
      "flagged": [
        {
          "expiry": "2027-10-15",
          "type": "put",
          "strike": 200.0,
          "volume": 7431,
          "open_interest": 2165,
          "ratio": 3.4,
          "price": 3.4,
          "premium": 2526540,
          "iv": 0.2931,
          "dte": 301
        },
        {
          "expiry": "2027-09-30",
          "type": "put",
          "strike": 200.0,
          "volume": 7313,
          "open_interest": 1806,
          "ratio": 4.0,
          "price": 3.19,
          "premium": 2332847,
          "iv": 0.2938,
          "dte": 286
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 254.0,
          "volume": 12100,
          "open_interest": 512,
          "ratio": 23.6,
          "price": 1.43,
          "premium": 1730300,
          "iv": 0.2087,
          "dte": 28
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 253.0,
          "volume": 12086,
          "open_interest": 622,
          "ratio": 19.4,
          "price": 1.2,
          "premium": 1450320,
          "iv": 0.2122,
          "dte": 28
        },
        {
          "expiry": "2028-12-15",
          "type": "put",
          "strike": 245.0,
          "volume": 657,
          "open_interest": 28,
          "ratio": 23.5,
          "price": 16.99,
          "premium": 1116243,
          "iv": 0.2344,
          "dte": 728
        },
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 260.0,
          "volume": 3025,
          "open_interest": 162,
          "ratio": 18.7,
          "price": 3.66,
          "premium": 1107150,
          "iv": 0.1929,
          "dte": 42
        },
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 264.0,
          "volume": 1030,
          "open_interest": 179,
          "ratio": 5.8,
          "price": 9.19,
          "premium": 946570,
          "iv": 0.1835,
          "dte": 42
        },
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 273.0,
          "volume": 909,
          "open_interest": 49,
          "ratio": 18.6,
          "price": 8.49,
          "premium": 771741,
          "iv": 0.1635,
          "dte": 42
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 268.0,
          "volume": 1517,
          "open_interest": 85,
          "ratio": 17.8,
          "price": 5.0,
          "premium": 758500,
          "iv": 0.166,
          "dte": 28
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 267.0,
          "volume": 1354,
          "open_interest": 237,
          "ratio": 5.7,
          "price": 4.65,
          "premium": 629610,
          "iv": 0.1684,
          "dte": 28
        }
      ]
    },
    "GLD": {
      "price": 334.95,
      "price_change": -4.24,
      "price_change_pct": -1.25,
      "iv30": 24.88,
      "iv30_change": -0.2,
      "as_of": "2026-12-18 18:15:36",
      "contracts": 7616,
      "total_call_oi": 3730340,
      "total_put_oi": 1506233,
      "total_call_vol": 127199,
      "total_put_vol": 56593,
      "put_call_oi_ratio": 0.4,
      "put_call_vol_ratio": 0.44,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-23",
          "dte": 5,
          "atm_strike": 335.0,
          "straddle": 7.25,
          "expected_move": 6.16,
          "expected_move_pct": 1.84,
          "upper": 341.11,
          "lower": 328.79,
          "atm_iv": 22.8
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 28,
          "atm_strike": 335.0,
          "straddle": 18.65,
          "expected_move": 15.85,
          "expected_move_pct": 4.73,
          "upper": 350.8,
          "lower": 319.1,
          "atm_iv": 25.0
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 63,
          "atm_strike": 335.0,
          "straddle": 27.8,
          "expected_move": 23.63,
          "expected_move_pct": 7.05,
          "upper": 358.58,
          "lower": 311.32,
          "atm_iv": 24.9
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 450.0,
          "oi": 154124,
          "vol": 56
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 87411,
          "vol": 4921
        },
        "max_pain": 350.0,
        "top_call_oi": [
          {
            "strike": 450.0,
            "oi": 154124
          },
          {
            "strike": 490.0,
            "oi": 139073
          },
          {
            "strike": 485.0,
            "oi": 115645
          },
          {
            "strike": 495.0,
            "oi": 83477
          },
          {
            "strike": 400.0,
            "oi": 81044
          }
        ],
        "top_put_oi": [
          {
            "strike": 330.0,
            "oi": 87411
          },
          {
            "strike": 335.0,
            "oi": 81797
          },
          {
            "strike": 350.0,
            "oi": 58880
          },
          {
            "strike": 320.0,
            "oi": 44533
          },
          {
            "strike": 280.0,
            "oi": 40108
          }
        ],
        "gamma_walls": [
          {
            "strike": 335.0,
            "net_gex": -286305601,
            "call_oi": 4707,
            "put_oi": 81797
          },
          {
            "strike": 330.0,
            "net_gex": -155669311,
            "call_oi": 7953,
            "put_oi": 87411
          },
          {
            "strike": 334.0,
            "net_gex": -50958906,
            "call_oi": 1960,
            "put_oi": 5434
          },
          {
            "strike": 320.0,
            "net_gex": -48807174,
            "call_oi": 6181,
            "put_oi": 44533
          },
          {
            "strike": 355.0,
            "net_gex": -45599821,
            "call_oi": 17680,
            "put_oi": 37541
          },
          {
            "strike": 353.0,
            "net_gex": 25046966,
            "call_oi": 20464,
            "put_oi": 730
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 6246735,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "xauusd",
      "name": "Gold ETF",
      "min_premium": 250000,
      "flagged": [
        {
          "expiry": "2027-09-17",
          "type": "call",
          "strike": 420.0,
          "volume": 7205,
          "open_interest": 1853,
          "ratio": 3.9,
          "price": 8.67,
          "premium": 6246735,
          "iv": 0.256,
          "dte": 273
        }
      ]
    },
    "USO": {
      "price": 136.86,
      "price_change": 0.84,
      "price_change_pct": 0.62,
      "iv30": 34.3,
      "iv30_change": -1.8,
      "as_of": "2026-12-18 18:15:32",
      "contracts": 5534,
      "total_call_oi": 659518,
      "total_put_oi": 796279,
      "total_call_vol": 40274,
      "total_put_vol": 22862,
      "put_call_oi_ratio": 1.21,
      "put_call_vol_ratio": 0.57,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-23",
          "dte": 5,
          "atm_strike": 137.0,
          "straddle": 3.99,
          "expected_move": 3.39,
          "expected_move_pct": 2.48,
          "upper": 140.25,
          "lower": 133.47,
          "atm_iv": 30.7
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 28,
          "atm_strike": 137.0,
          "straddle": 10.27,
          "expected_move": 8.73,
          "expected_move_pct": 6.38,
          "upper": 145.59,
          "lower": 128.13,
          "atm_iv": 34.0
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 63,
          "atm_strike": 137.0,
          "straddle": 16.88,
          "expected_move": 14.34,
          "expected_move_pct": 10.48,
          "upper": 151.2,
          "lower": 122.52,
          "atm_iv": 37.2
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 144.0,
          "oi": 21327,
          "vol": 1854
        },
        "put_wall": {
          "strike": 120.0,
          "oi": 31663,
          "vol": 301
        },
        "max_pain": 130.0,
        "top_call_oi": [
          {
            "strike": 144.0,
            "oi": 21327
          },
          {
            "strike": 145.0,
            "oi": 20917
          },
          {
            "strike": 200.0,
            "oi": 19982
          },
          {
            "strike": 150.0,
            "oi": 17502
          },
          {
            "strike": 160.0,
            "oi": 16848
          }
        ],
        "top_put_oi": [
          {
            "strike": 120.0,
            "oi": 31663
          },
          {
            "strike": 100.0,
            "oi": 26293
          },
          {
            "strike": 80.0,
            "oi": 23728
          },
          {
            "strike": 125.0,
            "oi": 16919
          },
          {
            "strike": 115.0,
            "oi": 16093
          }
        ],
        "gamma_walls": [
          {
            "strike": 138.0,
            "net_gex": 11750009,
            "call_oi": 7776,
            "put_oi": 1451
          },
          {
            "strike": 144.0,
            "net_gex": 9919540,
            "call_oi": 21327,
            "put_oi": 375
          },
          {
            "strike": 136.0,
            "net_gex": 8695100,
            "call_oi": 4184,
            "put_oi": 2144
          },
          {
            "strike": 137.0,
            "net_gex": 6409199,
            "call_oi": 2074,
            "put_oi": 1339
          },
          {
            "strike": 145.0,
            "net_gex": 5478012,
            "call_oi": 20917,
            "put_oi": 2282
          },
          {
            "strike": 150.0,
            "net_gex": 4463599,
            "call_oi": 17502,
            "put_oi": 2326
          }
        ]
      },
      "flagged_count": 6,
      "flagged_call_premium": 730032,
      "flagged_put_premium": 839955,
      "ok": true,
      "slug": "oil",
      "name": "WTI Crude Oil ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 122.0,
          "volume": 2647,
          "open_interest": 9,
          "ratio": 294.1,
          "price": 1.59,
          "premium": 420873,
          "iv": 0.3736,
          "dte": 42
        },
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 160.0,
          "volume": 2669,
          "open_interest": 308,
          "ratio": 8.7,
          "price": 1.37,
          "premium": 365653,
          "iv": 0.41,
          "dte": 42
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 124.0,
          "volume": 2630,
          "open_interest": 615,
          "ratio": 4.3,
          "price": 1.11,
          "premium": 291930,
          "iv": 0.3609,
          "dte": 28
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 156.0,
          "volume": 2628,
          "open_interest": 263,
          "ratio": 10.0,
          "price": 0.89,
          "premium": 233892,
          "iv": 0.3921,
          "dte": 28
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 150.0,
          "volume": 2663,
          "open_interest": 760,
          "ratio": 3.5,
          "price": 0.49,
          "premium": 130487,
          "iv": 0.3748,
          "dte": 13
        },
        {
          "expiry": "2026-12-31",
          "type": "put",
          "strike": 126.0,
          "volume": 2649,
          "open_interest": 153,
          "ratio": 17.3,
          "price": 0.48,
          "premium": 127152,
          "iv": 0.3525,
          "dte": 13
        }
      ]
    },
    "SLV": {
      "price": 38.755,
      "price_change": -0.54,
      "price_change_pct": -1.36,
      "iv30": 44.91,
      "iv30_change": -1.96,
      "as_of": "2026-12-18 18:15:29",
      "contracts": 4796,
      "total_call_oi": 4496277,
      "total_put_oi": 1595263,
      "total_call_vol": 152856,
      "total_put_vol": 77511,
      "put_call_oi_ratio": 0.35,
      "put_call_vol_ratio": 0.51,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-23",
          "dte": 5,
          "atm_strike": 39.0,
          "straddle": 1.54,
          "expected_move": 1.31,
          "expected_move_pct": 3.39,
          "upper": 40.07,
          "lower": 37.44,
          "atm_iv": 41.6
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 28,
          "atm_strike": 39.0,
          "straddle": 3.9,
          "expected_move": 3.32,
          "expected_move_pct": 8.55,
          "upper": 42.07,
          "lower": 35.44,
          "atm_iv": 45.2
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 63,
          "atm_strike": 39.0,
          "straddle": 5.79,
          "expected_move": 4.93,
          "expected_move_pct": 12.71,
          "upper": 43.68,
          "lower": 33.83,
          "atm_iv": 45.0
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 60.0,
          "oi": 122376,
          "vol": 565
        },
        "put_wall": {
          "strike": 35.0,
          "oi": 67813,
          "vol": 12550
        },
        "max_pain": 42.0,
        "top_call_oi": [
          {
            "strike": 60.0,
            "oi": 122376
          },
          {
            "strike": 100.0,
            "oi": 116096
          },
          {
            "strike": 50.0,
            "oi": 106987
          },
          {
            "strike": 210.0,
            "oi": 105772
          },
          {
            "strike": 55.0,
            "oi": 98429
          }
        ],
        "top_put_oi": [
          {
            "strike": 35.0,
            "oi": 67813
          },
          {
            "strike": 30.0,
            "oi": 53774
          },
          {
            "strike": 50.0,
            "oi": 41524
          },
          {
            "strike": 45.0,
            "oi": 38153
          },
          {
            "strike": 28.0,
            "oi": 33389
          }
        ],
        "gamma_walls": [
          {
            "strike": 39.0,
            "net_gex": 11215341,
            "call_oi": 26370,
            "put_oi": 19681
          },
          {
            "strike": 40.0,
            "net_gex": 7294320,
            "call_oi": 79076,
            "put_oi": 32731
          },
          {
            "strike": 43.5,
            "net_gex": 5366833,
            "call_oi": 67060,
            "put_oi": 2145
          },
          {
            "strike": 36.5,
            "net_gex": -3002230,
            "call_oi": 922,
            "put_oi": 30974
          },
          {
            "strike": 43.0,
            "net_gex": 2624007,
            "call_oi": 43126,
            "put_oi": 15978
          },
          {
            "strike": 35.0,
            "net_gex": -1963394,
            "call_oi": 25798,
            "put_oi": 67813
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 0,
      "flagged_put_premium": 178800,
      "ok": true,
      "slug": "xagusd",
      "name": "Silver ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 38.5,
          "volume": 1192,
          "open_interest": 329,
          "ratio": 3.6,
          "price": 1.5,
          "premium": 178800,
          "iv": 0.4477,
          "dte": 21
        }
      ]
    }
  }
};
