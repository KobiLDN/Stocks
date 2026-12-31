window.OPTIONS_DATA = {
  "generated": "2026-12-31T01:50:57Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 729.54,
      "price_change": -6.66,
      "price_change_pct": -0.9,
      "iv30": 13.42,
      "iv30_change": 0.0,
      "as_of": "2026-12-31 01:04:51",
      "contracts": 14368,
      "total_call_oi": 6769443,
      "total_put_oi": 9153535,
      "total_call_vol": 1962083,
      "total_put_vol": 2372389,
      "put_call_oi_ratio": 1.35,
      "put_call_vol_ratio": 1.21,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-05",
          "dte": 5,
          "atm_strike": 730.0,
          "straddle": 8.47,
          "expected_move": 7.2,
          "expected_move_pct": 0.99,
          "upper": 736.74,
          "lower": 722.34,
          "atm_iv": 11.3
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 29,
          "atm_strike": 730.0,
          "straddle": 23.34,
          "expected_move": 19.84,
          "expected_move_pct": 2.72,
          "upper": 749.38,
          "lower": 709.7,
          "atm_iv": 13.8
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 78,
          "atm_strike": 730.0,
          "straddle": 42.07,
          "expected_move": 35.76,
          "expected_move_pct": 4.9,
          "upper": 765.3,
          "lower": 693.78,
          "atm_iv": 15.2
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 750.0,
          "oi": 352185,
          "vol": 56174
        },
        "put_wall": {
          "strike": 700.0,
          "oi": 132362,
          "vol": 33798
        },
        "max_pain": 730.0,
        "top_call_oi": [
          {
            "strike": 750.0,
            "oi": 352185
          },
          {
            "strike": 775.0,
            "oi": 194702
          },
          {
            "strike": 755.0,
            "oi": 189829
          },
          {
            "strike": 765.0,
            "oi": 182675
          },
          {
            "strike": 745.0,
            "oi": 114887
          }
        ],
        "top_put_oi": [
          {
            "strike": 700.0,
            "oi": 132362
          },
          {
            "strike": 650.0,
            "oi": 121782
          },
          {
            "strike": 605.0,
            "oi": 110058
          },
          {
            "strike": 660.0,
            "oi": 108667
          },
          {
            "strike": 550.0,
            "oi": 107992
          }
        ],
        "gamma_walls": [
          {
            "strike": 750.0,
            "net_gex": 1590028081,
            "call_oi": 352185,
            "put_oi": 27457
          },
          {
            "strike": 730.0,
            "net_gex": -1095602922,
            "call_oi": 56292,
            "put_oi": 91937
          },
          {
            "strike": 755.0,
            "net_gex": 778461997,
            "call_oi": 189829,
            "put_oi": 10243
          },
          {
            "strike": 740.0,
            "net_gex": 760748683,
            "call_oi": 110579,
            "put_oi": 38811
          },
          {
            "strike": 720.0,
            "net_gex": -628310086,
            "call_oi": 25202,
            "put_oi": 93778
          },
          {
            "strike": 737.0,
            "net_gex": 465903985,
            "call_oi": 43808,
            "put_oi": 12675
          }
        ]
      },
      "flagged_count": 24,
      "flagged_call_premium": 32468925,
      "flagged_put_premium": 229708328,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-06-17",
          "type": "put",
          "strike": 670.0,
          "volume": 120739,
          "open_interest": 10764,
          "ratio": 11.2,
          "price": 13.53,
          "premium": 163359867,
          "iv": 0.2093,
          "dte": 168
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 765.0,
          "volume": 4272,
          "open_interest": 702,
          "ratio": 6.1,
          "price": 34.88,
          "premium": 14900736,
          "iv": 0.1546,
          "dte": 15
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 729.0,
          "volume": 9087,
          "open_interest": 1346,
          "ratio": 6.8,
          "price": 9.66,
          "premium": 8778042,
          "iv": 0.1348,
          "dte": 15
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 770.0,
          "volume": 2121,
          "open_interest": 364,
          "ratio": 5.8,
          "price": 39.98,
          "premium": 8479758,
          "iv": 0.0,
          "dte": 15
        },
        {
          "expiry": "2029-01-19",
          "type": "call",
          "strike": 775.0,
          "volume": 900,
          "open_interest": 205,
          "ratio": 4.4,
          "price": 86.38,
          "premium": 7774200,
          "iv": 0.1862,
          "dte": 750
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 775.0,
          "volume": 1502,
          "open_interest": 211,
          "ratio": 7.1,
          "price": 45.54,
          "premium": 6840108,
          "iv": 0.1862,
          "dte": 15
        },
        {
          "expiry": "2029-01-19",
          "type": "call",
          "strike": 820.0,
          "volume": 911,
          "open_interest": 69,
          "ratio": 13.2,
          "price": 61.24,
          "premium": 5578964,
          "iv": 0.1738,
          "dte": 750
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 780.0,
          "volume": 950,
          "open_interest": 110,
          "ratio": 8.6,
          "price": 50.38,
          "premium": 4786100,
          "iv": 0.2015,
          "dte": 15
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 733.0,
          "volume": 4666,
          "open_interest": 1125,
          "ratio": 4.1,
          "price": 8.77,
          "premium": 4092082,
          "iv": 0.1285,
          "dte": 15
        },
        {
          "expiry": "2027-05-28",
          "type": "put",
          "strike": 710.0,
          "volume": 2003,
          "open_interest": 288,
          "ratio": 7.0,
          "price": 20.02,
          "premium": 4010006,
          "iv": 0.1811,
          "dte": 148
        }
      ]
    },
    "QQQ": {
      "price": 669.55,
      "price_change": -5.09,
      "price_change_pct": -0.75,
      "iv30": 19.74,
      "iv30_change": 0.0,
      "as_of": "2026-12-31 01:04:49",
      "contracts": 11634,
      "total_call_oi": 5536680,
      "total_put_oi": 6694806,
      "total_call_vol": 1066253,
      "total_put_vol": 1038643,
      "put_call_oi_ratio": 1.21,
      "put_call_vol_ratio": 0.97,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-05",
          "dte": 5,
          "atm_strike": 670.0,
          "straddle": 11.16,
          "expected_move": 9.49,
          "expected_move_pct": 1.42,
          "upper": 679.04,
          "lower": 660.06,
          "atm_iv": 16.2
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 29,
          "atm_strike": 670.0,
          "straddle": 30.88,
          "expected_move": 26.25,
          "expected_move_pct": 3.92,
          "upper": 695.8,
          "lower": 643.3,
          "atm_iv": 20.0
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 78,
          "atm_strike": 670.0,
          "straddle": 54.88,
          "expected_move": 46.65,
          "expected_move_pct": 6.97,
          "upper": 716.2,
          "lower": 622.9,
          "atm_iv": 21.9
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 700.0,
          "oi": 134846,
          "vol": 44116
        },
        "put_wall": {
          "strike": 600.0,
          "oi": 144349,
          "vol": 16238
        },
        "max_pain": 668.0,
        "top_call_oi": [
          {
            "strike": 700.0,
            "oi": 134846
          },
          {
            "strike": 680.0,
            "oi": 122315
          },
          {
            "strike": 690.0,
            "oi": 82641
          },
          {
            "strike": 695.0,
            "oi": 68111
          },
          {
            "strike": 715.0,
            "oi": 67876
          }
        ],
        "top_put_oi": [
          {
            "strike": 600.0,
            "oi": 144349
          },
          {
            "strike": 630.0,
            "oi": 130949
          },
          {
            "strike": 625.0,
            "oi": 118207
          },
          {
            "strike": 620.0,
            "oi": 109322
          },
          {
            "strike": 650.0,
            "oi": 103465
          }
        ],
        "gamma_walls": [
          {
            "strike": 680.0,
            "net_gex": 458564777,
            "call_oi": 122315,
            "put_oi": 57763
          },
          {
            "strike": 660.0,
            "net_gex": -371115263,
            "call_oi": 39408,
            "put_oi": 92355
          },
          {
            "strike": 690.0,
            "net_gex": 297926127,
            "call_oi": 82641,
            "put_oi": 17281
          },
          {
            "strike": 650.0,
            "net_gex": -273095393,
            "call_oi": 39156,
            "put_oi": 103465
          },
          {
            "strike": 695.0,
            "net_gex": 246451297,
            "call_oi": 68111,
            "put_oi": 5185
          },
          {
            "strike": 685.0,
            "net_gex": 242554250,
            "call_oi": 58039,
            "put_oi": 14526
          }
        ]
      },
      "flagged_count": 23,
      "flagged_call_premium": 47708273,
      "flagged_put_premium": 172198533,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 720.0,
          "volume": 9213,
          "open_interest": 1474,
          "ratio": 6.3,
          "price": 50.28,
          "premium": 46322964,
          "iv": 0.0,
          "dte": 15
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 730.0,
          "volume": 6501,
          "open_interest": 1499,
          "ratio": 4.3,
          "price": 61.27,
          "premium": 39831627,
          "iv": 0.0,
          "dte": 15
        },
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 655.0,
          "volume": 25631,
          "open_interest": 2952,
          "ratio": 8.7,
          "price": 9.54,
          "premium": 24451974,
          "iv": 0.2194,
          "dte": 29
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 740.0,
          "volume": 2923,
          "open_interest": 582,
          "ratio": 5.0,
          "price": 71.22,
          "premium": 20817606,
          "iv": 0.0,
          "dte": 15
        },
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 695.0,
          "volume": 39312,
          "open_interest": 6133,
          "ratio": 6.4,
          "price": 5.04,
          "premium": 19813248,
          "iv": 0.1735,
          "dte": 29
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 750.0,
          "volume": 2050,
          "open_interest": 415,
          "ratio": 4.9,
          "price": 81.31,
          "premium": 16668550,
          "iv": 0.0,
          "dte": 15
        },
        {
          "expiry": "2027-12-17",
          "type": "call",
          "strike": 825.0,
          "volume": 5195,
          "open_interest": 1417,
          "ratio": 3.7,
          "price": 16.55,
          "premium": 8597725,
          "iv": 0.2016,
          "dte": 351
        },
        {
          "expiry": "2027-02-26",
          "type": "put",
          "strike": 670.0,
          "volume": 2938,
          "open_interest": 874,
          "ratio": 3.4,
          "price": 20.64,
          "premium": 6064032,
          "iv": 0.2105,
          "dte": 57
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 735.0,
          "volume": 801,
          "open_interest": 188,
          "ratio": 4.3,
          "price": 66.3,
          "premium": 5310630,
          "iv": 0.0,
          "dte": 15
        },
        {
          "expiry": "2027-01-12",
          "type": "call",
          "strike": 680.0,
          "volume": 9961,
          "open_interest": 163,
          "ratio": 61.1,
          "price": 4.73,
          "premium": 4711553,
          "iv": 0.1693,
          "dte": 12
        }
      ]
    },
    "IWM": {
      "price": 262.37,
      "price_change": -4.13,
      "price_change_pct": -1.55,
      "iv30": 16.35,
      "iv30_change": 0.0,
      "as_of": "2026-12-31 01:04:53",
      "contracts": 6228,
      "total_call_oi": 2466390,
      "total_put_oi": 5459588,
      "total_call_vol": 244116,
      "total_put_vol": 647425,
      "put_call_oi_ratio": 2.21,
      "put_call_vol_ratio": 2.65,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-05",
          "dte": 5,
          "atm_strike": 262.0,
          "straddle": 3.6,
          "expected_move": 3.06,
          "expected_move_pct": 1.17,
          "upper": 265.43,
          "lower": 259.31,
          "atm_iv": 13.1
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 29,
          "atm_strike": 262.0,
          "straddle": 10.23,
          "expected_move": 8.7,
          "expected_move_pct": 3.32,
          "upper": 271.07,
          "lower": 253.67,
          "atm_iv": 16.8
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 78,
          "atm_strike": 260.0,
          "straddle": 18.64,
          "expected_move": 15.85,
          "expected_move_pct": 6.04,
          "upper": 278.22,
          "lower": 246.52,
          "atm_iv": 18.7
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 280.0,
          "oi": 75467,
          "vol": 7281
        },
        "put_wall": {
          "strike": 255.0,
          "oi": 195121,
          "vol": 33559
        },
        "max_pain": 267.0,
        "top_call_oi": [
          {
            "strike": 280.0,
            "oi": 75467
          },
          {
            "strike": 295.0,
            "oi": 67337
          },
          {
            "strike": 290.0,
            "oi": 66359
          },
          {
            "strike": 300.0,
            "oi": 53318
          },
          {
            "strike": 285.0,
            "oi": 51216
          }
        ],
        "top_put_oi": [
          {
            "strike": 255.0,
            "oi": 195121
          },
          {
            "strike": 250.0,
            "oi": 177884
          },
          {
            "strike": 260.0,
            "oi": 140514
          },
          {
            "strike": 240.0,
            "oi": 96331
          },
          {
            "strike": 265.0,
            "oi": 84346
          }
        ],
        "gamma_walls": [
          {
            "strike": 260.0,
            "net_gex": -450006046,
            "call_oi": 17323,
            "put_oi": 140514
          },
          {
            "strike": 255.0,
            "net_gex": -322545629,
            "call_oi": 6076,
            "put_oi": 195121
          },
          {
            "strike": 262.0,
            "net_gex": -306425252,
            "call_oi": 2838,
            "put_oi": 56752
          },
          {
            "strike": 265.0,
            "net_gex": -233881754,
            "call_oi": 37320,
            "put_oi": 84346
          },
          {
            "strike": 250.0,
            "net_gex": -172787326,
            "call_oi": 6977,
            "put_oi": 177884
          },
          {
            "strike": 256.0,
            "net_gex": -147040537,
            "call_oi": 1615,
            "put_oi": 72203
          }
        ]
      },
      "flagged_count": 9,
      "flagged_call_premium": 17330352,
      "flagged_put_premium": 5531877,
      "ok": true,
      "slug": "russell",
      "name": "Russell 2000 ETF",
      "min_premium": 500000,
      "flagged": [
        {
          "expiry": "2027-08-20",
          "type": "call",
          "strike": 270.0,
          "volume": 5010,
          "open_interest": 75,
          "ratio": 66.8,
          "price": 15.67,
          "premium": 7850670,
          "iv": 0.1948,
          "dte": 232
        },
        {
          "expiry": "2027-04-16",
          "type": "call",
          "strike": 265.0,
          "volume": 5033,
          "open_interest": 354,
          "ratio": 14.2,
          "price": 10.59,
          "premium": 5329947,
          "iv": 0.1831,
          "dte": 106
        },
        {
          "expiry": "2028-06-16",
          "type": "call",
          "strike": 270.0,
          "volume": 1003,
          "open_interest": 137,
          "ratio": 7.3,
          "price": 29.13,
          "premium": 2921739,
          "iv": 0.2088,
          "dte": 533
        },
        {
          "expiry": "2028-06-16",
          "type": "put",
          "strike": 270.0,
          "volume": 1011,
          "open_interest": 56,
          "ratio": 18.1,
          "price": 24.32,
          "premium": 2458752,
          "iv": 0.2114,
          "dte": 533
        },
        {
          "expiry": "2027-08-20",
          "type": "put",
          "strike": 240.0,
          "volume": 2000,
          "open_interest": 58,
          "ratio": 34.5,
          "price": 7.71,
          "premium": 1542000,
          "iv": 0.2313,
          "dte": 232
        },
        {
          "expiry": "2027-08-20",
          "type": "put",
          "strike": 210.0,
          "volume": 2400,
          "open_interest": 5,
          "ratio": 480.0,
          "price": 3.26,
          "premium": 782400,
          "iv": 0.2766,
          "dte": 232
        },
        {
          "expiry": "2027-02-05",
          "type": "put",
          "strike": 267.0,
          "volume": 1005,
          "open_interest": 20,
          "ratio": 50.2,
          "price": 7.45,
          "premium": 748725,
          "iv": 0.1586,
          "dte": 36
        },
        {
          "expiry": "2027-02-05",
          "type": "call",
          "strike": 279.0,
          "volume": 9912,
          "open_interest": 25,
          "ratio": 396.5,
          "price": 0.69,
          "premium": 683928,
          "iv": 0.146,
          "dte": 36
        },
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 263.0,
          "volume": 2159,
          "open_interest": 273,
          "ratio": 7.9,
          "price": 2.52,
          "premium": 544068,
          "iv": 0.1509,
          "dte": 8
        }
      ]
    },
    "GLD": {
      "price": 322.56,
      "price_change": -2.01,
      "price_change_pct": -0.62,
      "iv30": 25.17,
      "iv30_change": 0.0,
      "as_of": "2026-12-31 01:04:47",
      "contracts": 7446,
      "total_call_oi": 3033577,
      "total_put_oi": 1343558,
      "total_call_vol": 116948,
      "total_put_vol": 116694,
      "put_call_oi_ratio": 0.44,
      "put_call_vol_ratio": 1.0,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-05",
          "dte": 5,
          "atm_strike": 323.0,
          "straddle": 6.93,
          "expected_move": 5.89,
          "expected_move_pct": 1.82,
          "upper": 328.45,
          "lower": 316.67,
          "atm_iv": 20.9
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 29,
          "atm_strike": 323.0,
          "straddle": 18.75,
          "expected_move": 15.94,
          "expected_move_pct": 4.94,
          "upper": 338.5,
          "lower": 306.62,
          "atm_iv": 25.3
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 78,
          "atm_strike": 325.0,
          "straddle": 29.9,
          "expected_move": 25.41,
          "expected_move_pct": 7.88,
          "upper": 347.98,
          "lower": 297.14,
          "atm_iv": 24.8
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 490.0,
          "oi": 81344,
          "vol": 50
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 77087,
          "vol": 727
        },
        "max_pain": 345.0,
        "top_call_oi": [
          {
            "strike": 490.0,
            "oi": 81344
          },
          {
            "strike": 450.0,
            "oi": 80312
          },
          {
            "strike": 495.0,
            "oi": 79047
          },
          {
            "strike": 485.0,
            "oi": 52665
          },
          {
            "strike": 350.0,
            "oi": 49509
          }
        ],
        "top_put_oi": [
          {
            "strike": 330.0,
            "oi": 77087
          },
          {
            "strike": 335.0,
            "oi": 74916
          },
          {
            "strike": 350.0,
            "oi": 50509
          },
          {
            "strike": 280.0,
            "oi": 38324
          },
          {
            "strike": 320.0,
            "oi": 36525
          }
        ],
        "gamma_walls": [
          {
            "strike": 330.0,
            "net_gex": -154405968,
            "call_oi": 9822,
            "put_oi": 77087
          },
          {
            "strike": 335.0,
            "net_gex": -137361157,
            "call_oi": 6699,
            "put_oi": 74916
          },
          {
            "strike": 320.0,
            "net_gex": -96740051,
            "call_oi": 6354,
            "put_oi": 36525
          },
          {
            "strike": 325.0,
            "net_gex": -52228330,
            "call_oi": 4888,
            "put_oi": 11867
          },
          {
            "strike": 315.0,
            "net_gex": -23051295,
            "call_oi": 762,
            "put_oi": 11118
          },
          {
            "strike": 355.0,
            "net_gex": -21837340,
            "call_oi": 19522,
            "put_oi": 36391
          }
        ]
      },
      "flagged_count": 10,
      "flagged_call_premium": 1137552,
      "flagged_put_premium": 319603700,
      "ok": true,
      "slug": "xauusd",
      "name": "Gold ETF",
      "min_premium": 250000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 425.0,
          "volume": 13353,
          "open_interest": 2686,
          "ratio": 5.0,
          "price": 102.4,
          "premium": 136734720,
          "iv": 0.0,
          "dte": 15
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 400.0,
          "volume": 11102,
          "open_interest": 2179,
          "ratio": 5.1,
          "price": 77.4,
          "premium": 85929480,
          "iv": 0.0,
          "dte": 15
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 380.0,
          "volume": 4923,
          "open_interest": 786,
          "ratio": 6.3,
          "price": 57.5,
          "premium": 28307250,
          "iv": 0.0,
          "dte": 15
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 475.0,
          "volume": 1350,
          "open_interest": 250,
          "ratio": 5.4,
          "price": 152.45,
          "premium": 20580750,
          "iv": 0.0,
          "dte": 15
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 395.0,
          "volume": 2075,
          "open_interest": 512,
          "ratio": 4.1,
          "price": 72.65,
          "premium": 15074875,
          "iv": 0.0,
          "dte": 15
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 390.0,
          "volume": 1600,
          "open_interest": 386,
          "ratio": 4.1,
          "price": 67.5,
          "premium": 10800000,
          "iv": 0.0,
          "dte": 15
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 405.0,
          "volume": 1125,
          "open_interest": 261,
          "ratio": 4.3,
          "price": 82.65,
          "premium": 9298125,
          "iv": 0.0,
          "dte": 15
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 420.0,
          "volume": 800,
          "open_interest": 190,
          "ratio": 4.2,
          "price": 97.7,
          "premium": 7816000,
          "iv": 0.0,
          "dte": 15
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 385.0,
          "volume": 810,
          "open_interest": 117,
          "ratio": 6.9,
          "price": 62.5,
          "premium": 5062500,
          "iv": 0.0,
          "dte": 15
        },
        {
          "expiry": "2027-04-16",
          "type": "call",
          "strike": 325.0,
          "volume": 624,
          "open_interest": 175,
          "ratio": 3.6,
          "price": 18.23,
          "premium": 1137552,
          "iv": 0.2456,
          "dte": 106
        }
      ]
    },
    "USO": {
      "price": 130.7475,
      "price_change": -2.82,
      "price_change_pct": -2.12,
      "iv30": 34.89,
      "iv30_change": 1.63,
      "as_of": "2026-12-31 01:04:45",
      "contracts": 5556,
      "total_call_oi": 551380,
      "total_put_oi": 683712,
      "total_call_vol": 87971,
      "total_put_vol": 81261,
      "put_call_oi_ratio": 1.24,
      "put_call_vol_ratio": 0.92,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-06",
          "dte": 6,
          "atm_strike": 131.0,
          "straddle": 4.81,
          "expected_move": 4.09,
          "expected_move_pct": 3.13,
          "upper": 134.84,
          "lower": 126.66,
          "atm_iv": 33.1
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 29,
          "atm_strike": 131.0,
          "straddle": 10.45,
          "expected_move": 8.88,
          "expected_move_pct": 6.79,
          "upper": 139.63,
          "lower": 121.87,
          "atm_iv": 34.8
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 78,
          "atm_strike": 131.0,
          "straddle": 17.93,
          "expected_move": 15.24,
          "expected_move_pct": 11.65,
          "upper": 145.98,
          "lower": 115.51,
          "atm_iv": 37.1
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 144.0,
          "oi": 19838,
          "vol": 170
        },
        "put_wall": {
          "strike": 120.0,
          "oi": 17956,
          "vol": 5795
        },
        "max_pain": 130.0,
        "top_call_oi": [
          {
            "strike": 144.0,
            "oi": 19838
          },
          {
            "strike": 200.0,
            "oi": 17800
          },
          {
            "strike": 150.0,
            "oi": 15508
          },
          {
            "strike": 160.0,
            "oi": 12802
          },
          {
            "strike": 145.0,
            "oi": 11552
          }
        ],
        "top_put_oi": [
          {
            "strike": 120.0,
            "oi": 17956
          },
          {
            "strike": 80.0,
            "oi": 15393
          },
          {
            "strike": 100.0,
            "oi": 14550
          },
          {
            "strike": 125.0,
            "oi": 12417
          },
          {
            "strike": 124.0,
            "oi": 10393
          }
        ],
        "gamma_walls": [
          {
            "strike": 144.0,
            "net_gex": 6316666,
            "call_oi": 19838,
            "put_oi": 294
          },
          {
            "strike": 130.0,
            "net_gex": -5194732,
            "call_oi": 1747,
            "put_oi": 6343
          },
          {
            "strike": 125.0,
            "net_gex": -5152676,
            "call_oi": 4171,
            "put_oi": 12417
          },
          {
            "strike": 120.0,
            "net_gex": -4931197,
            "call_oi": 3559,
            "put_oi": 17956
          },
          {
            "strike": 124.0,
            "net_gex": -4910971,
            "call_oi": 280,
            "put_oi": 10393
          },
          {
            "strike": 128.0,
            "net_gex": -4262164,
            "call_oi": 554,
            "put_oi": 6415
          }
        ]
      },
      "flagged_count": 12,
      "flagged_call_premium": 2323438,
      "flagged_put_premium": 1098626,
      "ok": true,
      "slug": "oil",
      "name": "WTI Crude Oil ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-02-19",
          "type": "call",
          "strike": 132.0,
          "volume": 745,
          "open_interest": 25,
          "ratio": 29.8,
          "price": 5.96,
          "premium": 444020,
          "iv": 0.3561,
          "dte": 50
        },
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 132.0,
          "volume": 1887,
          "open_interest": 35,
          "ratio": 53.9,
          "price": 2.16,
          "premium": 407592,
          "iv": 0.3493,
          "dte": 8
        },
        {
          "expiry": "2027-02-05",
          "type": "call",
          "strike": 145.0,
          "volume": 2711,
          "open_interest": 21,
          "ratio": 129.1,
          "price": 1.3,
          "premium": 352430,
          "iv": 0.3659,
          "dte": 36
        },
        {
          "expiry": "2027-02-05",
          "type": "put",
          "strike": 115.0,
          "volume": 2699,
          "open_interest": 6,
          "ratio": 449.8,
          "price": 1.28,
          "premium": 345472,
          "iv": 0.3869,
          "dte": 36
        },
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 150.0,
          "volume": 4532,
          "open_interest": 380,
          "ratio": 11.9,
          "price": 0.65,
          "premium": 294580,
          "iv": 0.3844,
          "dte": 29
        },
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 137.5,
          "volume": 4027,
          "open_interest": 102,
          "ratio": 39.5,
          "price": 0.72,
          "premium": 289944,
          "iv": 0.3627,
          "dte": 8
        },
        {
          "expiry": "2027-01-22",
          "type": "put",
          "strike": 118.0,
          "volume": 2702,
          "open_interest": 5,
          "ratio": 540.4,
          "price": 1.06,
          "premium": 286412,
          "iv": 0.3835,
          "dte": 22
        },
        {
          "expiry": "2027-01-22",
          "type": "call",
          "strike": 142.0,
          "volume": 2679,
          "open_interest": 117,
          "ratio": 22.9,
          "price": 0.95,
          "premium": 254505,
          "iv": 0.3593,
          "dte": 22
        },
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 110.0,
          "volume": 4553,
          "open_interest": 304,
          "ratio": 15.0,
          "price": 0.54,
          "premium": 245862,
          "iv": 0.4253,
          "dte": 29
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 122.0,
          "volume": 4016,
          "open_interest": 62,
          "ratio": 64.8,
          "price": 0.55,
          "premium": 220880,
          "iv": 0.4,
          "dte": 8
        }
      ]
    },
    "SLV": {
      "price": 36.4893,
      "price_change": -0.66,
      "price_change_pct": -1.78,
      "iv30": 44.7,
      "iv30_change": 0.09,
      "as_of": "2026-12-31 01:04:45",
      "contracts": 4704,
      "total_call_oi": 4046317,
      "total_put_oi": 1368630,
      "total_call_vol": 151584,
      "total_put_vol": 158505,
      "put_call_oi_ratio": 0.34,
      "put_call_vol_ratio": 1.05,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-04",
          "dte": 4,
          "atm_strike": 36.5,
          "straddle": 1.14,
          "expected_move": 0.96,
          "expected_move_pct": 2.64,
          "upper": 37.45,
          "lower": 35.52,
          "atm_iv": 33.2
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 29,
          "atm_strike": 36.5,
          "straddle": 3.75,
          "expected_move": 3.19,
          "expected_move_pct": 8.74,
          "upper": 39.68,
          "lower": 33.3,
          "atm_iv": 44.8
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 78,
          "atm_strike": 36.0,
          "straddle": 5.94,
          "expected_move": 5.05,
          "expected_move_pct": 13.85,
          "upper": 41.54,
          "lower": 31.44,
          "atm_iv": 44.1
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 210.0,
          "oi": 105772,
          "vol": 12
        },
        "put_wall": {
          "strike": 30.0,
          "oi": 37595,
          "vol": 212
        },
        "max_pain": 40.0,
        "top_call_oi": [
          {
            "strike": 210.0,
            "oi": 105772
          },
          {
            "strike": 100.0,
            "oi": 87875
          },
          {
            "strike": 50.0,
            "oi": 82262
          },
          {
            "strike": 40.0,
            "oi": 73185
          },
          {
            "strike": 55.0,
            "oi": 72465
          }
        ],
        "top_put_oi": [
          {
            "strike": 30.0,
            "oi": 37595
          },
          {
            "strike": 40.0,
            "oi": 36527
          },
          {
            "strike": 35.0,
            "oi": 35459
          },
          {
            "strike": 45.0,
            "oi": 34757
          },
          {
            "strike": 36.5,
            "oi": 26766
          }
        ],
        "gamma_walls": [
          {
            "strike": 36.5,
            "net_gex": -4790919,
            "call_oi": 858,
            "put_oi": 26766
          },
          {
            "strike": 40.0,
            "net_gex": 3262510,
            "call_oi": 73185,
            "put_oi": 36527
          },
          {
            "strike": 36.0,
            "net_gex": -3003059,
            "call_oi": 3447,
            "put_oi": 15952
          },
          {
            "strike": 43.5,
            "net_gex": 2360962,
            "call_oi": 63365,
            "put_oi": 2002
          },
          {
            "strike": 37.0,
            "net_gex": -1988502,
            "call_oi": 14208,
            "put_oi": 14811
          },
          {
            "strike": 35.0,
            "net_gex": -1657126,
            "call_oi": 25210,
            "put_oi": 35459
          }
        ]
      },
      "flagged_count": 5,
      "flagged_call_premium": 917771,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "xagusd",
      "name": "Silver ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 41.0,
          "volume": 6049,
          "open_interest": 678,
          "ratio": 8.9,
          "price": 0.54,
          "premium": 326646,
          "iv": 0.4587,
          "dte": 29
        },
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 36.5,
          "volume": 920,
          "open_interest": 101,
          "ratio": 9.1,
          "price": 1.94,
          "premium": 178480,
          "iv": 0.45,
          "dte": 29
        },
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 43.0,
          "volume": 5713,
          "open_interest": 729,
          "ratio": 7.8,
          "price": 0.31,
          "premium": 177103,
          "iv": 0.4747,
          "dte": 29
        },
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 36.0,
          "volume": 614,
          "open_interest": 37,
          "ratio": 16.6,
          "price": 2.14,
          "premium": 131396,
          "iv": 0.4514,
          "dte": 29
        },
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 37.0,
          "volume": 602,
          "open_interest": 151,
          "ratio": 4.0,
          "price": 1.73,
          "premium": 104146,
          "iv": 0.4495,
          "dte": 29
        }
      ]
    }
  }
};
