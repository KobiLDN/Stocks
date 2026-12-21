window.OPTIONS_DATA = {
  "generated": "2026-12-21T17:03:45Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 729.405,
      "price_change": 2.02,
      "price_change_pct": 0.28,
      "iv30": 13.84,
      "iv30_change": 0.1,
      "as_of": "2026-12-21 17:03:27",
      "contracts": 13248,
      "total_call_oi": 6212014,
      "total_put_oi": 8888200,
      "total_call_vol": 3652062,
      "total_put_vol": 3315162,
      "put_call_oi_ratio": 1.43,
      "put_call_vol_ratio": 0.91,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-24",
          "dte": 3,
          "atm_strike": 729.0,
          "straddle": 7.54,
          "expected_move": 6.41,
          "expected_move_pct": 0.88,
          "upper": 735.81,
          "lower": 723.0,
          "atm_iv": 13.9
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 32,
          "atm_strike": 729.0,
          "straddle": 25.19,
          "expected_move": 21.41,
          "expected_move_pct": 2.94,
          "upper": 750.82,
          "lower": 707.99,
          "atm_iv": 14.3
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 67,
          "atm_strike": 729.0,
          "straddle": 39.84,
          "expected_move": 33.86,
          "expected_move_pct": 4.64,
          "upper": 763.26,
          "lower": 695.55,
          "atm_iv": 15.6
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 750.0,
          "oi": 208473,
          "vol": 97877
        },
        "put_wall": {
          "strike": 700.0,
          "oi": 141575,
          "vol": 17162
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
            "strike": 750.0,
            "net_gex": 1058684308,
            "call_oi": 208473,
            "put_oi": 31073
          },
          {
            "strike": 730.0,
            "net_gex": 1023325485,
            "call_oi": 78167,
            "put_oi": 59055
          },
          {
            "strike": 729.0,
            "net_gex": 818478135,
            "call_oi": 21997,
            "put_oi": 6524
          },
          {
            "strike": 733.0,
            "net_gex": 701686600,
            "call_oi": 32093,
            "put_oi": 2583
          },
          {
            "strike": 734.0,
            "net_gex": 657668695,
            "call_oi": 35585,
            "put_oi": 2463
          },
          {
            "strike": 740.0,
            "net_gex": 618948442,
            "call_oi": 92918,
            "put_oi": 25447
          }
        ]
      },
      "flagged_count": 9,
      "flagged_call_premium": 36551886,
      "flagged_put_premium": 17575284,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 600.0,
          "volume": 1008,
          "open_interest": 59,
          "ratio": 17.1,
          "price": 134.73,
          "premium": 13580784,
          "iv": 0.3228,
          "dte": 39
        },
        {
          "expiry": "2027-09-17",
          "type": "call",
          "strike": 630.0,
          "volume": 710,
          "open_interest": 61,
          "ratio": 11.6,
          "price": 133.63,
          "premium": 9487730,
          "iv": 0.2382,
          "dte": 270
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
          "iv": 0.335,
          "dte": 67
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 735.0,
          "volume": 6039,
          "open_interest": 378,
          "ratio": 16.0,
          "price": 10.52,
          "premium": 6353028,
          "iv": 0.1295,
          "dte": 18
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 697.0,
          "volume": 17066,
          "open_interest": 3791,
          "ratio": 4.5,
          "price": 3.21,
          "premium": 5478186,
          "iv": 0.1924,
          "dte": 25
        },
        {
          "expiry": "2027-05-28",
          "type": "put",
          "strike": 715.0,
          "volume": 1800,
          "open_interest": 366,
          "ratio": 4.9,
          "price": 22.57,
          "premium": 4062600,
          "iv": 0.1844,
          "dte": 158
        },
        {
          "expiry": "2027-02-26",
          "type": "call",
          "strike": 780.0,
          "volume": 9885,
          "open_interest": 2577,
          "ratio": 3.8,
          "price": 2.55,
          "premium": 2520675,
          "iv": 0.1197,
          "dte": 67
        },
        {
          "expiry": "2027-04-16",
          "type": "call",
          "strike": 790.0,
          "volume": 4559,
          "open_interest": 590,
          "ratio": 7.7,
          "price": 5.27,
          "premium": 2402593,
          "iv": 0.126,
          "dte": 116
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 723.0,
          "volume": 2826,
          "open_interest": 231,
          "ratio": 12.2,
          "price": 5.95,
          "premium": 1681470,
          "iv": 0.148,
          "dte": 18
        }
      ]
    },
    "QQQ": {
      "price": 674.16,
      "price_change": -3.74,
      "price_change_pct": -0.55,
      "iv30": 19.52,
      "iv30_change": -0.4,
      "as_of": "2026-12-21 17:03:27",
      "contracts": 11124,
      "total_call_oi": 5523222,
      "total_put_oi": 6801317,
      "total_call_vol": 1969869,
      "total_put_vol": 1745126,
      "put_call_oi_ratio": 1.23,
      "put_call_vol_ratio": 0.89,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-24",
          "dte": 3,
          "atm_strike": 674.0,
          "straddle": 9.62,
          "expected_move": 8.17,
          "expected_move_pct": 1.21,
          "upper": 682.33,
          "lower": 665.99,
          "atm_iv": 19.3
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 32,
          "atm_strike": 674.0,
          "straddle": 32.0,
          "expected_move": 27.2,
          "expected_move_pct": 4.04,
          "upper": 701.36,
          "lower": 646.96,
          "atm_iv": 19.9
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 67,
          "atm_strike": 674.0,
          "straddle": 50.59,
          "expected_move": 43.01,
          "expected_move_pct": 6.38,
          "upper": 717.17,
          "lower": 631.15,
          "atm_iv": 21.7
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 680.0,
          "oi": 129260,
          "vol": 272960
        },
        "put_wall": {
          "strike": 600.0,
          "oi": 156156,
          "vol": 7643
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
            "strike": 674.0,
            "net_gex": -1097742270,
            "call_oi": 5149,
            "put_oi": 26586
          },
          {
            "strike": 680.0,
            "net_gex": 625488529,
            "call_oi": 129260,
            "put_oi": 54489
          },
          {
            "strike": 670.0,
            "net_gex": 610878347,
            "call_oi": 98029,
            "put_oi": 41600
          },
          {
            "strike": 675.0,
            "net_gex": -536676395,
            "call_oi": 66004,
            "put_oi": 59098
          },
          {
            "strike": 685.0,
            "net_gex": 460314835,
            "call_oi": 73721,
            "put_oi": 8628
          },
          {
            "strike": 676.0,
            "net_gex": 272417693,
            "call_oi": 13822,
            "put_oi": 5292
          }
        ]
      },
      "flagged_count": 9,
      "flagged_call_premium": 5794215,
      "flagged_put_premium": 47076764,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2029-06-15",
          "type": "put",
          "strike": 840.0,
          "volume": 1228,
          "open_interest": 0,
          "ratio": null,
          "price": 169.02,
          "premium": 20755656,
          "iv": 0.2158,
          "dte": 907
        },
        {
          "expiry": "2029-06-15",
          "type": "put",
          "strike": 820.0,
          "volume": 501,
          "open_interest": 4,
          "ratio": 125.2,
          "price": 153.74,
          "premium": 7702374,
          "iv": 0.2202,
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
          "iv": 0.2251,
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
          "iv": 0.2306,
          "dte": 760
        },
        {
          "expiry": "2027-02-26",
          "type": "put",
          "strike": 660.0,
          "volume": 2685,
          "open_interest": 536,
          "ratio": 5.0,
          "price": 17.59,
          "premium": 4722915,
          "iv": 0.2297,
          "dte": 67
        },
        {
          "expiry": "2029-06-15",
          "type": "call",
          "strike": 950.0,
          "volume": 1034,
          "open_interest": 4,
          "ratio": 258.5,
          "price": 33.63,
          "premium": 3477342,
          "iv": 0.2017,
          "dte": 907
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 647.0,
          "volume": 3039,
          "open_interest": 0,
          "ratio": null,
          "price": 5.59,
          "premium": 1698801,
          "iv": 0.2371,
          "dte": 25
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 674.0,
          "volume": 841,
          "open_interest": 0,
          "ratio": null,
          "price": 15.33,
          "premium": 1289253,
          "iv": 0.1982,
          "dte": 25
        },
        {
          "expiry": "2027-01-22",
          "type": "call",
          "strike": 677.0,
          "volume": 594,
          "open_interest": 38,
          "ratio": 15.6,
          "price": 17.3,
          "premium": 1027620,
          "iv": 0.1952,
          "dte": 32
        }
      ]
    },
    "IWM": {
      "price": 267.1,
      "price_change": 0.29,
      "price_change_pct": 0.11,
      "iv30": 15.89,
      "iv30_change": -0.01,
      "as_of": "2026-12-21 17:03:33",
      "contracts": 5940,
      "total_call_oi": 2385958,
      "total_put_oi": 5126057,
      "total_call_vol": 340059,
      "total_put_vol": 505624,
      "put_call_oi_ratio": 2.15,
      "put_call_vol_ratio": 1.49,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-24",
          "dte": 3,
          "atm_strike": 267.0,
          "straddle": 2.98,
          "expected_move": 2.53,
          "expected_move_pct": 0.95,
          "upper": 269.63,
          "lower": 264.57,
          "atm_iv": 15.0
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 32,
          "atm_strike": 267.0,
          "straddle": 10.41,
          "expected_move": 8.84,
          "expected_move_pct": 3.31,
          "upper": 275.94,
          "lower": 258.26,
          "atm_iv": 16.3
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 88,
          "atm_strike": 265.0,
          "straddle": 20.05,
          "expected_move": 17.04,
          "expected_move_pct": 6.38,
          "upper": 284.14,
          "lower": 250.06,
          "atm_iv": 18.8
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 290.0,
          "oi": 69748,
          "vol": 139
        },
        "put_wall": {
          "strike": 250.0,
          "oi": 198669,
          "vol": 20571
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
            "net_gex": -215580782,
            "call_oi": 19319,
            "put_oi": 133313
          },
          {
            "strike": 255.0,
            "net_gex": -192392559,
            "call_oi": 7414,
            "put_oi": 162894
          },
          {
            "strike": 250.0,
            "net_gex": -141841503,
            "call_oi": 7123,
            "put_oi": 198669
          },
          {
            "strike": 265.0,
            "net_gex": -77157673,
            "call_oi": 43674,
            "put_oi": 73348
          },
          {
            "strike": 254.0,
            "net_gex": -69508682,
            "call_oi": 1292,
            "put_oi": 61527
          },
          {
            "strike": 269.0,
            "net_gex": 64966931,
            "call_oi": 14555,
            "put_oi": 3602
          }
        ]
      },
      "flagged_count": 3,
      "flagged_call_premium": 3154200,
      "flagged_put_premium": 10378289,
      "ok": true,
      "slug": "russell",
      "name": "Russell 2000 ETF",
      "min_premium": 500000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 262.0,
          "volume": 35379,
          "open_interest": 1385,
          "ratio": 25.5,
          "price": 2.51,
          "premium": 8880129,
          "iv": 0.178,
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
          "iv": 0.2054,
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
          "iv": 0.1577,
          "dte": 151
        }
      ]
    },
    "GLD": {
      "price": 332.09,
      "price_change": -1.9,
      "price_change_pct": -0.57,
      "iv30": 24.95,
      "iv30_change": 0.34,
      "as_of": "2026-12-21 17:03:22",
      "contracts": 7268,
      "total_call_oi": 2941836,
      "total_put_oi": 1374998,
      "total_call_vol": 82572,
      "total_put_vol": 39711,
      "put_call_oi_ratio": 0.47,
      "put_call_vol_ratio": 0.48,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-24",
          "dte": 3,
          "atm_strike": 332.0,
          "straddle": 6.41,
          "expected_move": 5.45,
          "expected_move_pct": 1.64,
          "upper": 337.54,
          "lower": 326.64,
          "atm_iv": 26.2
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 32,
          "atm_strike": 332.0,
          "straddle": 19.68,
          "expected_move": 16.72,
          "expected_move_pct": 5.04,
          "upper": 348.81,
          "lower": 315.37,
          "atm_iv": 24.9
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 88,
          "atm_strike": 330.0,
          "straddle": 32.92,
          "expected_move": 27.99,
          "expected_move_pct": 8.43,
          "upper": 360.08,
          "lower": 304.1,
          "atm_iv": 25.1
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 490.0,
          "oi": 81321,
          "vol": 7
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 80510,
          "vol": 3539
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
            "net_gex": -168105989,
            "call_oi": 4489,
            "put_oi": 80510
          },
          {
            "strike": 335.0,
            "net_gex": -148962138,
            "call_oi": 4504,
            "put_oi": 78276
          },
          {
            "strike": 320.0,
            "net_gex": -53384567,
            "call_oi": 6018,
            "put_oi": 37935
          },
          {
            "strike": 355.0,
            "net_gex": -40029302,
            "call_oi": 10391,
            "put_oi": 37441
          },
          {
            "strike": 353.0,
            "net_gex": 21984010,
            "call_oi": 17566,
            "put_oi": 727
          },
          {
            "strike": 329.0,
            "net_gex": -21538221,
            "call_oi": 832,
            "put_oi": 4921
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 395505,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "xauusd",
      "name": "Gold ETF",
      "min_premium": 250000,
      "flagged": [
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 333.0,
          "volume": 765,
          "open_interest": 147,
          "ratio": 5.2,
          "price": 5.17,
          "premium": 395505,
          "iv": 0.2423,
          "dte": 10
        }
      ]
    },
    "USO": {
      "price": 137.6,
      "price_change": 0.98,
      "price_change_pct": 0.72,
      "iv30": 33.98,
      "iv30_change": 0.1,
      "as_of": "2026-12-21 17:03:32",
      "contracts": 5446,
      "total_call_oi": 549043,
      "total_put_oi": 683302,
      "total_call_vol": 13698,
      "total_put_vol": 11109,
      "put_call_oi_ratio": 1.24,
      "put_call_vol_ratio": 0.81,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-24",
          "dte": 3,
          "atm_strike": 138.0,
          "straddle": 3.34,
          "expected_move": 2.84,
          "expected_move_pct": 2.07,
          "upper": 140.44,
          "lower": 134.76,
          "atm_iv": 33.0
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 32,
          "atm_strike": 137.5,
          "straddle": 11.22,
          "expected_move": 9.54,
          "expected_move_pct": 6.93,
          "upper": 147.14,
          "lower": 128.06,
          "atm_iv": 34.4
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 88,
          "atm_strike": 138.0,
          "straddle": 20.57,
          "expected_move": 17.49,
          "expected_move_pct": 12.71,
          "upper": 155.09,
          "lower": 120.11,
          "atm_iv": 38.2
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 144.0,
          "oi": 19694,
          "vol": 105
        },
        "put_wall": {
          "strike": 120.0,
          "oi": 21937,
          "vol": 264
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
            "net_gex": 18014049,
            "call_oi": 10005,
            "put_oi": 725
          },
          {
            "strike": 144.0,
            "net_gex": 10904653,
            "call_oi": 19694,
            "put_oi": 301
          },
          {
            "strike": 150.0,
            "net_gex": 5511547,
            "call_oi": 16151,
            "put_oi": 1735
          },
          {
            "strike": 145.0,
            "net_gex": 5280459,
            "call_oi": 12382,
            "put_oi": 1946
          },
          {
            "strike": 139.0,
            "net_gex": 3197088,
            "call_oi": 2681,
            "put_oi": 472
          },
          {
            "strike": 142.0,
            "net_gex": 3181052,
            "call_oi": 3299,
            "put_oi": 288
          }
        ]
      },
      "flagged_count": 2,
      "flagged_call_premium": 606485,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "oil",
      "name": "WTI Crude Oil ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-03-19",
          "type": "call",
          "strike": 152.0,
          "volume": 541,
          "open_interest": 29,
          "ratio": 18.7,
          "price": 5.85,
          "premium": 316485,
          "iv": 0.3848,
          "dte": 88
        },
        {
          "expiry": "2027-01-22",
          "type": "call",
          "strike": 138.0,
          "volume": 500,
          "open_interest": 50,
          "ratio": 10.0,
          "price": 5.8,
          "premium": 290000,
          "iv": 0.3406,
          "dte": 32
        }
      ]
    },
    "SLV": {
      "price": 38.015,
      "price_change": -0.49,
      "price_change_pct": -1.29,
      "iv30": 44.34,
      "iv30_change": 0.18,
      "as_of": "2026-12-21 17:03:25",
      "contracts": 4690,
      "total_call_oi": 3961756,
      "total_put_oi": 1422657,
      "total_call_vol": 68838,
      "total_put_vol": 52390,
      "put_call_oi_ratio": 0.36,
      "put_call_vol_ratio": 0.76,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-24",
          "dte": 3,
          "atm_strike": 38.0,
          "straddle": 1.33,
          "expected_move": 1.13,
          "expected_move_pct": 2.99,
          "upper": 39.15,
          "lower": 36.88,
          "atm_iv": 47.9
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 32,
          "atm_strike": 38.0,
          "straddle": 4.0,
          "expected_move": 3.4,
          "expected_move_pct": 8.93,
          "upper": 41.41,
          "lower": 34.62,
          "atm_iv": 44.3
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 88,
          "atm_strike": 38.0,
          "straddle": 6.62,
          "expected_move": 5.63,
          "expected_move_pct": 14.81,
          "upper": 43.65,
          "lower": 32.38,
          "atm_iv": 44.6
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
          "vol": 1118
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
            "net_gex": 6161202,
            "call_oi": 83849,
            "put_oi": 37489
          },
          {
            "strike": 43.5,
            "net_gex": 4495805,
            "call_oi": 64637,
            "put_oi": 2132
          },
          {
            "strike": 36.5,
            "net_gex": -3348597,
            "call_oi": 466,
            "put_oi": 26957
          },
          {
            "strike": 43.0,
            "net_gex": 2204054,
            "call_oi": 34181,
            "put_oi": 3433
          },
          {
            "strike": 38.0,
            "net_gex": -1802208,
            "call_oi": 8104,
            "put_oi": 10226
          },
          {
            "strike": 35.0,
            "net_gex": -1418315,
            "call_oi": 25178,
            "put_oi": 42047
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
