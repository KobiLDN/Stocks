window.OPTIONS_DATA = {
  "generated": "2026-12-24T01:41:34Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 734.54,
      "price_change": 5.74,
      "price_change_pct": 0.79,
      "iv30": 12.07,
      "iv30_change": 0.0,
      "as_of": "2026-12-24 01:04:41",
      "contracts": 13544,
      "total_call_oi": 6560128,
      "total_put_oi": 8937411,
      "total_call_vol": 2028150,
      "total_put_vol": 1643329,
      "put_call_oi_ratio": 1.36,
      "put_call_vol_ratio": 0.81,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-29",
          "dte": 5,
          "atm_strike": 735.0,
          "straddle": 6.26,
          "expected_move": 5.32,
          "expected_move_pct": 0.72,
          "upper": 739.86,
          "lower": 729.22,
          "atm_iv": 8.3
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 29,
          "atm_strike": 735.0,
          "straddle": 21.25,
          "expected_move": 18.06,
          "expected_move_pct": 2.46,
          "upper": 752.6,
          "lower": 716.48,
          "atm_iv": 12.4
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 85,
          "atm_strike": 735.0,
          "straddle": 43.3,
          "expected_move": 36.81,
          "expected_move_pct": 5.01,
          "upper": 771.35,
          "lower": 697.73,
          "atm_iv": 14.9
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 750.0,
          "oi": 303571,
          "vol": 55999
        },
        "put_wall": {
          "strike": 700.0,
          "oi": 135996,
          "vol": 32642
        },
        "max_pain": 723.0,
        "top_call_oi": [
          {
            "strike": 750.0,
            "oi": 303571
          },
          {
            "strike": 755.0,
            "oi": 184714
          },
          {
            "strike": 775.0,
            "oi": 176192
          },
          {
            "strike": 765.0,
            "oi": 144925
          },
          {
            "strike": 745.0,
            "oi": 116464
          }
        ],
        "top_put_oi": [
          {
            "strike": 700.0,
            "oi": 135996
          },
          {
            "strike": 650.0,
            "oi": 130908
          },
          {
            "strike": 660.0,
            "oi": 117405
          },
          {
            "strike": 550.0,
            "oi": 110785
          },
          {
            "strike": 685.0,
            "oi": 109499
          }
        ],
        "gamma_walls": [
          {
            "strike": 750.0,
            "net_gex": 2308063932,
            "call_oi": 303571,
            "put_oi": 27354
          },
          {
            "strike": 735.0,
            "net_gex": 1218096801,
            "call_oi": 96199,
            "put_oi": 47455
          },
          {
            "strike": 740.0,
            "net_gex": 1212735735,
            "call_oi": 93974,
            "put_oi": 27959
          },
          {
            "strike": 755.0,
            "net_gex": 1002377985,
            "call_oi": 184714,
            "put_oi": 8380
          },
          {
            "strike": 745.0,
            "net_gex": 956092341,
            "call_oi": 116464,
            "put_oi": 34745
          },
          {
            "strike": 734.0,
            "net_gex": 903232616,
            "call_oi": 29529,
            "put_oi": 3013
          }
        ]
      },
      "flagged_count": 14,
      "flagged_call_premium": 3258762,
      "flagged_put_premium": 223050859,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 785.0,
          "volume": 20226,
          "open_interest": 3016,
          "ratio": 6.7,
          "price": 51.91,
          "premium": 104993166,
          "iv": 0.1779,
          "dte": 22
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 790.0,
          "volume": 7484,
          "open_interest": 1276,
          "ratio": 5.9,
          "price": 55.64,
          "premium": 41640976,
          "iv": 0.1909,
          "dte": 22
        },
        {
          "expiry": "2027-09-30",
          "type": "put",
          "strike": 810.0,
          "volume": 2859,
          "open_interest": 98,
          "ratio": 29.2,
          "price": 77.28,
          "premium": 22094352,
          "iv": 0.1351,
          "dte": 280
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 770.0,
          "volume": 4717,
          "open_interest": 657,
          "ratio": 7.2,
          "price": 37.15,
          "premium": 17523655,
          "iv": 0.137,
          "dte": 22
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 765.0,
          "volume": 3015,
          "open_interest": 808,
          "ratio": 3.7,
          "price": 31.76,
          "premium": 9575640,
          "iv": 0.1226,
          "dte": 22
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 775.0,
          "volume": 1436,
          "open_interest": 217,
          "ratio": 6.6,
          "price": 41.76,
          "premium": 5996736,
          "iv": 0.151,
          "dte": 22
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 698.0,
          "volume": 26367,
          "open_interest": 1538,
          "ratio": 17.1,
          "price": 1.83,
          "premium": 4825161,
          "iv": 0.1807,
          "dte": 22
        },
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 780.0,
          "volume": 883,
          "open_interest": 221,
          "ratio": 4.0,
          "price": 46.0,
          "premium": 4061800,
          "iv": 0.1414,
          "dte": 36
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 780.0,
          "volume": 845,
          "open_interest": 140,
          "ratio": 6.0,
          "price": 46.77,
          "premium": 3952065,
          "iv": 0.1646,
          "dte": 22
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 731.0,
          "volume": 5429,
          "open_interest": 684,
          "ratio": 7.9,
          "price": 6.76,
          "premium": 3670004,
          "iv": 0.1274,
          "dte": 22
        }
      ]
    },
    "QQQ": {
      "price": 676.31,
      "price_change": 8.07,
      "price_change_pct": 1.21,
      "iv30": 17.65,
      "iv30_change": 0.0,
      "as_of": "2026-12-24 01:04:52",
      "contracts": 11234,
      "total_call_oi": 5492855,
      "total_put_oi": 6645836,
      "total_call_vol": 1122991,
      "total_put_vol": 1127573,
      "put_call_oi_ratio": 1.21,
      "put_call_vol_ratio": 1.0,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-29",
          "dte": 5,
          "atm_strike": 676.0,
          "straddle": 9.09,
          "expected_move": 7.73,
          "expected_move_pct": 1.14,
          "upper": 684.04,
          "lower": 668.58,
          "atm_iv": 12.8
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 29,
          "atm_strike": 676.0,
          "straddle": 28.4,
          "expected_move": 24.14,
          "expected_move_pct": 3.57,
          "upper": 700.45,
          "lower": 652.17,
          "atm_iv": 18.1
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 85,
          "atm_strike": 675.0,
          "straddle": 56.85,
          "expected_move": 48.32,
          "expected_move_pct": 7.15,
          "upper": 724.63,
          "lower": 627.99,
          "atm_iv": 21.4
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 700.0,
          "oi": 135586,
          "vol": 43049
        },
        "put_wall": {
          "strike": 600.0,
          "oi": 148144,
          "vol": 15541
        },
        "max_pain": 665.0,
        "top_call_oi": [
          {
            "strike": 700.0,
            "oi": 135586
          },
          {
            "strike": 680.0,
            "oi": 122305
          },
          {
            "strike": 670.0,
            "oi": 84701
          },
          {
            "strike": 690.0,
            "oi": 72115
          },
          {
            "strike": 715.0,
            "oi": 69277
          }
        ],
        "top_put_oi": [
          {
            "strike": 600.0,
            "oi": 148144
          },
          {
            "strike": 630.0,
            "oi": 137348
          },
          {
            "strike": 625.0,
            "oi": 115814
          },
          {
            "strike": 620.0,
            "oi": 110637
          },
          {
            "strike": 550.0,
            "oi": 108263
          }
        ],
        "gamma_walls": [
          {
            "strike": 680.0,
            "net_gex": 826657372,
            "call_oi": 122305,
            "put_oi": 52207
          },
          {
            "strike": 685.0,
            "net_gex": 545245606,
            "call_oi": 67236,
            "put_oi": 8478
          },
          {
            "strike": 700.0,
            "net_gex": 385417904,
            "call_oi": 135586,
            "put_oi": 38136
          },
          {
            "strike": 670.0,
            "net_gex": 383399602,
            "call_oi": 84701,
            "put_oi": 42466
          },
          {
            "strike": 690.0,
            "net_gex": 325072335,
            "call_oi": 72115,
            "put_oi": 18889
          },
          {
            "strike": 681.0,
            "net_gex": 299346233,
            "call_oi": 15074,
            "put_oi": 1356
          }
        ]
      },
      "flagged_count": 24,
      "flagged_call_premium": 76464311,
      "flagged_put_premium": 459617320,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 730.0,
          "volume": 30948,
          "open_interest": 5293,
          "ratio": 5.8,
          "price": 52.64,
          "premium": 162910272,
          "iv": 0.0,
          "dte": 22
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 725.0,
          "volume": 29058,
          "open_interest": 5587,
          "ratio": 5.2,
          "price": 47.64,
          "premium": 138432312,
          "iv": 0.0,
          "dte": 22
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 740.0,
          "volume": 8575,
          "open_interest": 1608,
          "ratio": 5.3,
          "price": 62.5,
          "premium": 53593750,
          "iv": 0.0,
          "dte": 22
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 672.0,
          "volume": 20286,
          "open_interest": 161,
          "ratio": 126.0,
          "price": 16.74,
          "premium": 33958764,
          "iv": 0.1864,
          "dte": 22
        },
        {
          "expiry": "2028-03-17",
          "type": "put",
          "strike": 660.0,
          "volume": 5000,
          "open_interest": 469,
          "ratio": 10.7,
          "price": 50.7,
          "premium": 25350000,
          "iv": 0.2476,
          "dte": 449
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 750.0,
          "volume": 3334,
          "open_interest": 583,
          "ratio": 5.7,
          "price": 74.7,
          "premium": 24904980,
          "iv": 0.2633,
          "dte": 22
        },
        {
          "expiry": "2028-03-17",
          "type": "call",
          "strike": 760.0,
          "volume": 4384,
          "open_interest": 116,
          "ratio": 37.8,
          "price": 48.27,
          "premium": 21161568,
          "iv": 0.2178,
          "dte": 449
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 755.0,
          "volume": 1354,
          "open_interest": 226,
          "ratio": 6.0,
          "price": 79.7,
          "premium": 10791380,
          "iv": 0.275,
          "dte": 22
        },
        {
          "expiry": "2027-04-16",
          "type": "put",
          "strike": 825.0,
          "volume": 646,
          "open_interest": 0,
          "ratio": null,
          "price": 156.51,
          "premium": 10110546,
          "iv": 0.0,
          "dte": 113
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 672.0,
          "volume": 7786,
          "open_interest": 423,
          "ratio": 18.4,
          "price": 9.3,
          "premium": 7240980,
          "iv": 0.1854,
          "dte": 22
        }
      ]
    },
    "IWM": {
      "price": 267.07,
      "price_change": 1.19,
      "price_change_pct": 0.45,
      "iv30": 14.63,
      "iv30_change": 0.0,
      "as_of": "2026-12-24 01:04:53",
      "contracts": 5930,
      "total_call_oi": 2461070,
      "total_put_oi": 5293027,
      "total_call_vol": 184579,
      "total_put_vol": 443546,
      "put_call_oi_ratio": 2.15,
      "put_call_vol_ratio": 2.4,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-29",
          "dte": 5,
          "atm_strike": 267.0,
          "straddle": 2.76,
          "expected_move": 2.35,
          "expected_move_pct": 0.88,
          "upper": 269.42,
          "lower": 264.72,
          "atm_iv": 10.1
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 29,
          "atm_strike": 267.0,
          "straddle": 9.13,
          "expected_move": 7.76,
          "expected_move_pct": 2.91,
          "upper": 274.83,
          "lower": 259.31,
          "atm_iv": 14.8
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 85,
          "atm_strike": 265.0,
          "straddle": 18.91,
          "expected_move": 16.08,
          "expected_move_pct": 6.02,
          "upper": 283.15,
          "lower": 250.99,
          "atm_iv": 17.9
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 280.0,
          "oi": 75697,
          "vol": 1607
        },
        "put_wall": {
          "strike": 250.0,
          "oi": 196447,
          "vol": 24403
        },
        "max_pain": 267.0,
        "top_call_oi": [
          {
            "strike": 280.0,
            "oi": 75697
          },
          {
            "strike": 290.0,
            "oi": 69541
          },
          {
            "strike": 295.0,
            "oi": 67086
          },
          {
            "strike": 300.0,
            "oi": 53471
          },
          {
            "strike": 285.0,
            "oi": 52756
          }
        ],
        "top_put_oi": [
          {
            "strike": 250.0,
            "oi": 196447
          },
          {
            "strike": 255.0,
            "oi": 159559
          },
          {
            "strike": 260.0,
            "oi": 146979
          },
          {
            "strike": 240.0,
            "oi": 103372
          },
          {
            "strike": 245.0,
            "oi": 83019
          }
        ],
        "gamma_walls": [
          {
            "strike": 260.0,
            "net_gex": -239709371,
            "call_oi": 18456,
            "put_oi": 146979
          },
          {
            "strike": 255.0,
            "net_gex": -182574739,
            "call_oi": 6521,
            "put_oi": 159559
          },
          {
            "strike": 250.0,
            "net_gex": -133640025,
            "call_oi": 7052,
            "put_oi": 196447
          },
          {
            "strike": 265.0,
            "net_gex": -124834034,
            "call_oi": 39544,
            "put_oi": 73357
          },
          {
            "strike": 262.0,
            "net_gex": -120480214,
            "call_oi": 7905,
            "put_oi": 55407
          },
          {
            "strike": 253.0,
            "net_gex": -75675675,
            "call_oi": 580,
            "put_oi": 75860
          }
        ]
      },
      "flagged_count": 8,
      "flagged_call_premium": 22337346,
      "flagged_put_premium": 65520927,
      "ok": true,
      "slug": "russell",
      "name": "Russell 2000 ETF",
      "min_premium": 500000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 285.0,
          "volume": 19706,
          "open_interest": 2300,
          "ratio": 8.6,
          "price": 18.33,
          "premium": 36121098,
          "iv": 0.1752,
          "dte": 22
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 295.0,
          "volume": 8569,
          "open_interest": 686,
          "ratio": 12.5,
          "price": 28.5,
          "premium": 24421650,
          "iv": 0.2456,
          "dte": 22
        },
        {
          "expiry": "2028-12-15",
          "type": "call",
          "strike": 285.0,
          "volume": 6550,
          "open_interest": 301,
          "ratio": 21.8,
          "price": 31.87,
          "premium": 20874850,
          "iv": 0.2086,
          "dte": 722
        },
        {
          "expiry": "2027-02-19",
          "type": "put",
          "strike": 300.0,
          "volume": 605,
          "open_interest": 70,
          "ratio": 8.6,
          "price": 34.07,
          "premium": 2061235,
          "iv": 0.2062,
          "dte": 57
        },
        {
          "expiry": "2028-12-15",
          "type": "put",
          "strike": 165.0,
          "volume": 4000,
          "open_interest": 923,
          "ratio": 4.3,
          "price": 3.8,
          "premium": 1520000,
          "iv": 0.3043,
          "dte": 722
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 262.5,
          "volume": 9701,
          "open_interest": 420,
          "ratio": 23.1,
          "price": 1.44,
          "premium": 1396944,
          "iv": 0.1524,
          "dte": 15
        },
        {
          "expiry": "2029-01-19",
          "type": "call",
          "strike": 390.0,
          "volume": 1656,
          "open_interest": 6,
          "ratio": 276.0,
          "price": 4.85,
          "premium": 803160,
          "iv": 0.182,
          "dte": 757
        },
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 259.0,
          "volume": 584,
          "open_interest": 56,
          "ratio": 10.4,
          "price": 11.29,
          "premium": 659336,
          "iv": 0.1776,
          "dte": 36
        }
      ]
    },
    "GLD": {
      "price": 330.8401,
      "price_change": 1.63,
      "price_change_pct": 0.49,
      "iv30": 24.15,
      "iv30_change": 0.0,
      "as_of": "2026-12-24 01:04:44",
      "contracts": 7268,
      "total_call_oi": 3011137,
      "total_put_oi": 1360715,
      "total_call_vol": 142650,
      "total_put_vol": 150000,
      "put_call_oi_ratio": 0.45,
      "put_call_vol_ratio": 1.05,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-29",
          "dte": 5,
          "atm_strike": 331.0,
          "straddle": 6.96,
          "expected_move": 5.92,
          "expected_move_pct": 1.79,
          "upper": 336.76,
          "lower": 324.92,
          "atm_iv": 20.4
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 29,
          "atm_strike": 331.0,
          "straddle": 18.48,
          "expected_move": 15.7,
          "expected_move_pct": 4.75,
          "upper": 346.54,
          "lower": 315.14,
          "atm_iv": 24.2
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 85,
          "atm_strike": 330.0,
          "straddle": 31.75,
          "expected_move": 26.99,
          "expected_move_pct": 8.16,
          "upper": 357.83,
          "lower": 303.85,
          "atm_iv": 24.5
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 490.0,
          "oi": 81329,
          "vol": 110
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 79710,
          "vol": 3346
        },
        "max_pain": 345.0,
        "top_call_oi": [
          {
            "strike": 490.0,
            "oi": 81329
          },
          {
            "strike": 450.0,
            "oi": 80485
          },
          {
            "strike": 495.0,
            "oi": 79080
          },
          {
            "strike": 350.0,
            "oi": 57128
          },
          {
            "strike": 485.0,
            "oi": 52670
          }
        ],
        "top_put_oi": [
          {
            "strike": 330.0,
            "oi": 79710
          },
          {
            "strike": 335.0,
            "oi": 78150
          },
          {
            "strike": 350.0,
            "oi": 51334
          },
          {
            "strike": 320.0,
            "oi": 38815
          },
          {
            "strike": 280.0,
            "oi": 38009
          }
        ],
        "gamma_walls": [
          {
            "strike": 330.0,
            "net_gex": -174400431,
            "call_oi": 6620,
            "put_oi": 79710
          },
          {
            "strike": 335.0,
            "net_gex": -150343662,
            "call_oi": 6639,
            "put_oi": 78150
          },
          {
            "strike": 320.0,
            "net_gex": -56626852,
            "call_oi": 6100,
            "put_oi": 38815
          },
          {
            "strike": 340.0,
            "net_gex": 52756627,
            "call_oi": 29586,
            "put_oi": 11172
          },
          {
            "strike": 355.0,
            "net_gex": -25137179,
            "call_oi": 21299,
            "put_oi": 37055
          },
          {
            "strike": 353.0,
            "net_gex": 21061222,
            "call_oi": 17248,
            "put_oi": 632
          }
        ]
      },
      "flagged_count": 16,
      "flagged_call_premium": 993450,
      "flagged_put_premium": 576156003,
      "ok": true,
      "slug": "xauusd",
      "name": "Gold ETF",
      "min_premium": 250000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 425.0,
          "volume": 22291,
          "open_interest": 2686,
          "ratio": 8.3,
          "price": 95.3,
          "premium": 212433230,
          "iv": 0.5494,
          "dte": 22
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 400.0,
          "volume": 17983,
          "open_interest": 2684,
          "ratio": 6.7,
          "price": 69.54,
          "premium": 125053782,
          "iv": 0.0,
          "dte": 22
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 380.0,
          "volume": 10732,
          "open_interest": 1371,
          "ratio": 7.8,
          "price": 49.2,
          "premium": 52801440,
          "iv": 0.306,
          "dte": 22
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 475.0,
          "volume": 2085,
          "open_interest": 250,
          "ratio": 8.3,
          "price": 144.2,
          "premium": 30065700,
          "iv": 0.7517,
          "dte": 22
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 395.0,
          "volume": 4468,
          "open_interest": 512,
          "ratio": 8.7,
          "price": 65.3,
          "premium": 29176040,
          "iv": 0.3658,
          "dte": 22
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 390.0,
          "volume": 3381,
          "open_interest": 394,
          "ratio": 8.6,
          "price": 60.1,
          "premium": 20319810,
          "iv": 0.374,
          "dte": 22
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 405.0,
          "volume": 2326,
          "open_interest": 261,
          "ratio": 8.9,
          "price": 74.82,
          "premium": 17403132,
          "iv": 0.4606,
          "dte": 22
        },
        {
          "expiry": "2027-03-19",
          "type": "put",
          "strike": 430.0,
          "volume": 1650,
          "open_interest": 300,
          "ratio": 5.5,
          "price": 100.5,
          "premium": 16582500,
          "iv": 0.3689,
          "dte": 85
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 420.0,
          "volume": 1665,
          "open_interest": 190,
          "ratio": 8.8,
          "price": 89.2,
          "premium": 14851800,
          "iv": 0.519,
          "dte": 22
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 375.0,
          "volume": 3287,
          "open_interest": 1013,
          "ratio": 3.2,
          "price": 44.42,
          "premium": 14600854,
          "iv": 0.0,
          "dte": 22
        }
      ]
    },
    "USO": {
      "price": 137.1999,
      "price_change": -5.12,
      "price_change_pct": -3.59,
      "iv30": 34.02,
      "iv30_change": -1.64,
      "as_of": "2026-12-24 01:04:51",
      "contracts": 5540,
      "total_call_oi": 550818,
      "total_put_oi": 683806,
      "total_call_vol": 31634,
      "total_put_vol": 27041,
      "put_call_oi_ratio": 1.24,
      "put_call_vol_ratio": 0.85,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-30",
          "dte": 6,
          "atm_strike": 137.0,
          "straddle": 4.38,
          "expected_move": 3.73,
          "expected_move_pct": 2.72,
          "upper": 140.93,
          "lower": 133.47,
          "atm_iv": 28.8
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 29,
          "atm_strike": 137.0,
          "straddle": 10.67,
          "expected_move": 9.07,
          "expected_move_pct": 6.61,
          "upper": 146.27,
          "lower": 128.13,
          "atm_iv": 34.0
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 85,
          "atm_strike": 137.0,
          "straddle": 20.15,
          "expected_move": 17.13,
          "expected_move_pct": 12.48,
          "upper": 154.33,
          "lower": 120.07,
          "atm_iv": 38.1
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 144.0,
          "oi": 19876,
          "vol": 695
        },
        "put_wall": {
          "strike": 120.0,
          "oi": 16581,
          "vol": 703
        },
        "max_pain": 130.0,
        "top_call_oi": [
          {
            "strike": 144.0,
            "oi": 19876
          },
          {
            "strike": 200.0,
            "oi": 18292
          },
          {
            "strike": 150.0,
            "oi": 17117
          },
          {
            "strike": 160.0,
            "oi": 14725
          },
          {
            "strike": 145.0,
            "oi": 12067
          }
        ],
        "top_put_oi": [
          {
            "strike": 120.0,
            "oi": 16581
          },
          {
            "strike": 100.0,
            "oi": 16128
          },
          {
            "strike": 80.0,
            "oi": 15397
          },
          {
            "strike": 115.0,
            "oi": 12645
          },
          {
            "strike": 125.0,
            "oi": 12643
          }
        ],
        "gamma_walls": [
          {
            "strike": 138.0,
            "net_gex": 14167935,
            "call_oi": 5471,
            "put_oi": 1008
          },
          {
            "strike": 144.0,
            "net_gex": 11184428,
            "call_oi": 19876,
            "put_oi": 341
          },
          {
            "strike": 150.0,
            "net_gex": 5364604,
            "call_oi": 17117,
            "put_oi": 1730
          },
          {
            "strike": 145.0,
            "net_gex": 5097025,
            "call_oi": 12067,
            "put_oi": 1901
          },
          {
            "strike": 139.0,
            "net_gex": 2899970,
            "call_oi": 2215,
            "put_oi": 658
          },
          {
            "strike": 135.0,
            "net_gex": 2898423,
            "call_oi": 4503,
            "put_oi": 2754
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 0,
      "flagged_put_premium": 1951510,
      "ok": true,
      "slug": "oil",
      "name": "WTI Crude Oil ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2028-01-21",
          "type": "put",
          "strike": 131.0,
          "volume": 1130,
          "open_interest": 80,
          "ratio": 14.1,
          "price": 17.27,
          "premium": 1951510,
          "iv": 0.4067,
          "dte": 393
        }
      ]
    },
    "SLV": {
      "price": 37.7861,
      "price_change": 0.44,
      "price_change_pct": 1.18,
      "iv30": 44.18,
      "iv30_change": -0.79,
      "as_of": "2026-12-24 01:04:45",
      "contracts": 4740,
      "total_call_oi": 4034515,
      "total_put_oi": 1409621,
      "total_call_vol": 141139,
      "total_put_vol": 186751,
      "put_call_oi_ratio": 0.35,
      "put_call_vol_ratio": 1.32,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-28",
          "dte": 4,
          "atm_strike": 38.0,
          "straddle": 1.19,
          "expected_move": 1.02,
          "expected_move_pct": 2.69,
          "upper": 38.8,
          "lower": 36.77,
          "atm_iv": 33.6
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 29,
          "atm_strike": 38.0,
          "straddle": 3.85,
          "expected_move": 3.28,
          "expected_move_pct": 8.67,
          "upper": 41.06,
          "lower": 34.51,
          "atm_iv": 44.4
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 85,
          "atm_strike": 38.0,
          "straddle": 6.47,
          "expected_move": 5.5,
          "expected_move_pct": 14.57,
          "upper": 43.29,
          "lower": 32.28,
          "atm_iv": 44.2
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
          "oi": 41321,
          "vol": 2187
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
            "oi": 83850
          },
          {
            "strike": 40.0,
            "oi": 83154
          },
          {
            "strike": 55.0,
            "oi": 71997
          }
        ],
        "top_put_oi": [
          {
            "strike": 35.0,
            "oi": 41321
          },
          {
            "strike": 45.0,
            "oi": 37675
          },
          {
            "strike": 30.0,
            "oi": 37599
          },
          {
            "strike": 40.0,
            "oi": 37087
          },
          {
            "strike": 50.0,
            "oi": 30630
          }
        ],
        "gamma_walls": [
          {
            "strike": 40.0,
            "net_gex": 5689659,
            "call_oi": 83154,
            "put_oi": 37087
          },
          {
            "strike": 43.5,
            "net_gex": 4287278,
            "call_oi": 64362,
            "put_oi": 2097
          },
          {
            "strike": 36.5,
            "net_gex": -3421391,
            "call_oi": 400,
            "put_oi": 26729
          },
          {
            "strike": 37.0,
            "net_gex": -2796843,
            "call_oi": 12792,
            "put_oi": 19322
          },
          {
            "strike": 43.0,
            "net_gex": 2674158,
            "call_oi": 43463,
            "put_oi": 3312
          },
          {
            "strike": 42.0,
            "net_gex": 1535994,
            "call_oi": 30668,
            "put_oi": 8667
          }
        ]
      },
      "flagged_count": 18,
      "flagged_call_premium": 0,
      "flagged_put_premium": 214043577,
      "ok": true,
      "slug": "xagusd",
      "name": "Silver ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 95.0,
          "volume": 13018,
          "open_interest": 4009,
          "ratio": 3.2,
          "price": 57.65,
          "premium": 75048770,
          "iv": 0.0,
          "dte": 22
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 70.0,
          "volume": 8071,
          "open_interest": 2306,
          "ratio": 3.5,
          "price": 32.2,
          "premium": 25988620,
          "iv": 1.1755,
          "dte": 22
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 90.0,
          "volume": 3717,
          "open_interest": 1062,
          "ratio": 3.5,
          "price": 52.75,
          "premium": 19607175,
          "iv": 1.643,
          "dte": 22
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 53.0,
          "volume": 12350,
          "open_interest": 3527,
          "ratio": 3.5,
          "price": 15.2,
          "premium": 18772000,
          "iv": 0.8446,
          "dte": 22
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 52.5,
          "volume": 10793,
          "open_interest": 3194,
          "ratio": 3.4,
          "price": 14.8,
          "premium": 15973640,
          "iv": 0.0,
          "dte": 22
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 100.0,
          "volume": 1872,
          "open_interest": 538,
          "ratio": 3.5,
          "price": 62.75,
          "premium": 11746800,
          "iv": 1.8628,
          "dte": 22
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 65.0,
          "volume": 3966,
          "open_interest": 1133,
          "ratio": 3.5,
          "price": 27.7,
          "premium": 10985820,
          "iv": 1.0987,
          "dte": 22
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 60.0,
          "volume": 2035,
          "open_interest": 582,
          "ratio": 3.5,
          "price": 22.05,
          "premium": 4487175,
          "iv": 0.6197,
          "dte": 22
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 67.0,
          "volume": 1435,
          "open_interest": 410,
          "ratio": 3.5,
          "price": 29.8,
          "premium": 4276300,
          "iv": 1.1504,
          "dte": 22
        },
        {
          "expiry": "2027-03-31",
          "type": "put",
          "strike": 64.0,
          "volume": 1428,
          "open_interest": 408,
          "ratio": 3.5,
          "price": 28.35,
          "premium": 4048380,
          "iv": 0.0,
          "dte": 97
        }
      ]
    }
  }
};
