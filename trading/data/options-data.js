window.OPTIONS_DATA = {
  "generated": "2026-12-16T03:04:43Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 687.1,
      "price_change": -8.86,
      "price_change_pct": -1.27,
      "iv30": 21.51,
      "iv30_change": 0.0,
      "as_of": "2026-12-16 01:04:51",
      "contracts": 14022,
      "total_call_oi": 6830046,
      "total_put_oi": 9960444,
      "total_call_vol": 1938593,
      "total_put_vol": 2287305,
      "put_call_oi_ratio": 1.46,
      "put_call_vol_ratio": 1.18,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-21",
          "dte": 5,
          "atm_strike": 687.0,
          "straddle": 16.55,
          "expected_move": 14.07,
          "expected_move_pct": 2.05,
          "upper": 701.17,
          "lower": 673.03,
          "atm_iv": 23.3
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 30,
          "atm_strike": 687.0,
          "straddle": 35.25,
          "expected_move": 29.97,
          "expected_move_pct": 4.36,
          "upper": 717.07,
          "lower": 657.13,
          "atm_iv": 21.9
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 72,
          "atm_strike": 687.0,
          "straddle": 52.85,
          "expected_move": 44.92,
          "expected_move_pct": 6.54,
          "upper": 732.02,
          "lower": 642.18,
          "atm_iv": 21.3
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 775.0,
          "oi": 182658,
          "vol": 6638
        },
        "put_wall": {
          "strike": 700.0,
          "oi": 201716,
          "vol": 131291
        },
        "max_pain": 723.0,
        "top_call_oi": [
          {
            "strike": 775.0,
            "oi": 182658
          },
          {
            "strike": 750.0,
            "oi": 181931
          },
          {
            "strike": 800.0,
            "oi": 139222
          },
          {
            "strike": 780.0,
            "oi": 92488
          },
          {
            "strike": 785.0,
            "oi": 91119
          }
        ],
        "top_put_oi": [
          {
            "strike": 700.0,
            "oi": 201716
          },
          {
            "strike": 650.0,
            "oi": 165457
          },
          {
            "strike": 680.0,
            "oi": 156155
          },
          {
            "strike": 670.0,
            "oi": 130969
          },
          {
            "strike": 480.0,
            "oi": 128083
          }
        ],
        "gamma_walls": [
          {
            "strike": 700.0,
            "net_gex": -1101325820,
            "call_oi": 39247,
            "put_oi": 201716
          },
          {
            "strike": 680.0,
            "net_gex": -1061337888,
            "call_oi": 16317,
            "put_oi": 156155
          },
          {
            "strike": 695.0,
            "net_gex": -855001232,
            "call_oi": 12358,
            "put_oi": 126445
          },
          {
            "strike": 690.0,
            "net_gex": -777295539,
            "call_oi": 10147,
            "put_oi": 110718
          },
          {
            "strike": 685.0,
            "net_gex": -765639609,
            "call_oi": 8634,
            "put_oi": 106764
          },
          {
            "strike": 670.0,
            "net_gex": -618906860,
            "call_oi": 8654,
            "put_oi": 130969
          }
        ]
      },
      "flagged_count": 52,
      "flagged_call_premium": 53431381,
      "flagged_put_premium": 148266025,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2026-12-31",
          "type": "put",
          "strike": 684.0,
          "volume": 29072,
          "open_interest": 8378,
          "ratio": 3.5,
          "price": 10.65,
          "premium": 30961680,
          "iv": 0.2273,
          "dte": 15
        },
        {
          "expiry": "2027-04-30",
          "type": "call",
          "strike": 650.0,
          "volume": 1884,
          "open_interest": 13,
          "ratio": 144.9,
          "price": 67.99,
          "premium": 12809316,
          "iv": 0.2389,
          "dte": 135
        },
        {
          "expiry": "2027-04-16",
          "type": "put",
          "strike": 630.0,
          "volume": 9115,
          "open_interest": 380,
          "ratio": 24.0,
          "price": 13.3,
          "premium": 12122950,
          "iv": 0.255,
          "dte": 121
        },
        {
          "expiry": "2026-12-31",
          "type": "put",
          "strike": 672.0,
          "volume": 16146,
          "open_interest": 343,
          "ratio": 47.1,
          "price": 7.16,
          "premium": 11560536,
          "iv": 0.2438,
          "dte": 15
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 662.0,
          "volume": 13451,
          "open_interest": 363,
          "ratio": 37.1,
          "price": 8.55,
          "premium": 11500605,
          "iv": 0.2491,
          "dte": 30
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 668.0,
          "volume": 10979,
          "open_interest": 45,
          "ratio": 244.0,
          "price": 10.06,
          "premium": 11044874,
          "iv": 0.2416,
          "dte": 30
        },
        {
          "expiry": "2027-04-16",
          "type": "call",
          "strike": 700.0,
          "volume": 2176,
          "open_interest": 190,
          "ratio": 11.5,
          "price": 30.21,
          "premium": 6573696,
          "iv": 0.2024,
          "dte": 121
        },
        {
          "expiry": "2027-04-16",
          "type": "put",
          "strike": 565.0,
          "volume": 9109,
          "open_interest": 240,
          "ratio": 38.0,
          "price": 6.67,
          "premium": 6075703,
          "iv": 0.309,
          "dte": 121
        },
        {
          "expiry": "2026-12-24",
          "type": "put",
          "strike": 694.0,
          "volume": 4502,
          "open_interest": 160,
          "ratio": 28.1,
          "price": 13.19,
          "premium": 5938138,
          "iv": 0.2272,
          "dte": 8
        },
        {
          "expiry": "2027-04-30",
          "type": "call",
          "strike": 640.0,
          "volume": 709,
          "open_interest": 1,
          "ratio": 709.0,
          "price": 75.76,
          "premium": 5371384,
          "iv": 0.246,
          "dte": 135
        }
      ]
    },
    "QQQ": {
      "price": 624.65,
      "price_change": -5.27,
      "price_change_pct": -0.83,
      "iv30": 28.51,
      "iv30_change": 0.0,
      "as_of": "2026-12-16 01:04:42",
      "contracts": 12118,
      "total_call_oi": 6979461,
      "total_put_oi": 7611893,
      "total_call_vol": 989422,
      "total_put_vol": 1257940,
      "put_call_oi_ratio": 1.09,
      "put_call_vol_ratio": 1.27,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-21",
          "dte": 5,
          "atm_strike": 625.0,
          "straddle": 20.21,
          "expected_move": 17.18,
          "expected_move_pct": 2.75,
          "upper": 641.83,
          "lower": 607.47,
          "atm_iv": 30.9
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 30,
          "atm_strike": 625.0,
          "straddle": 42.3,
          "expected_move": 35.95,
          "expected_move_pct": 5.76,
          "upper": 660.61,
          "lower": 588.69,
          "atm_iv": 28.9
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 72,
          "atm_strike": 625.0,
          "straddle": 63.46,
          "expected_move": 53.95,
          "expected_move_pct": 8.64,
          "upper": 678.6,
          "lower": 570.7,
          "atm_iv": 28.3
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 680.0,
          "oi": 206322,
          "vol": 23181
        },
        "put_wall": {
          "strike": 550.0,
          "oi": 201340,
          "vol": 15315
        },
        "max_pain": 658.0,
        "top_call_oi": [
          {
            "strike": 680.0,
            "oi": 206322
          },
          {
            "strike": 700.0,
            "oi": 202736
          },
          {
            "strike": 715.0,
            "oi": 141001
          },
          {
            "strike": 800.0,
            "oi": 138604
          },
          {
            "strike": 720.0,
            "oi": 133832
          }
        ],
        "top_put_oi": [
          {
            "strike": 550.0,
            "oi": 201340
          },
          {
            "strike": 600.0,
            "oi": 161729
          },
          {
            "strike": 620.0,
            "oi": 149859
          },
          {
            "strike": 630.0,
            "oi": 147323
          },
          {
            "strike": 610.0,
            "oi": 142339
          }
        ],
        "gamma_walls": [
          {
            "strike": 630.0,
            "net_gex": -672210164,
            "call_oi": 20986,
            "put_oi": 147323
          },
          {
            "strike": 620.0,
            "net_gex": -638545010,
            "call_oi": 17458,
            "put_oi": 149859
          },
          {
            "strike": 625.0,
            "net_gex": -538529738,
            "call_oi": 7850,
            "put_oi": 110397
          },
          {
            "strike": 610.0,
            "net_gex": -493063086,
            "call_oi": 16530,
            "put_oi": 142339
          },
          {
            "strike": 640.0,
            "net_gex": -489645511,
            "call_oi": 34596,
            "put_oi": 126534
          },
          {
            "strike": 635.0,
            "net_gex": -425516458,
            "call_oi": 13658,
            "put_oi": 86973
          }
        ]
      },
      "flagged_count": 23,
      "flagged_call_premium": 61529523,
      "flagged_put_premium": 29578850,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-06-17",
          "type": "put",
          "strike": 510.0,
          "volume": 10107,
          "open_interest": 1122,
          "ratio": 9.0,
          "price": 12.22,
          "premium": 12350754,
          "iv": 0.3431,
          "dte": 183
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 624.0,
          "volume": 5985,
          "open_interest": 652,
          "ratio": 9.2,
          "price": 16.81,
          "premium": 10060785,
          "iv": 0.2917,
          "dte": 23
        },
        {
          "expiry": "2028-03-17",
          "type": "call",
          "strike": 820.0,
          "volume": 5076,
          "open_interest": 1,
          "ratio": 5076.0,
          "price": 17.7,
          "premium": 8984520,
          "iv": 0.215,
          "dte": 457
        },
        {
          "expiry": "2028-03-17",
          "type": "call",
          "strike": 805.0,
          "volume": 3527,
          "open_interest": 1,
          "ratio": 3527.0,
          "price": 21.46,
          "premium": 7568942,
          "iv": 0.2168,
          "dte": 457
        },
        {
          "expiry": "2026-12-24",
          "type": "call",
          "strike": 640.0,
          "volume": 9338,
          "open_interest": 2255,
          "ratio": 4.1,
          "price": 6.38,
          "premium": 5957644,
          "iv": 0.298,
          "dte": 8
        },
        {
          "expiry": "2028-01-21",
          "type": "call",
          "strike": 805.0,
          "volume": 3339,
          "open_interest": 698,
          "ratio": 4.8,
          "price": 17.2,
          "premium": 5743080,
          "iv": 0.2226,
          "dte": 401
        },
        {
          "expiry": "2028-03-17",
          "type": "call",
          "strike": 800.0,
          "volume": 2091,
          "open_interest": 123,
          "ratio": 17.0,
          "price": 21.91,
          "premium": 4581381,
          "iv": 0.2174,
          "dte": 457
        },
        {
          "expiry": "2028-03-17",
          "type": "call",
          "strike": 830.0,
          "volume": 2519,
          "open_interest": 4,
          "ratio": 629.8,
          "price": 16.29,
          "premium": 4103451,
          "iv": 0.2134,
          "dte": 457
        },
        {
          "expiry": "2028-03-17",
          "type": "call",
          "strike": 840.0,
          "volume": 2424,
          "open_interest": 10,
          "ratio": 242.4,
          "price": 14.86,
          "premium": 3602064,
          "iv": 0.2124,
          "dte": 457
        },
        {
          "expiry": "2028-03-17",
          "type": "call",
          "strike": 810.0,
          "volume": 1747,
          "open_interest": 71,
          "ratio": 24.6,
          "price": 19.91,
          "premium": 3478277,
          "iv": 0.216,
          "dte": 457
        }
      ]
    },
    "IWM": {
      "price": 256.23,
      "price_change": -4.35,
      "price_change_pct": -1.67,
      "iv30": 22.66,
      "iv30_change": 0.0,
      "as_of": "2026-12-16 01:04:44",
      "contracts": 6150,
      "total_call_oi": 3166158,
      "total_put_oi": 7405030,
      "total_call_vol": 273852,
      "total_put_vol": 1063464,
      "put_call_oi_ratio": 2.34,
      "put_call_vol_ratio": 3.88,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-21",
          "dte": 5,
          "atm_strike": 256.0,
          "straddle": 6.4,
          "expected_move": 5.44,
          "expected_move_pct": 2.12,
          "upper": 261.67,
          "lower": 250.79,
          "atm_iv": 24.2
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 30,
          "atm_strike": 256.0,
          "straddle": 13.98,
          "expected_move": 11.89,
          "expected_move_pct": 4.64,
          "upper": 268.12,
          "lower": 244.34,
          "atm_iv": 23.2
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 65,
          "atm_strike": 256.0,
          "straddle": 20.04,
          "expected_move": 17.03,
          "expected_move_pct": 6.65,
          "upper": 273.26,
          "lower": 239.2,
          "atm_iv": 22.8
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 300.0,
          "oi": 132704,
          "vol": 134
        },
        "put_wall": {
          "strike": 260.0,
          "oi": 265903,
          "vol": 69116
        },
        "max_pain": 275.0,
        "top_call_oi": [
          {
            "strike": 300.0,
            "oi": 132704
          },
          {
            "strike": 290.0,
            "oi": 127407
          },
          {
            "strike": 295.0,
            "oi": 116608
          },
          {
            "strike": 280.0,
            "oi": 110795
          },
          {
            "strike": 275.0,
            "oi": 99218
          }
        ],
        "top_put_oi": [
          {
            "strike": 260.0,
            "oi": 265903
          },
          {
            "strike": 250.0,
            "oi": 260715
          },
          {
            "strike": 240.0,
            "oi": 208029
          },
          {
            "strike": 255.0,
            "oi": 206814
          },
          {
            "strike": 290.0,
            "oi": 163255
          }
        ],
        "gamma_walls": [
          {
            "strike": 260.0,
            "net_gex": -653011049,
            "call_oi": 32216,
            "put_oi": 265903
          },
          {
            "strike": 255.0,
            "net_gex": -504672620,
            "call_oi": 8990,
            "put_oi": 206814
          },
          {
            "strike": 250.0,
            "net_gex": -418071321,
            "call_oi": 7178,
            "put_oi": 260715
          },
          {
            "strike": 257.0,
            "net_gex": -249117392,
            "call_oi": 1992,
            "put_oi": 69665
          },
          {
            "strike": 258.0,
            "net_gex": -210530171,
            "call_oi": 2570,
            "put_oi": 56676
          },
          {
            "strike": 253.0,
            "net_gex": -209729759,
            "call_oi": 249,
            "put_oi": 69126
          }
        ]
      },
      "flagged_count": 26,
      "flagged_call_premium": 5629169,
      "flagged_put_premium": 60062550,
      "ok": true,
      "slug": "russell",
      "name": "Russell 2000 ETF",
      "min_premium": 500000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 246.0,
          "volume": 36847,
          "open_interest": 273,
          "ratio": 135.0,
          "price": 3.12,
          "premium": 11496264,
          "iv": 0.2615,
          "dte": 30
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 247.0,
          "volume": 32007,
          "open_interest": 121,
          "ratio": 264.5,
          "price": 3.37,
          "premium": 10786359,
          "iv": 0.2584,
          "dte": 30
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 244.0,
          "volume": 27169,
          "open_interest": 190,
          "ratio": 143.0,
          "price": 2.74,
          "premium": 7444306,
          "iv": 0.268,
          "dte": 30
        },
        {
          "expiry": "2026-12-24",
          "type": "put",
          "strike": 260.0,
          "volume": 9564,
          "open_interest": 2795,
          "ratio": 3.4,
          "price": 5.36,
          "premium": 5126304,
          "iv": 0.2336,
          "dte": 8
        },
        {
          "expiry": "2026-12-24",
          "type": "put",
          "strike": 252.0,
          "volume": 19343,
          "open_interest": 1734,
          "ratio": 11.2,
          "price": 2.06,
          "premium": 3984658,
          "iv": 0.2652,
          "dte": 8
        },
        {
          "expiry": "2026-12-31",
          "type": "put",
          "strike": 257.0,
          "volume": 6546,
          "open_interest": 860,
          "ratio": 7.6,
          "price": 4.91,
          "premium": 3214086,
          "iv": 0.2317,
          "dte": 15
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 255.0,
          "volume": 6323,
          "open_interest": 227,
          "ratio": 27.9,
          "price": 4.95,
          "premium": 3129885,
          "iv": 0.2342,
          "dte": 23
        },
        {
          "expiry": "2027-02-19",
          "type": "call",
          "strike": 240.0,
          "volume": 1025,
          "open_interest": 236,
          "ratio": 4.3,
          "price": 24.45,
          "premium": 2506125,
          "iv": 0.2788,
          "dte": 65
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 259.0,
          "volume": 3623,
          "open_interest": 502,
          "ratio": 7.2,
          "price": 6.59,
          "premium": 2387557,
          "iv": 0.2234,
          "dte": 23
        },
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 250.0,
          "volume": 4255,
          "open_interest": 62,
          "ratio": 68.6,
          "price": 5.24,
          "premium": 2229620,
          "iv": 0.2448,
          "dte": 44
        }
      ]
    },
    "GLD": {
      "price": 338.37,
      "price_change": 3.77,
      "price_change_pct": 1.12,
      "iv30": 26.37,
      "iv30_change": 0.0,
      "as_of": "2026-12-16 01:04:51",
      "contracts": 7828,
      "total_call_oi": 3629761,
      "total_put_oi": 1487406,
      "total_call_vol": 123245,
      "total_put_vol": 102217,
      "put_call_oi_ratio": 0.41,
      "put_call_vol_ratio": 0.83,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-21",
          "dte": 5,
          "atm_strike": 338.0,
          "straddle": 9.0,
          "expected_move": 7.65,
          "expected_move_pct": 2.26,
          "upper": 346.02,
          "lower": 330.72,
          "atm_iv": 25.7
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 30,
          "atm_strike": 338.0,
          "straddle": 21.2,
          "expected_move": 18.02,
          "expected_move_pct": 5.33,
          "upper": 356.39,
          "lower": 320.35,
          "atm_iv": 26.6
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 65,
          "atm_strike": 340.0,
          "straddle": 30.05,
          "expected_move": 25.54,
          "expected_move_pct": 7.55,
          "upper": 363.91,
          "lower": 312.83,
          "atm_iv": 25.9
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 450.0,
          "oi": 153925,
          "vol": 346
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 84052,
          "vol": 2849
        },
        "max_pain": 350.0,
        "top_call_oi": [
          {
            "strike": 450.0,
            "oi": 153925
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
            "oi": 80060
          }
        ],
        "top_put_oi": [
          {
            "strike": 330.0,
            "oi": 84052
          },
          {
            "strike": 335.0,
            "oi": 81673
          },
          {
            "strike": 350.0,
            "oi": 61418
          },
          {
            "strike": 320.0,
            "oi": 44482
          },
          {
            "strike": 355.0,
            "oi": 40450
          }
        ],
        "gamma_walls": [
          {
            "strike": 335.0,
            "net_gex": -146352604,
            "call_oi": 4422,
            "put_oi": 81673
          },
          {
            "strike": 330.0,
            "net_gex": -124487693,
            "call_oi": 7918,
            "put_oi": 84052
          },
          {
            "strike": 320.0,
            "net_gex": -43500467,
            "call_oi": 6354,
            "put_oi": 44482
          },
          {
            "strike": 355.0,
            "net_gex": -40920728,
            "call_oi": 17421,
            "put_oi": 40450
          },
          {
            "strike": 353.0,
            "net_gex": 34540524,
            "call_oi": 23084,
            "put_oi": 965
          },
          {
            "strike": 340.0,
            "net_gex": -28103405,
            "call_oi": 13128,
            "put_oi": 20918
          }
        ]
      },
      "flagged_count": 9,
      "flagged_call_premium": 14888805,
      "flagged_put_premium": 169358900,
      "ok": true,
      "slug": "xauusd",
      "name": "Gold ETF",
      "min_premium": 250000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 425.0,
          "volume": 13379,
          "open_interest": 3686,
          "ratio": 3.6,
          "price": 84.65,
          "premium": 113253235,
          "iv": 0.4548,
          "dte": 30
        },
        {
          "expiry": "2026-12-31",
          "type": "put",
          "strike": 400.0,
          "volume": 5334,
          "open_interest": 1522,
          "ratio": 3.5,
          "price": 59.45,
          "premium": 31710630,
          "iv": 0.0,
          "dte": 15
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 475.0,
          "volume": 951,
          "open_interest": 250,
          "ratio": 3.8,
          "price": 134.81,
          "premium": 12820431,
          "iv": 0.0,
          "dte": 30
        },
        {
          "expiry": "2027-09-17",
          "type": "call",
          "strike": 340.0,
          "volume": 3066,
          "open_interest": 347,
          "ratio": 8.8,
          "price": 35.8,
          "premium": 10976280,
          "iv": 0.255,
          "dte": 275
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 420.0,
          "volume": 685,
          "open_interest": 190,
          "ratio": 3.6,
          "price": 79.8,
          "premium": 5466300,
          "iv": 0.395,
          "dte": 30
        },
        {
          "expiry": "2027-11-19",
          "type": "put",
          "strike": 350.0,
          "volume": 1501,
          "open_interest": 125,
          "ratio": 12.0,
          "price": 33.1,
          "premium": 4968310,
          "iv": 0.2537,
          "dte": 338
        },
        {
          "expiry": "2027-05-21",
          "type": "call",
          "strike": 350.0,
          "volume": 1353,
          "open_interest": 126,
          "ratio": 10.7,
          "price": 21.25,
          "premium": 2875125,
          "iv": 0.2537,
          "dte": 156
        },
        {
          "expiry": "2027-03-31",
          "type": "put",
          "strike": 310.0,
          "volume": 1674,
          "open_interest": 432,
          "ratio": 3.9,
          "price": 6.81,
          "premium": 1139994,
          "iv": 0.2744,
          "dte": 105
        },
        {
          "expiry": "2029-01-19",
          "type": "call",
          "strike": 495.0,
          "volume": 520,
          "open_interest": 24,
          "ratio": 21.7,
          "price": 19.95,
          "premium": 1037400,
          "iv": 0.2696,
          "dte": 765
        }
      ]
    },
    "USO": {
      "price": 127.5,
      "price_change": -2.18,
      "price_change_pct": -1.68,
      "iv30": 36.17,
      "iv30_change": 0.25,
      "as_of": "2026-12-16 01:04:39",
      "contracts": 5512,
      "total_call_oi": 655184,
      "total_put_oi": 770842,
      "total_call_vol": 42755,
      "total_put_vol": 56251,
      "put_call_oi_ratio": 1.18,
      "put_call_vol_ratio": 1.32,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-23",
          "dte": 7,
          "atm_strike": 128.0,
          "straddle": 5.43,
          "expected_move": 4.62,
          "expected_move_pct": 3.62,
          "upper": 132.12,
          "lower": 122.88,
          "atm_iv": 35.8
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 30,
          "atm_strike": 127.0,
          "straddle": 10.8,
          "expected_move": 9.18,
          "expected_move_pct": 7.2,
          "upper": 136.68,
          "lower": 118.32,
          "atm_iv": 36.5
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 65,
          "atm_strike": 125.0,
          "straddle": 16.3,
          "expected_move": 13.85,
          "expected_move_pct": 10.87,
          "upper": 141.35,
          "lower": 113.65,
          "atm_iv": 37.7
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 145.0,
          "oi": 24369,
          "vol": 4675
        },
        "put_wall": {
          "strike": 120.0,
          "oi": 32140,
          "vol": 8540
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
            "net_gex": -12484221,
            "call_oi": 4750,
            "put_oi": 32140
          },
          {
            "strike": 126.0,
            "net_gex": -11513835,
            "call_oi": 484,
            "put_oi": 7218
          },
          {
            "strike": 128.0,
            "net_gex": -6813422,
            "call_oi": 1203,
            "put_oi": 9254
          },
          {
            "strike": 130.0,
            "net_gex": -6390506,
            "call_oi": 6117,
            "put_oi": 12844
          },
          {
            "strike": 125.0,
            "net_gex": -5902422,
            "call_oi": 5522,
            "put_oi": 11073
          },
          {
            "strike": 144.0,
            "net_gex": 5336660,
            "call_oi": 21670,
            "put_oi": 615
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 412500,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "oil",
      "name": "WTI Crude Oil ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-03-19",
          "type": "call",
          "strike": 134.0,
          "volume": 550,
          "open_interest": 71,
          "ratio": 7.7,
          "price": 7.5,
          "premium": 412500,
          "iv": 0.3787,
          "dte": 93
        }
      ]
    },
    "SLV": {
      "price": 38.45,
      "price_change": 0.83,
      "price_change_pct": 2.2,
      "iv30": 50.22,
      "iv30_change": -0.87,
      "as_of": "2026-12-16 01:04:42",
      "contracts": 4832,
      "total_call_oi": 4364465,
      "total_put_oi": 1558235,
      "total_call_vol": 145061,
      "total_put_vol": 55473,
      "put_call_oi_ratio": 0.36,
      "put_call_vol_ratio": 0.38,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-21",
          "dte": 5,
          "atm_strike": 38.5,
          "straddle": 2.04,
          "expected_move": 1.73,
          "expected_move_pct": 4.51,
          "upper": 40.18,
          "lower": 36.72,
          "atm_iv": 51.6
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 30,
          "atm_strike": 38.5,
          "straddle": 4.54,
          "expected_move": 3.86,
          "expected_move_pct": 10.04,
          "upper": 42.31,
          "lower": 34.59,
          "atm_iv": 50.6
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 65,
          "atm_strike": 38.0,
          "straddle": 6.41,
          "expected_move": 5.45,
          "expected_move_pct": 14.17,
          "upper": 43.9,
          "lower": 33.0,
          "atm_iv": 49.2
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 60.0,
          "oi": 122665,
          "vol": 291
        },
        "put_wall": {
          "strike": 35.0,
          "oi": 67412,
          "vol": 6322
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
            "net_gex": 4964765,
            "call_oi": 64524,
            "put_oi": 2293
          },
          {
            "strike": 40.0,
            "net_gex": 4767149,
            "call_oi": 66091,
            "put_oi": 31688
          },
          {
            "strike": 36.5,
            "net_gex": -3376377,
            "call_oi": 389,
            "put_oi": 32230
          },
          {
            "strike": 35.0,
            "net_gex": -3224329,
            "call_oi": 25689,
            "put_oi": 67412
          },
          {
            "strike": 37.0,
            "net_gex": -2609556,
            "call_oi": 4521,
            "put_oi": 20401
          },
          {
            "strike": 43.0,
            "net_gex": 2254096,
            "call_oi": 42120,
            "put_oi": 16037
          }
        ]
      },
      "flagged_count": 6,
      "flagged_call_premium": 1313557,
      "flagged_put_premium": 273240,
      "ok": true,
      "slug": "xagusd",
      "name": "Silver ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 39.0,
          "volume": 3623,
          "open_interest": 542,
          "ratio": 6.7,
          "price": 1.44,
          "premium": 521712,
          "iv": 0.4993,
          "dte": 15
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 44.5,
          "volume": 5681,
          "open_interest": 1682,
          "ratio": 3.4,
          "price": 0.57,
          "premium": 323817,
          "iv": 0.5014,
          "dte": 30
        },
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 39.5,
          "volume": 1413,
          "open_interest": 62,
          "ratio": 22.8,
          "price": 1.81,
          "premium": 255753,
          "iv": 0.5003,
          "dte": 23
        },
        {
          "expiry": "2027-03-31",
          "type": "call",
          "strike": 46.0,
          "volume": 1213,
          "open_interest": 313,
          "ratio": 3.9,
          "price": 1.75,
          "premium": 212275,
          "iv": 0.4763,
          "dte": 105
        },
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 38.0,
          "volume": 632,
          "open_interest": 170,
          "ratio": 3.7,
          "price": 2.25,
          "premium": 142200,
          "iv": 0.5001,
          "dte": 44
        },
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 37.0,
          "volume": 720,
          "open_interest": 79,
          "ratio": 9.1,
          "price": 1.82,
          "premium": 131040,
          "iv": 0.5063,
          "dte": 44
        }
      ]
    }
  }
};
