window.OPTIONS_DATA = {
  "generated": "2026-12-30T02:04:54Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 736.05,
      "price_change": -2.31,
      "price_change_pct": -0.31,
      "iv30": 12.27,
      "iv30_change": 0.0,
      "as_of": "2026-12-30 01:04:45",
      "contracts": 14392,
      "total_call_oi": 6681358,
      "total_put_oi": 9112160,
      "total_call_vol": 1888273,
      "total_put_vol": 1617752,
      "put_call_oi_ratio": 1.36,
      "put_call_vol_ratio": 0.86,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-04",
          "dte": 5,
          "atm_strike": 736.0,
          "straddle": 6.9,
          "expected_move": 5.87,
          "expected_move_pct": 0.8,
          "upper": 741.92,
          "lower": 730.18,
          "atm_iv": 9.1
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 30,
          "atm_strike": 736.0,
          "straddle": 22.22,
          "expected_move": 18.89,
          "expected_move_pct": 2.57,
          "upper": 754.94,
          "lower": 717.16,
          "atm_iv": 12.7
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 79,
          "atm_strike": 735.0,
          "straddle": 41.15,
          "expected_move": 34.97,
          "expected_move_pct": 4.75,
          "upper": 771.02,
          "lower": 701.08,
          "atm_iv": 14.6
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 750.0,
          "oi": 343514,
          "vol": 60235
        },
        "put_wall": {
          "strike": 700.0,
          "oi": 129227,
          "vol": 28892
        },
        "max_pain": 730.0,
        "top_call_oi": [
          {
            "strike": 750.0,
            "oi": 343514
          },
          {
            "strike": 755.0,
            "oi": 217030
          },
          {
            "strike": 775.0,
            "oi": 195865
          },
          {
            "strike": 765.0,
            "oi": 172484
          },
          {
            "strike": 745.0,
            "oi": 127238
          }
        ],
        "top_put_oi": [
          {
            "strike": 700.0,
            "oi": 129227
          },
          {
            "strike": 650.0,
            "oi": 123231
          },
          {
            "strike": 605.0,
            "oi": 109850
          },
          {
            "strike": 660.0,
            "oi": 109529
          },
          {
            "strike": 550.0,
            "oi": 107424
          }
        ],
        "gamma_walls": [
          {
            "strike": 750.0,
            "net_gex": 2788750957,
            "call_oi": 343514,
            "put_oi": 27585
          },
          {
            "strike": 740.0,
            "net_gex": 1479911553,
            "call_oi": 95541,
            "put_oi": 37858
          },
          {
            "strike": 745.0,
            "net_gex": 1200742986,
            "call_oi": 127238,
            "put_oi": 32744
          },
          {
            "strike": 755.0,
            "net_gex": 1170744607,
            "call_oi": 217030,
            "put_oi": 10195
          },
          {
            "strike": 737.0,
            "net_gex": 568524461,
            "call_oi": 39155,
            "put_oi": 12858
          },
          {
            "strike": 730.0,
            "net_gex": -470014657,
            "call_oi": 57710,
            "put_oi": 82380
          }
        ]
      },
      "flagged_count": 17,
      "flagged_call_premium": 80156596,
      "flagged_put_premium": 13487782,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 700.0,
          "volume": 6521,
          "open_interest": 1538,
          "ratio": 4.2,
          "price": 37.85,
          "premium": 24681985,
          "iv": 0.1904,
          "dte": 9
        },
        {
          "expiry": "2027-06-30",
          "type": "call",
          "strike": 660.0,
          "volume": 1212,
          "open_interest": 285,
          "ratio": 4.3,
          "price": 100.64,
          "premium": 12197568,
          "iv": 0.2189,
          "dte": 182
        },
        {
          "expiry": "2027-05-21",
          "type": "call",
          "strike": 670.0,
          "volume": 1251,
          "open_interest": 151,
          "ratio": 8.3,
          "price": 87.5,
          "premium": 10946250,
          "iv": 0.2127,
          "dte": 142
        },
        {
          "expiry": "2027-03-31",
          "type": "put",
          "strike": 718.0,
          "volume": 5001,
          "open_interest": 7,
          "ratio": 714.4,
          "price": 13.25,
          "premium": 6626325,
          "iv": 0.1631,
          "dte": 91
        },
        {
          "expiry": "2027-04-30",
          "type": "call",
          "strike": 692.0,
          "volume": 990,
          "open_interest": 28,
          "ratio": 35.4,
          "price": 64.54,
          "premium": 6389460,
          "iv": 0.191,
          "dte": 121
        },
        {
          "expiry": "2027-05-21",
          "type": "call",
          "strike": 690.0,
          "volume": 710,
          "open_interest": 64,
          "ratio": 11.1,
          "price": 70.09,
          "premium": 4976390,
          "iv": 0.1939,
          "dte": 142
        },
        {
          "expiry": "2027-05-21",
          "type": "call",
          "strike": 680.0,
          "volume": 567,
          "open_interest": 85,
          "ratio": 6.7,
          "price": 77.99,
          "premium": 4422033,
          "iv": 0.2012,
          "dte": 142
        },
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 727.0,
          "volume": 2116,
          "open_interest": 665,
          "ratio": 3.2,
          "price": 19.04,
          "premium": 4028864,
          "iv": 0.1393,
          "dte": 30
        },
        {
          "expiry": "2027-01-22",
          "type": "call",
          "strike": 729.0,
          "volume": 2190,
          "open_interest": 483,
          "ratio": 4.5,
          "price": 15.42,
          "premium": 3376980,
          "iv": 0.129,
          "dte": 23
        },
        {
          "expiry": "2027-03-31",
          "type": "put",
          "strike": 663.0,
          "volume": 5004,
          "open_interest": 1239,
          "ratio": 4.0,
          "price": 5.52,
          "premium": 2762208,
          "iv": 0.2144,
          "dte": 91
        }
      ]
    },
    "QQQ": {
      "price": 674.79,
      "price_change": -3.95,
      "price_change_pct": -0.58,
      "iv30": 18.37,
      "iv30_change": 0.0,
      "as_of": "2026-12-30 01:04:49",
      "contracts": 11714,
      "total_call_oi": 5501262,
      "total_put_oi": 6688425,
      "total_call_vol": 823222,
      "total_put_vol": 847202,
      "put_call_oi_ratio": 1.22,
      "put_call_vol_ratio": 1.03,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-04",
          "dte": 5,
          "atm_strike": 675.0,
          "straddle": 9.54,
          "expected_move": 8.11,
          "expected_move_pct": 1.2,
          "upper": 682.9,
          "lower": 666.68,
          "atm_iv": 13.8
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 30,
          "atm_strike": 675.0,
          "straddle": 29.57,
          "expected_move": 25.13,
          "expected_move_pct": 3.72,
          "upper": 699.92,
          "lower": 649.66,
          "atm_iv": 18.7
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 79,
          "atm_strike": 675.0,
          "straddle": 53.52,
          "expected_move": 45.49,
          "expected_move_pct": 6.74,
          "upper": 720.28,
          "lower": 629.3,
          "atm_iv": 21.0
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 700.0,
          "oi": 136271,
          "vol": 29690
        },
        "put_wall": {
          "strike": 600.0,
          "oi": 143103,
          "vol": 14511
        },
        "max_pain": 668.0,
        "top_call_oi": [
          {
            "strike": 700.0,
            "oi": 136271
          },
          {
            "strike": 680.0,
            "oi": 120091
          },
          {
            "strike": 690.0,
            "oi": 82498
          },
          {
            "strike": 695.0,
            "oi": 72588
          },
          {
            "strike": 715.0,
            "oi": 68606
          }
        ],
        "top_put_oi": [
          {
            "strike": 600.0,
            "oi": 143103
          },
          {
            "strike": 630.0,
            "oi": 131775
          },
          {
            "strike": 625.0,
            "oi": 115420
          },
          {
            "strike": 620.0,
            "oi": 107829
          },
          {
            "strike": 660.0,
            "oi": 107327
          }
        ],
        "gamma_walls": [
          {
            "strike": 680.0,
            "net_gex": 634622123,
            "call_oi": 120091,
            "put_oi": 58534
          },
          {
            "strike": 690.0,
            "net_gex": 388413122,
            "call_oi": 82498,
            "put_oi": 19203
          },
          {
            "strike": 660.0,
            "net_gex": -369263369,
            "call_oi": 40022,
            "put_oi": 107327
          },
          {
            "strike": 685.0,
            "net_gex": 341495366,
            "call_oi": 59147,
            "put_oi": 13697
          },
          {
            "strike": 695.0,
            "net_gex": 308154712,
            "call_oi": 72588,
            "put_oi": 11899
          },
          {
            "strike": 700.0,
            "net_gex": 274281172,
            "call_oi": 136271,
            "put_oi": 38793
          }
        ]
      },
      "flagged_count": 17,
      "flagged_call_premium": 17065196,
      "flagged_put_premium": 32196420,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 675.0,
          "volume": 6119,
          "open_interest": 1598,
          "ratio": 3.8,
          "price": 13.85,
          "premium": 8474815,
          "iv": 0.1865,
          "dte": 30
        },
        {
          "expiry": "2027-04-16",
          "type": "call",
          "strike": 595.0,
          "volume": 640,
          "open_interest": 75,
          "ratio": 8.5,
          "price": 95.84,
          "premium": 6133760,
          "iv": 0.282,
          "dte": 107
        },
        {
          "expiry": "2028-12-15",
          "type": "call",
          "strike": 880.0,
          "volume": 1528,
          "open_interest": 290,
          "ratio": 5.3,
          "price": 35.64,
          "premium": 5445792,
          "iv": 0.2076,
          "dte": 716
        },
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 665.0,
          "volume": 4721,
          "open_interest": 1290,
          "ratio": 3.7,
          "price": 10.27,
          "premium": 4848467,
          "iv": 0.1984,
          "dte": 30
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 703.0,
          "volume": 1084,
          "open_interest": 0,
          "ratio": null,
          "price": 29.54,
          "premium": 3202136,
          "iv": 0.1453,
          "dte": 16
        },
        {
          "expiry": "2027-02-05",
          "type": "put",
          "strike": 660.0,
          "volume": 2815,
          "open_interest": 82,
          "ratio": 34.3,
          "price": 10.44,
          "premium": 2938860,
          "iv": 0.2083,
          "dte": 37
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 701.0,
          "volume": 1010,
          "open_interest": 1,
          "ratio": 1010.0,
          "price": 24.64,
          "premium": 2488640,
          "iv": 0.1483,
          "dte": 16
        },
        {
          "expiry": "2028-03-17",
          "type": "put",
          "strike": 595.0,
          "volume": 639,
          "open_interest": 4,
          "ratio": 159.8,
          "price": 32.52,
          "premium": 2078028,
          "iv": 0.2722,
          "dte": 443
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 704.0,
          "volume": 691,
          "open_interest": 1,
          "ratio": 691.0,
          "price": 29.86,
          "premium": 2063326,
          "iv": 0.1437,
          "dte": 16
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
          "iv": 0.2737,
          "dte": 443
        }
      ]
    },
    "IWM": {
      "price": 266.7,
      "price_change": -0.63,
      "price_change_pct": -0.24,
      "iv30": 15.26,
      "iv30_change": 0.0,
      "as_of": "2026-12-30 01:04:51",
      "contracts": 6228,
      "total_call_oi": 2450141,
      "total_put_oi": 5370197,
      "total_call_vol": 124986,
      "total_put_vol": 387627,
      "put_call_oi_ratio": 2.19,
      "put_call_vol_ratio": 3.1,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-04",
          "dte": 5,
          "atm_strike": 267.0,
          "straddle": 3.02,
          "expected_move": 2.57,
          "expected_move_pct": 0.96,
          "upper": 269.27,
          "lower": 264.13,
          "atm_iv": 11.0
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 30,
          "atm_strike": 267.0,
          "straddle": 9.7,
          "expected_move": 8.24,
          "expected_move_pct": 3.09,
          "upper": 274.94,
          "lower": 258.46,
          "atm_iv": 15.5
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 79,
          "atm_strike": 265.0,
          "straddle": 17.95,
          "expected_move": 15.25,
          "expected_move_pct": 5.72,
          "upper": 281.95,
          "lower": 251.45,
          "atm_iv": 17.7
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 280.0,
          "oi": 76006,
          "vol": 1073
        },
        "put_wall": {
          "strike": 250.0,
          "oi": 178288,
          "vol": 2484
        },
        "max_pain": 267.0,
        "top_call_oi": [
          {
            "strike": 280.0,
            "oi": 76006
          },
          {
            "strike": 290.0,
            "oi": 66491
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
            "oi": 178288
          },
          {
            "strike": 255.0,
            "oi": 154992
          },
          {
            "strike": 260.0,
            "oi": 117798
          },
          {
            "strike": 240.0,
            "oi": 100616
          },
          {
            "strike": 245.0,
            "oi": 79922
          }
        ],
        "gamma_walls": [
          {
            "strike": 260.0,
            "net_gex": -199511401,
            "call_oi": 17835,
            "put_oi": 117798
          },
          {
            "strike": 255.0,
            "net_gex": -180998400,
            "call_oi": 6091,
            "put_oi": 154992
          },
          {
            "strike": 265.0,
            "net_gex": -165676896,
            "call_oi": 37753,
            "put_oi": 77201
          },
          {
            "strike": 262.0,
            "net_gex": -164139644,
            "call_oi": 2687,
            "put_oi": 59911
          },
          {
            "strike": 250.0,
            "net_gex": -119155913,
            "call_oi": 6979,
            "put_oi": 178288
          },
          {
            "strike": 256.0,
            "net_gex": -104450413,
            "call_oi": 1627,
            "put_oi": 71553
          }
        ]
      },
      "flagged_count": 4,
      "flagged_call_premium": 693693,
      "flagged_put_premium": 21229761,
      "ok": true,
      "slug": "russell",
      "name": "Russell 2000 ETF",
      "min_premium": 500000,
      "flagged": [
        {
          "expiry": "2028-06-16",
          "type": "put",
          "strike": 275.0,
          "volume": 4005,
          "open_interest": 464,
          "ratio": 8.6,
          "price": 25.0,
          "premium": 10012500,
          "iv": 0.2111,
          "dte": 534
        },
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 255.0,
          "volume": 44939,
          "open_interest": 2314,
          "ratio": 19.4,
          "price": 1.59,
          "premium": 7145301,
          "iv": 0.1915,
          "dte": 30
        },
        {
          "expiry": "2027-01-22",
          "type": "put",
          "strike": 260.0,
          "volume": 22622,
          "open_interest": 541,
          "ratio": 41.8,
          "price": 1.8,
          "premium": 4071960,
          "iv": 0.1689,
          "dte": 23
        },
        {
          "expiry": "2027-02-05",
          "type": "call",
          "strike": 270.0,
          "volume": 1617,
          "open_interest": 103,
          "ratio": 15.7,
          "price": 4.29,
          "premium": 693693,
          "iv": 0.1527,
          "dte": 37
        }
      ]
    },
    "GLD": {
      "price": 324.54,
      "price_change": -4.78,
      "price_change_pct": -1.45,
      "iv30": 24.96,
      "iv30_change": 0.0,
      "as_of": "2026-12-30 01:04:50",
      "contracts": 7502,
      "total_call_oi": 3020039,
      "total_put_oi": 1344329,
      "total_call_vol": 95614,
      "total_put_vol": 94084,
      "put_call_oi_ratio": 0.45,
      "put_call_vol_ratio": 0.98,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-04",
          "dte": 5,
          "atm_strike": 325.0,
          "straddle": 6.67,
          "expected_move": 5.67,
          "expected_move_pct": 1.75,
          "upper": 330.21,
          "lower": 318.87,
          "atm_iv": 20.0
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 30,
          "atm_strike": 325.0,
          "straddle": 19.0,
          "expected_move": 16.15,
          "expected_move_pct": 4.98,
          "upper": 340.69,
          "lower": 308.39,
          "atm_iv": 25.1
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 79,
          "atm_strike": 325.0,
          "straddle": 30.1,
          "expected_move": 25.59,
          "expected_move_pct": 7.88,
          "upper": 350.12,
          "lower": 298.96,
          "atm_iv": 24.7
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 490.0,
          "oi": 81320,
          "vol": 33
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 77244,
          "vol": 1402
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
            "oi": 50785
          }
        ],
        "top_put_oi": [
          {
            "strike": 330.0,
            "oi": 77244
          },
          {
            "strike": 335.0,
            "oi": 75067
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
            "oi": 37482
          }
        ],
        "gamma_walls": [
          {
            "strike": 330.0,
            "net_gex": -159592930,
            "call_oi": 9411,
            "put_oi": 77244
          },
          {
            "strike": 335.0,
            "net_gex": -146587439,
            "call_oi": 6764,
            "put_oi": 75067
          },
          {
            "strike": 320.0,
            "net_gex": -87193367,
            "call_oi": 6187,
            "put_oi": 37482
          },
          {
            "strike": 325.0,
            "net_gex": -44754993,
            "call_oi": 3571,
            "put_oi": 10853
          },
          {
            "strike": 315.0,
            "net_gex": -20287461,
            "call_oi": 525,
            "put_oi": 10637
          },
          {
            "strike": 355.0,
            "net_gex": -19997424,
            "call_oi": 21370,
            "put_oi": 36434
          }
        ]
      },
      "flagged_count": 2,
      "flagged_call_premium": 2079315,
      "flagged_put_premium": 661618,
      "ok": true,
      "slug": "xauusd",
      "name": "Gold ETF",
      "min_premium": 250000,
      "flagged": [
        {
          "expiry": "2027-09-17",
          "type": "call",
          "strike": 390.0,
          "volume": 2009,
          "open_interest": 405,
          "ratio": 5.0,
          "price": 10.35,
          "premium": 2079315,
          "iv": 0.2484,
          "dte": 261
        },
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 312.0,
          "volume": 1514,
          "open_interest": 31,
          "ratio": 48.8,
          "price": 4.37,
          "premium": 661618,
          "iv": 0.2609,
          "dte": 30
        }
      ]
    },
    "USO": {
      "price": 132.99,
      "price_change": -2.37,
      "price_change_pct": -1.75,
      "iv30": 33.25,
      "iv30_change": 0.48,
      "as_of": "2026-12-30 01:04:50",
      "contracts": 5512,
      "total_call_oi": 554644,
      "total_put_oi": 689748,
      "total_call_vol": 26901,
      "total_put_vol": 26637,
      "put_call_oi_ratio": 1.24,
      "put_call_vol_ratio": 0.99,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-06",
          "dte": 7,
          "atm_strike": 133.0,
          "straddle": 4.93,
          "expected_move": 4.19,
          "expected_move_pct": 3.15,
          "upper": 137.18,
          "lower": 128.8,
          "atm_iv": 31.3
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 30,
          "atm_strike": 133.0,
          "straddle": 10.35,
          "expected_move": 8.8,
          "expected_move_pct": 6.62,
          "upper": 141.79,
          "lower": 124.19,
          "atm_iv": 33.4
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 79,
          "atm_strike": 133.0,
          "straddle": 17.98,
          "expected_move": 15.28,
          "expected_move_pct": 11.49,
          "upper": 148.27,
          "lower": 117.71,
          "atm_iv": 36.2
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 144.0,
          "oi": 19923,
          "vol": 413
        },
        "put_wall": {
          "strike": 120.0,
          "oi": 18391,
          "vol": 387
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
            "net_gex": 8409864,
            "call_oi": 19923,
            "put_oi": 314
          },
          {
            "strike": 138.0,
            "net_gex": 5068422,
            "call_oi": 6719,
            "put_oi": 924
          },
          {
            "strike": 125.0,
            "net_gex": -4367136,
            "call_oi": 4172,
            "put_oi": 13661
          },
          {
            "strike": 124.0,
            "net_gex": -4021062,
            "call_oi": 255,
            "put_oi": 10346
          },
          {
            "strike": 120.0,
            "net_gex": -3809560,
            "call_oi": 3632,
            "put_oi": 18391
          },
          {
            "strike": 145.0,
            "net_gex": 3653674,
            "call_oi": 12348,
            "put_oi": 1850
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
      "price": 37.15,
      "price_change": -0.64,
      "price_change_pct": -1.7,
      "iv30": 44.62,
      "iv30_change": 2.41,
      "as_of": "2026-12-30 01:04:52",
      "contracts": 4654,
      "total_call_oi": 4047720,
      "total_put_oi": 1371027,
      "total_call_vol": 111103,
      "total_put_vol": 92628,
      "put_call_oi_ratio": 0.34,
      "put_call_vol_ratio": 0.83,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-04",
          "dte": 5,
          "atm_strike": 37.0,
          "straddle": 1.34,
          "expected_move": 1.14,
          "expected_move_pct": 3.07,
          "upper": 38.29,
          "lower": 36.01,
          "atm_iv": 35.3
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 30,
          "atm_strike": 37.0,
          "straddle": 3.86,
          "expected_move": 3.28,
          "expected_move_pct": 8.82,
          "upper": 40.43,
          "lower": 33.87,
          "atm_iv": 44.7
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 79,
          "atm_strike": 37.0,
          "straddle": 6.03,
          "expected_move": 5.13,
          "expected_move_pct": 13.8,
          "upper": 42.28,
          "lower": 32.02,
          "atm_iv": 43.7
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
          "vol": 188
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
            "strike": 36.5,
            "net_gex": -4499493,
            "call_oi": 724,
            "put_oi": 26956
          },
          {
            "strike": 40.0,
            "net_gex": 4373754,
            "call_oi": 76805,
            "put_oi": 36232
          },
          {
            "strike": 43.5,
            "net_gex": 3068237,
            "call_oi": 63224,
            "put_oi": 2005
          },
          {
            "strike": 37.0,
            "net_gex": -2135615,
            "call_oi": 12990,
            "put_oi": 14479
          },
          {
            "strike": 36.0,
            "net_gex": -2071633,
            "call_oi": 3373,
            "put_oi": 14618
          },
          {
            "strike": 43.0,
            "net_gex": 1555528,
            "call_oi": 40816,
            "put_oi": 2993
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 0,
      "flagged_put_premium": 601455,
      "ok": true,
      "slug": "xagusd",
      "name": "Silver ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-12-17",
          "type": "put",
          "strike": 35.0,
          "volume": 1515,
          "open_interest": 300,
          "ratio": 5.0,
          "price": 3.97,
          "premium": 601455,
          "iv": 0.4074,
          "dte": 352
        }
      ]
    }
  }
};
