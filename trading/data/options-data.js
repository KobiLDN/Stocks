window.OPTIONS_DATA = {
  "generated": "2026-12-15T15:36:03Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 695.47,
      "price_change": -1.96,
      "price_change_pct": -0.28,
      "iv30": 20.84,
      "iv30_change": 0.44,
      "as_of": "2026-12-15 15:35:32",
      "contracts": 14022,
      "total_call_oi": 7075561,
      "total_put_oi": 10146474,
      "total_call_vol": 1085739,
      "total_put_vol": 1904333,
      "put_call_oi_ratio": 1.43,
      "put_call_vol_ratio": 1.75,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-21",
          "dte": 6,
          "atm_strike": 695.0,
          "straddle": 16.5,
          "expected_move": 14.03,
          "expected_move_pct": 2.02,
          "upper": 709.5,
          "lower": 681.45,
          "atm_iv": 22.5
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 31,
          "atm_strike": 695.0,
          "straddle": 34.27,
          "expected_move": 29.13,
          "expected_move_pct": 4.19,
          "upper": 724.6,
          "lower": 666.34,
          "atm_iv": 21.0
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 73,
          "atm_strike": 695.0,
          "straddle": 51.78,
          "expected_move": 44.02,
          "expected_move_pct": 6.33,
          "upper": 739.49,
          "lower": 651.45,
          "atm_iv": 20.7
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 750.0,
          "oi": 185867,
          "vol": 4778
        },
        "put_wall": {
          "strike": 700.0,
          "oi": 209480,
          "vol": 121503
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
            "net_gex": -1370453560,
            "call_oi": 43329,
            "put_oi": 209480
          },
          {
            "strike": 695.0,
            "net_gex": -1023654174,
            "call_oi": 12668,
            "put_oi": 131418
          },
          {
            "strike": 690.0,
            "net_gex": -915029072,
            "call_oi": 10281,
            "put_oi": 120089
          },
          {
            "strike": 680.0,
            "net_gex": -895589790,
            "call_oi": 16393,
            "put_oi": 165646
          },
          {
            "strike": 685.0,
            "net_gex": -752632170,
            "call_oi": 8717,
            "put_oi": 115457
          },
          {
            "strike": 670.0,
            "net_gex": -508940276,
            "call_oi": 8689,
            "put_oi": 133833
          }
        ]
      },
      "flagged_count": 7,
      "flagged_call_premium": 1731600,
      "flagged_put_premium": 40747984,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2026-12-31",
          "type": "put",
          "strike": 684.0,
          "volume": 28664,
          "open_interest": 8378,
          "ratio": 3.4,
          "price": 8.62,
          "premium": 24708368,
          "iv": 0.2316,
          "dte": 16
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 668.0,
          "volume": 10476,
          "open_interest": 45,
          "ratio": 232.8,
          "price": 8.71,
          "premium": 9124596,
          "iv": 0.2457,
          "dte": 31
        },
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 635.0,
          "volume": 4571,
          "open_interest": 1310,
          "ratio": 3.5,
          "price": 6.21,
          "premium": 2838591,
          "iv": 0.2786,
          "dte": 45
        },
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 689.0,
          "volume": 650,
          "open_interest": 31,
          "ratio": 21.0,
          "price": 26.64,
          "premium": 1731600,
          "iv": 0.2148,
          "dte": 45
        },
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 600.0,
          "volume": 4556,
          "open_interest": 1351,
          "ratio": 3.4,
          "price": 3.26,
          "premium": 1485256,
          "iv": 0.3237,
          "dte": 45
        },
        {
          "expiry": "2026-12-23",
          "type": "put",
          "strike": 687.0,
          "volume": 2015,
          "open_interest": 26,
          "ratio": 77.5,
          "price": 6.79,
          "premium": 1368185,
          "iv": 0.2452,
          "dte": 8
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 662.0,
          "volume": 1622,
          "open_interest": 363,
          "ratio": 4.5,
          "price": 7.54,
          "premium": 1222988,
          "iv": 0.2539,
          "dte": 31
        }
      ]
    },
    "QQQ": {
      "price": 632.675,
      "price_change": 0.88,
      "price_change_pct": 0.14,
      "iv30": 28.32,
      "iv30_change": 0.35,
      "as_of": "2026-12-15 15:35:22",
      "contracts": 12118,
      "total_call_oi": 7106419,
      "total_put_oi": 7786697,
      "total_call_vol": 700888,
      "total_put_vol": 952761,
      "put_call_oi_ratio": 1.1,
      "put_call_vol_ratio": 1.36,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-21",
          "dte": 6,
          "atm_strike": 633.0,
          "straddle": 20.57,
          "expected_move": 17.48,
          "expected_move_pct": 2.76,
          "upper": 650.16,
          "lower": 615.19,
          "atm_iv": 30.6
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 31,
          "atm_strike": 635.0,
          "straddle": 41.6,
          "expected_move": 35.36,
          "expected_move_pct": 5.59,
          "upper": 668.03,
          "lower": 597.31,
          "atm_iv": 28.0
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 73,
          "atm_strike": 633.0,
          "straddle": 62.88,
          "expected_move": 53.45,
          "expected_move_pct": 8.45,
          "upper": 686.13,
          "lower": 579.22,
          "atm_iv": 27.7
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 680.0,
          "oi": 208969,
          "vol": 3502
        },
        "put_wall": {
          "strike": 550.0,
          "oi": 202171,
          "vol": 1313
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
            "net_gex": -835185733,
            "call_oi": 21584,
            "put_oi": 158153
          },
          {
            "strike": 620.0,
            "net_gex": -630609467,
            "call_oi": 17648,
            "put_oi": 159558
          },
          {
            "strike": 625.0,
            "net_gex": -571963987,
            "call_oi": 7964,
            "put_oi": 117232
          },
          {
            "strike": 635.0,
            "net_gex": -552619609,
            "call_oi": 15256,
            "put_oi": 94580
          },
          {
            "strike": 640.0,
            "net_gex": -509510506,
            "call_oi": 38623,
            "put_oi": 129356
          },
          {
            "strike": 610.0,
            "net_gex": -434553511,
            "call_oi": 16581,
            "put_oi": 147815
          }
        ]
      },
      "flagged_count": 6,
      "flagged_call_premium": 5966958,
      "flagged_put_premium": 10319400,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 624.0,
          "volume": 5510,
          "open_interest": 652,
          "ratio": 8.5,
          "price": 15.0,
          "premium": 8265000,
          "iv": 0.2967,
          "dte": 24
        },
        {
          "expiry": "2028-03-17",
          "type": "put",
          "strike": 575.0,
          "volume": 535,
          "open_interest": 0,
          "ratio": null,
          "price": 38.4,
          "premium": 2054400,
          "iv": 0.2848,
          "dte": 458
        },
        {
          "expiry": "2028-03-17",
          "type": "call",
          "strike": 825.0,
          "volume": 1025,
          "open_interest": 0,
          "ratio": null,
          "price": 18.33,
          "premium": 1878825,
          "iv": 0.2153,
          "dte": 458
        },
        {
          "expiry": "2028-03-17",
          "type": "call",
          "strike": 840.0,
          "volume": 1027,
          "open_interest": 10,
          "ratio": 102.7,
          "price": 15.28,
          "premium": 1569256,
          "iv": 0.2147,
          "dte": 458
        },
        {
          "expiry": "2028-03-17",
          "type": "call",
          "strike": 830.0,
          "volume": 779,
          "open_interest": 4,
          "ratio": 194.8,
          "price": 17.32,
          "premium": 1349228,
          "iv": 0.2152,
          "dte": 458
        },
        {
          "expiry": "2028-03-17",
          "type": "call",
          "strike": 800.0,
          "volume": 507,
          "open_interest": 123,
          "ratio": 4.1,
          "price": 23.07,
          "premium": 1169649,
          "iv": 0.2188,
          "dte": 458
        }
      ]
    },
    "IWM": {
      "price": 259.3,
      "price_change": -1.62,
      "price_change_pct": -0.62,
      "iv30": 22.09,
      "iv30_change": 0.58,
      "as_of": "2026-12-15 15:35:24",
      "contracts": 6150,
      "total_call_oi": 3193682,
      "total_put_oi": 7459012,
      "total_call_vol": 121238,
      "total_put_vol": 385402,
      "put_call_oi_ratio": 2.34,
      "put_call_vol_ratio": 3.18,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-21",
          "dte": 6,
          "atm_strike": 259.0,
          "straddle": 6.29,
          "expected_move": 5.35,
          "expected_move_pct": 2.06,
          "upper": 264.65,
          "lower": 253.95,
          "atm_iv": 23.1
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 31,
          "atm_strike": 259.0,
          "straddle": 13.65,
          "expected_move": 11.61,
          "expected_move_pct": 4.48,
          "upper": 270.91,
          "lower": 247.69,
          "atm_iv": 22.4
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 66,
          "atm_strike": 259.0,
          "straddle": 19.71,
          "expected_move": 16.76,
          "expected_move_pct": 6.46,
          "upper": 276.06,
          "lower": 242.54,
          "atm_iv": 22.2
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 300.0,
          "oi": 132731,
          "vol": 37
        },
        "put_wall": {
          "strike": 260.0,
          "oi": 270127,
          "vol": 77980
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
            "net_gex": -726702251,
            "call_oi": 33680,
            "put_oi": 270127
          },
          {
            "strike": 255.0,
            "net_gex": -441044500,
            "call_oi": 9007,
            "put_oi": 208418
          },
          {
            "strike": 250.0,
            "net_gex": -355461518,
            "call_oi": 7178,
            "put_oi": 267420
          },
          {
            "strike": 258.0,
            "net_gex": -258658723,
            "call_oi": 2576,
            "put_oi": 62998
          },
          {
            "strike": 257.0,
            "net_gex": -234339097,
            "call_oi": 1992,
            "put_oi": 71018
          },
          {
            "strike": 262.0,
            "net_gex": -232912822,
            "call_oi": 7891,
            "put_oi": 72589
          }
        ]
      },
      "flagged_count": 8,
      "flagged_call_premium": 2668761,
      "flagged_put_premium": 6795416,
      "ok": true,
      "slug": "russell",
      "name": "Russell 2000 ETF",
      "min_premium": 500000,
      "flagged": [
        {
          "expiry": "2026-12-31",
          "type": "put",
          "strike": 257.0,
          "volume": 6026,
          "open_interest": 860,
          "ratio": 7.0,
          "price": 3.86,
          "premium": 2326036,
          "iv": 0.2315,
          "dte": 16
        },
        {
          "expiry": "2027-02-19",
          "type": "call",
          "strike": 240.0,
          "volume": 775,
          "open_interest": 236,
          "ratio": 3.3,
          "price": 24.87,
          "premium": 1927425,
          "iv": 0.2656,
          "dte": 66
        },
        {
          "expiry": "2026-12-24",
          "type": "put",
          "strike": 252.0,
          "volume": 10050,
          "open_interest": 1734,
          "ratio": 5.8,
          "price": 1.64,
          "premium": 1648200,
          "iv": 0.2711,
          "dte": 9
        },
        {
          "expiry": "2027-10-15",
          "type": "put",
          "strike": 200.0,
          "volume": 1920,
          "open_interest": 379,
          "ratio": 5.1,
          "price": 4.08,
          "premium": 783360,
          "iv": 0.2989,
          "dte": 304
        },
        {
          "expiry": "2027-09-30",
          "type": "put",
          "strike": 200.0,
          "volume": 1920,
          "open_interest": 15,
          "ratio": 128.0,
          "price": 4.05,
          "premium": 777600,
          "iv": 0.3006,
          "dte": 289
        },
        {
          "expiry": "2026-12-24",
          "type": "call",
          "strike": 264.0,
          "volume": 4029,
          "open_interest": 342,
          "ratio": 11.8,
          "price": 1.84,
          "premium": 741336,
          "iv": 0.216,
          "dte": 9
        },
        {
          "expiry": "2027-10-15",
          "type": "put",
          "strike": 190.0,
          "volume": 1924,
          "open_interest": 450,
          "ratio": 4.3,
          "price": 3.35,
          "premium": 644540,
          "iv": 0.3266,
          "dte": 304
        },
        {
          "expiry": "2027-09-30",
          "type": "put",
          "strike": 190.0,
          "volume": 1924,
          "open_interest": 249,
          "ratio": 7.7,
          "price": 3.2,
          "premium": 615680,
          "iv": 0.3159,
          "dte": 289
        }
      ]
    },
    "GLD": {
      "price": 338.315,
      "price_change": 2.96,
      "price_change_pct": 0.88,
      "iv30": 26.42,
      "iv30_change": -1.28,
      "as_of": "2026-12-15 15:35:31",
      "contracts": 7828,
      "total_call_oi": 3647811,
      "total_put_oi": 1493940,
      "total_call_vol": 41026,
      "total_put_vol": 23480,
      "put_call_oi_ratio": 0.41,
      "put_call_vol_ratio": 0.57,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-21",
          "dte": 6,
          "atm_strike": 338.0,
          "straddle": 9.1,
          "expected_move": 7.73,
          "expected_move_pct": 2.29,
          "upper": 346.05,
          "lower": 330.58,
          "atm_iv": 25.7
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 31,
          "atm_strike": 338.0,
          "straddle": 21.07,
          "expected_move": 17.91,
          "expected_move_pct": 5.29,
          "upper": 356.23,
          "lower": 320.4,
          "atm_iv": 26.5
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 66,
          "atm_strike": 340.0,
          "straddle": 29.9,
          "expected_move": 25.41,
          "expected_move_pct": 7.51,
          "upper": 363.73,
          "lower": 312.9,
          "atm_iv": 25.8
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 450.0,
          "oi": 153930,
          "vol": 12
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 84447,
          "vol": 816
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
            "net_gex": -151780278,
            "call_oi": 4526,
            "put_oi": 82142
          },
          {
            "strike": 330.0,
            "net_gex": -128740557,
            "call_oi": 7998,
            "put_oi": 84447
          },
          {
            "strike": 320.0,
            "net_gex": -46233731,
            "call_oi": 6358,
            "put_oi": 44537
          },
          {
            "strike": 355.0,
            "net_gex": -40091142,
            "call_oi": 19116,
            "put_oi": 40450
          },
          {
            "strike": 353.0,
            "net_gex": 33309173,
            "call_oi": 23560,
            "put_oi": 966
          },
          {
            "strike": 340.0,
            "net_gex": -27222176,
            "call_oi": 13563,
            "put_oi": 21324
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 0,
      "flagged_put_premium": 1058610,
      "ok": true,
      "slug": "xauusd",
      "name": "Gold ETF",
      "min_premium": 250000,
      "flagged": [
        {
          "expiry": "2027-03-31",
          "type": "put",
          "strike": 310.0,
          "volume": 1491,
          "open_interest": 432,
          "ratio": 3.5,
          "price": 7.1,
          "premium": 1058610,
          "iv": 0.2738,
          "dte": 106
        }
      ]
    },
    "USO": {
      "price": 128.18,
      "price_change": -1.39,
      "price_change_pct": -1.07,
      "iv30": 34.82,
      "iv30_change": -1.1,
      "as_of": "2026-12-15 15:35:20",
      "contracts": 5512,
      "total_call_oi": 655184,
      "total_put_oi": 770842,
      "total_call_vol": 5962,
      "total_put_vol": 6744,
      "put_call_oi_ratio": 1.18,
      "put_call_vol_ratio": 1.13,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-18",
          "dte": 3,
          "atm_strike": 128.0,
          "straddle": 3.79,
          "expected_move": 3.22,
          "expected_move_pct": 2.51,
          "upper": 131.4,
          "lower": 124.96,
          "atm_iv": 39.2
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 31,
          "atm_strike": 128.0,
          "straddle": 10.57,
          "expected_move": 8.99,
          "expected_move_pct": 7.01,
          "upper": 137.17,
          "lower": 119.19,
          "atm_iv": 35.3
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 66,
          "atm_strike": 130.0,
          "straddle": 16.05,
          "expected_move": 13.64,
          "expected_move_pct": 10.64,
          "upper": 141.82,
          "lower": 114.54,
          "atm_iv": 36.6
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 145.0,
          "oi": 24369,
          "vol": 275
        },
        "put_wall": {
          "strike": 120.0,
          "oi": 32140,
          "vol": 212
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
            "net_gex": -11182893,
            "call_oi": 4750,
            "put_oi": 32140
          },
          {
            "strike": 126.0,
            "net_gex": -9661351,
            "call_oi": 484,
            "put_oi": 7218
          },
          {
            "strike": 130.0,
            "net_gex": -7075743,
            "call_oi": 6117,
            "put_oi": 12844
          },
          {
            "strike": 128.0,
            "net_gex": -6879300,
            "call_oi": 1203,
            "put_oi": 9254
          },
          {
            "strike": 144.0,
            "net_gex": 5706832,
            "call_oi": 21670,
            "put_oi": 615
          },
          {
            "strike": 125.0,
            "net_gex": -5245013,
            "call_oi": 5522,
            "put_oi": 11073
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
      "price": 38.655,
      "price_change": 0.91,
      "price_change_pct": 2.4,
      "iv30": 49.25,
      "iv30_change": -1.84,
      "as_of": "2026-12-15 15:35:22",
      "contracts": 4832,
      "total_call_oi": 4364465,
      "total_put_oi": 1558235,
      "total_call_vol": 51337,
      "total_put_vol": 18975,
      "put_call_oi_ratio": 0.36,
      "put_call_vol_ratio": 0.37,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-21",
          "dte": 6,
          "atm_strike": 38.5,
          "straddle": 2.05,
          "expected_move": 1.74,
          "expected_move_pct": 4.51,
          "upper": 40.4,
          "lower": 36.91,
          "atm_iv": 50.8
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 31,
          "atm_strike": 38.5,
          "straddle": 4.46,
          "expected_move": 3.79,
          "expected_move_pct": 9.81,
          "upper": 42.45,
          "lower": 34.86,
          "atm_iv": 49.5
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 66,
          "atm_strike": 39.0,
          "straddle": 6.3,
          "expected_move": 5.35,
          "expected_move_pct": 13.85,
          "upper": 44.01,
          "lower": 33.3,
          "atm_iv": 47.9
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 60.0,
          "oi": 122665,
          "vol": 105
        },
        "put_wall": {
          "strike": 35.0,
          "oi": 67412,
          "vol": 3226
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
            "strike": 43.5,
            "net_gex": 5056852,
            "call_oi": 64524,
            "put_oi": 2293
          },
          {
            "strike": 40.0,
            "net_gex": 4881738,
            "call_oi": 66091,
            "put_oi": 31688
          },
          {
            "strike": 36.5,
            "net_gex": -3440440,
            "call_oi": 389,
            "put_oi": 32230
          },
          {
            "strike": 35.0,
            "net_gex": -3300951,
            "call_oi": 25689,
            "put_oi": 67412
          },
          {
            "strike": 37.0,
            "net_gex": -2630176,
            "call_oi": 4521,
            "put_oi": 20401
          },
          {
            "strike": 43.0,
            "net_gex": 2285659,
            "call_oi": 42120,
            "put_oi": 16037
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 0,
      "flagged_put_premium": 128225,
      "ok": true,
      "slug": "xagusd",
      "name": "Silver ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 38.0,
          "volume": 575,
          "open_interest": 170,
          "ratio": 3.4,
          "price": 2.23,
          "premium": 128225,
          "iv": 0.4903,
          "dte": 45
        }
      ]
    }
  }
};
