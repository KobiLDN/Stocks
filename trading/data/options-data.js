window.OPTIONS_DATA = {
  "generated": "2026-12-15T10:56:06Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 700.5,
      "price_change": 3.08,
      "price_change_pct": 0.44,
      "iv30": 20.42,
      "iv30_change": 0.02,
      "as_of": "2026-12-15 10:55:23",
      "contracts": 14392,
      "total_call_oi": 7075561,
      "total_put_oi": 10146474,
      "total_call_vol": 1880185,
      "total_put_vol": 2097905,
      "put_call_oi_ratio": 1.43,
      "put_call_vol_ratio": 1.12,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-21",
          "dte": 6,
          "atm_strike": 700.0,
          "straddle": 17.34,
          "expected_move": 14.74,
          "expected_move_pct": 2.1,
          "upper": 715.24,
          "lower": 685.76,
          "atm_iv": 22.1
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 31,
          "atm_strike": 700.0,
          "straddle": 33.87,
          "expected_move": 28.79,
          "expected_move_pct": 4.11,
          "upper": 729.29,
          "lower": 671.71,
          "atm_iv": 20.4
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 73,
          "atm_strike": 700.0,
          "straddle": 50.75,
          "expected_move": 43.14,
          "expected_move_pct": 6.16,
          "upper": 743.64,
          "lower": 657.36,
          "atm_iv": 20.0
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 750.0,
          "oi": 185867,
          "vol": 19392
        },
        "put_wall": {
          "strike": 700.0,
          "oi": 209480,
          "vol": 170193
        },
        "max_pain": 720.0,
        "top_call_oi": [
          {
            "strike": 750.0,
            "oi": 185867
          },
          {
            "strike": 775.0,
            "oi": 183534
          },
          {
            "strike": 800.0,
            "oi": 139892
          },
          {
            "strike": 780.0,
            "oi": 93931
          },
          {
            "strike": 730.0,
            "oi": 92259
          }
        ],
        "top_put_oi": [
          {
            "strike": 700.0,
            "oi": 209480
          },
          {
            "strike": 650.0,
            "oi": 167508
          },
          {
            "strike": 680.0,
            "oi": 165646
          },
          {
            "strike": 670.0,
            "oi": 133833
          },
          {
            "strike": 695.0,
            "oi": 131418
          }
        ],
        "gamma_walls": [
          {
            "strike": 700.0,
            "net_gex": -1325337212,
            "call_oi": 43329,
            "put_oi": 209480
          },
          {
            "strike": 695.0,
            "net_gex": -898848427,
            "call_oi": 12668,
            "put_oi": 131418
          },
          {
            "strike": 680.0,
            "net_gex": -783465121,
            "call_oi": 16393,
            "put_oi": 165646
          },
          {
            "strike": 690.0,
            "net_gex": -773960846,
            "call_oi": 10281,
            "put_oi": 120089
          },
          {
            "strike": 685.0,
            "net_gex": -654802926,
            "call_oi": 8717,
            "put_oi": 115457
          },
          {
            "strike": 670.0,
            "net_gex": -453961522,
            "call_oi": 8689,
            "put_oi": 133833
          }
        ]
      },
      "flagged_count": 3,
      "flagged_call_premium": 1037520,
      "flagged_put_premium": 13082087,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-05-28",
          "type": "put",
          "strike": 670.0,
          "volume": 3617,
          "open_interest": 1014,
          "ratio": 3.6,
          "price": 23.91,
          "premium": 8648247,
          "iv": 0.2239,
          "dte": 164
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 667.0,
          "volume": 5834,
          "open_interest": 1241,
          "ratio": 4.7,
          "price": 7.6,
          "premium": 4433840,
          "iv": 0.2467,
          "dte": 31
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 702.0,
          "volume": 660,
          "open_interest": 212,
          "ratio": 3.1,
          "price": 15.72,
          "premium": 1037520,
          "iv": 0.2012,
          "dte": 31
        }
      ]
    },
    "QQQ": {
      "price": 634.6744,
      "price_change": 2.86,
      "price_change_pct": 0.45,
      "iv30": 27.94,
      "iv30_change": -0.04,
      "as_of": "2026-12-15 10:55:13",
      "contracts": 12520,
      "total_call_oi": 7106419,
      "total_put_oi": 7786697,
      "total_call_vol": 1070219,
      "total_put_vol": 1545528,
      "put_call_oi_ratio": 1.1,
      "put_call_vol_ratio": 1.44,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-21",
          "dte": 6,
          "atm_strike": 635.0,
          "straddle": 21.94,
          "expected_move": 18.65,
          "expected_move_pct": 2.94,
          "upper": 653.32,
          "lower": 616.03,
          "atm_iv": 30.7
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 31,
          "atm_strike": 635.0,
          "straddle": 42.12,
          "expected_move": 35.8,
          "expected_move_pct": 5.64,
          "upper": 670.47,
          "lower": 598.88,
          "atm_iv": 28.0
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 73,
          "atm_strike": 635.0,
          "straddle": 62.49,
          "expected_move": 53.12,
          "expected_move_pct": 8.37,
          "upper": 687.79,
          "lower": 581.56,
          "atm_iv": 27.3
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 680.0,
          "oi": 208969,
          "vol": 28582
        },
        "put_wall": {
          "strike": 550.0,
          "oi": 202171,
          "vol": 36703
        },
        "max_pain": 655.0,
        "top_call_oi": [
          {
            "strike": 680.0,
            "oi": 208969
          },
          {
            "strike": 700.0,
            "oi": 204044
          },
          {
            "strike": 715.0,
            "oi": 141216
          },
          {
            "strike": 800.0,
            "oi": 138604
          },
          {
            "strike": 720.0,
            "oi": 134077
          }
        ],
        "top_put_oi": [
          {
            "strike": 550.0,
            "oi": 202171
          },
          {
            "strike": 600.0,
            "oi": 164968
          },
          {
            "strike": 620.0,
            "oi": 159558
          },
          {
            "strike": 630.0,
            "oi": 158153
          },
          {
            "strike": 610.0,
            "oi": 147815
          }
        ],
        "gamma_walls": [
          {
            "strike": 630.0,
            "net_gex": -723394518,
            "call_oi": 21584,
            "put_oi": 158153
          },
          {
            "strike": 620.0,
            "net_gex": -598337107,
            "call_oi": 17648,
            "put_oi": 159558
          },
          {
            "strike": 625.0,
            "net_gex": -526136029,
            "call_oi": 7964,
            "put_oi": 117232
          },
          {
            "strike": 640.0,
            "net_gex": -484126002,
            "call_oi": 38623,
            "put_oi": 129356
          },
          {
            "strike": 635.0,
            "net_gex": -478859080,
            "call_oi": 15256,
            "put_oi": 94580
          },
          {
            "strike": 610.0,
            "net_gex": -423671555,
            "call_oi": 16581,
            "put_oi": 147815
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 0,
      "flagged_put_premium": 2328912,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2026-12-28",
          "type": "put",
          "strike": 630.0,
          "volume": 1797,
          "open_interest": 401,
          "ratio": 4.5,
          "price": 12.96,
          "premium": 2328912,
          "iv": 0.2857,
          "dte": 13
        }
      ]
    },
    "IWM": {
      "price": 260.77,
      "price_change": -0.16,
      "price_change_pct": -0.06,
      "iv30": 21.58,
      "iv30_change": 0.08,
      "as_of": "2026-12-15 10:55:15",
      "contracts": 6300,
      "total_call_oi": 3193682,
      "total_put_oi": 7459012,
      "total_call_vol": 767323,
      "total_put_vol": 759877,
      "put_call_oi_ratio": 2.34,
      "put_call_vol_ratio": 0.99,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-21",
          "dte": 6,
          "atm_strike": 261.0,
          "straddle": 6.59,
          "expected_move": 5.61,
          "expected_move_pct": 2.15,
          "upper": 266.38,
          "lower": 255.16,
          "atm_iv": 22.7
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 31,
          "atm_strike": 261.0,
          "straddle": 13.52,
          "expected_move": 11.49,
          "expected_move_pct": 4.41,
          "upper": 272.26,
          "lower": 249.28,
          "atm_iv": 21.8
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 66,
          "atm_strike": 261.0,
          "straddle": 19.46,
          "expected_move": 16.54,
          "expected_move_pct": 6.34,
          "upper": 277.31,
          "lower": 244.23,
          "atm_iv": 21.6
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 300.0,
          "oi": 132731,
          "vol": 148
        },
        "put_wall": {
          "strike": 260.0,
          "oi": 270127,
          "vol": 51997
        },
        "max_pain": 275.0,
        "top_call_oi": [
          {
            "strike": 300.0,
            "oi": 132731
          },
          {
            "strike": 290.0,
            "oi": 127786
          },
          {
            "strike": 295.0,
            "oi": 116625
          },
          {
            "strike": 280.0,
            "oi": 111561
          },
          {
            "strike": 275.0,
            "oi": 99629
          }
        ],
        "top_put_oi": [
          {
            "strike": 260.0,
            "oi": 270127
          },
          {
            "strike": 250.0,
            "oi": 267420
          },
          {
            "strike": 255.0,
            "oi": 208418
          },
          {
            "strike": 240.0,
            "oi": 208269
          },
          {
            "strike": 290.0,
            "oi": 163565
          }
        ],
        "gamma_walls": [
          {
            "strike": 260.0,
            "net_gex": -663723283,
            "call_oi": 33680,
            "put_oi": 270127
          },
          {
            "strike": 255.0,
            "net_gex": -393435262,
            "call_oi": 9007,
            "put_oi": 208418
          },
          {
            "strike": 250.0,
            "net_gex": -328655123,
            "call_oi": 7178,
            "put_oi": 267420
          },
          {
            "strike": 265.0,
            "net_gex": -228915299,
            "call_oi": 57710,
            "put_oi": 142110
          },
          {
            "strike": 262.0,
            "net_gex": -224126737,
            "call_oi": 7891,
            "put_oi": 72589
          },
          {
            "strike": 258.0,
            "net_gex": -210223084,
            "call_oi": 2576,
            "put_oi": 62998
          }
        ]
      },
      "flagged_count": 20,
      "flagged_call_premium": 223885022,
      "flagged_put_premium": 6694080,
      "ok": true,
      "slug": "russell",
      "name": "Russell 2000 ETF",
      "min_premium": 500000,
      "flagged": [
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 205.0,
          "volume": 5252,
          "open_interest": 0,
          "ratio": null,
          "price": 56.85,
          "premium": 29857620,
          "iv": 0.0,
          "dte": 16
        },
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 215.0,
          "volume": 4235,
          "open_interest": 17,
          "ratio": 249.1,
          "price": 47.07,
          "premium": 19934145,
          "iv": 0.0,
          "dte": 24
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 190.0,
          "volume": 2520,
          "open_interest": 28,
          "ratio": 90.0,
          "price": 72.1,
          "premium": 18169200,
          "iv": 0.0,
          "dte": 31
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 195.0,
          "volume": 2510,
          "open_interest": 3,
          "ratio": 836.7,
          "price": 67.08,
          "premium": 16837080,
          "iv": 0.0,
          "dte": 31
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 192.0,
          "volume": 2270,
          "open_interest": 0,
          "ratio": null,
          "price": 70.07,
          "premium": 15905890,
          "iv": 0.0,
          "dte": 31
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 220.0,
          "volume": 3661,
          "open_interest": 2,
          "ratio": 1830.5,
          "price": 42.09,
          "premium": 15409149,
          "iv": 0.0,
          "dte": 16
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 191.0,
          "volume": 1910,
          "open_interest": 10,
          "ratio": 191.0,
          "price": 71.07,
          "premium": 13574370,
          "iv": 0.0,
          "dte": 31
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 100.0,
          "volume": 770,
          "open_interest": 0,
          "ratio": null,
          "price": 161.62,
          "premium": 12444740,
          "iv": 0.0,
          "dte": 31
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 193.0,
          "volume": 1620,
          "open_interest": 0,
          "ratio": null,
          "price": 69.13,
          "premium": 11199060,
          "iv": 0.0,
          "dte": 31
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 175.0,
          "volume": 1260,
          "open_interest": 17,
          "ratio": 74.1,
          "price": 86.62,
          "premium": 10914120,
          "iv": 0.0,
          "dte": 31
        }
      ]
    },
    "GLD": {
      "price": 339.1,
      "price_change": 3.74,
      "price_change_pct": 1.12,
      "iv30": 27.69,
      "iv30_change": -0.01,
      "as_of": "2026-12-15 10:55:22",
      "contracts": 8090,
      "total_call_oi": 3647811,
      "total_put_oi": 1493940,
      "total_call_vol": 91264,
      "total_put_vol": 86452,
      "put_call_oi_ratio": 0.41,
      "put_call_vol_ratio": 0.95,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-21",
          "dte": 6,
          "atm_strike": 339.0,
          "straddle": 10.62,
          "expected_move": 9.03,
          "expected_move_pct": 2.66,
          "upper": 348.13,
          "lower": 330.07,
          "atm_iv": 27.7
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 31,
          "atm_strike": 339.0,
          "straddle": 22.1,
          "expected_move": 18.79,
          "expected_move_pct": 5.54,
          "upper": 357.89,
          "lower": 320.31,
          "atm_iv": 27.5
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 66,
          "atm_strike": 340.0,
          "straddle": 30.8,
          "expected_move": 26.18,
          "expected_move_pct": 7.72,
          "upper": 365.28,
          "lower": 312.92,
          "atm_iv": 26.5
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 450.0,
          "oi": 153930,
          "vol": 254
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 84447,
          "vol": 2362
        },
        "max_pain": 350.0,
        "top_call_oi": [
          {
            "strike": 450.0,
            "oi": 153930
          },
          {
            "strike": 490.0,
            "oi": 139092
          },
          {
            "strike": 485.0,
            "oi": 115563
          },
          {
            "strike": 495.0,
            "oi": 83478
          },
          {
            "strike": 400.0,
            "oi": 80072
          }
        ],
        "top_put_oi": [
          {
            "strike": 330.0,
            "oi": 84447
          },
          {
            "strike": 335.0,
            "oi": 82142
          },
          {
            "strike": 350.0,
            "oi": 61420
          },
          {
            "strike": 320.0,
            "oi": 44537
          },
          {
            "strike": 355.0,
            "oi": 40450
          }
        ],
        "gamma_walls": [
          {
            "strike": 335.0,
            "net_gex": -147029614,
            "call_oi": 4526,
            "put_oi": 82142
          },
          {
            "strike": 330.0,
            "net_gex": -130836211,
            "call_oi": 7998,
            "put_oi": 84447
          },
          {
            "strike": 320.0,
            "net_gex": -53182313,
            "call_oi": 6358,
            "put_oi": 44537
          },
          {
            "strike": 355.0,
            "net_gex": -38798639,
            "call_oi": 19116,
            "put_oi": 40450
          },
          {
            "strike": 353.0,
            "net_gex": 30042712,
            "call_oi": 23560,
            "put_oi": 966
          },
          {
            "strike": 315.0,
            "net_gex": -24068952,
            "call_oi": 781,
            "put_oi": 23535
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
      "price": 128.67,
      "price_change": -1.33,
      "price_change_pct": -1.03,
      "iv30": 36.13,
      "iv30_change": 0.21,
      "as_of": "2026-12-15 10:55:10",
      "contracts": 5512,
      "total_call_oi": 655184,
      "total_put_oi": 770842,
      "total_call_vol": 50390,
      "total_put_vol": 41769,
      "put_call_oi_ratio": 1.18,
      "put_call_vol_ratio": 0.83,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-18",
          "dte": 3,
          "atm_strike": 129.0,
          "straddle": 4.59,
          "expected_move": 3.91,
          "expected_move_pct": 3.04,
          "upper": 132.58,
          "lower": 124.76,
          "atm_iv": 42.2
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 31,
          "atm_strike": 129.0,
          "straddle": 11.08,
          "expected_move": 9.41,
          "expected_move_pct": 7.32,
          "upper": 138.08,
          "lower": 119.26,
          "atm_iv": 36.2
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 66,
          "atm_strike": 130.0,
          "straddle": 16.65,
          "expected_move": 14.15,
          "expected_move_pct": 11.0,
          "upper": 142.82,
          "lower": 114.52,
          "atm_iv": 37.4
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 145.0,
          "oi": 24369,
          "vol": 881
        },
        "put_wall": {
          "strike": 120.0,
          "oi": 32140,
          "vol": 2486
        },
        "max_pain": 131.0,
        "top_call_oi": [
          {
            "strike": 145.0,
            "oi": 24369
          },
          {
            "strike": 144.0,
            "oi": 21670
          },
          {
            "strike": 200.0,
            "oi": 19775
          },
          {
            "strike": 170.0,
            "oi": 17293
          },
          {
            "strike": 138.0,
            "oi": 15615
          }
        ],
        "top_put_oi": [
          {
            "strike": 120.0,
            "oi": 32140
          },
          {
            "strike": 100.0,
            "oi": 25799
          },
          {
            "strike": 80.0,
            "oi": 23728
          },
          {
            "strike": 115.0,
            "oi": 17848
          },
          {
            "strike": 110.0,
            "oi": 13037
          }
        ],
        "gamma_walls": [
          {
            "strike": 120.0,
            "net_gex": -9731494,
            "call_oi": 4750,
            "put_oi": 32140
          },
          {
            "strike": 138.0,
            "net_gex": 6981894,
            "call_oi": 15615,
            "put_oi": 1521
          },
          {
            "strike": 126.0,
            "net_gex": -6419100,
            "call_oi": 484,
            "put_oi": 7218
          },
          {
            "strike": 144.0,
            "net_gex": 6349443,
            "call_oi": 21670,
            "put_oi": 615
          },
          {
            "strike": 130.0,
            "net_gex": -6241671,
            "call_oi": 6117,
            "put_oi": 12844
          },
          {
            "strike": 128.0,
            "net_gex": -5545773,
            "call_oi": 1203,
            "put_oi": 9254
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
      "price": 38.59,
      "price_change": 0.85,
      "price_change_pct": 2.25,
      "iv30": 51.31,
      "iv30_change": 0.22,
      "as_of": "2026-12-15 10:55:13",
      "contracts": 4944,
      "total_call_oi": 4364465,
      "total_put_oi": 1558235,
      "total_call_vol": 178842,
      "total_put_vol": 83129,
      "put_call_oi_ratio": 0.36,
      "put_call_vol_ratio": 0.46,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-21",
          "dte": 6,
          "atm_strike": 38.5,
          "straddle": 2.35,
          "expected_move": 2.0,
          "expected_move_pct": 5.19,
          "upper": 40.59,
          "lower": 36.59,
          "atm_iv": 54.4
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 31,
          "atm_strike": 38.5,
          "straddle": 4.63,
          "expected_move": 3.94,
          "expected_move_pct": 10.2,
          "upper": 42.53,
          "lower": 34.65,
          "atm_iv": 51.1
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 66,
          "atm_strike": 39.0,
          "straddle": 6.4,
          "expected_move": 5.44,
          "expected_move_pct": 14.09,
          "upper": 44.03,
          "lower": 33.15,
          "atm_iv": 48.5
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 60.0,
          "oi": 122665,
          "vol": 445
        },
        "put_wall": {
          "strike": 35.0,
          "oi": 67412,
          "vol": 18398
        },
        "max_pain": 43.0,
        "top_call_oi": [
          {
            "strike": 60.0,
            "oi": 122665
          },
          {
            "strike": 100.0,
            "oi": 115105
          },
          {
            "strike": 210.0,
            "oi": 106272
          },
          {
            "strike": 50.0,
            "oi": 102964
          },
          {
            "strike": 55.0,
            "oi": 102029
          }
        ],
        "top_put_oi": [
          {
            "strike": 35.0,
            "oi": 67412
          },
          {
            "strike": 45.0,
            "oi": 53462
          },
          {
            "strike": 30.0,
            "oi": 52945
          },
          {
            "strike": 50.0,
            "oi": 41938
          },
          {
            "strike": 28.0,
            "oi": 33299
          }
        ],
        "gamma_walls": [
          {
            "strike": 35.0,
            "net_gex": -4575731,
            "call_oi": 25689,
            "put_oi": 67412
          },
          {
            "strike": 43.5,
            "net_gex": 4532687,
            "call_oi": 64524,
            "put_oi": 2293
          },
          {
            "strike": 40.0,
            "net_gex": 4104754,
            "call_oi": 66091,
            "put_oi": 31688
          },
          {
            "strike": 36.5,
            "net_gex": -3838579,
            "call_oi": 389,
            "put_oi": 32230
          },
          {
            "strike": 37.0,
            "net_gex": -2986828,
            "call_oi": 4521,
            "put_oi": 20401
          },
          {
            "strike": 43.0,
            "net_gex": 2038457,
            "call_oi": 42120,
            "put_oi": 16037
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
