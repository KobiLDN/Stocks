window.OPTIONS_DATA = {
  "generated": "2026-12-23T01:34:50Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 728.975,
      "price_change": -2.78,
      "price_change_pct": -0.38,
      "iv30": 13.53,
      "iv30_change": 0.0,
      "as_of": "2026-12-23 01:04:45",
      "contracts": 13568,
      "total_call_oi": 6426278,
      "total_put_oi": 8784430,
      "total_call_vol": 1654874,
      "total_put_vol": 1592469,
      "put_call_oi_ratio": 1.37,
      "put_call_vol_ratio": 0.96,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-28",
          "dte": 5,
          "atm_strike": 729.0,
          "straddle": 7.3,
          "expected_move": 6.21,
          "expected_move_pct": 0.85,
          "upper": 735.18,
          "lower": 722.77,
          "atm_iv": 9.8
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 30,
          "atm_strike": 729.0,
          "straddle": 23.95,
          "expected_move": 20.35,
          "expected_move_pct": 2.79,
          "upper": 749.33,
          "lower": 708.62,
          "atm_iv": 13.9
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 65,
          "atm_strike": 729.0,
          "straddle": 38.55,
          "expected_move": 32.77,
          "expected_move_pct": 4.5,
          "upper": 761.75,
          "lower": 696.2,
          "atm_iv": 15.3
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 750.0,
          "oi": 306157,
          "vol": 32851
        },
        "put_wall": {
          "strike": 650.0,
          "oi": 134573,
          "vol": 4108
        },
        "max_pain": 723.0,
        "top_call_oi": [
          {
            "strike": 750.0,
            "oi": 306157
          },
          {
            "strike": 755.0,
            "oi": 184758
          },
          {
            "strike": 775.0,
            "oi": 177688
          },
          {
            "strike": 765.0,
            "oi": 142783
          },
          {
            "strike": 745.0,
            "oi": 114052
          }
        ],
        "top_put_oi": [
          {
            "strike": 650.0,
            "oi": 134573
          },
          {
            "strike": 700.0,
            "oi": 133088
          },
          {
            "strike": 660.0,
            "oi": 124829
          },
          {
            "strike": 685.0,
            "oi": 110252
          },
          {
            "strike": 690.0,
            "oi": 110128
          }
        ],
        "gamma_walls": [
          {
            "strike": 750.0,
            "net_gex": 1599372049,
            "call_oi": 306157,
            "put_oi": 32188
          },
          {
            "strike": 755.0,
            "net_gex": 715617213,
            "call_oi": 184758,
            "put_oi": 10303
          },
          {
            "strike": 740.0,
            "net_gex": 615558572,
            "call_oi": 98705,
            "put_oi": 29567
          },
          {
            "strike": 734.0,
            "net_gex": 614222037,
            "call_oi": 33481,
            "put_oi": 3111
          },
          {
            "strike": 745.0,
            "net_gex": 539359039,
            "call_oi": 114052,
            "put_oi": 32549
          },
          {
            "strike": 735.0,
            "net_gex": 431316735,
            "call_oi": 72520,
            "put_oi": 48924
          }
        ]
      },
      "flagged_count": 19,
      "flagged_call_premium": 152509613,
      "flagged_put_premium": 42200903,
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
          "iv": 3.2439,
          "dte": 23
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
          "iv": 0.1891,
          "dte": 541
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
          "iv": 0.4164,
          "dte": 86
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
          "iv": 0.4088,
          "dte": 86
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
          "iv": 0.3907,
          "dte": 86
        },
        {
          "expiry": "2027-09-17",
          "type": "call",
          "strike": 830.0,
          "volume": 11386,
          "open_interest": 2435,
          "ratio": 4.7,
          "price": 9.88,
          "premium": 11249368,
          "iv": 0.1355,
          "dte": 268
        },
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 735.0,
          "volume": 15444,
          "open_interest": 2482,
          "ratio": 6.2,
          "price": 5.82,
          "premium": 8988408,
          "iv": 0.1246,
          "dte": 16
        },
        {
          "expiry": "2027-02-19",
          "type": "put",
          "strike": 780.0,
          "volume": 1575,
          "open_interest": 11,
          "ratio": 143.2,
          "price": 51.95,
          "premium": 8182125,
          "iv": 0.1378,
          "dte": 58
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
          "iv": 0.2042,
          "dte": 114
        },
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 736.0,
          "volume": 12450,
          "open_interest": 3128,
          "ratio": 4.0,
          "price": 5.42,
          "premium": 6747900,
          "iv": 0.1232,
          "dte": 16
        }
      ]
    },
    "QQQ": {
      "price": 670.26,
      "price_change": -8.8,
      "price_change_pct": -1.3,
      "iv30": 19.84,
      "iv30_change": 0.0,
      "as_of": "2026-12-23 01:04:39",
      "contracts": 11354,
      "total_call_oi": 5473896,
      "total_put_oi": 6638654,
      "total_call_vol": 1011729,
      "total_put_vol": 1284023,
      "put_call_oi_ratio": 1.21,
      "put_call_vol_ratio": 1.27,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-28",
          "dte": 5,
          "atm_strike": 670.0,
          "straddle": 10.38,
          "expected_move": 8.83,
          "expected_move_pct": 1.32,
          "upper": 679.09,
          "lower": 661.43,
          "atm_iv": 15.1
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 30,
          "atm_strike": 670.0,
          "straddle": 31.68,
          "expected_move": 26.92,
          "expected_move_pct": 4.02,
          "upper": 697.18,
          "lower": 643.34,
          "atm_iv": 20.2
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 65,
          "atm_strike": 670.0,
          "straddle": 50.15,
          "expected_move": 42.62,
          "expected_move_pct": 6.36,
          "upper": 712.88,
          "lower": 627.64,
          "atm_iv": 21.8
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 700.0,
          "oi": 133560,
          "vol": 41630
        },
        "put_wall": {
          "strike": 600.0,
          "oi": 148714,
          "vol": 20629
        },
        "max_pain": 665.0,
        "top_call_oi": [
          {
            "strike": 700.0,
            "oi": 133560
          },
          {
            "strike": 680.0,
            "oi": 127472
          },
          {
            "strike": 715.0,
            "oi": 103808
          },
          {
            "strike": 670.0,
            "oi": 83029
          },
          {
            "strike": 685.0,
            "oi": 72158
          }
        ],
        "top_put_oi": [
          {
            "strike": 600.0,
            "oi": 148714
          },
          {
            "strike": 625.0,
            "oi": 120877
          },
          {
            "strike": 550.0,
            "oi": 118555
          },
          {
            "strike": 630.0,
            "oi": 110569
          },
          {
            "strike": 620.0,
            "oi": 109803
          }
        ],
        "gamma_walls": [
          {
            "strike": 680.0,
            "net_gex": 532191685,
            "call_oi": 127472,
            "put_oi": 51539
          },
          {
            "strike": 685.0,
            "net_gex": 340007638,
            "call_oi": 72158,
            "put_oi": 8507
          },
          {
            "strike": 670.0,
            "net_gex": 292922220,
            "call_oi": 83029,
            "put_oi": 47956
          },
          {
            "strike": 665.0,
            "net_gex": -280023533,
            "call_oi": 41249,
            "put_oi": 63642
          },
          {
            "strike": 660.0,
            "net_gex": -260515233,
            "call_oi": 44791,
            "put_oi": 81086
          },
          {
            "strike": 700.0,
            "net_gex": 246455867,
            "call_oi": 133560,
            "put_oi": 44430
          }
        ]
      },
      "flagged_count": 18,
      "flagged_call_premium": 10756701,
      "flagged_put_premium": 40287865,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-04-16",
          "type": "put",
          "strike": 825.0,
          "volume": 594,
          "open_interest": 0,
          "ratio": null,
          "price": 157.93,
          "premium": 9381042,
          "iv": 0.2875,
          "dte": 114
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 642.0,
          "volume": 10256,
          "open_interest": 8,
          "ratio": 1282.0,
          "price": 5.85,
          "premium": 5999760,
          "iv": 0.2435,
          "dte": 23
        },
        {
          "expiry": "2027-04-16",
          "type": "put",
          "strike": 745.0,
          "volume": 665,
          "open_interest": 82,
          "ratio": 8.1,
          "price": 78.73,
          "premium": 5235545,
          "iv": 0.1913,
          "dte": 114
        },
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 665.0,
          "volume": 2250,
          "open_interest": 369,
          "ratio": 6.1,
          "price": 15.18,
          "premium": 3415500,
          "iv": 0.204,
          "dte": 16
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 669.0,
          "volume": 2498,
          "open_interest": 113,
          "ratio": 22.1,
          "price": 12.64,
          "premium": 3157472,
          "iv": 0.2045,
          "dte": 23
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
          "iv": 0.2929,
          "dte": 723
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 632.0,
          "volume": 6036,
          "open_interest": 29,
          "ratio": 208.1,
          "price": 4.44,
          "premium": 2679984,
          "iv": 0.259,
          "dte": 23
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 666.0,
          "volume": 2299,
          "open_interest": 39,
          "ratio": 58.9,
          "price": 11.6,
          "premium": 2666840,
          "iv": 0.2084,
          "dte": 23
        },
        {
          "expiry": "2026-12-31",
          "type": "put",
          "strike": 667.0,
          "volume": 3724,
          "open_interest": 1170,
          "ratio": 3.2,
          "price": 6.6,
          "premium": 2457840,
          "iv": 0.1981,
          "dte": 8
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 667.0,
          "volume": 1704,
          "open_interest": 164,
          "ratio": 10.4,
          "price": 12.3,
          "premium": 2095920,
          "iv": 0.2069,
          "dte": 23
        }
      ]
    },
    "IWM": {
      "price": 265.82,
      "price_change": -2.01,
      "price_change_pct": -0.75,
      "iv30": 15.94,
      "iv30_change": 0.0,
      "as_of": "2026-12-23 01:04:43",
      "contracts": 5936,
      "total_call_oi": 2403715,
      "total_put_oi": 5171382,
      "total_call_vol": 218493,
      "total_put_vol": 424084,
      "put_call_oi_ratio": 2.15,
      "put_call_vol_ratio": 1.94,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-28",
          "dte": 5,
          "atm_strike": 266.0,
          "straddle": 3.17,
          "expected_move": 2.69,
          "expected_move_pct": 1.01,
          "upper": 268.51,
          "lower": 263.13,
          "atm_iv": 11.6
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 30,
          "atm_strike": 266.0,
          "straddle": 10.11,
          "expected_move": 8.59,
          "expected_move_pct": 3.23,
          "upper": 274.41,
          "lower": 257.23,
          "atm_iv": 16.2
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 86,
          "atm_strike": 265.0,
          "straddle": 19.55,
          "expected_move": 16.61,
          "expected_move_pct": 6.25,
          "upper": 282.43,
          "lower": 249.21,
          "atm_iv": 18.6
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 280.0,
          "oi": 70378,
          "vol": 9142
        },
        "put_wall": {
          "strike": 250.0,
          "oi": 196813,
          "vol": 13338
        },
        "max_pain": 267.0,
        "top_call_oi": [
          {
            "strike": 280.0,
            "oi": 70378
          },
          {
            "strike": 290.0,
            "oi": 69761
          },
          {
            "strike": 295.0,
            "oi": 68280
          },
          {
            "strike": 300.0,
            "oi": 53495
          },
          {
            "strike": 285.0,
            "oi": 52028
          }
        ],
        "top_put_oi": [
          {
            "strike": 250.0,
            "oi": 196813
          },
          {
            "strike": 255.0,
            "oi": 160908
          },
          {
            "strike": 260.0,
            "oi": 140525
          },
          {
            "strike": 240.0,
            "oi": 103239
          },
          {
            "strike": 265.0,
            "oi": 72666
          }
        ],
        "gamma_walls": [
          {
            "strike": 260.0,
            "net_gex": -276286717,
            "call_oi": 18857,
            "put_oi": 140525
          },
          {
            "strike": 255.0,
            "net_gex": -213506747,
            "call_oi": 6541,
            "put_oi": 160908
          },
          {
            "strike": 250.0,
            "net_gex": -160903559,
            "call_oi": 7091,
            "put_oi": 196813
          },
          {
            "strike": 262.0,
            "net_gex": -113996380,
            "call_oi": 8208,
            "put_oi": 53692
          },
          {
            "strike": 254.0,
            "net_gex": -76622897,
            "call_oi": 1041,
            "put_oi": 61303
          },
          {
            "strike": 265.0,
            "net_gex": -70422091,
            "call_oi": 42974,
            "put_oi": 72666
          }
        ]
      },
      "flagged_count": 9,
      "flagged_call_premium": 7794343,
      "flagged_put_premium": 20556551,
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
          "iv": 0.21,
          "dte": 723
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 253.0,
          "volume": 62131,
          "open_interest": 5590,
          "ratio": 11.1,
          "price": 1.18,
          "premium": 7331458,
          "iv": 0.2084,
          "dte": 23
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 263.0,
          "volume": 7641,
          "open_interest": 447,
          "ratio": 17.1,
          "price": 4.35,
          "premium": 3323835,
          "iv": 0.1586,
          "dte": 8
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
          "iv": 0.1526,
          "dte": 58
        },
        {
          "expiry": "2028-06-16",
          "type": "call",
          "strike": 305.0,
          "volume": 1025,
          "open_interest": 269,
          "ratio": 3.8,
          "price": 16.36,
          "premium": 1676900,
          "iv": 0.1966,
          "dte": 541
        },
        {
          "expiry": "2027-02-19",
          "type": "put",
          "strike": 266.0,
          "volume": 1979,
          "open_interest": 360,
          "ratio": 5.5,
          "price": 6.85,
          "premium": 1355615,
          "iv": 0.1759,
          "dte": 58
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
          "iv": 0.1892,
          "dte": 723
        },
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 282.0,
          "volume": 9786,
          "open_interest": 342,
          "ratio": 28.6,
          "price": 0.84,
          "premium": 822024,
          "iv": 0.1488,
          "dte": 37
        },
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 284.0,
          "volume": 9806,
          "open_interest": 581,
          "ratio": 16.9,
          "price": 0.64,
          "premium": 627584,
          "iv": 0.1492,
          "dte": 37
        }
      ]
    },
    "GLD": {
      "price": 330.0,
      "price_change": -1.61,
      "price_change_pct": -0.49,
      "iv30": 25.11,
      "iv30_change": 0.0,
      "as_of": "2026-12-23 01:04:44",
      "contracts": 7326,
      "total_call_oi": 2963211,
      "total_put_oi": 1361017,
      "total_call_vol": 138731,
      "total_put_vol": 52320,
      "put_call_oi_ratio": 0.46,
      "put_call_vol_ratio": 0.38,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-28",
          "dte": 5,
          "atm_strike": 330.0,
          "straddle": 7.0,
          "expected_move": 5.95,
          "expected_move_pct": 1.8,
          "upper": 335.95,
          "lower": 324.05,
          "atm_iv": 20.7
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 30,
          "atm_strike": 330.0,
          "straddle": 19.4,
          "expected_move": 16.49,
          "expected_move_pct": 5.0,
          "upper": 346.49,
          "lower": 313.51,
          "atm_iv": 25.2
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 86,
          "atm_strike": 330.0,
          "straddle": 32.4,
          "expected_move": 27.54,
          "expected_move_pct": 8.35,
          "upper": 357.54,
          "lower": 302.46,
          "atm_iv": 25.1
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 490.0,
          "oi": 81319,
          "vol": 103
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 80565,
          "vol": 3006
        },
        "max_pain": 350.0,
        "top_call_oi": [
          {
            "strike": 490.0,
            "oi": 81319
          },
          {
            "strike": 450.0,
            "oi": 80469
          },
          {
            "strike": 495.0,
            "oi": 79063
          },
          {
            "strike": 485.0,
            "oi": 52662
          },
          {
            "strike": 350.0,
            "oi": 48362
          }
        ],
        "top_put_oi": [
          {
            "strike": 330.0,
            "oi": 80565
          },
          {
            "strike": 335.0,
            "oi": 77944
          },
          {
            "strike": 350.0,
            "oi": 51610
          },
          {
            "strike": 320.0,
            "oi": 38766
          },
          {
            "strike": 280.0,
            "oi": 37998
          }
        ],
        "gamma_walls": [
          {
            "strike": 330.0,
            "net_gex": -172187878,
            "call_oi": 5468,
            "put_oi": 80565
          },
          {
            "strike": 335.0,
            "net_gex": -149688680,
            "call_oi": 4896,
            "put_oi": 77944
          },
          {
            "strike": 320.0,
            "net_gex": -60526500,
            "call_oi": 6094,
            "put_oi": 38766
          },
          {
            "strike": 355.0,
            "net_gex": -35546038,
            "call_oi": 10453,
            "put_oi": 37150
          },
          {
            "strike": 353.0,
            "net_gex": 19478159,
            "call_oi": 17619,
            "put_oi": 638
          },
          {
            "strike": 350.0,
            "net_gex": -16566195,
            "call_oi": 48362,
            "put_oi": 51610
          }
        ]
      },
      "flagged_count": 3,
      "flagged_call_premium": 1002775,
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
          "iv": 0.2469,
          "dte": 30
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
          "iv": 0.2474,
          "dte": 30
        },
        {
          "expiry": "2027-01-22",
          "type": "call",
          "strike": 351.0,
          "volume": 1010,
          "open_interest": 270,
          "ratio": 3.7,
          "price": 2.82,
          "premium": 284820,
          "iv": 0.248,
          "dte": 30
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
          "expiry": "2026-12-30",
          "dte": 7,
          "atm_strike": 138.0,
          "straddle": 5.15,
          "expected_move": 4.38,
          "expected_move_pct": 3.17,
          "upper": 142.49,
          "lower": 133.74,
          "atm_iv": 29.8
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 30,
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
          "dte": 86,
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
          "dte": 86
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
          "dte": 16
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
          "dte": 30
        }
      ]
    },
    "SLV": {
      "price": 37.5,
      "price_change": -0.48,
      "price_change_pct": -1.27,
      "iv30": 44.98,
      "iv30_change": -0.2,
      "as_of": "2026-12-23 01:04:47",
      "contracts": 4688,
      "total_call_oi": 3995108,
      "total_put_oi": 1435846,
      "total_call_vol": 173043,
      "total_put_vol": 54564,
      "put_call_oi_ratio": 0.36,
      "put_call_vol_ratio": 0.32,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-28",
          "dte": 5,
          "atm_strike": 37.5,
          "straddle": 1.53,
          "expected_move": 1.3,
          "expected_move_pct": 3.47,
          "upper": 38.8,
          "lower": 36.2,
          "atm_iv": 39.9
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 30,
          "atm_strike": 37.5,
          "straddle": 3.92,
          "expected_move": 3.33,
          "expected_move_pct": 8.89,
          "upper": 40.83,
          "lower": 34.17,
          "atm_iv": 45.0
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 86,
          "atm_strike": 37.0,
          "straddle": 6.55,
          "expected_move": 5.57,
          "expected_move_pct": 14.85,
          "upper": 43.07,
          "lower": 31.93,
          "atm_iv": 44.8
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
          "vol": 3080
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
            "net_gex": 5323252,
            "call_oi": 85376,
            "put_oi": 37031
          },
          {
            "strike": 36.5,
            "net_gex": -4123146,
            "call_oi": 508,
            "put_oi": 28114
          },
          {
            "strike": 43.5,
            "net_gex": 3877819,
            "call_oi": 64789,
            "put_oi": 2131
          },
          {
            "strike": 37.0,
            "net_gex": -3712599,
            "call_oi": 4258,
            "put_oi": 18965
          },
          {
            "strike": 43.0,
            "net_gex": 2366982,
            "call_oi": 45115,
            "put_oi": 3349
          },
          {
            "strike": 37.5,
            "net_gex": -2106868,
            "call_oi": 1824,
            "put_oi": 9839
          }
        ]
      },
      "flagged_count": 6,
      "flagged_call_premium": 2870420,
      "flagged_put_premium": 261360,
      "ok": true,
      "slug": "xagusd",
      "name": "Silver ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 37.0,
          "volume": 9022,
          "open_interest": 2833,
          "ratio": 3.2,
          "price": 2.0,
          "premium": 1804400,
          "iv": 0.458,
          "dte": 23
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
          "iv": 0.4752,
          "dte": 8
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
          "iv": 0.4551,
          "dte": 30
        },
        {
          "expiry": "2027-07-16",
          "type": "put",
          "strike": 38.0,
          "volume": 540,
          "open_interest": 12,
          "ratio": 45.0,
          "price": 4.84,
          "premium": 261360,
          "iv": 0.4394,
          "dte": 205
        },
        {
          "expiry": "2027-01-22",
          "type": "call",
          "strike": 37.0,
          "volume": 1084,
          "open_interest": 147,
          "ratio": 7.4,
          "price": 2.14,
          "premium": 231976,
          "iv": 0.4482,
          "dte": 30
        },
        {
          "expiry": "2027-01-22",
          "type": "call",
          "strike": 44.0,
          "volume": 5560,
          "open_interest": 679,
          "ratio": 8.2,
          "price": 0.33,
          "premium": 183480,
          "iv": 0.4712,
          "dte": 30
        }
      ]
    }
  }
};
