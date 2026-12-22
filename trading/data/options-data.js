window.OPTIONS_DATA = {
  "generated": "2026-12-22T02:49:31Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 731.32,
      "price_change": 4.09,
      "price_change_pct": 0.56,
      "iv30": 13.16,
      "iv30_change": 0.0,
      "as_of": "2026-12-22 01:04:44",
      "contracts": 13248,
      "total_call_oi": 5953435,
      "total_put_oi": 8655675,
      "total_call_vol": 2200111,
      "total_put_vol": 1568949,
      "put_call_oi_ratio": 1.45,
      "put_call_vol_ratio": 0.71,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-28",
          "dte": 6,
          "atm_strike": 731.0,
          "straddle": 8.59,
          "expected_move": 7.3,
          "expected_move_pct": 1.0,
          "upper": 738.62,
          "lower": 724.02,
          "atm_iv": 10.5
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 31,
          "atm_strike": 731.0,
          "straddle": 24.09,
          "expected_move": 20.48,
          "expected_move_pct": 2.8,
          "upper": 751.8,
          "lower": 710.84,
          "atm_iv": 13.7
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 66,
          "atm_strike": 731.0,
          "straddle": 39.22,
          "expected_move": 33.34,
          "expected_move_pct": 4.56,
          "upper": 764.66,
          "lower": 697.98,
          "atm_iv": 15.1
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 750.0,
          "oi": 206398,
          "vol": 141037
        },
        "put_wall": {
          "strike": 650.0,
          "oi": 135006,
          "vol": 7177
        },
        "max_pain": 720.0,
        "top_call_oi": [
          {
            "strike": 750.0,
            "oi": 206398
          },
          {
            "strike": 775.0,
            "oi": 150740
          },
          {
            "strike": 755.0,
            "oi": 91575
          },
          {
            "strike": 800.0,
            "oi": 81198
          },
          {
            "strike": 740.0,
            "oi": 78561
          }
        ],
        "top_put_oi": [
          {
            "strike": 650.0,
            "oi": 135006
          },
          {
            "strike": 685.0,
            "oi": 134710
          },
          {
            "strike": 700.0,
            "oi": 133401
          },
          {
            "strike": 660.0,
            "oi": 124505
          },
          {
            "strike": 705.0,
            "oi": 117586
          }
        ],
        "gamma_walls": [
          {
            "strike": 750.0,
            "net_gex": 1176447501,
            "call_oi": 206398,
            "put_oi": 31073
          },
          {
            "strike": 733.0,
            "net_gex": 726516716,
            "call_oi": 27903,
            "put_oi": 2235
          },
          {
            "strike": 740.0,
            "net_gex": 674730192,
            "call_oi": 78561,
            "put_oi": 25403
          },
          {
            "strike": 734.0,
            "net_gex": 630919038,
            "call_oi": 29230,
            "put_oi": 2376
          },
          {
            "strike": 725.0,
            "net_gex": 479789749,
            "call_oi": 75143,
            "put_oi": 41630
          },
          {
            "strike": 735.0,
            "net_gex": 464345975,
            "call_oi": 65727,
            "put_oi": 43084
          }
        ]
      },
      "flagged_count": 16,
      "flagged_call_premium": 53284655,
      "flagged_put_premium": 35104423,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 600.0,
          "volume": 1016,
          "open_interest": 59,
          "ratio": 17.2,
          "price": 135.16,
          "premium": 13732256,
          "iv": 0.3213,
          "dte": 38
        },
        {
          "expiry": "2027-09-17",
          "type": "call",
          "strike": 630.0,
          "volume": 711,
          "open_interest": 61,
          "ratio": 11.7,
          "price": 133.76,
          "premium": 9510336,
          "iv": 0.2317,
          "dte": 269
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 745.0,
          "volume": 67137,
          "open_interest": 13723,
          "ratio": 4.9,
          "price": 1.41,
          "premium": 9466317,
          "iv": 0.11,
          "dte": 9
        },
        {
          "expiry": "2027-02-26",
          "type": "call",
          "strike": 565.0,
          "volume": 502,
          "open_interest": 2,
          "ratio": 251.0,
          "price": 170.52,
          "premium": 8560104,
          "iv": 0.3355,
          "dte": 66
        },
        {
          "expiry": "2029-06-15",
          "type": "put",
          "strike": 820.0,
          "volume": 810,
          "open_interest": 2,
          "ratio": 405.0,
          "price": 103.14,
          "premium": 8354340,
          "iv": 0.1784,
          "dte": 906
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 735.0,
          "volume": 8140,
          "open_interest": 378,
          "ratio": 21.5,
          "price": 8.98,
          "premium": 7309720,
          "iv": 0.1253,
          "dte": 17
        },
        {
          "expiry": "2029-06-15",
          "type": "put",
          "strike": 825.0,
          "volume": 618,
          "open_interest": 0,
          "ratio": null,
          "price": 106.34,
          "premium": 6571812,
          "iv": 0.1766,
          "dte": 906
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 732.0,
          "volume": 4690,
          "open_interest": 907,
          "ratio": 5.2,
          "price": 11.64,
          "premium": 5459160,
          "iv": 0.1349,
          "dte": 24
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 697.0,
          "volume": 18445,
          "open_interest": 3791,
          "ratio": 4.9,
          "price": 2.66,
          "premium": 4906370,
          "iv": 0.1896,
          "dte": 24
        },
        {
          "expiry": "2027-05-28",
          "type": "put",
          "strike": 715.0,
          "volume": 1802,
          "open_interest": 366,
          "ratio": 4.9,
          "price": 23.56,
          "premium": 4245512,
          "iv": 0.1819,
          "dte": 157
        }
      ]
    },
    "QQQ": {
      "price": 676.81,
      "price_change": 0.09,
      "price_change_pct": 0.01,
      "iv30": 18.91,
      "iv30_change": 0.0,
      "as_of": "2026-12-22 01:04:44",
      "contracts": 11124,
      "total_call_oi": 5392182,
      "total_put_oi": 6519150,
      "total_call_vol": 992444,
      "total_put_vol": 1147165,
      "put_call_oi_ratio": 1.21,
      "put_call_vol_ratio": 1.16,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-28",
          "dte": 6,
          "atm_strike": 677.0,
          "straddle": 11.21,
          "expected_move": 9.53,
          "expected_move_pct": 1.41,
          "upper": 686.34,
          "lower": 667.28,
          "atm_iv": 14.9
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 31,
          "atm_strike": 677.0,
          "straddle": 31.28,
          "expected_move": 26.59,
          "expected_move_pct": 3.93,
          "upper": 703.4,
          "lower": 650.22,
          "atm_iv": 19.3
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 66,
          "atm_strike": 677.0,
          "straddle": 49.95,
          "expected_move": 42.46,
          "expected_move_pct": 6.27,
          "upper": 719.27,
          "lower": 634.35,
          "atm_iv": 21.3
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 680.0,
          "oi": 120192,
          "vol": 122052
        },
        "put_wall": {
          "strike": 600.0,
          "oi": 148552,
          "vol": 15282
        },
        "max_pain": 665.0,
        "top_call_oi": [
          {
            "strike": 680.0,
            "oi": 120192
          },
          {
            "strike": 700.0,
            "oi": 116843
          },
          {
            "strike": 715.0,
            "oi": 108936
          },
          {
            "strike": 670.0,
            "oi": 86173
          },
          {
            "strike": 685.0,
            "oi": 69057
          }
        ],
        "top_put_oi": [
          {
            "strike": 600.0,
            "oi": 148552
          },
          {
            "strike": 625.0,
            "oi": 118401
          },
          {
            "strike": 620.0,
            "oi": 111262
          },
          {
            "strike": 550.0,
            "oi": 110053
          },
          {
            "strike": 640.0,
            "oi": 98197
          }
        ],
        "gamma_walls": [
          {
            "strike": 680.0,
            "net_gex": 582501294,
            "call_oi": 120192,
            "put_oi": 53064
          },
          {
            "strike": 685.0,
            "net_gex": 542488587,
            "call_oi": 69057,
            "put_oi": 8327
          },
          {
            "strike": 670.0,
            "net_gex": 376593679,
            "call_oi": 86173,
            "put_oi": 37968
          },
          {
            "strike": 700.0,
            "net_gex": 303876067,
            "call_oi": 116843,
            "put_oi": 44508
          },
          {
            "strike": 690.0,
            "net_gex": 262331476,
            "call_oi": 59543,
            "put_oi": 19110
          },
          {
            "strike": 695.0,
            "net_gex": 229361806,
            "call_oi": 57197,
            "put_oi": 12895
          }
        ]
      },
      "flagged_count": 23,
      "flagged_call_premium": 132185746,
      "flagged_put_premium": 51586814,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-05-21",
          "type": "call",
          "strike": 390.0,
          "volume": 1635,
          "open_interest": 0,
          "ratio": null,
          "price": 295.7,
          "premium": 48346950,
          "iv": 0.4544,
          "dte": 150
        },
        {
          "expiry": "2027-05-21",
          "type": "call",
          "strike": 365.0,
          "volume": 912,
          "open_interest": 0,
          "ratio": null,
          "price": 318.95,
          "premium": 29088240,
          "iv": 0.4769,
          "dte": 150
        },
        {
          "expiry": "2029-06-15",
          "type": "put",
          "strike": 840.0,
          "volume": 1230,
          "open_interest": 0,
          "ratio": null,
          "price": 169.36,
          "premium": 20831280,
          "iv": 0.2139,
          "dte": 906
        },
        {
          "expiry": "2027-05-21",
          "type": "call",
          "strike": 400.0,
          "volume": 585,
          "open_interest": 35,
          "ratio": 16.7,
          "price": 287.22,
          "premium": 16802370,
          "iv": 0.4444,
          "dte": 150
        },
        {
          "expiry": "2027-03-31",
          "type": "call",
          "strike": 525.0,
          "volume": 545,
          "open_interest": 27,
          "ratio": 20.2,
          "price": 158.9,
          "premium": 8660050,
          "iv": 0.3462,
          "dte": 99
        },
        {
          "expiry": "2027-03-31",
          "type": "call",
          "strike": 535.0,
          "volume": 572,
          "open_interest": 50,
          "ratio": 11.4,
          "price": 149.65,
          "premium": 8559980,
          "iv": 0.3376,
          "dte": 99
        },
        {
          "expiry": "2029-06-15",
          "type": "put",
          "strike": 820.0,
          "volume": 503,
          "open_interest": 4,
          "ratio": 125.8,
          "price": 154.1,
          "premium": 7751230,
          "iv": 0.2179,
          "dte": 906
        },
        {
          "expiry": "2029-01-19",
          "type": "put",
          "strike": 785.0,
          "volume": 502,
          "open_interest": 37,
          "ratio": 13.6,
          "price": 126.23,
          "premium": 6336746,
          "iv": 0.223,
          "dte": 759
        },
        {
          "expiry": "2029-01-19",
          "type": "put",
          "strike": 760.0,
          "volume": 528,
          "open_interest": 5,
          "ratio": 105.6,
          "price": 110.99,
          "premium": 5860272,
          "iv": 0.2278,
          "dte": 759
        },
        {
          "expiry": "2028-03-17",
          "type": "call",
          "strike": 690.0,
          "volume": 557,
          "open_interest": 158,
          "ratio": 3.5,
          "price": 84.53,
          "premium": 4708321,
          "iv": 0.2401,
          "dte": 451
        }
      ]
    },
    "IWM": {
      "price": 267.57,
      "price_change": 0.78,
      "price_change_pct": 0.29,
      "iv30": 15.38,
      "iv30_change": 0.0,
      "as_of": "2026-12-22 01:04:50",
      "contracts": 5940,
      "total_call_oi": 2361547,
      "total_put_oi": 5087210,
      "total_call_vol": 201511,
      "total_put_vol": 501361,
      "put_call_oi_ratio": 2.15,
      "put_call_vol_ratio": 2.49,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-28",
          "dte": 6,
          "atm_strike": 268.0,
          "straddle": 3.38,
          "expected_move": 2.87,
          "expected_move_pct": 1.07,
          "upper": 270.44,
          "lower": 264.7,
          "atm_iv": 11.4
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 31,
          "atm_strike": 268.0,
          "straddle": 10.03,
          "expected_move": 8.53,
          "expected_move_pct": 3.19,
          "upper": 276.1,
          "lower": 259.04,
          "atm_iv": 15.7
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 87,
          "atm_strike": 270.0,
          "straddle": 18.84,
          "expected_move": 16.02,
          "expected_move_pct": 5.99,
          "upper": 283.59,
          "lower": 251.55,
          "atm_iv": 17.7
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 290.0,
          "oi": 69727,
          "vol": 372
        },
        "put_wall": {
          "strike": 250.0,
          "oi": 190278,
          "vol": 41241
        },
        "max_pain": 267.0,
        "top_call_oi": [
          {
            "strike": 290.0,
            "oi": 69727
          },
          {
            "strike": 280.0,
            "oi": 69499
          },
          {
            "strike": 295.0,
            "oi": 68014
          },
          {
            "strike": 300.0,
            "oi": 53631
          },
          {
            "strike": 285.0,
            "oi": 52870
          }
        ],
        "top_put_oi": [
          {
            "strike": 250.0,
            "oi": 190278
          },
          {
            "strike": 255.0,
            "oi": 162206
          },
          {
            "strike": 260.0,
            "oi": 128677
          },
          {
            "strike": 240.0,
            "oi": 109915
          },
          {
            "strike": 265.0,
            "oi": 70407
          }
        ],
        "gamma_walls": [
          {
            "strike": 260.0,
            "net_gex": -197851738,
            "call_oi": 19074,
            "put_oi": 128677
          },
          {
            "strike": 255.0,
            "net_gex": -181074648,
            "call_oi": 6906,
            "put_oi": 162206
          },
          {
            "strike": 250.0,
            "net_gex": -131127042,
            "call_oi": 7121,
            "put_oi": 190278
          },
          {
            "strike": 265.0,
            "net_gex": -70121874,
            "call_oi": 42246,
            "put_oi": 70407
          },
          {
            "strike": 254.0,
            "net_gex": -65696037,
            "call_oi": 1180,
            "put_oi": 61106
          },
          {
            "strike": 269.0,
            "net_gex": 63753407,
            "call_oi": 13019,
            "put_oi": 3461
          }
        ]
      },
      "flagged_count": 4,
      "flagged_call_premium": 3154200,
      "flagged_put_premium": 10643804,
      "ok": true,
      "slug": "russell",
      "name": "Russell 2000 ETF",
      "min_premium": 500000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 262.0,
          "volume": 36257,
          "open_interest": 1385,
          "ratio": 26.2,
          "price": 2.32,
          "premium": 8411624,
          "iv": 0.1742,
          "dte": 24
        },
        {
          "expiry": "2027-09-17",
          "type": "call",
          "strike": 270.0,
          "volume": 1502,
          "open_interest": 379,
          "ratio": 4.0,
          "price": 21.0,
          "premium": 3154200,
          "iv": 0.2021,
          "dte": 269
        },
        {
          "expiry": "2027-05-21",
          "type": "put",
          "strike": 290.0,
          "volume": 614,
          "open_interest": 190,
          "ratio": 3.2,
          "price": 24.4,
          "premium": 1498160,
          "iv": 0.1745,
          "dte": 150
        },
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 268.0,
          "volume": 1372,
          "open_interest": 353,
          "ratio": 3.9,
          "price": 5.35,
          "premium": 734020,
          "iv": 0.1636,
          "dte": 38
        }
      ]
    },
    "GLD": {
      "price": 331.0,
      "price_change": -2.7,
      "price_change_pct": -0.81,
      "iv30": 24.92,
      "iv30_change": 0.0,
      "as_of": "2026-12-22 01:04:39",
      "contracts": 7268,
      "total_call_oi": 2926607,
      "total_put_oi": 1368563,
      "total_call_vol": 124355,
      "total_put_vol": 74267,
      "put_call_oi_ratio": 0.47,
      "put_call_vol_ratio": 0.6,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-28",
          "dte": 6,
          "atm_strike": 331.0,
          "straddle": 7.65,
          "expected_move": 6.5,
          "expected_move_pct": 1.96,
          "upper": 337.5,
          "lower": 324.5,
          "atm_iv": 20.8
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 31,
          "atm_strike": 331.0,
          "straddle": 19.57,
          "expected_move": 16.64,
          "expected_move_pct": 5.03,
          "upper": 347.64,
          "lower": 314.36,
          "atm_iv": 24.9
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 87,
          "atm_strike": 330.0,
          "straddle": 32.73,
          "expected_move": 27.82,
          "expected_move_pct": 8.4,
          "upper": 358.82,
          "lower": 303.18,
          "atm_iv": 25.0
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 490.0,
          "oi": 81321,
          "vol": 14
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 80069,
          "vol": 2516
        },
        "max_pain": 350.0,
        "top_call_oi": [
          {
            "strike": 490.0,
            "oi": 81321
          },
          {
            "strike": 450.0,
            "oi": 80483
          },
          {
            "strike": 495.0,
            "oi": 79057
          },
          {
            "strike": 485.0,
            "oi": 52667
          },
          {
            "strike": 350.0,
            "oi": 46635
          }
        ],
        "top_put_oi": [
          {
            "strike": 330.0,
            "oi": 80069
          },
          {
            "strike": 335.0,
            "oi": 78071
          },
          {
            "strike": 350.0,
            "oi": 51729
          },
          {
            "strike": 320.0,
            "oi": 37798
          },
          {
            "strike": 355.0,
            "oi": 37441
          }
        ],
        "gamma_walls": [
          {
            "strike": 330.0,
            "net_gex": -167150009,
            "call_oi": 4398,
            "put_oi": 80069
          },
          {
            "strike": 335.0,
            "net_gex": -151671187,
            "call_oi": 3912,
            "put_oi": 78071
          },
          {
            "strike": 320.0,
            "net_gex": -54389192,
            "call_oi": 6017,
            "put_oi": 37798
          },
          {
            "strike": 355.0,
            "net_gex": -38854001,
            "call_oi": 10096,
            "put_oi": 37441
          },
          {
            "strike": 329.0,
            "net_gex": -22192512,
            "call_oi": 802,
            "put_oi": 4625
          },
          {
            "strike": 353.0,
            "net_gex": 21168609,
            "call_oi": 17532,
            "put_oi": 724
          }
        ]
      },
      "flagged_count": 2,
      "flagged_call_premium": 386860,
      "flagged_put_premium": 797120,
      "ok": true,
      "slug": "xauusd",
      "name": "Gold ETF",
      "min_premium": 250000,
      "flagged": [
        {
          "expiry": "2027-01-04",
          "type": "put",
          "strike": 340.0,
          "volume": 752,
          "open_interest": 0,
          "ratio": null,
          "price": 10.6,
          "premium": 797120,
          "iv": 0.2228,
          "dte": 13
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 333.0,
          "volume": 841,
          "open_interest": 147,
          "ratio": 5.7,
          "price": 4.6,
          "premium": 386860,
          "iv": 0.2344,
          "dte": 9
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
      "price": 37.97,
      "price_change": -0.61,
      "price_change_pct": -1.58,
      "iv30": 45.17,
      "iv30_change": 1.01,
      "as_of": "2026-12-22 01:04:42",
      "contracts": 4690,
      "total_call_oi": 3941886,
      "total_put_oi": 1411100,
      "total_call_vol": 133260,
      "total_put_vol": 80010,
      "put_call_oi_ratio": 0.36,
      "put_call_vol_ratio": 0.6,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-28",
          "dte": 6,
          "atm_strike": 38.0,
          "straddle": 1.68,
          "expected_move": 1.42,
          "expected_move_pct": 3.75,
          "upper": 39.39,
          "lower": 36.55,
          "atm_iv": 39.9
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 31,
          "atm_strike": 38.0,
          "straddle": 4.01,
          "expected_move": 3.41,
          "expected_move_pct": 8.99,
          "upper": 41.38,
          "lower": 34.56,
          "atm_iv": 44.7
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 87,
          "atm_strike": 38.0,
          "straddle": 6.7,
          "expected_move": 5.7,
          "expected_move_pct": 15.0,
          "upper": 43.66,
          "lower": 32.27,
          "atm_iv": 45.2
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
          "oi": 39945,
          "vol": 3397
        },
        "max_pain": 42.0,
        "top_call_oi": [
          {
            "strike": 210.0,
            "oi": 105772
          },
          {
            "strike": 100.0,
            "oi": 87476
          },
          {
            "strike": 50.0,
            "oi": 84680
          },
          {
            "strike": 40.0,
            "oi": 79194
          },
          {
            "strike": 55.0,
            "oi": 72084
          }
        ],
        "top_put_oi": [
          {
            "strike": 35.0,
            "oi": 39945
          },
          {
            "strike": 40.0,
            "oi": 37269
          },
          {
            "strike": 50.0,
            "oi": 37215
          },
          {
            "strike": 45.0,
            "oi": 37055
          },
          {
            "strike": 30.0,
            "oi": 30380
          }
        ],
        "gamma_walls": [
          {
            "strike": 40.0,
            "net_gex": 5696793,
            "call_oi": 79194,
            "put_oi": 37269
          },
          {
            "strike": 43.5,
            "net_gex": 4438496,
            "call_oi": 64500,
            "put_oi": 2131
          },
          {
            "strike": 36.5,
            "net_gex": -3348189,
            "call_oi": 400,
            "put_oi": 26741
          },
          {
            "strike": 43.0,
            "net_gex": 2158327,
            "call_oi": 32608,
            "put_oi": 3373
          },
          {
            "strike": 35.0,
            "net_gex": -1423321,
            "call_oi": 25122,
            "put_oi": 39945
          },
          {
            "strike": 36.0,
            "net_gex": -1356101,
            "call_oi": 3034,
            "put_oi": 14117
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 0,
      "flagged_put_premium": 470744,
      "ok": true,
      "slug": "xagusd",
      "name": "Silver ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-01-22",
          "type": "put",
          "strike": 45.0,
          "volume": 652,
          "open_interest": 64,
          "ratio": 10.2,
          "price": 7.22,
          "premium": 470744,
          "iv": 0.4673,
          "dte": 31
        }
      ]
    }
  }
};
