window.OPTIONS_DATA = {
  "generated": "2026-12-17T01:53:23Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 697.2,
      "price_change": 7.58,
      "price_change_pct": 1.1,
      "iv30": 19.96,
      "iv30_change": 0.0,
      "as_of": "2026-12-17 01:04:44",
      "contracts": 13958,
      "total_call_oi": 7058729,
      "total_put_oi": 10102929,
      "total_call_vol": 2114882,
      "total_put_vol": 1909592,
      "put_call_oi_ratio": 1.43,
      "put_call_vol_ratio": 0.9,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-22",
          "dte": 5,
          "atm_strike": 697.0,
          "straddle": 14.95,
          "expected_move": 12.7,
          "expected_move_pct": 1.82,
          "upper": 709.9,
          "lower": 684.5,
          "atm_iv": 20.8
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 29,
          "atm_strike": 697.0,
          "straddle": 32.1,
          "expected_move": 27.29,
          "expected_move_pct": 3.91,
          "upper": 724.49,
          "lower": 669.92,
          "atm_iv": 20.0
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 71,
          "atm_strike": 697.0,
          "straddle": 49.37,
          "expected_move": 41.96,
          "expected_move_pct": 6.02,
          "upper": 739.16,
          "lower": 655.24,
          "atm_iv": 19.8
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 750.0,
          "oi": 183969,
          "vol": 78469
        },
        "put_wall": {
          "strike": 700.0,
          "oi": 188822,
          "vol": 31803
        },
        "max_pain": 720.0,
        "top_call_oi": [
          {
            "strike": 750.0,
            "oi": 183969
          },
          {
            "strike": 775.0,
            "oi": 183493
          },
          {
            "strike": 800.0,
            "oi": 139956
          },
          {
            "strike": 780.0,
            "oi": 92457
          },
          {
            "strike": 785.0,
            "oi": 90842
          }
        ],
        "top_put_oi": [
          {
            "strike": 700.0,
            "oi": 188822
          },
          {
            "strike": 650.0,
            "oi": 164314
          },
          {
            "strike": 660.0,
            "oi": 156012
          },
          {
            "strike": 600.0,
            "oi": 138924
          },
          {
            "strike": 680.0,
            "oi": 134049
          }
        ],
        "gamma_walls": [
          {
            "strike": 700.0,
            "net_gex": -1120740068,
            "call_oi": 56072,
            "put_oi": 188822
          },
          {
            "strike": 695.0,
            "net_gex": -812864279,
            "call_oi": 19972,
            "put_oi": 116036
          },
          {
            "strike": 685.0,
            "net_gex": -757636194,
            "call_oi": 8927,
            "put_oi": 109744
          },
          {
            "strike": 680.0,
            "net_gex": -739391519,
            "call_oi": 17276,
            "put_oi": 134049
          },
          {
            "strike": 690.0,
            "net_gex": -641161090,
            "call_oi": 23348,
            "put_oi": 103163
          },
          {
            "strike": 670.0,
            "net_gex": -450216307,
            "call_oi": 9557,
            "put_oi": 124245
          }
        ]
      },
      "flagged_count": 39,
      "flagged_call_premium": 69414790,
      "flagged_put_premium": 171978914,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2029-01-19",
          "type": "put",
          "strike": 680.0,
          "volume": 6466,
          "open_interest": 165,
          "ratio": 39.2,
          "price": 55.29,
          "premium": 35750514,
          "iv": 0.214,
          "dte": 764
        },
        {
          "expiry": "2029-01-19",
          "type": "put",
          "strike": 760.0,
          "volume": 2485,
          "open_interest": 153,
          "ratio": 16.2,
          "price": 89.4,
          "premium": 22215900,
          "iv": 0.1935,
          "dte": 764
        },
        {
          "expiry": "2029-01-19",
          "type": "put",
          "strike": 710.0,
          "volume": 3131,
          "open_interest": 45,
          "ratio": 69.6,
          "price": 66.16,
          "premium": 20714696,
          "iv": 0.2069,
          "dte": 764
        },
        {
          "expiry": "2029-01-19",
          "type": "put",
          "strike": 725.0,
          "volume": 2680,
          "open_interest": 289,
          "ratio": 9.3,
          "price": 74.3,
          "premium": 19912400,
          "iv": 0.2017,
          "dte": 764
        },
        {
          "expiry": "2029-01-19",
          "type": "put",
          "strike": 745.0,
          "volume": 2174,
          "open_interest": 33,
          "ratio": 65.9,
          "price": 81.42,
          "premium": 17700708,
          "iv": 0.1964,
          "dte": 764
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 646.0,
          "volume": 2368,
          "open_interest": 26,
          "ratio": 91.1,
          "price": 50.09,
          "premium": 11861312,
          "iv": 0.2812,
          "dte": 14
        },
        {
          "expiry": "2027-02-19",
          "type": "put",
          "strike": 630.0,
          "volume": 13130,
          "open_interest": 4285,
          "ratio": 3.1,
          "price": 6.71,
          "premium": 8810230,
          "iv": 0.2615,
          "dte": 64
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 644.0,
          "volume": 1605,
          "open_interest": 235,
          "ratio": 6.8,
          "price": 52.29,
          "premium": 8392545,
          "iv": 0.2856,
          "dte": 14
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 643.0,
          "volume": 1523,
          "open_interest": 234,
          "ratio": 6.5,
          "price": 53.45,
          "premium": 8140435,
          "iv": 0.2879,
          "dte": 14
        },
        {
          "expiry": "2029-01-19",
          "type": "put",
          "strike": 750.0,
          "volume": 776,
          "open_interest": 111,
          "ratio": 7.0,
          "price": 84.18,
          "premium": 6532368,
          "iv": 0.1954,
          "dte": 764
        }
      ]
    },
    "QQQ": {
      "price": 640.28,
      "price_change": 12.41,
      "price_change_pct": 1.98,
      "iv30": 27.33,
      "iv30_change": 0.0,
      "as_of": "2026-12-17 01:04:47",
      "contracts": 12034,
      "total_call_oi": 7111145,
      "total_put_oi": 7614838,
      "total_call_vol": 1194086,
      "total_put_vol": 1409871,
      "put_call_oi_ratio": 1.07,
      "put_call_vol_ratio": 1.18,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-22",
          "dte": 5,
          "atm_strike": 640.0,
          "straddle": 19.2,
          "expected_move": 16.32,
          "expected_move_pct": 2.55,
          "upper": 656.6,
          "lower": 623.96,
          "atm_iv": 29.0
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 29,
          "atm_strike": 640.0,
          "straddle": 40.19,
          "expected_move": 34.16,
          "expected_move_pct": 5.33,
          "upper": 674.44,
          "lower": 606.12,
          "atm_iv": 27.4
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 71,
          "atm_strike": 640.0,
          "straddle": 61.69,
          "expected_move": 52.43,
          "expected_move_pct": 8.19,
          "upper": 692.71,
          "lower": 587.85,
          "atm_iv": 27.1
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 680.0,
          "oi": 208140,
          "vol": 52440
        },
        "put_wall": {
          "strike": 550.0,
          "oi": 202350,
          "vol": 12800
        },
        "max_pain": 655.0,
        "top_call_oi": [
          {
            "strike": 680.0,
            "oi": 208140
          },
          {
            "strike": 700.0,
            "oi": 206738
          },
          {
            "strike": 715.0,
            "oi": 140616
          },
          {
            "strike": 800.0,
            "oi": 138595
          },
          {
            "strike": 720.0,
            "oi": 133818
          }
        ],
        "top_put_oi": [
          {
            "strike": 550.0,
            "oi": 202350
          },
          {
            "strike": 600.0,
            "oi": 164959
          },
          {
            "strike": 630.0,
            "oi": 148902
          },
          {
            "strike": 610.0,
            "oi": 142450
          },
          {
            "strike": 620.0,
            "oi": 141447
          }
        ],
        "gamma_walls": [
          {
            "strike": 630.0,
            "net_gex": -662260045,
            "call_oi": 25059,
            "put_oi": 148902
          },
          {
            "strike": 620.0,
            "net_gex": -483076664,
            "call_oi": 17290,
            "put_oi": 141447
          },
          {
            "strike": 640.0,
            "net_gex": -462977056,
            "call_oi": 55837,
            "put_oi": 123068
          },
          {
            "strike": 625.0,
            "net_gex": -460607987,
            "call_oi": 8128,
            "put_oi": 106295
          },
          {
            "strike": 635.0,
            "net_gex": -450586634,
            "call_oi": 17535,
            "put_oi": 85383
          },
          {
            "strike": 610.0,
            "net_gex": -333316905,
            "call_oi": 17576,
            "put_oi": 142450
          }
        ]
      },
      "flagged_count": 8,
      "flagged_call_premium": 167908183,
      "flagged_put_premium": 110848420,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-03-19",
          "type": "call",
          "strike": 650.0,
          "volume": 43576,
          "open_interest": 6915,
          "ratio": 6.3,
          "price": 32.05,
          "premium": 139661080,
          "iv": 0.2651,
          "dte": 92
        },
        {
          "expiry": "2027-05-21",
          "type": "put",
          "strike": 600.0,
          "volume": 40622,
          "open_interest": 2633,
          "ratio": 15.4,
          "price": 26.1,
          "premium": 106023420,
          "iv": 0.2936,
          "dte": 155
        },
        {
          "expiry": "2027-02-19",
          "type": "call",
          "strike": 695.0,
          "volume": 20683,
          "open_interest": 2595,
          "ratio": 8.0,
          "price": 8.08,
          "premium": 16711864,
          "iv": 0.2337,
          "dte": 64
        },
        {
          "expiry": "2028-03-17",
          "type": "call",
          "strike": 790.0,
          "volume": 2262,
          "open_interest": 91,
          "ratio": 24.9,
          "price": 28.56,
          "premium": 6460272,
          "iv": 0.2205,
          "dte": 456
        },
        {
          "expiry": "2029-01-19",
          "type": "put",
          "strike": 575.0,
          "volume": 1000,
          "open_interest": 50,
          "ratio": 20.0,
          "price": 48.25,
          "premium": 4825000,
          "iv": 0.2749,
          "dte": 764
        },
        {
          "expiry": "2026-12-29",
          "type": "call",
          "strike": 640.0,
          "volume": 2246,
          "open_interest": 161,
          "ratio": 14.0,
          "price": 11.77,
          "premium": 2643542,
          "iv": 0.2692,
          "dte": 12
        },
        {
          "expiry": "2028-03-17",
          "type": "call",
          "strike": 795.0,
          "volume": 573,
          "open_interest": 75,
          "ratio": 7.6,
          "price": 23.8,
          "premium": 1363740,
          "iv": 0.2197,
          "dte": 456
        },
        {
          "expiry": "2028-03-17",
          "type": "call",
          "strike": 855.0,
          "volume": 795,
          "open_interest": 103,
          "ratio": 7.7,
          "price": 13.43,
          "premium": 1067685,
          "iv": 0.2105,
          "dte": 456
        }
      ]
    },
    "IWM": {
      "price": 258.67,
      "price_change": 1.97,
      "price_change_pct": 0.77,
      "iv30": 21.31,
      "iv30_change": 0.0,
      "as_of": "2026-12-17 01:04:48",
      "contracts": 6142,
      "total_call_oi": 3216207,
      "total_put_oi": 7092216,
      "total_call_vol": 304440,
      "total_put_vol": 802248,
      "put_call_oi_ratio": 2.21,
      "put_call_vol_ratio": 2.64,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-22",
          "dte": 5,
          "atm_strike": 259.0,
          "straddle": 5.64,
          "expected_move": 4.8,
          "expected_move_pct": 1.85,
          "upper": 263.47,
          "lower": 253.87,
          "atm_iv": 21.2
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 29,
          "atm_strike": 259.0,
          "straddle": 12.81,
          "expected_move": 10.89,
          "expected_move_pct": 4.21,
          "upper": 269.56,
          "lower": 247.78,
          "atm_iv": 21.5
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 64,
          "atm_strike": 259.0,
          "straddle": 18.98,
          "expected_move": 16.13,
          "expected_move_pct": 6.24,
          "upper": 274.8,
          "lower": 242.54,
          "atm_iv": 21.6
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 300.0,
          "oi": 132664,
          "vol": 285
        },
        "put_wall": {
          "strike": 250.0,
          "oi": 265761,
          "vol": 44809
        },
        "max_pain": 270.0,
        "top_call_oi": [
          {
            "strike": 300.0,
            "oi": 132664
          },
          {
            "strike": 290.0,
            "oi": 127157
          },
          {
            "strike": 295.0,
            "oi": 116525
          },
          {
            "strike": 280.0,
            "oi": 110508
          },
          {
            "strike": 275.0,
            "oi": 97700
          }
        ],
        "top_put_oi": [
          {
            "strike": 250.0,
            "oi": 265761
          },
          {
            "strike": 260.0,
            "oi": 252907
          },
          {
            "strike": 255.0,
            "oi": 229840
          },
          {
            "strike": 240.0,
            "oi": 217614
          },
          {
            "strike": 265.0,
            "oi": 132068
          }
        ],
        "gamma_walls": [
          {
            "strike": 260.0,
            "net_gex": -774175853,
            "call_oi": 33621,
            "put_oi": 252907
          },
          {
            "strike": 255.0,
            "net_gex": -560328845,
            "call_oi": 9136,
            "put_oi": 229840
          },
          {
            "strike": 250.0,
            "net_gex": -365671192,
            "call_oi": 7415,
            "put_oi": 265761
          },
          {
            "strike": 256.0,
            "net_gex": -297526169,
            "call_oi": 2302,
            "put_oi": 73089
          },
          {
            "strike": 257.0,
            "net_gex": -286421069,
            "call_oi": 3641,
            "put_oi": 71323
          },
          {
            "strike": 258.0,
            "net_gex": -260685852,
            "call_oi": 3704,
            "put_oi": 58210
          }
        ]
      },
      "flagged_count": 11,
      "flagged_call_premium": 17570437,
      "flagged_put_premium": 13886252,
      "ok": true,
      "slug": "russell",
      "name": "Russell 2000 ETF",
      "min_premium": 500000,
      "flagged": [
        {
          "expiry": "2027-12-17",
          "type": "call",
          "strike": 90.0,
          "volume": 717,
          "open_interest": 66,
          "ratio": 10.9,
          "price": 169.21,
          "premium": 12132357,
          "iv": 0.5719,
          "dte": 365
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 247.0,
          "volume": 35313,
          "open_interest": 4632,
          "ratio": 7.6,
          "price": 2.54,
          "premium": 8969502,
          "iv": 0.2474,
          "dte": 29
        },
        {
          "expiry": "2026-12-31",
          "type": "put",
          "strike": 273.0,
          "volume": 1869,
          "open_interest": 486,
          "ratio": 3.8,
          "price": 14.36,
          "premium": 2683884,
          "iv": 0.1882,
          "dte": 14
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 257.0,
          "volume": 1615,
          "open_interest": 323,
          "ratio": 5.0,
          "price": 8.26,
          "premium": 1333990,
          "iv": 0.2207,
          "dte": 29
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 259.0,
          "volume": 1968,
          "open_interest": 397,
          "ratio": 5.0,
          "price": 6.73,
          "premium": 1324464,
          "iv": 0.2147,
          "dte": 29
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 261.0,
          "volume": 1886,
          "open_interest": 474,
          "ratio": 4.0,
          "price": 5.64,
          "premium": 1063704,
          "iv": 0.21,
          "dte": 29
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 260.0,
          "volume": 2626,
          "open_interest": 732,
          "ratio": 3.6,
          "price": 4.05,
          "premium": 1063530,
          "iv": 0.2083,
          "dte": 14
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 243.0,
          "volume": 4359,
          "open_interest": 1126,
          "ratio": 3.9,
          "price": 1.99,
          "premium": 867441,
          "iv": 0.2596,
          "dte": 29
        },
        {
          "expiry": "2027-05-21",
          "type": "put",
          "strike": 230.0,
          "volume": 1301,
          "open_interest": 215,
          "ratio": 6.1,
          "price": 5.25,
          "premium": 683025,
          "iv": 0.2658,
          "dte": 155
        },
        {
          "expiry": "2027-02-19",
          "type": "put",
          "strike": 259.0,
          "volume": 800,
          "open_interest": 199,
          "ratio": 4.0,
          "price": 8.53,
          "premium": 682400,
          "iv": 0.2162,
          "dte": 64
        }
      ]
    },
    "GLD": {
      "price": 335.1002,
      "price_change": -4.04,
      "price_change_pct": -1.19,
      "iv30": 26.67,
      "iv30_change": 0.0,
      "as_of": "2026-12-17 01:04:52",
      "contracts": 7812,
      "total_call_oi": 3658391,
      "total_put_oi": 1500383,
      "total_call_vol": 126044,
      "total_put_vol": 57247,
      "put_call_oi_ratio": 0.41,
      "put_call_vol_ratio": 0.45,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-22",
          "dte": 5,
          "atm_strike": 335.0,
          "straddle": 8.82,
          "expected_move": 7.5,
          "expected_move_pct": 2.24,
          "upper": 342.6,
          "lower": 327.6,
          "atm_iv": 25.7
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 29,
          "atm_strike": 335.0,
          "straddle": 20.68,
          "expected_move": 17.57,
          "expected_move_pct": 5.24,
          "upper": 352.67,
          "lower": 317.53,
          "atm_iv": 26.8
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 64,
          "atm_strike": 335.0,
          "straddle": 29.6,
          "expected_move": 25.16,
          "expected_move_pct": 7.51,
          "upper": 360.26,
          "lower": 309.94,
          "atm_iv": 26.1
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 450.0,
          "oi": 154036,
          "vol": 184
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 84384,
          "vol": 4382
        },
        "max_pain": 350.0,
        "top_call_oi": [
          {
            "strike": 450.0,
            "oi": 154036
          },
          {
            "strike": 490.0,
            "oi": 139075
          },
          {
            "strike": 485.0,
            "oi": 115653
          },
          {
            "strike": 495.0,
            "oi": 83471
          },
          {
            "strike": 400.0,
            "oi": 80647
          }
        ],
        "top_put_oi": [
          {
            "strike": 330.0,
            "oi": 84384
          },
          {
            "strike": 335.0,
            "oi": 82699
          },
          {
            "strike": 350.0,
            "oi": 61305
          },
          {
            "strike": 320.0,
            "oi": 44437
          },
          {
            "strike": 355.0,
            "oi": 40427
          }
        ],
        "gamma_walls": [
          {
            "strike": 335.0,
            "net_gex": -164433384,
            "call_oi": 4285,
            "put_oi": 82699
          },
          {
            "strike": 330.0,
            "net_gex": -142489085,
            "call_oi": 7840,
            "put_oi": 84384
          },
          {
            "strike": 320.0,
            "net_gex": -52554453,
            "call_oi": 6275,
            "put_oi": 44437
          },
          {
            "strike": 355.0,
            "net_gex": -41640319,
            "call_oi": 16314,
            "put_oi": 40427
          },
          {
            "strike": 353.0,
            "net_gex": 25980438,
            "call_oi": 21930,
            "put_oi": 961
          },
          {
            "strike": 370.0,
            "net_gex": 18503163,
            "call_oi": 57218,
            "put_oi": 11425
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 5916222,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "xauusd",
      "name": "Gold ETF",
      "min_premium": 250000,
      "flagged": [
        {
          "expiry": "2027-09-17",
          "type": "call",
          "strike": 425.0,
          "volume": 7527,
          "open_interest": 1840,
          "ratio": 4.1,
          "price": 7.86,
          "premium": 5916222,
          "iv": 0.2627,
          "dte": 274
        }
      ]
    },
    "USO": {
      "price": 132.222,
      "price_change": 4.95,
      "price_change_pct": 3.89,
      "iv30": 34.96,
      "iv30_change": -1.21,
      "as_of": "2026-12-17 01:04:43",
      "contracts": 5552,
      "total_call_oi": 641986,
      "total_put_oi": 772146,
      "total_call_vol": 33763,
      "total_put_vol": 29290,
      "put_call_oi_ratio": 1.2,
      "put_call_vol_ratio": 0.87,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-23",
          "dte": 6,
          "atm_strike": 132.0,
          "straddle": 4.97,
          "expected_move": 4.23,
          "expected_move_pct": 3.2,
          "upper": 136.45,
          "lower": 127.99,
          "atm_iv": 33.5
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 29,
          "atm_strike": 132.0,
          "straddle": 10.55,
          "expected_move": 8.97,
          "expected_move_pct": 6.78,
          "upper": 141.19,
          "lower": 123.25,
          "atm_iv": 34.9
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 64,
          "atm_strike": 130.0,
          "straddle": 16.52,
          "expected_move": 14.05,
          "expected_move_pct": 10.62,
          "upper": 146.27,
          "lower": 118.18,
          "atm_iv": 37.2
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 145.0,
          "oi": 23067,
          "vol": 688
        },
        "put_wall": {
          "strike": 120.0,
          "oi": 36074,
          "vol": 1528
        },
        "max_pain": 130.0,
        "top_call_oi": [
          {
            "strike": 145.0,
            "oi": 23067
          },
          {
            "strike": 144.0,
            "oi": 21234
          },
          {
            "strike": 200.0,
            "oi": 19971
          },
          {
            "strike": 160.0,
            "oi": 16078
          },
          {
            "strike": 170.0,
            "oi": 15883
          }
        ],
        "top_put_oi": [
          {
            "strike": 120.0,
            "oi": 36074
          },
          {
            "strike": 100.0,
            "oi": 25227
          },
          {
            "strike": 80.0,
            "oi": 23727
          },
          {
            "strike": 115.0,
            "oi": 17433
          },
          {
            "strike": 110.0,
            "oi": 13947
          }
        ],
        "gamma_walls": [
          {
            "strike": 138.0,
            "net_gex": 10427737,
            "call_oi": 15389,
            "put_oi": 1430
          },
          {
            "strike": 144.0,
            "net_gex": 7600821,
            "call_oi": 21234,
            "put_oi": 616
          },
          {
            "strike": 120.0,
            "net_gex": -7052733,
            "call_oi": 4397,
            "put_oi": 36074
          },
          {
            "strike": 145.0,
            "net_gex": 5459549,
            "call_oi": 23067,
            "put_oi": 2770
          },
          {
            "strike": 135.0,
            "net_gex": 4948340,
            "call_oi": 13188,
            "put_oi": 7114
          },
          {
            "strike": 130.0,
            "net_gex": -4831908,
            "call_oi": 5923,
            "put_oi": 10946
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 381234,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "oil",
      "name": "WTI Crude Oil ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 141.0,
          "volume": 2191,
          "open_interest": 5,
          "ratio": 438.2,
          "price": 1.74,
          "premium": 381234,
          "iv": 0.3483,
          "dte": 22
        }
      ]
    },
    "SLV": {
      "price": 38.32,
      "price_change": -0.33,
      "price_change_pct": -0.86,
      "iv30": 49.81,
      "iv30_change": -0.41,
      "as_of": "2026-12-17 01:04:39",
      "contracts": 4900,
      "total_call_oi": 4390375,
      "total_put_oi": 1551882,
      "total_call_vol": 139235,
      "total_put_vol": 86692,
      "put_call_oi_ratio": 0.35,
      "put_call_vol_ratio": 0.62,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-21",
          "dte": 4,
          "atm_strike": 38.5,
          "straddle": 1.76,
          "expected_move": 1.5,
          "expected_move_pct": 3.9,
          "upper": 39.82,
          "lower": 36.82,
          "atm_iv": 48.5
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 29,
          "atm_strike": 38.5,
          "straddle": 4.38,
          "expected_move": 3.73,
          "expected_move_pct": 9.73,
          "upper": 42.05,
          "lower": 34.59,
          "atm_iv": 50.0
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 64,
          "atm_strike": 38.0,
          "straddle": 6.21,
          "expected_move": 5.28,
          "expected_move_pct": 13.77,
          "upper": 43.6,
          "lower": 33.04,
          "atm_iv": 48.5
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 60.0,
          "oi": 122755,
          "vol": 692
        },
        "put_wall": {
          "strike": 35.0,
          "oi": 65478,
          "vol": 19125
        },
        "max_pain": 43.0,
        "top_call_oi": [
          {
            "strike": 60.0,
            "oi": 122755
          },
          {
            "strike": 100.0,
            "oi": 116185
          },
          {
            "strike": 50.0,
            "oi": 106956
          },
          {
            "strike": 210.0,
            "oi": 105772
          },
          {
            "strike": 55.0,
            "oi": 101959
          }
        ],
        "top_put_oi": [
          {
            "strike": 35.0,
            "oi": 65478
          },
          {
            "strike": 30.0,
            "oi": 52962
          },
          {
            "strike": 45.0,
            "oi": 52894
          },
          {
            "strike": 50.0,
            "oi": 41892
          },
          {
            "strike": 28.0,
            "oi": 33284
          }
        ],
        "gamma_walls": [
          {
            "strike": 40.0,
            "net_gex": 4909738,
            "call_oi": 67861,
            "put_oi": 31087
          },
          {
            "strike": 43.5,
            "net_gex": 4661970,
            "call_oi": 64184,
            "put_oi": 2274
          },
          {
            "strike": 36.5,
            "net_gex": -3647735,
            "call_oi": 989,
            "put_oi": 31455
          },
          {
            "strike": 35.0,
            "net_gex": -3373565,
            "call_oi": 25600,
            "put_oi": 65478
          },
          {
            "strike": 37.0,
            "net_gex": -3355415,
            "call_oi": 4268,
            "put_oi": 20987
          },
          {
            "strike": 43.0,
            "net_gex": 2084770,
            "call_oi": 40550,
            "put_oi": 16009
          }
        ]
      },
      "flagged_count": 2,
      "flagged_call_premium": 0,
      "flagged_put_premium": 1934388,
      "ok": true,
      "slug": "xagusd",
      "name": "Silver ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-01-22",
          "type": "put",
          "strike": 35.0,
          "volume": 9784,
          "open_interest": 180,
          "ratio": 54.4,
          "price": 1.07,
          "premium": 1046888,
          "iv": 0.51,
          "dte": 36
        },
        {
          "expiry": "2028-12-15",
          "type": "put",
          "strike": 30.0,
          "volume": 2500,
          "open_interest": 440,
          "ratio": 5.7,
          "price": 3.55,
          "premium": 887500,
          "iv": 0.4119,
          "dte": 729
        }
      ]
    }
  }
};
