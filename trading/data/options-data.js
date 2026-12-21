window.OPTIONS_DATA = {
  "generated": "2026-12-21T21:46:39Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 731.85,
      "price_change": 4.09,
      "price_change_pct": 0.56,
      "iv30": 13.16,
      "iv30_change": 0.0,
      "as_of": "2026-12-21 21:45:37",
      "contracts": 13248,
      "total_call_oi": 6212014,
      "total_put_oi": 8888200,
      "total_call_vol": 7722439,
      "total_put_vol": 6480007,
      "put_call_oi_ratio": 1.43,
      "put_call_vol_ratio": 0.84,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-24",
          "dte": 3,
          "atm_strike": 732.0,
          "straddle": 6.53,
          "expected_move": 5.55,
          "expected_move_pct": 0.76,
          "upper": 737.4,
          "lower": 726.3,
          "atm_iv": 12.4
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 32,
          "atm_strike": 732.0,
          "straddle": 23.85,
          "expected_move": 20.27,
          "expected_move_pct": 2.77,
          "upper": 752.12,
          "lower": 711.58,
          "atm_iv": 13.6
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 67,
          "atm_strike": 732.0,
          "straddle": 38.33,
          "expected_move": 32.58,
          "expected_move_pct": 4.45,
          "upper": 764.43,
          "lower": 699.27,
          "atm_iv": 14.9
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 750.0,
          "oi": 208473,
          "vol": 154258
        },
        "put_wall": {
          "strike": 700.0,
          "oi": 141575,
          "vol": 26690
        },
        "max_pain": 720.0,
        "top_call_oi": [
          {
            "strike": 750.0,
            "oi": 208473
          },
          {
            "strike": 775.0,
            "oi": 152385
          },
          {
            "strike": 740.0,
            "oi": 92918
          },
          {
            "strike": 755.0,
            "oi": 92854
          },
          {
            "strike": 800.0,
            "oi": 85347
          }
        ],
        "top_put_oi": [
          {
            "strike": 700.0,
            "oi": 141575
          },
          {
            "strike": 650.0,
            "oi": 137168
          },
          {
            "strike": 685.0,
            "oi": 136311
          },
          {
            "strike": 660.0,
            "oi": 127084
          },
          {
            "strike": 705.0,
            "oi": 125035
          }
        ],
        "gamma_walls": [
          {
            "strike": 732.0,
            "net_gex": 2093967342,
            "call_oi": 18838,
            "put_oi": 3727
          },
          {
            "strike": 750.0,
            "net_gex": 1179598094,
            "call_oi": 208473,
            "put_oi": 31073
          },
          {
            "strike": 733.0,
            "net_gex": 1018541952,
            "call_oi": 32093,
            "put_oi": 2583
          },
          {
            "strike": 734.0,
            "net_gex": 754370496,
            "call_oi": 35585,
            "put_oi": 2463
          },
          {
            "strike": 740.0,
            "net_gex": 711739222,
            "call_oi": 92918,
            "put_oi": 25447
          },
          {
            "strike": 731.0,
            "net_gex": 661886395,
            "call_oi": 15216,
            "put_oi": 3566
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
          "dte": 39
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
          "dte": 270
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
          "dte": 10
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
          "dte": 67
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
          "dte": 907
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
          "dte": 18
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
          "dte": 907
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
          "dte": 25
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
          "dte": 25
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
          "dte": 158
        }
      ]
    },
    "QQQ": {
      "price": 677.84,
      "price_change": 0.09,
      "price_change_pct": 0.01,
      "iv30": 18.91,
      "iv30_change": 0.0,
      "as_of": "2026-12-21 21:45:37",
      "contracts": 11124,
      "total_call_oi": 5523222,
      "total_put_oi": 6801317,
      "total_call_vol": 4058108,
      "total_put_vol": 3704691,
      "put_call_oi_ratio": 1.23,
      "put_call_vol_ratio": 0.91,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-24",
          "dte": 3,
          "atm_strike": 678.0,
          "straddle": 8.62,
          "expected_move": 7.33,
          "expected_move_pct": 1.08,
          "upper": 685.17,
          "lower": 670.51,
          "atm_iv": 17.9
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 32,
          "atm_strike": 678.0,
          "straddle": 31.04,
          "expected_move": 26.39,
          "expected_move_pct": 3.89,
          "upper": 704.23,
          "lower": 651.45,
          "atm_iv": 19.2
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 67,
          "atm_strike": 678.0,
          "straddle": 49.77,
          "expected_move": 42.31,
          "expected_move_pct": 6.24,
          "upper": 720.15,
          "lower": 635.53,
          "atm_iv": 21.2
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 680.0,
          "oi": 129260,
          "vol": 435629
        },
        "put_wall": {
          "strike": 600.0,
          "oi": 156156,
          "vol": 15310
        },
        "max_pain": 670.0,
        "top_call_oi": [
          {
            "strike": 680.0,
            "oi": 129260
          },
          {
            "strike": 700.0,
            "oi": 121057
          },
          {
            "strike": 715.0,
            "oi": 109469
          },
          {
            "strike": 670.0,
            "oi": 98029
          },
          {
            "strike": 685.0,
            "oi": 73721
          }
        ],
        "top_put_oi": [
          {
            "strike": 600.0,
            "oi": 156156
          },
          {
            "strike": 625.0,
            "oi": 120134
          },
          {
            "strike": 620.0,
            "oi": 113378
          },
          {
            "strike": 550.0,
            "oi": 112265
          },
          {
            "strike": 640.0,
            "oi": 101694
          }
        ],
        "gamma_walls": [
          {
            "strike": 677.0,
            "net_gex": 869586587,
            "call_oi": 15374,
            "put_oi": 5079
          },
          {
            "strike": 678.0,
            "net_gex": 805164205,
            "call_oi": 8139,
            "put_oi": 3198
          },
          {
            "strike": 680.0,
            "net_gex": 701917774,
            "call_oi": 129260,
            "put_oi": 54489
          },
          {
            "strike": 685.0,
            "net_gex": 555367077,
            "call_oi": 73721,
            "put_oi": 8628
          },
          {
            "strike": 670.0,
            "net_gex": 397011937,
            "call_oi": 98029,
            "put_oi": 41600
          },
          {
            "strike": 700.0,
            "net_gex": 304982384,
            "call_oi": 121057,
            "put_oi": 44789
          }
        ]
      },
      "flagged_count": 24,
      "flagged_call_premium": 135552346,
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
          "dte": 151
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
          "dte": 151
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
          "dte": 907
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
          "dte": 151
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
          "dte": 100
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
          "dte": 100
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
          "dte": 907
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
          "dte": 760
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
          "dte": 760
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
          "dte": 452
        }
      ]
    },
    "IWM": {
      "price": 267.74,
      "price_change": 0.78,
      "price_change_pct": 0.29,
      "iv30": 15.38,
      "iv30_change": 0.0,
      "as_of": "2026-12-21 21:45:43",
      "contracts": 5940,
      "total_call_oi": 2385958,
      "total_put_oi": 5126057,
      "total_call_vol": 616901,
      "total_put_vol": 934074,
      "put_call_oi_ratio": 2.15,
      "put_call_vol_ratio": 1.51,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-24",
          "dte": 3,
          "atm_strike": 268.0,
          "straddle": 2.68,
          "expected_move": 2.27,
          "expected_move_pct": 0.85,
          "upper": 270.01,
          "lower": 265.47,
          "atm_iv": 13.9
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 32,
          "atm_strike": 268.0,
          "straddle": 10.03,
          "expected_move": 8.53,
          "expected_move_pct": 3.18,
          "upper": 276.27,
          "lower": 259.21,
          "atm_iv": 15.7
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 88,
          "atm_strike": 270.0,
          "straddle": 18.84,
          "expected_move": 16.02,
          "expected_move_pct": 5.98,
          "upper": 283.76,
          "lower": 251.72,
          "atm_iv": 17.7
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 290.0,
          "oi": 69748,
          "vol": 372
        },
        "put_wall": {
          "strike": 250.0,
          "oi": 198669,
          "vol": 41246
        },
        "max_pain": 267.0,
        "top_call_oi": [
          {
            "strike": 290.0,
            "oi": 69748
          },
          {
            "strike": 280.0,
            "oi": 69598
          },
          {
            "strike": 295.0,
            "oi": 68014
          },
          {
            "strike": 300.0,
            "oi": 53635
          },
          {
            "strike": 285.0,
            "oi": 52922
          }
        ],
        "top_put_oi": [
          {
            "strike": 250.0,
            "oi": 198669
          },
          {
            "strike": 255.0,
            "oi": 162894
          },
          {
            "strike": 260.0,
            "oi": 133313
          },
          {
            "strike": 240.0,
            "oi": 110616
          },
          {
            "strike": 265.0,
            "oi": 73348
          }
        ],
        "gamma_walls": [
          {
            "strike": 260.0,
            "net_gex": -198134704,
            "call_oi": 19319,
            "put_oi": 133313
          },
          {
            "strike": 255.0,
            "net_gex": -181304812,
            "call_oi": 7414,
            "put_oi": 162894
          },
          {
            "strike": 268.0,
            "net_gex": 140544199,
            "call_oi": 11180,
            "put_oi": 5825
          },
          {
            "strike": 250.0,
            "net_gex": -131293718,
            "call_oi": 7123,
            "put_oi": 198669
          },
          {
            "strike": 265.0,
            "net_gex": -72976710,
            "call_oi": 43674,
            "put_oi": 73348
          },
          {
            "strike": 269.0,
            "net_gex": 72324458,
            "call_oi": 14555,
            "put_oi": 3602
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
          "dte": 25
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
          "dte": 270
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
          "dte": 151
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
          "dte": 39
        }
      ]
    },
    "GLD": {
      "price": 331.3157,
      "price_change": -2.7,
      "price_change_pct": -0.81,
      "iv30": 24.92,
      "iv30_change": 0.0,
      "as_of": "2026-12-21 21:45:32",
      "contracts": 7268,
      "total_call_oi": 2941836,
      "total_put_oi": 1374998,
      "total_call_vol": 156130,
      "total_put_vol": 98844,
      "put_call_oi_ratio": 0.47,
      "put_call_vol_ratio": 0.63,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-24",
          "dte": 3,
          "atm_strike": 331.0,
          "straddle": 6.04,
          "expected_move": 5.13,
          "expected_move_pct": 1.55,
          "upper": 336.45,
          "lower": 326.18,
          "atm_iv": 25.5
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 32,
          "atm_strike": 331.0,
          "straddle": 19.57,
          "expected_move": 16.64,
          "expected_move_pct": 5.02,
          "upper": 347.95,
          "lower": 314.68,
          "atm_iv": 24.9
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 88,
          "atm_strike": 330.0,
          "straddle": 32.73,
          "expected_move": 27.82,
          "expected_move_pct": 8.4,
          "upper": 359.13,
          "lower": 303.5,
          "atm_iv": 25.0
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 490.0,
          "oi": 81321,
          "vol": 26
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 80510,
          "vol": 8022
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
            "oi": 47220
          }
        ],
        "top_put_oi": [
          {
            "strike": 330.0,
            "oi": 80510
          },
          {
            "strike": 335.0,
            "oi": 78276
          },
          {
            "strike": 350.0,
            "oi": 51732
          },
          {
            "strike": 320.0,
            "oi": 37935
          },
          {
            "strike": 355.0,
            "oi": 37441
          }
        ],
        "gamma_walls": [
          {
            "strike": 330.0,
            "net_gex": -170066169,
            "call_oi": 4489,
            "put_oi": 80510
          },
          {
            "strike": 335.0,
            "net_gex": -151212979,
            "call_oi": 4504,
            "put_oi": 78276
          },
          {
            "strike": 320.0,
            "net_gex": -54492992,
            "call_oi": 6018,
            "put_oi": 37935
          },
          {
            "strike": 355.0,
            "net_gex": -38928152,
            "call_oi": 10391,
            "put_oi": 37441
          },
          {
            "strike": 329.0,
            "net_gex": -23125430,
            "call_oi": 832,
            "put_oi": 4921
          },
          {
            "strike": 353.0,
            "net_gex": 21209009,
            "call_oi": 17566,
            "put_oi": 727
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
          "dte": 14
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
          "dte": 10
        }
      ]
    },
    "USO": {
      "price": 138.09,
      "price_change": 1.32,
      "price_change_pct": 0.97,
      "iv30": 34.63,
      "iv30_change": 0.76,
      "as_of": "2026-12-21 21:45:42",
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
          "dte": 3,
          "atm_strike": 138.0,
          "straddle": 3.31,
          "expected_move": 2.82,
          "expected_move_pct": 2.04,
          "upper": 140.91,
          "lower": 135.27,
          "atm_iv": 33.7
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 32,
          "atm_strike": 138.0,
          "straddle": 11.38,
          "expected_move": 9.67,
          "expected_move_pct": 7.0,
          "upper": 147.76,
          "lower": 128.42,
          "atm_iv": 34.9
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 88,
          "atm_strike": 138.0,
          "straddle": 20.62,
          "expected_move": 17.53,
          "expected_move_pct": 12.7,
          "upper": 155.62,
          "lower": 120.56,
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
            "net_gex": 18299636,
            "call_oi": 10005,
            "put_oi": 725
          },
          {
            "strike": 144.0,
            "net_gex": 10930226,
            "call_oi": 19694,
            "put_oi": 301
          },
          {
            "strike": 150.0,
            "net_gex": 5722639,
            "call_oi": 16151,
            "put_oi": 1735
          },
          {
            "strike": 145.0,
            "net_gex": 5353291,
            "call_oi": 12382,
            "put_oi": 1946
          },
          {
            "strike": 142.0,
            "net_gex": 3470662,
            "call_oi": 3299,
            "put_oi": 288
          },
          {
            "strike": 139.0,
            "net_gex": 3316361,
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
          "dte": 88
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
          "dte": 18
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
          "dte": 32
        }
      ]
    },
    "SLV": {
      "price": 37.89,
      "price_change": -0.61,
      "price_change_pct": -1.58,
      "iv30": 45.17,
      "iv30_change": 1.01,
      "as_of": "2026-12-21 21:45:35",
      "contracts": 4690,
      "total_call_oi": 3961756,
      "total_put_oi": 1422657,
      "total_call_vol": 156993,
      "total_put_vol": 90510,
      "put_call_oi_ratio": 0.36,
      "put_call_vol_ratio": 0.58,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-24",
          "dte": 3,
          "atm_strike": 38.0,
          "straddle": 1.38,
          "expected_move": 1.17,
          "expected_move_pct": 3.1,
          "upper": 39.06,
          "lower": 36.72,
          "atm_iv": 51.1
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 32,
          "atm_strike": 38.0,
          "straddle": 4.01,
          "expected_move": 3.41,
          "expected_move_pct": 9.01,
          "upper": 41.3,
          "lower": 34.48,
          "atm_iv": 44.7
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 88,
          "atm_strike": 38.0,
          "straddle": 6.7,
          "expected_move": 5.7,
          "expected_move_pct": 15.03,
          "upper": 43.59,
          "lower": 32.2,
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
          "oi": 42047,
          "vol": 3418
        },
        "max_pain": 41.0,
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
            "oi": 84733
          },
          {
            "strike": 40.0,
            "oi": 83849
          },
          {
            "strike": 55.0,
            "oi": 72084
          }
        ],
        "top_put_oi": [
          {
            "strike": 35.0,
            "oi": 42047
          },
          {
            "strike": 40.0,
            "oi": 37489
          },
          {
            "strike": 50.0,
            "oi": 37215
          },
          {
            "strike": 45.0,
            "oi": 37066
          },
          {
            "strike": 30.0,
            "oi": 30444
          }
        ],
        "gamma_walls": [
          {
            "strike": 40.0,
            "net_gex": 5672813,
            "call_oi": 83849,
            "put_oi": 37489
          },
          {
            "strike": 43.5,
            "net_gex": 4419813,
            "call_oi": 64637,
            "put_oi": 2132
          },
          {
            "strike": 38.0,
            "net_gex": -3670856,
            "call_oi": 8104,
            "put_oi": 10226
          },
          {
            "strike": 36.5,
            "net_gex": -3334095,
            "call_oi": 466,
            "put_oi": 26957
          },
          {
            "strike": 43.0,
            "net_gex": 2149242,
            "call_oi": 34181,
            "put_oi": 3433
          },
          {
            "strike": 35.0,
            "net_gex": -1417330,
            "call_oi": 25178,
            "put_oi": 42047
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
          "dte": 32
        }
      ]
    }
  }
};
