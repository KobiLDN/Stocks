window.OPTIONS_DATA = {
  "generated": "2027-01-01T20:58:19Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 722.6,
      "price_change": -6.2,
      "price_change_pct": -0.85,
      "iv30": 14.29,
      "iv30_change": 0.0,
      "as_of": "2027-01-01 01:04:51",
      "contracts": 14570,
      "total_call_oi": 5909536,
      "total_put_oi": 8171314,
      "total_call_vol": 1651226,
      "total_put_vol": 1741814,
      "put_call_oi_ratio": 1.38,
      "put_call_vol_ratio": 1.05,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-06",
          "dte": 5,
          "atm_strike": 723.0,
          "straddle": 9.14,
          "expected_move": 7.77,
          "expected_move_pct": 1.08,
          "upper": 730.37,
          "lower": 714.83,
          "atm_iv": 12.3
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 28,
          "atm_strike": 723.0,
          "straddle": 23.98,
          "expected_move": 20.38,
          "expected_move_pct": 2.82,
          "upper": 742.98,
          "lower": 702.22,
          "atm_iv": 14.6
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 77,
          "atm_strike": 725.0,
          "straddle": 42.38,
          "expected_move": 36.02,
          "expected_move_pct": 4.99,
          "upper": 758.62,
          "lower": 686.58,
          "atm_iv": 15.6
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 750.0,
          "oi": 311123,
          "vol": 49343
        },
        "put_wall": {
          "strike": 605.0,
          "oi": 107007,
          "vol": 1134
        },
        "max_pain": 730.0,
        "top_call_oi": [
          {
            "strike": 750.0,
            "oi": 311123
          },
          {
            "strike": 765.0,
            "oi": 175860
          },
          {
            "strike": 755.0,
            "oi": 154018
          },
          {
            "strike": 740.0,
            "oi": 77690
          },
          {
            "strike": 775.0,
            "oi": 75275
          }
        ],
        "top_put_oi": [
          {
            "strike": 605.0,
            "oi": 107007
          },
          {
            "strike": 700.0,
            "oi": 96822
          },
          {
            "strike": 535.0,
            "oi": 84067
          },
          {
            "strike": 685.0,
            "oi": 78573
          },
          {
            "strike": 720.0,
            "oi": 74433
          }
        ],
        "gamma_walls": [
          {
            "strike": 750.0,
            "net_gex": 745165266,
            "call_oi": 311123,
            "put_oi": 24890
          },
          {
            "strike": 720.0,
            "net_gex": -592558613,
            "call_oi": 19334,
            "put_oi": 74433
          },
          {
            "strike": 715.0,
            "net_gex": -497711441,
            "call_oi": 21064,
            "put_oi": 70368
          },
          {
            "strike": 725.0,
            "net_gex": -472308180,
            "call_oi": 23085,
            "put_oi": 52347
          },
          {
            "strike": 705.0,
            "net_gex": -400560959,
            "call_oi": 8941,
            "put_oi": 73331
          },
          {
            "strike": 755.0,
            "net_gex": 399324349,
            "call_oi": 154018,
            "put_oi": 2983
          }
        ]
      },
      "flagged_count": 23,
      "flagged_call_premium": 41870244,
      "flagged_put_premium": 90663248,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-03-31",
          "type": "put",
          "strike": 685.0,
          "volume": 21438,
          "open_interest": 1570,
          "ratio": 13.7,
          "price": 10.77,
          "premium": 23088726,
          "iv": 0.1948,
          "dte": 89
        },
        {
          "expiry": "2027-03-31",
          "type": "call",
          "strike": 758.0,
          "volume": 21406,
          "open_interest": 1,
          "ratio": 21406.0,
          "price": 7.9,
          "premium": 16910740,
          "iv": 0.1283,
          "dte": 89
        },
        {
          "expiry": "2027-12-31",
          "type": "put",
          "strike": 650.0,
          "volume": 6915,
          "open_interest": 12,
          "ratio": 576.2,
          "price": 23.78,
          "premium": 16443870,
          "iv": 0.224,
          "dte": 364
        },
        {
          "expiry": "2027-03-19",
          "type": "put",
          "strike": 615.0,
          "volume": 48153,
          "open_interest": 6497,
          "ratio": 7.4,
          "price": 3.08,
          "premium": 14831124,
          "iv": 0.2648,
          "dte": 77
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 747.0,
          "volume": 4094,
          "open_interest": 538,
          "ratio": 7.6,
          "price": 24.02,
          "premium": 9833788,
          "iv": 0.0947,
          "dte": 14
        },
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 691.0,
          "volume": 19076,
          "open_interest": 325,
          "ratio": 58.7,
          "price": 3.64,
          "premium": 6943664,
          "iv": 0.189,
          "dte": 28
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 723.0,
          "volume": 6372,
          "open_interest": 934,
          "ratio": 6.8,
          "price": 8.96,
          "premium": 5709312,
          "iv": 0.1419,
          "dte": 14
        },
        {
          "expiry": "2028-03-17",
          "type": "call",
          "strike": 770.0,
          "volume": 1118,
          "open_interest": 124,
          "ratio": 9.0,
          "price": 51.03,
          "premium": 5705154,
          "iv": 0.1745,
          "dte": 441
        },
        {
          "expiry": "2027-03-31",
          "type": "put",
          "strike": 578.0,
          "volume": 21405,
          "open_interest": 194,
          "ratio": 110.3,
          "price": 2.23,
          "premium": 4773315,
          "iv": 0.2954,
          "dte": 89
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 722.0,
          "volume": 4100,
          "open_interest": 992,
          "ratio": 4.1,
          "price": 9.57,
          "premium": 3923700,
          "iv": 0.1434,
          "dte": 14
        }
      ]
    },
    "QQQ": {
      "price": 661.95,
      "price_change": -7.11,
      "price_change_pct": -1.06,
      "iv30": 20.62,
      "iv30_change": 0.0,
      "as_of": "2027-01-01 01:04:47",
      "contracts": 11772,
      "total_call_oi": 5126065,
      "total_put_oi": 6155507,
      "total_call_vol": 945478,
      "total_put_vol": 1423467,
      "put_call_oi_ratio": 1.2,
      "put_call_vol_ratio": 1.51,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-06",
          "dte": 5,
          "atm_strike": 662.0,
          "straddle": 12.06,
          "expected_move": 10.25,
          "expected_move_pct": 1.55,
          "upper": 672.2,
          "lower": 651.7,
          "atm_iv": 17.8
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 28,
          "atm_strike": 662.0,
          "straddle": 31.43,
          "expected_move": 26.71,
          "expected_move_pct": 4.04,
          "upper": 688.66,
          "lower": 635.24,
          "atm_iv": 20.9
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 77,
          "atm_strike": 660.0,
          "straddle": 55.66,
          "expected_move": 47.31,
          "expected_move_pct": 7.15,
          "upper": 709.26,
          "lower": 614.64,
          "atm_iv": 22.5
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 680.0,
          "oi": 108730,
          "vol": 42165
        },
        "put_wall": {
          "strike": 600.0,
          "oi": 122274,
          "vol": 13094
        },
        "max_pain": 668.0,
        "top_call_oi": [
          {
            "strike": 680.0,
            "oi": 108730
          },
          {
            "strike": 700.0,
            "oi": 104505
          },
          {
            "strike": 695.0,
            "oi": 96237
          },
          {
            "strike": 690.0,
            "oi": 73106
          },
          {
            "strike": 710.0,
            "oi": 53013
          }
        ],
        "top_put_oi": [
          {
            "strike": 600.0,
            "oi": 122274
          },
          {
            "strike": 650.0,
            "oi": 90374
          },
          {
            "strike": 660.0,
            "oi": 84557
          },
          {
            "strike": 550.0,
            "oi": 74058
          },
          {
            "strike": 620.0,
            "oi": 73959
          }
        ],
        "gamma_walls": [
          {
            "strike": 660.0,
            "net_gex": -446280104,
            "call_oi": 32877,
            "put_oi": 84557
          },
          {
            "strike": 680.0,
            "net_gex": 332993090,
            "call_oi": 108730,
            "put_oi": 45965
          },
          {
            "strike": 650.0,
            "net_gex": -315063686,
            "call_oi": 34348,
            "put_oi": 90374
          },
          {
            "strike": 695.0,
            "net_gex": 301662807,
            "call_oi": 96237,
            "put_oi": 4418
          },
          {
            "strike": 655.0,
            "net_gex": -286848278,
            "call_oi": 13294,
            "put_oi": 63808
          },
          {
            "strike": 690.0,
            "net_gex": 183540412,
            "call_oi": 73106,
            "put_oi": 16148
          }
        ]
      },
      "flagged_count": 21,
      "flagged_call_premium": 27573766,
      "flagged_put_premium": 568041140,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-06-17",
          "type": "put",
          "strike": 620.0,
          "volume": 212197,
          "open_interest": 16541,
          "ratio": 12.8,
          "price": 23.55,
          "premium": 499723935,
          "iv": 0.2648,
          "dte": 167
        },
        {
          "expiry": "2027-05-21",
          "type": "put",
          "strike": 650.0,
          "volume": 7583,
          "open_interest": 2073,
          "ratio": 3.7,
          "price": 29.3,
          "premium": 22218190,
          "iv": 0.2437,
          "dte": 140
        },
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 540.0,
          "volume": 702,
          "open_interest": 20,
          "ratio": 35.1,
          "price": 123.0,
          "premium": 8634600,
          "iv": 0.3954,
          "dte": 28
        },
        {
          "expiry": "2027-01-22",
          "type": "put",
          "strike": 635.0,
          "volume": 15450,
          "open_interest": 2228,
          "ratio": 6.9,
          "price": 4.99,
          "premium": 7709550,
          "iv": 0.24,
          "dte": 21
        },
        {
          "expiry": "2027-06-30",
          "type": "put",
          "strike": 665.0,
          "volume": 1701,
          "open_interest": 295,
          "ratio": 5.8,
          "price": 40.55,
          "premium": 6897555,
          "iv": 0.2389,
          "dte": 180
        },
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 653.0,
          "volume": 5816,
          "open_interest": 100,
          "ratio": 58.2,
          "price": 11.5,
          "premium": 6688400,
          "iv": 0.2205,
          "dte": 28
        },
        {
          "expiry": "2027-06-30",
          "type": "call",
          "strike": 690.0,
          "volume": 1703,
          "open_interest": 258,
          "ratio": 6.6,
          "price": 36.1,
          "premium": 6147830,
          "iv": 0.2256,
          "dte": 180
        },
        {
          "expiry": "2028-03-17",
          "type": "put",
          "strike": 635.0,
          "volume": 1153,
          "open_interest": 108,
          "ratio": 10.7,
          "price": 46.85,
          "premium": 5401805,
          "iv": 0.2577,
          "dte": 441
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 662.0,
          "volume": 3611,
          "open_interest": 120,
          "ratio": 30.1,
          "price": 11.88,
          "premium": 4289868,
          "iv": 0.2062,
          "dte": 14
        },
        {
          "expiry": "2027-05-21",
          "type": "put",
          "strike": 555.0,
          "volume": 4102,
          "open_interest": 115,
          "ratio": 35.7,
          "price": 9.95,
          "premium": 4081490,
          "iv": 0.3106,
          "dte": 140
        }
      ]
    },
    "IWM": {
      "price": 259.4,
      "price_change": -2.51,
      "price_change_pct": -0.96,
      "iv30": 16.87,
      "iv30_change": 0.0,
      "as_of": "2027-01-01 01:04:51",
      "contracts": 6354,
      "total_call_oi": 2347494,
      "total_put_oi": 5247183,
      "total_call_vol": 256379,
      "total_put_vol": 714327,
      "put_call_oi_ratio": 2.24,
      "put_call_vol_ratio": 2.79,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-06",
          "dte": 5,
          "atm_strike": 259.0,
          "straddle": 3.84,
          "expected_move": 3.27,
          "expected_move_pct": 1.26,
          "upper": 262.67,
          "lower": 256.13,
          "atm_iv": 14.2
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 28,
          "atm_strike": 259.0,
          "straddle": 10.23,
          "expected_move": 8.7,
          "expected_move_pct": 3.35,
          "upper": 268.1,
          "lower": 250.7,
          "atm_iv": 17.3
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 77,
          "atm_strike": 260.0,
          "straddle": 17.86,
          "expected_move": 15.18,
          "expected_move_pct": 5.85,
          "upper": 274.58,
          "lower": 244.22,
          "atm_iv": 18.4
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 280.0,
          "oi": 58850,
          "vol": 9796
        },
        "put_wall": {
          "strike": 255.0,
          "oi": 183312,
          "vol": 34704
        },
        "max_pain": 267.0,
        "top_call_oi": [
          {
            "strike": 280.0,
            "oi": 58850
          },
          {
            "strike": 290.0,
            "oi": 57592
          },
          {
            "strike": 295.0,
            "oi": 54345
          },
          {
            "strike": 300.0,
            "oi": 48004
          },
          {
            "strike": 285.0,
            "oi": 46819
          }
        ],
        "top_put_oi": [
          {
            "strike": 255.0,
            "oi": 183312
          },
          {
            "strike": 250.0,
            "oi": 134348
          },
          {
            "strike": 254.0,
            "oi": 115437
          },
          {
            "strike": 260.0,
            "oi": 108510
          },
          {
            "strike": 240.0,
            "oi": 92588
          }
        ],
        "gamma_walls": [
          {
            "strike": 255.0,
            "net_gex": -406702852,
            "call_oi": 5244,
            "put_oi": 183312
          },
          {
            "strike": 260.0,
            "net_gex": -294765375,
            "call_oi": 14936,
            "put_oi": 108510
          },
          {
            "strike": 254.0,
            "net_gex": -256581626,
            "call_oi": 707,
            "put_oi": 115437
          },
          {
            "strike": 250.0,
            "net_gex": -198250948,
            "call_oi": 6539,
            "put_oi": 134348
          },
          {
            "strike": 253.0,
            "net_gex": -157474397,
            "call_oi": 165,
            "put_oi": 76231
          },
          {
            "strike": 262.0,
            "net_gex": -129095659,
            "call_oi": 2991,
            "put_oi": 40927
          }
        ]
      },
      "flagged_count": 10,
      "flagged_call_premium": 20377871,
      "flagged_put_premium": 26170264,
      "ok": true,
      "slug": "russell",
      "name": "Russell 2000 ETF",
      "min_premium": 500000,
      "flagged": [
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 253.0,
          "volume": 36227,
          "open_interest": 300,
          "ratio": 120.8,
          "price": 2.58,
          "premium": 9346566,
          "iv": 0.1925,
          "dte": 28
        },
        {
          "expiry": "2027-02-19",
          "type": "put",
          "strike": 248.0,
          "volume": 32073,
          "open_interest": 433,
          "ratio": 74.1,
          "price": 2.85,
          "premium": 9140805,
          "iv": 0.2065,
          "dte": 49
        },
        {
          "expiry": "2027-08-20",
          "type": "call",
          "strike": 265.0,
          "volume": 5163,
          "open_interest": 29,
          "ratio": 178.0,
          "price": 17.28,
          "premium": 8921664,
          "iv": 0.2005,
          "dte": 231
        },
        {
          "expiry": "2027-02-19",
          "type": "put",
          "strike": 247.0,
          "volume": 23101,
          "open_interest": 380,
          "ratio": 60.8,
          "price": 2.73,
          "premium": 6306573,
          "iv": 0.2096,
          "dte": 49
        },
        {
          "expiry": "2027-04-16",
          "type": "call",
          "strike": 260.0,
          "volume": 5041,
          "open_interest": 561,
          "ratio": 9.0,
          "price": 12.03,
          "premium": 6064323,
          "iv": 0.1888,
          "dte": 105
        },
        {
          "expiry": "2027-02-19",
          "type": "call",
          "strike": 263.0,
          "volume": 3000,
          "open_interest": 732,
          "ratio": 4.1,
          "price": 5.86,
          "premium": 1758000,
          "iv": 0.1673,
          "dte": 49
        },
        {
          "expiry": "2027-01-22",
          "type": "call",
          "strike": 261.0,
          "volume": 4533,
          "open_interest": 124,
          "ratio": 36.6,
          "price": 3.87,
          "premium": 1754271,
          "iv": 0.1598,
          "dte": 21
        },
        {
          "expiry": "2027-10-15",
          "type": "put",
          "strike": 225.0,
          "volume": 2024,
          "open_interest": 239,
          "ratio": 8.5,
          "price": 6.8,
          "premium": 1376320,
          "iv": 0.2469,
          "dte": 287
        },
        {
          "expiry": "2027-01-11",
          "type": "call",
          "strike": 263.0,
          "volume": 10313,
          "open_interest": 150,
          "ratio": 68.8,
          "price": 1.29,
          "premium": 1330377,
          "iv": 0.1385,
          "dte": 10
        },
        {
          "expiry": "2027-01-11",
          "type": "call",
          "strike": 262.0,
          "volume": 3349,
          "open_interest": 137,
          "ratio": 24.4,
          "price": 1.64,
          "premium": 549236,
          "iv": 0.1405,
          "dte": 10
        }
      ]
    },
    "GLD": {
      "price": 327.27,
      "price_change": 4.65,
      "price_change_pct": 1.44,
      "iv30": 26.26,
      "iv30_change": 0.0,
      "as_of": "2027-01-01 01:04:44",
      "contracts": 7574,
      "total_call_oi": 2819156,
      "total_put_oi": 1253685,
      "total_call_vol": 108802,
      "total_put_vol": 68656,
      "put_call_oi_ratio": 0.44,
      "put_call_vol_ratio": 0.63,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-06",
          "dte": 5,
          "atm_strike": 327.0,
          "straddle": 7.35,
          "expected_move": 6.25,
          "expected_move_pct": 1.91,
          "upper": 333.52,
          "lower": 321.02,
          "atm_iv": 21.9
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 28,
          "atm_strike": 327.0,
          "straddle": 19.3,
          "expected_move": 16.41,
          "expected_move_pct": 5.01,
          "upper": 343.67,
          "lower": 310.87,
          "atm_iv": 26.1
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 77,
          "atm_strike": 325.0,
          "straddle": 31.4,
          "expected_move": 26.69,
          "expected_move_pct": 8.16,
          "upper": 353.96,
          "lower": 300.58,
          "atm_iv": 25.8
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 490.0,
          "oi": 78730,
          "vol": 268
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 75276,
          "vol": 826
        },
        "max_pain": 340.0,
        "top_call_oi": [
          {
            "strike": 490.0,
            "oi": 78730
          },
          {
            "strike": 495.0,
            "oi": 76620
          },
          {
            "strike": 450.0,
            "oi": 72685
          },
          {
            "strike": 485.0,
            "oi": 51254
          },
          {
            "strike": 350.0,
            "oi": 45550
          }
        ],
        "top_put_oi": [
          {
            "strike": 330.0,
            "oi": 75276
          },
          {
            "strike": 335.0,
            "oi": 73217
          },
          {
            "strike": 350.0,
            "oi": 48333
          },
          {
            "strike": 280.0,
            "oi": 36517
          },
          {
            "strike": 320.0,
            "oi": 31923
          }
        ],
        "gamma_walls": [
          {
            "strike": 335.0,
            "net_gex": -158244104,
            "call_oi": 5892,
            "put_oi": 73217
          },
          {
            "strike": 330.0,
            "net_gex": -154532186,
            "call_oi": 11694,
            "put_oi": 75276
          },
          {
            "strike": 320.0,
            "net_gex": -59286428,
            "call_oi": 5320,
            "put_oi": 31923
          },
          {
            "strike": 310.0,
            "net_gex": -18067567,
            "call_oi": 2193,
            "put_oi": 15672
          },
          {
            "strike": 315.0,
            "net_gex": -15713020,
            "call_oi": 628,
            "put_oi": 9555
          },
          {
            "strike": 360.0,
            "net_gex": 15448245,
            "call_oi": 26962,
            "put_oi": 3363
          }
        ]
      },
      "flagged_count": 3,
      "flagged_call_premium": 289174,
      "flagged_put_premium": 16843500,
      "ok": true,
      "slug": "xauusd",
      "name": "Gold ETF",
      "min_premium": 250000,
      "flagged": [
        {
          "expiry": "2027-03-19",
          "type": "put",
          "strike": 430.0,
          "volume": 906,
          "open_interest": 300,
          "ratio": 3.0,
          "price": 103.0,
          "premium": 9331800,
          "iv": 0.3121,
          "dte": 77
        },
        {
          "expiry": "2027-06-17",
          "type": "put",
          "strike": 430.0,
          "volume": 730,
          "open_interest": 241,
          "ratio": 3.0,
          "price": 102.9,
          "premium": 7511700,
          "iv": 0.2778,
          "dte": 167
        },
        {
          "expiry": "2027-01-11",
          "type": "call",
          "strike": 338.0,
          "volume": 1514,
          "open_interest": 3,
          "ratio": 504.7,
          "price": 1.91,
          "premium": 289174,
          "iv": 0.2338,
          "dte": 10
        }
      ]
    },
    "USO": {
      "price": 136.5448,
      "price_change": 5.94,
      "price_change_pct": 4.56,
      "iv30": 40.28,
      "iv30_change": 5.39,
      "as_of": "2027-01-01 01:04:53",
      "contracts": 5540,
      "total_call_oi": 541914,
      "total_put_oi": 673091,
      "total_call_vol": 100662,
      "total_put_vol": 43580,
      "put_call_oi_ratio": 1.24,
      "put_call_vol_ratio": 0.43,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-06",
          "dte": 5,
          "atm_strike": 137.0,
          "straddle": 5.91,
          "expected_move": 5.02,
          "expected_move_pct": 3.68,
          "upper": 141.56,
          "lower": 131.53,
          "atm_iv": 41.9
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 28,
          "atm_strike": 136.5,
          "straddle": 12.42,
          "expected_move": 10.56,
          "expected_move_pct": 7.73,
          "upper": 147.11,
          "lower": 125.98,
          "atm_iv": 40.4
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 77,
          "atm_strike": 137.0,
          "straddle": 20.15,
          "expected_move": 17.13,
          "expected_move_pct": 12.54,
          "upper": 153.67,
          "lower": 119.42,
          "atm_iv": 40.1
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 144.0,
          "oi": 19791,
          "vol": 1238
        },
        "put_wall": {
          "strike": 120.0,
          "oi": 15540,
          "vol": 1347
        },
        "max_pain": 128.0,
        "top_call_oi": [
          {
            "strike": 144.0,
            "oi": 19791
          },
          {
            "strike": 200.0,
            "oi": 16245
          },
          {
            "strike": 145.0,
            "oi": 13475
          },
          {
            "strike": 150.0,
            "oi": 13371
          },
          {
            "strike": 160.0,
            "oi": 10386
          }
        ],
        "top_put_oi": [
          {
            "strike": 120.0,
            "oi": 15540
          },
          {
            "strike": 80.0,
            "oi": 15389
          },
          {
            "strike": 100.0,
            "oi": 12838
          },
          {
            "strike": 110.0,
            "oi": 10518
          },
          {
            "strike": 125.0,
            "oi": 9510
          }
        ],
        "gamma_walls": [
          {
            "strike": 144.0,
            "net_gex": 10068490,
            "call_oi": 19791,
            "put_oi": 237
          },
          {
            "strike": 145.0,
            "net_gex": 5283749,
            "call_oi": 13475,
            "put_oi": 1600
          },
          {
            "strike": 150.0,
            "net_gex": 4151291,
            "call_oi": 13371,
            "put_oi": 1583
          },
          {
            "strike": 137.5,
            "net_gex": 3403230,
            "call_oi": 4165,
            "put_oi": 58
          },
          {
            "strike": 128.0,
            "net_gex": -2720648,
            "call_oi": 501,
            "put_oi": 6275
          },
          {
            "strike": 120.0,
            "net_gex": -2657808,
            "call_oi": 3401,
            "put_oi": 15540
          }
        ]
      },
      "flagged_count": 6,
      "flagged_call_premium": 6524112,
      "flagged_put_premium": 625460,
      "ok": true,
      "slug": "oil",
      "name": "WTI Crude Oil ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-08-20",
          "type": "call",
          "strike": 195.0,
          "volume": 5246,
          "open_interest": 350,
          "ratio": 15.0,
          "price": 4.02,
          "premium": 2108892,
          "iv": 0.4083,
          "dte": 231
        },
        {
          "expiry": "2027-07-16",
          "type": "call",
          "strike": 180.0,
          "volume": 4009,
          "open_interest": 37,
          "ratio": 108.4,
          "price": 5.0,
          "premium": 2004500,
          "iv": 0.4045,
          "dte": 196
        },
        {
          "expiry": "2027-09-17",
          "type": "call",
          "strike": 180.0,
          "volume": 2705,
          "open_interest": 324,
          "ratio": 8.3,
          "price": 7.04,
          "premium": 1904320,
          "iv": 0.4057,
          "dte": 259
        },
        {
          "expiry": "2027-04-16",
          "type": "call",
          "strike": 165.0,
          "volume": 1266,
          "open_interest": 116,
          "ratio": 10.9,
          "price": 4.0,
          "premium": 506400,
          "iv": 0.4213,
          "dte": 105
        },
        {
          "expiry": "2027-04-16",
          "type": "put",
          "strike": 129.0,
          "volume": 506,
          "open_interest": 60,
          "ratio": 8.4,
          "price": 7.54,
          "premium": 381524,
          "iv": 0.4078,
          "dte": 105
        },
        {
          "expiry": "2027-02-19",
          "type": "put",
          "strike": 105.0,
          "volume": 4356,
          "open_interest": 1436,
          "ratio": 3.0,
          "price": 0.56,
          "premium": 243936,
          "iv": 0.4643,
          "dte": 49
        }
      ]
    },
    "SLV": {
      "price": 38.0594,
      "price_change": 1.61,
      "price_change_pct": 4.42,
      "iv30": 47.42,
      "iv30_change": 2.72,
      "as_of": "2027-01-01 01:04:39",
      "contracts": 4674,
      "total_call_oi": 3714006,
      "total_put_oi": 1306472,
      "total_call_vol": 160372,
      "total_put_vol": 76031,
      "put_call_oi_ratio": 0.35,
      "put_call_vol_ratio": 0.47,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-06",
          "dte": 5,
          "atm_strike": 38.0,
          "straddle": 1.58,
          "expected_move": 1.34,
          "expected_move_pct": 3.53,
          "upper": 39.4,
          "lower": 36.72,
          "atm_iv": 40.3
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 28,
          "atm_strike": 38.0,
          "straddle": 4.07,
          "expected_move": 3.46,
          "expected_move_pct": 9.09,
          "upper": 41.52,
          "lower": 34.6,
          "atm_iv": 47.4
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 77,
          "atm_strike": 38.0,
          "straddle": 6.6,
          "expected_move": 5.61,
          "expected_move_pct": 14.74,
          "upper": 43.67,
          "lower": 32.45,
          "atm_iv": 46.9
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 210.0,
          "oi": 89745,
          "vol": 79
        },
        "put_wall": {
          "strike": 30.0,
          "oi": 34378,
          "vol": 858
        },
        "max_pain": 40.0,
        "top_call_oi": [
          {
            "strike": 210.0,
            "oi": 89745
          },
          {
            "strike": 50.0,
            "oi": 77278
          },
          {
            "strike": 100.0,
            "oi": 71002
          },
          {
            "strike": 40.0,
            "oi": 67129
          },
          {
            "strike": 55.0,
            "oi": 65860
          }
        ],
        "top_put_oi": [
          {
            "strike": 30.0,
            "oi": 34378
          },
          {
            "strike": 45.0,
            "oi": 34173
          },
          {
            "strike": 40.0,
            "oi": 33211
          },
          {
            "strike": 35.0,
            "oi": 31288
          },
          {
            "strike": 36.5,
            "oi": 25339
          }
        ],
        "gamma_walls": [
          {
            "strike": 40.0,
            "net_gex": 4954265,
            "call_oi": 67129,
            "put_oi": 33211
          },
          {
            "strike": 43.5,
            "net_gex": 4320944,
            "call_oi": 61707,
            "put_oi": 2004
          },
          {
            "strike": 36.5,
            "net_gex": -3291233,
            "call_oi": 1591,
            "put_oi": 25339
          },
          {
            "strike": 43.0,
            "net_gex": 2537733,
            "call_oi": 34568,
            "put_oi": 2359
          },
          {
            "strike": 36.0,
            "net_gex": -1990445,
            "call_oi": 3468,
            "put_oi": 17877
          },
          {
            "strike": 42.0,
            "net_gex": 1422442,
            "call_oi": 21616,
            "put_oi": 6617
          }
        ]
      },
      "flagged_count": 3,
      "flagged_call_premium": 308847,
      "flagged_put_premium": 227582,
      "ok": true,
      "slug": "xagusd",
      "name": "Silver ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-01-11",
          "type": "put",
          "strike": 38.0,
          "volume": 2014,
          "open_interest": 8,
          "ratio": 251.8,
          "price": 1.13,
          "premium": 227582,
          "iv": 0.4368,
          "dte": 10
        },
        {
          "expiry": "2027-01-22",
          "type": "call",
          "strike": 41.0,
          "volume": 2400,
          "open_interest": 535,
          "ratio": 4.5,
          "price": 0.78,
          "premium": 187200,
          "iv": 0.4738,
          "dte": 21
        },
        {
          "expiry": "2027-01-22",
          "type": "call",
          "strike": 39.5,
          "volume": 989,
          "open_interest": 183,
          "ratio": 5.4,
          "price": 1.23,
          "premium": 121647,
          "iv": 0.4645,
          "dte": 21
        }
      ]
    }
  }
};
