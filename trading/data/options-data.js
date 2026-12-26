window.OPTIONS_DATA = {
  "generated": "2026-12-26T01:29:43Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 740.23,
      "price_change": 5.79,
      "price_change_pct": 0.79,
      "iv30": 11.49,
      "iv30_change": 0.0,
      "as_of": "2026-12-25 01:04:44",
      "contracts": 13996,
      "total_call_oi": 6398995,
      "total_put_oi": 8832585,
      "total_call_vol": 1535823,
      "total_put_vol": 1189851,
      "put_call_oi_ratio": 1.38,
      "put_call_vol_ratio": 0.77,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-31",
          "dte": 5,
          "atm_strike": 740.0,
          "straddle": 7.72,
          "expected_move": 6.56,
          "expected_move_pct": 0.89,
          "upper": 746.79,
          "lower": 733.67,
          "atm_iv": 9.2
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 27,
          "atm_strike": 740.0,
          "straddle": 19.59,
          "expected_move": 16.66,
          "expected_move_pct": 2.25,
          "upper": 756.89,
          "lower": 723.57,
          "atm_iv": 11.6
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 83,
          "atm_strike": 740.0,
          "straddle": 42.3,
          "expected_move": 35.95,
          "expected_move_pct": 4.86,
          "upper": 776.19,
          "lower": 704.27,
          "atm_iv": 14.5
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 750.0,
          "oi": 294278,
          "vol": 105078
        },
        "put_wall": {
          "strike": 700.0,
          "oi": 126974,
          "vol": 28100
        },
        "max_pain": 725.0,
        "top_call_oi": [
          {
            "strike": 750.0,
            "oi": 294278
          },
          {
            "strike": 755.0,
            "oi": 186293
          },
          {
            "strike": 775.0,
            "oi": 169300
          },
          {
            "strike": 765.0,
            "oi": 143484
          },
          {
            "strike": 745.0,
            "oi": 109870
          }
        ],
        "top_put_oi": [
          {
            "strike": 700.0,
            "oi": 126974
          },
          {
            "strike": 650.0,
            "oi": 124869
          },
          {
            "strike": 660.0,
            "oi": 110264
          },
          {
            "strike": 550.0,
            "oi": 108856
          },
          {
            "strike": 605.0,
            "oi": 108399
          }
        ],
        "gamma_walls": [
          {
            "strike": 750.0,
            "net_gex": 3103050127,
            "call_oi": 294278,
            "put_oi": 25881
          },
          {
            "strike": 745.0,
            "net_gex": 1430604742,
            "call_oi": 109870,
            "put_oi": 34703
          },
          {
            "strike": 755.0,
            "net_gex": 1381291526,
            "call_oi": 186293,
            "put_oi": 8263
          },
          {
            "strike": 740.0,
            "net_gex": 1200208111,
            "call_oi": 85313,
            "put_oi": 31564
          },
          {
            "strike": 735.0,
            "net_gex": 739465312,
            "call_oi": 91447,
            "put_oi": 47538
          },
          {
            "strike": 736.0,
            "net_gex": 582089472,
            "call_oi": 31005,
            "put_oi": 3316
          }
        ]
      },
      "flagged_count": 18,
      "flagged_call_premium": 18929346,
      "flagged_put_premium": 51086347,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-06-17",
          "type": "put",
          "strike": 800.0,
          "volume": 3697,
          "open_interest": 210,
          "ratio": 17.6,
          "price": 61.0,
          "premium": 22551700,
          "iv": 0.132,
          "dte": 173
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 754.0,
          "volume": 5002,
          "open_interest": 3,
          "ratio": 1667.3,
          "price": 15.66,
          "premium": 7833132,
          "iv": 0.0654,
          "dte": 20
        },
        {
          "expiry": "2027-09-30",
          "type": "call",
          "strike": 830.0,
          "volume": 4535,
          "open_interest": 319,
          "ratio": 14.2,
          "price": 12.98,
          "premium": 5886430,
          "iv": 0.1351,
          "dte": 278
        },
        {
          "expiry": "2027-06-17",
          "type": "put",
          "strike": 805.0,
          "volume": 801,
          "open_interest": 1,
          "ratio": 801.0,
          "price": 65.04,
          "premium": 5209704,
          "iv": 0.1192,
          "dte": 173
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 704.0,
          "volume": 33292,
          "open_interest": 829,
          "ratio": 40.2,
          "price": 1.56,
          "premium": 5193552,
          "iv": 0.1693,
          "dte": 20
        },
        {
          "expiry": "2027-09-30",
          "type": "call",
          "strike": 840.0,
          "volume": 4547,
          "open_interest": 1072,
          "ratio": 4.2,
          "price": 10.45,
          "premium": 4751615,
          "iv": 0.1323,
          "dte": 278
        },
        {
          "expiry": "2027-09-30",
          "type": "call",
          "strike": 890.0,
          "volume": 9068,
          "open_interest": 384,
          "ratio": 23.6,
          "price": 3.03,
          "premium": 2747604,
          "iv": 0.1234,
          "dte": 278
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 745.0,
          "volume": 3028,
          "open_interest": 190,
          "ratio": 15.9,
          "price": 8.54,
          "premium": 2585912,
          "iv": 0.097,
          "dte": 13
        },
        {
          "expiry": "2027-05-28",
          "type": "put",
          "strike": 725.0,
          "volume": 1006,
          "open_interest": 101,
          "ratio": 10.0,
          "price": 21.4,
          "premium": 2152840,
          "iv": 0.1727,
          "dte": 153
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 739.0,
          "volume": 2688,
          "open_interest": 227,
          "ratio": 11.8,
          "price": 7.31,
          "premium": 1964928,
          "iv": 0.114,
          "dte": 20
        }
      ]
    },
    "QQQ": {
      "price": 679.74,
      "price_change": 3.58,
      "price_change_pct": 0.53,
      "iv30": 16.91,
      "iv30_change": 0.0,
      "as_of": "2026-12-25 01:04:50",
      "contracts": 11664,
      "total_call_oi": 5424616,
      "total_put_oi": 6560289,
      "total_call_vol": 712850,
      "total_put_vol": 691694,
      "put_call_oi_ratio": 1.21,
      "put_call_vol_ratio": 0.97,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-31",
          "dte": 5,
          "atm_strike": 680.0,
          "straddle": 10.46,
          "expected_move": 8.9,
          "expected_move_pct": 1.31,
          "upper": 688.64,
          "lower": 670.84,
          "atm_iv": 13.6
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 27,
          "atm_strike": 680.0,
          "straddle": 26.21,
          "expected_move": 22.28,
          "expected_move_pct": 3.28,
          "upper": 702.02,
          "lower": 657.46,
          "atm_iv": 16.9
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 83,
          "atm_strike": 680.0,
          "straddle": 55.31,
          "expected_move": 47.02,
          "expected_move_pct": 6.92,
          "upper": 726.76,
          "lower": 632.72,
          "atm_iv": 20.8
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 700.0,
          "oi": 126147,
          "vol": 43497
        },
        "put_wall": {
          "strike": 600.0,
          "oi": 142077,
          "vol": 12896
        },
        "max_pain": 665.0,
        "top_call_oi": [
          {
            "strike": 700.0,
            "oi": 126147
          },
          {
            "strike": 680.0,
            "oi": 114773
          },
          {
            "strike": 690.0,
            "oi": 75147
          },
          {
            "strike": 670.0,
            "oi": 71966
          },
          {
            "strike": 715.0,
            "oi": 68063
          }
        ],
        "top_put_oi": [
          {
            "strike": 600.0,
            "oi": 142077
          },
          {
            "strike": 630.0,
            "oi": 132267
          },
          {
            "strike": 625.0,
            "oi": 110643
          },
          {
            "strike": 620.0,
            "oi": 104908
          },
          {
            "strike": 550.0,
            "oi": 97810
          }
        ],
        "gamma_walls": [
          {
            "strike": 680.0,
            "net_gex": 662961136,
            "call_oi": 114773,
            "put_oi": 50909
          },
          {
            "strike": 690.0,
            "net_gex": 449495715,
            "call_oi": 75147,
            "put_oi": 18868
          },
          {
            "strike": 700.0,
            "net_gex": 411414676,
            "call_oi": 126147,
            "put_oi": 37967
          },
          {
            "strike": 685.0,
            "net_gex": 402327285,
            "call_oi": 54596,
            "put_oi": 12374
          },
          {
            "strike": 695.0,
            "net_gex": 331087159,
            "call_oi": 65642,
            "put_oi": 12516
          },
          {
            "strike": 670.0,
            "net_gex": 197671703,
            "call_oi": 71966,
            "put_oi": 47389
          }
        ]
      },
      "flagged_count": 5,
      "flagged_call_premium": 7419924,
      "flagged_put_premium": 10071476,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-01-22",
          "type": "put",
          "strike": 675.0,
          "volume": 7954,
          "open_interest": 670,
          "ratio": 11.9,
          "price": 9.74,
          "premium": 7747196,
          "iv": 0.175,
          "dte": 27
        },
        {
          "expiry": "2027-01-22",
          "type": "call",
          "strike": 695.0,
          "volume": 8222,
          "open_interest": 638,
          "ratio": 12.9,
          "price": 6.66,
          "premium": 5475852,
          "iv": 0.1546,
          "dte": 27
        },
        {
          "expiry": "2027-01-04",
          "type": "call",
          "strike": 688.0,
          "volume": 7254,
          "open_interest": 71,
          "ratio": 102.2,
          "price": 2.68,
          "premium": 1944072,
          "iv": 0.119,
          "dte": 9
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 668.0,
          "volume": 2904,
          "open_interest": 243,
          "ratio": 12.0,
          "price": 4.4,
          "premium": 1277760,
          "iv": 0.1718,
          "dte": 13
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 683.0,
          "volume": 918,
          "open_interest": 204,
          "ratio": 4.5,
          "price": 11.4,
          "premium": 1046520,
          "iv": 0.1629,
          "dte": 20
        }
      ]
    },
    "IWM": {
      "price": 268.07,
      "price_change": 1.3,
      "price_change_pct": 0.49,
      "iv30": 14.21,
      "iv30_change": 0.0,
      "as_of": "2026-12-25 01:04:45",
      "contracts": 6054,
      "total_call_oi": 2419058,
      "total_put_oi": 5201534,
      "total_call_vol": 118191,
      "total_put_vol": 351343,
      "put_call_oi_ratio": 2.15,
      "put_call_vol_ratio": 2.97,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-31",
          "dte": 5,
          "atm_strike": 268.0,
          "straddle": 3.38,
          "expected_move": 2.87,
          "expected_move_pct": 1.07,
          "upper": 270.94,
          "lower": 265.2,
          "atm_iv": 11.1
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 27,
          "atm_strike": 268.0,
          "straddle": 8.7,
          "expected_move": 7.39,
          "expected_move_pct": 2.76,
          "upper": 275.46,
          "lower": 260.68,
          "atm_iv": 14.2
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 83,
          "atm_strike": 270.0,
          "straddle": 17.78,
          "expected_move": 15.11,
          "expected_move_pct": 5.64,
          "upper": 283.18,
          "lower": 252.96,
          "atm_iv": 17.0
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 280.0,
          "oi": 73823,
          "vol": 3322
        },
        "put_wall": {
          "strike": 250.0,
          "oi": 179458,
          "vol": 5869
        },
        "max_pain": 267.0,
        "top_call_oi": [
          {
            "strike": 280.0,
            "oi": 73823
          },
          {
            "strike": 290.0,
            "oi": 69198
          },
          {
            "strike": 295.0,
            "oi": 66585
          },
          {
            "strike": 300.0,
            "oi": 53282
          },
          {
            "strike": 285.0,
            "oi": 51667
          }
        ],
        "top_put_oi": [
          {
            "strike": 250.0,
            "oi": 179458
          },
          {
            "strike": 255.0,
            "oi": 148869
          },
          {
            "strike": 260.0,
            "oi": 123627
          },
          {
            "strike": 240.0,
            "oi": 102611
          },
          {
            "strike": 245.0,
            "oi": 80292
          }
        ],
        "gamma_walls": [
          {
            "strike": 260.0,
            "net_gex": -195656490,
            "call_oi": 17729,
            "put_oi": 123627
          },
          {
            "strike": 255.0,
            "net_gex": -155743787,
            "call_oi": 6352,
            "put_oi": 148869
          },
          {
            "strike": 262.0,
            "net_gex": -118587563,
            "call_oi": 3176,
            "put_oi": 53449
          },
          {
            "strike": 250.0,
            "net_gex": -112147649,
            "call_oi": 6988,
            "put_oi": 179458
          },
          {
            "strike": 265.0,
            "net_gex": -104374273,
            "call_oi": 38240,
            "put_oi": 70253
          },
          {
            "strike": 253.0,
            "net_gex": -76698373,
            "call_oi": 425,
            "put_oi": 78134
          }
        ]
      },
      "flagged_count": 5,
      "flagged_call_premium": 636640,
      "flagged_put_premium": 9408325,
      "ok": true,
      "slug": "russell",
      "name": "Russell 2000 ETF",
      "min_premium": 500000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 256.0,
          "volume": 73221,
          "open_interest": 2835,
          "ratio": 25.8,
          "price": 0.83,
          "premium": 6077343,
          "iv": 0.18,
          "dte": 20
        },
        {
          "expiry": "2027-01-22",
          "type": "put",
          "strike": 257.0,
          "volume": 9751,
          "open_interest": 287,
          "ratio": 34.0,
          "price": 1.26,
          "premium": 1228626,
          "iv": 0.1752,
          "dte": 27
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 264.0,
          "volume": 8456,
          "open_interest": 544,
          "ratio": 15.5,
          "price": 1.32,
          "premium": 1116192,
          "iv": 0.1407,
          "dte": 13
        },
        {
          "expiry": "2027-01-22",
          "type": "put",
          "strike": 255.0,
          "volume": 9764,
          "open_interest": 1075,
          "ratio": 9.1,
          "price": 1.01,
          "premium": 986164,
          "iv": 0.1825,
          "dte": 27
        },
        {
          "expiry": "2027-01-04",
          "type": "call",
          "strike": 269.0,
          "volume": 3979,
          "open_interest": 34,
          "ratio": 117.0,
          "price": 1.6,
          "premium": 636640,
          "iv": 0.1035,
          "dte": 9
        }
      ]
    },
    "GLD": {
      "price": 332.44,
      "price_change": 1.13,
      "price_change_pct": 0.34,
      "iv30": 23.25,
      "iv30_change": 0.0,
      "as_of": "2026-12-25 01:04:45",
      "contracts": 7408,
      "total_call_oi": 2977836,
      "total_put_oi": 1336998,
      "total_call_vol": 76441,
      "total_put_vol": 37020,
      "put_call_oi_ratio": 0.45,
      "put_call_vol_ratio": 0.48,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-31",
          "dte": 5,
          "atm_strike": 332.0,
          "straddle": 7.48,
          "expected_move": 6.35,
          "expected_move_pct": 1.91,
          "upper": 338.79,
          "lower": 326.09,
          "atm_iv": 19.9
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 27,
          "atm_strike": 332.0,
          "straddle": 17.52,
          "expected_move": 14.9,
          "expected_move_pct": 4.48,
          "upper": 347.34,
          "lower": 317.54,
          "atm_iv": 23.2
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 83,
          "atm_strike": 330.0,
          "straddle": 30.98,
          "expected_move": 26.33,
          "expected_move_pct": 7.92,
          "upper": 358.77,
          "lower": 306.11,
          "atm_iv": 23.9
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 490.0,
          "oi": 81322,
          "vol": 4
        },
        "put_wall": {
          "strike": 335.0,
          "oi": 77550,
          "vol": 371
        },
        "max_pain": 346.0,
        "top_call_oi": [
          {
            "strike": 490.0,
            "oi": 81322
          },
          {
            "strike": 450.0,
            "oi": 79986
          },
          {
            "strike": 495.0,
            "oi": 79069
          },
          {
            "strike": 485.0,
            "oi": 52659
          },
          {
            "strike": 350.0,
            "oi": 50757
          }
        ],
        "top_put_oi": [
          {
            "strike": 335.0,
            "oi": 77550
          },
          {
            "strike": 330.0,
            "oi": 77388
          },
          {
            "strike": 350.0,
            "oi": 50107
          },
          {
            "strike": 280.0,
            "oi": 37969
          },
          {
            "strike": 320.0,
            "oi": 37325
          }
        ],
        "gamma_walls": [
          {
            "strike": 335.0,
            "net_gex": -165990590,
            "call_oi": 6352,
            "put_oi": 77550
          },
          {
            "strike": 330.0,
            "net_gex": -162295730,
            "call_oi": 7852,
            "put_oi": 77388
          },
          {
            "strike": 320.0,
            "net_gex": -54290197,
            "call_oi": 6109,
            "put_oi": 37325
          },
          {
            "strike": 340.0,
            "net_gex": 27859802,
            "call_oi": 18333,
            "put_oi": 10197
          },
          {
            "strike": 355.0,
            "net_gex": -27184558,
            "call_oi": 20369,
            "put_oi": 36546
          },
          {
            "strike": 353.0,
            "net_gex": 21828162,
            "call_oi": 15850,
            "put_oi": 628
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 2858295,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "xauusd",
      "name": "Gold ETF",
      "min_premium": 250000,
      "flagged": [
        {
          "expiry": "2029-01-19",
          "type": "call",
          "strike": 365.0,
          "volume": 561,
          "open_interest": 102,
          "ratio": 5.5,
          "price": 50.95,
          "premium": 2858295,
          "iv": 0.2574,
          "dte": 755
        }
      ]
    },
    "USO": {
      "price": 136.02,
      "price_change": -1.45,
      "price_change_pct": -1.05,
      "iv30": 32.22,
      "iv30_change": -1.8,
      "as_of": "2026-12-25 01:04:52",
      "contracts": 5506,
      "total_call_oi": 528649,
      "total_put_oi": 678217,
      "total_call_vol": 28088,
      "total_put_vol": 15994,
      "put_call_oi_ratio": 1.28,
      "put_call_vol_ratio": 0.57,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-31",
          "dte": 5,
          "atm_strike": 136.0,
          "straddle": 4.29,
          "expected_move": 3.65,
          "expected_move_pct": 2.68,
          "upper": 139.67,
          "lower": 132.37,
          "atm_iv": 28.2
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 27,
          "atm_strike": 136.0,
          "straddle": 9.88,
          "expected_move": 8.39,
          "expected_move_pct": 6.17,
          "upper": 144.41,
          "lower": 127.63,
          "atm_iv": 32.2
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 83,
          "atm_strike": 136.0,
          "straddle": 19.33,
          "expected_move": 16.43,
          "expected_move_pct": 12.08,
          "upper": 152.45,
          "lower": 119.59,
          "atm_iv": 37.0
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 144.0,
          "oi": 19788,
          "vol": 225
        },
        "put_wall": {
          "strike": 120.0,
          "oi": 16030,
          "vol": 4482
        },
        "max_pain": 130.0,
        "top_call_oi": [
          {
            "strike": 144.0,
            "oi": 19788
          },
          {
            "strike": 200.0,
            "oi": 17813
          },
          {
            "strike": 150.0,
            "oi": 16627
          },
          {
            "strike": 160.0,
            "oi": 11960
          },
          {
            "strike": 145.0,
            "oi": 11917
          }
        ],
        "top_put_oi": [
          {
            "strike": 120.0,
            "oi": 16030
          },
          {
            "strike": 100.0,
            "oi": 15872
          },
          {
            "strike": 80.0,
            "oi": 15396
          },
          {
            "strike": 125.0,
            "oi": 13236
          },
          {
            "strike": 45.0,
            "oi": 9213
          }
        ],
        "gamma_walls": [
          {
            "strike": 144.0,
            "net_gex": 10797363,
            "call_oi": 19788,
            "put_oi": 317
          },
          {
            "strike": 145.0,
            "net_gex": 4803342,
            "call_oi": 11917,
            "put_oi": 1862
          },
          {
            "strike": 150.0,
            "net_gex": 4377809,
            "call_oi": 16627,
            "put_oi": 1710
          },
          {
            "strike": 125.0,
            "net_gex": -3169859,
            "call_oi": 4175,
            "put_oi": 13236
          },
          {
            "strike": 124.0,
            "net_gex": -2712709,
            "call_oi": 251,
            "put_oi": 8655
          },
          {
            "strike": 128.0,
            "net_gex": -2698933,
            "call_oi": 592,
            "put_oi": 6182
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 205824,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "oil",
      "name": "WTI Crude Oil ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 154.0,
          "volume": 4288,
          "open_interest": 148,
          "ratio": 29.0,
          "price": 0.48,
          "premium": 205824,
          "iv": 0.3566,
          "dte": 20
        }
      ]
    },
    "SLV": {
      "price": 38.3,
      "price_change": 0.44,
      "price_change_pct": 1.16,
      "iv30": 41.08,
      "iv30_change": -3.11,
      "as_of": "2026-12-25 01:04:47",
      "contracts": 4712,
      "total_call_oi": 4000803,
      "total_put_oi": 1368538,
      "total_call_vol": 105626,
      "total_put_vol": 37841,
      "put_call_oi_ratio": 0.34,
      "put_call_vol_ratio": 0.36,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-31",
          "dte": 5,
          "atm_strike": 38.5,
          "straddle": 1.58,
          "expected_move": 1.35,
          "expected_move_pct": 3.52,
          "upper": 39.65,
          "lower": 36.95,
          "atm_iv": 36.9
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 27,
          "atm_strike": 38.5,
          "straddle": 3.56,
          "expected_move": 3.02,
          "expected_move_pct": 7.89,
          "upper": 41.32,
          "lower": 35.28,
          "atm_iv": 41.0
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 83,
          "atm_strike": 38.0,
          "straddle": 6.23,
          "expected_move": 5.29,
          "expected_move_pct": 13.82,
          "upper": 43.59,
          "lower": 33.01,
          "atm_iv": 42.3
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
          "strike": 30.0,
          "oi": 38144,
          "vol": 100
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
            "oi": 81392
          },
          {
            "strike": 40.0,
            "oi": 75023
          },
          {
            "strike": 55.0,
            "oi": 71953
          }
        ],
        "top_put_oi": [
          {
            "strike": 30.0,
            "oi": 38144
          },
          {
            "strike": 45.0,
            "oi": 37546
          },
          {
            "strike": 40.0,
            "oi": 36443
          },
          {
            "strike": 35.0,
            "oi": 34314
          },
          {
            "strike": 50.0,
            "oi": 29079
          }
        ],
        "gamma_walls": [
          {
            "strike": 40.0,
            "net_gex": 5982912,
            "call_oi": 75023,
            "put_oi": 36443
          },
          {
            "strike": 43.5,
            "net_gex": 4738838,
            "call_oi": 63146,
            "put_oi": 2046
          },
          {
            "strike": 36.5,
            "net_gex": -3245783,
            "call_oi": 563,
            "put_oi": 25519
          },
          {
            "strike": 43.0,
            "net_gex": 2823121,
            "call_oi": 40721,
            "put_oi": 2972
          },
          {
            "strike": 39.0,
            "net_gex": 2583676,
            "call_oi": 16207,
            "put_oi": 9206
          },
          {
            "strike": 42.0,
            "net_gex": 1786315,
            "call_oi": 27150,
            "put_oi": 8448
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 2181950,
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
          "volume": 7550,
          "open_interest": 98,
          "ratio": 77.0,
          "price": 2.89,
          "premium": 2181950,
          "iv": 0.4966,
          "dte": 755
        }
      ]
    }
  }
};
