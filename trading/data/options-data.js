window.OPTIONS_DATA = {
  "generated": "2026-12-29T20:55:11Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 736.31,
      "price_change": -2.27,
      "price_change_pct": -0.31,
      "iv30": 12.19,
      "iv30_change": 0.13,
      "as_of": "2026-12-29 20:54:36",
      "contracts": 14392,
      "total_call_oi": 6920174,
      "total_put_oi": 9297892,
      "total_call_vol": 5973593,
      "total_put_vol": 6182220,
      "put_call_oi_ratio": 1.34,
      "put_call_vol_ratio": 1.03,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-04",
          "dte": 6,
          "atm_strike": 736.0,
          "straddle": 7.0,
          "expected_move": 5.95,
          "expected_move_pct": 0.81,
          "upper": 742.26,
          "lower": 730.36,
          "atm_iv": 9.2
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 31,
          "atm_strike": 736.0,
          "straddle": 22.18,
          "expected_move": 18.85,
          "expected_move_pct": 2.56,
          "upper": 755.16,
          "lower": 717.46,
          "atm_iv": 12.7
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 80,
          "atm_strike": 735.0,
          "straddle": 41.27,
          "expected_move": 35.08,
          "expected_move_pct": 4.76,
          "upper": 771.39,
          "lower": 701.23,
          "atm_iv": 14.6
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 750.0,
          "oi": 359743,
          "vol": 62060
        },
        "put_wall": {
          "strike": 700.0,
          "oi": 131258,
          "vol": 27295
        },
        "max_pain": 730.0,
        "top_call_oi": [
          {
            "strike": 750.0,
            "oi": 359743
          },
          {
            "strike": 755.0,
            "oi": 223138
          },
          {
            "strike": 775.0,
            "oi": 197435
          },
          {
            "strike": 765.0,
            "oi": 176406
          },
          {
            "strike": 745.0,
            "oi": 136423
          }
        ],
        "top_put_oi": [
          {
            "strike": 700.0,
            "oi": 131258
          },
          {
            "strike": 650.0,
            "oi": 123631
          },
          {
            "strike": 605.0,
            "oi": 109861
          },
          {
            "strike": 660.0,
            "oi": 109746
          },
          {
            "strike": 550.0,
            "oi": 108279
          }
        ],
        "gamma_walls": [
          {
            "strike": 750.0,
            "net_gex": 2888617295,
            "call_oi": 359743,
            "put_oi": 27596
          },
          {
            "strike": 740.0,
            "net_gex": 1714693909,
            "call_oi": 114297,
            "put_oi": 40470
          },
          {
            "strike": 745.0,
            "net_gex": 1316562873,
            "call_oi": 136423,
            "put_oi": 32876
          },
          {
            "strike": 755.0,
            "net_gex": 1200073511,
            "call_oi": 223138,
            "put_oi": 10196
          },
          {
            "strike": 737.0,
            "net_gex": 998756271,
            "call_oi": 49264,
            "put_oi": 20505
          },
          {
            "strike": 736.0,
            "net_gex": 894619256,
            "call_oi": 37565,
            "put_oi": 16309
          }
        ]
      },
      "flagged_count": 16,
      "flagged_call_premium": 73179933,
      "flagged_put_premium": 14401041,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 700.0,
          "volume": 6521,
          "open_interest": 1538,
          "ratio": 4.2,
          "price": 37.85,
          "premium": 24681985,
          "iv": 0.1609,
          "dte": 10
        },
        {
          "expiry": "2027-06-30",
          "type": "call",
          "strike": 660.0,
          "volume": 1212,
          "open_interest": 285,
          "ratio": 4.3,
          "price": 100.64,
          "premium": 12197568,
          "iv": 0.2133,
          "dte": 183
        },
        {
          "expiry": "2027-05-21",
          "type": "call",
          "strike": 670.0,
          "volume": 1249,
          "open_interest": 151,
          "ratio": 8.3,
          "price": 86.72,
          "premium": 10831328,
          "iv": 0.208,
          "dte": 143
        },
        {
          "expiry": "2027-03-31",
          "type": "put",
          "strike": 718.0,
          "volume": 5001,
          "open_interest": 7,
          "ratio": 714.4,
          "price": 13.25,
          "premium": 6626325,
          "iv": 0.1626,
          "dte": 92
        },
        {
          "expiry": "2027-04-30",
          "type": "call",
          "strike": 692.0,
          "volume": 990,
          "open_interest": 28,
          "ratio": 35.4,
          "price": 64.54,
          "premium": 6389460,
          "iv": 0.1898,
          "dte": 122
        },
        {
          "expiry": "2027-05-21",
          "type": "call",
          "strike": 690.0,
          "volume": 710,
          "open_interest": 64,
          "ratio": 11.1,
          "price": 70.09,
          "premium": 4976390,
          "iv": 0.1889,
          "dte": 143
        },
        {
          "expiry": "2027-05-21",
          "type": "call",
          "strike": 680.0,
          "volume": 567,
          "open_interest": 85,
          "ratio": 6.7,
          "price": 77.99,
          "premium": 4422033,
          "iv": 0.2006,
          "dte": 143
        },
        {
          "expiry": "2027-01-22",
          "type": "call",
          "strike": 729.0,
          "volume": 2184,
          "open_interest": 483,
          "ratio": 4.5,
          "price": 15.07,
          "premium": 3291288,
          "iv": 0.1286,
          "dte": 24
        },
        {
          "expiry": "2027-03-31",
          "type": "put",
          "strike": 663.0,
          "volume": 5004,
          "open_interest": 1239,
          "ratio": 4.0,
          "price": 5.52,
          "premium": 2762208,
          "iv": 0.2139,
          "dte": 92
        },
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 726.0,
          "volume": 1308,
          "open_interest": 408,
          "ratio": 3.2,
          "price": 19.88,
          "premium": 2600304,
          "iv": 0.1403,
          "dte": 31
        }
      ]
    },
    "QQQ": {
      "price": 674.73,
      "price_change": -3.94,
      "price_change_pct": -0.58,
      "iv30": 18.18,
      "iv30_change": 0.57,
      "as_of": "2026-12-29 20:54:39",
      "contracts": 11714,
      "total_call_oi": 5618396,
      "total_put_oi": 6845554,
      "total_call_vol": 3479182,
      "total_put_vol": 3037545,
      "put_call_oi_ratio": 1.22,
      "put_call_vol_ratio": 0.87,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-04",
          "dte": 6,
          "atm_strike": 675.0,
          "straddle": 9.53,
          "expected_move": 8.1,
          "expected_move_pct": 1.2,
          "upper": 682.83,
          "lower": 666.63,
          "atm_iv": 13.7
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 31,
          "atm_strike": 675.0,
          "straddle": 29.44,
          "expected_move": 25.02,
          "expected_move_pct": 3.71,
          "upper": 699.75,
          "lower": 649.71,
          "atm_iv": 18.6
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 80,
          "atm_strike": 675.0,
          "straddle": 53.28,
          "expected_move": 45.28,
          "expected_move_pct": 6.71,
          "upper": 720.01,
          "lower": 629.45,
          "atm_iv": 20.9
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 700.0,
          "oi": 138395,
          "vol": 27222
        },
        "put_wall": {
          "strike": 600.0,
          "oi": 145218,
          "vol": 14280
        },
        "max_pain": 670.0,
        "top_call_oi": [
          {
            "strike": 700.0,
            "oi": 138395
          },
          {
            "strike": 680.0,
            "oi": 128447
          },
          {
            "strike": 690.0,
            "oi": 89954
          },
          {
            "strike": 695.0,
            "oi": 74382
          },
          {
            "strike": 670.0,
            "oi": 71131
          }
        ],
        "top_put_oi": [
          {
            "strike": 600.0,
            "oi": 145218
          },
          {
            "strike": 630.0,
            "oi": 132122
          },
          {
            "strike": 660.0,
            "oi": 118685
          },
          {
            "strike": 625.0,
            "oi": 115798
          },
          {
            "strike": 620.0,
            "oi": 109690
          }
        ],
        "gamma_walls": [
          {
            "strike": 680.0,
            "net_gex": 675871743,
            "call_oi": 128447,
            "put_oi": 59683
          },
          {
            "strike": 675.0,
            "net_gex": -529384142,
            "call_oi": 55123,
            "put_oi": 67183
          },
          {
            "strike": 690.0,
            "net_gex": 402851841,
            "call_oi": 89954,
            "put_oi": 19224
          },
          {
            "strike": 660.0,
            "net_gex": -366333660,
            "call_oi": 40396,
            "put_oi": 118685
          },
          {
            "strike": 685.0,
            "net_gex": 359963381,
            "call_oi": 65963,
            "put_oi": 13985
          },
          {
            "strike": 695.0,
            "net_gex": 316544907,
            "call_oi": 74382,
            "put_oi": 11899
          }
        ]
      },
      "flagged_count": 13,
      "flagged_call_premium": 13318720,
      "flagged_put_premium": 30241655,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 675.0,
          "volume": 5956,
          "open_interest": 1598,
          "ratio": 3.7,
          "price": 13.49,
          "premium": 8034644,
          "iv": 0.1857,
          "dte": 31
        },
        {
          "expiry": "2027-04-16",
          "type": "call",
          "strike": 595.0,
          "volume": 640,
          "open_interest": 75,
          "ratio": 8.5,
          "price": 95.84,
          "premium": 6133760,
          "iv": 0.2792,
          "dte": 108
        },
        {
          "expiry": "2028-12-15",
          "type": "call",
          "strike": 880.0,
          "volume": 1528,
          "open_interest": 290,
          "ratio": 5.3,
          "price": 35.64,
          "premium": 5445792,
          "iv": 0.2063,
          "dte": 717
        },
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 665.0,
          "volume": 4693,
          "open_interest": 1290,
          "ratio": 3.6,
          "price": 10.03,
          "premium": 4707079,
          "iv": 0.1978,
          "dte": 31
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 703.0,
          "volume": 1084,
          "open_interest": 0,
          "ratio": null,
          "price": 29.54,
          "premium": 3202136,
          "iv": 0.1469,
          "dte": 17
        },
        {
          "expiry": "2027-02-05",
          "type": "put",
          "strike": 660.0,
          "volume": 2811,
          "open_interest": 82,
          "ratio": 34.3,
          "price": 10.44,
          "premium": 2934684,
          "iv": 0.2078,
          "dte": 38
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 701.0,
          "volume": 1010,
          "open_interest": 1,
          "ratio": 1010.0,
          "price": 24.64,
          "premium": 2488640,
          "iv": 0.1481,
          "dte": 17
        },
        {
          "expiry": "2028-03-17",
          "type": "put",
          "strike": 595.0,
          "volume": 639,
          "open_interest": 4,
          "ratio": 159.8,
          "price": 32.52,
          "premium": 2078028,
          "iv": 0.2717,
          "dte": 444
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 704.0,
          "volume": 691,
          "open_interest": 1,
          "ratio": 691.0,
          "price": 29.86,
          "premium": 2063326,
          "iv": 0.1474,
          "dte": 17
        },
        {
          "expiry": "2028-03-17",
          "type": "put",
          "strike": 590.0,
          "volume": 626,
          "open_interest": 42,
          "ratio": 14.9,
          "price": 29.93,
          "premium": 1873618,
          "iv": 0.2732,
          "dte": 444
        }
      ]
    },
    "IWM": {
      "price": 266.4642,
      "price_change": -0.75,
      "price_change_pct": -0.28,
      "iv30": 15.24,
      "iv30_change": 0.37,
      "as_of": "2026-12-29 20:54:42",
      "contracts": 6228,
      "total_call_oi": 2473669,
      "total_put_oi": 5392153,
      "total_call_vol": 448246,
      "total_put_vol": 792926,
      "put_call_oi_ratio": 2.18,
      "put_call_vol_ratio": 1.77,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-04",
          "dte": 6,
          "atm_strike": 266.0,
          "straddle": 3.17,
          "expected_move": 2.69,
          "expected_move_pct": 1.01,
          "upper": 269.15,
          "lower": 263.77,
          "atm_iv": 11.4
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 31,
          "atm_strike": 266.0,
          "straddle": 9.91,
          "expected_move": 8.42,
          "expected_move_pct": 3.16,
          "upper": 274.89,
          "lower": 258.04,
          "atm_iv": 15.7
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 80,
          "atm_strike": 265.0,
          "straddle": 17.95,
          "expected_move": 15.25,
          "expected_move_pct": 5.72,
          "upper": 281.72,
          "lower": 251.21,
          "atm_iv": 17.7
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 280.0,
          "oi": 76520,
          "vol": 1004
        },
        "put_wall": {
          "strike": 250.0,
          "oi": 178384,
          "vol": 2434
        },
        "max_pain": 267.0,
        "top_call_oi": [
          {
            "strike": 280.0,
            "oi": 76520
          },
          {
            "strike": 290.0,
            "oi": 66494
          },
          {
            "strike": 295.0,
            "oi": 66394
          },
          {
            "strike": 300.0,
            "oi": 53293
          },
          {
            "strike": 285.0,
            "oi": 51029
          }
        ],
        "top_put_oi": [
          {
            "strike": 250.0,
            "oi": 178384
          },
          {
            "strike": 255.0,
            "oi": 155199
          },
          {
            "strike": 260.0,
            "oi": 118205
          },
          {
            "strike": 240.0,
            "oi": 101562
          },
          {
            "strike": 245.0,
            "oi": 80037
          }
        ],
        "gamma_walls": [
          {
            "strike": 260.0,
            "net_gex": -201151739,
            "call_oi": 17929,
            "put_oi": 118205
          },
          {
            "strike": 255.0,
            "net_gex": -180514810,
            "call_oi": 6333,
            "put_oi": 155199
          },
          {
            "strike": 265.0,
            "net_gex": -172735915,
            "call_oi": 37892,
            "put_oi": 79337
          },
          {
            "strike": 262.0,
            "net_gex": -166239771,
            "call_oi": 2916,
            "put_oi": 62276
          },
          {
            "strike": 266.0,
            "net_gex": -153956237,
            "call_oi": 7307,
            "put_oi": 15870
          },
          {
            "strike": 250.0,
            "net_gex": -118714602,
            "call_oi": 6985,
            "put_oi": 178384
          }
        ]
      },
      "flagged_count": 4,
      "flagged_call_premium": 693693,
      "flagged_put_premium": 21164706,
      "ok": true,
      "slug": "russell",
      "name": "Russell 2000 ETF",
      "min_premium": 500000,
      "flagged": [
        {
          "expiry": "2028-06-16",
          "type": "put",
          "strike": 275.0,
          "volume": 4005,
          "open_interest": 464,
          "ratio": 8.6,
          "price": 25.0,
          "premium": 10012500,
          "iv": 0.209,
          "dte": 535
        },
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 255.0,
          "volume": 44847,
          "open_interest": 2314,
          "ratio": 19.4,
          "price": 1.58,
          "premium": 7085826,
          "iv": 0.1917,
          "dte": 31
        },
        {
          "expiry": "2027-01-22",
          "type": "put",
          "strike": 260.0,
          "volume": 22591,
          "open_interest": 541,
          "ratio": 41.8,
          "price": 1.8,
          "premium": 4066380,
          "iv": 0.1684,
          "dte": 24
        },
        {
          "expiry": "2027-02-05",
          "type": "call",
          "strike": 270.0,
          "volume": 1617,
          "open_interest": 103,
          "ratio": 15.7,
          "price": 4.29,
          "premium": 693693,
          "iv": 0.1524,
          "dte": 38
        }
      ]
    },
    "GLD": {
      "price": 324.47,
      "price_change": -4.55,
      "price_change_pct": -1.38,
      "iv30": 24.94,
      "iv30_change": 0.35,
      "as_of": "2026-12-29 20:54:41",
      "contracts": 7502,
      "total_call_oi": 3030052,
      "total_put_oi": 1350895,
      "total_call_vol": 124591,
      "total_put_vol": 119334,
      "put_call_oi_ratio": 0.45,
      "put_call_vol_ratio": 0.96,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-04",
          "dte": 6,
          "atm_strike": 324.0,
          "straddle": 6.62,
          "expected_move": 5.63,
          "expected_move_pct": 1.74,
          "upper": 330.1,
          "lower": 318.84,
          "atm_iv": 19.8
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 31,
          "atm_strike": 324.0,
          "straddle": 19.02,
          "expected_move": 16.17,
          "expected_move_pct": 4.98,
          "upper": 340.64,
          "lower": 308.3,
          "atm_iv": 25.0
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 80,
          "atm_strike": 325.0,
          "straddle": 30.1,
          "expected_move": 25.59,
          "expected_move_pct": 7.89,
          "upper": 350.06,
          "lower": 298.89,
          "atm_iv": 24.6
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 490.0,
          "oi": 81320,
          "vol": 48
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 77627,
          "vol": 1469
        },
        "max_pain": 345.0,
        "top_call_oi": [
          {
            "strike": 490.0,
            "oi": 81320
          },
          {
            "strike": 450.0,
            "oi": 80312
          },
          {
            "strike": 495.0,
            "oi": 79064
          },
          {
            "strike": 485.0,
            "oi": 52661
          },
          {
            "strike": 350.0,
            "oi": 50940
          }
        ],
        "top_put_oi": [
          {
            "strike": 330.0,
            "oi": 77627
          },
          {
            "strike": 335.0,
            "oi": 75591
          },
          {
            "strike": 350.0,
            "oi": 48788
          },
          {
            "strike": 280.0,
            "oi": 38253
          },
          {
            "strike": 320.0,
            "oi": 37718
          }
        ],
        "gamma_walls": [
          {
            "strike": 330.0,
            "net_gex": -159839240,
            "call_oi": 9891,
            "put_oi": 77627
          },
          {
            "strike": 335.0,
            "net_gex": -147140819,
            "call_oi": 7570,
            "put_oi": 75591
          },
          {
            "strike": 320.0,
            "net_gex": -85935332,
            "call_oi": 6199,
            "put_oi": 37718
          },
          {
            "strike": 325.0,
            "net_gex": -54065987,
            "call_oi": 3613,
            "put_oi": 11085
          },
          {
            "strike": 355.0,
            "net_gex": -20572559,
            "call_oi": 21385,
            "put_oi": 36434
          },
          {
            "strike": 315.0,
            "net_gex": -19841037,
            "call_oi": 528,
            "put_oi": 10767
          }
        ]
      },
      "flagged_count": 2,
      "flagged_call_premium": 2079315,
      "flagged_put_premium": 657720,
      "ok": true,
      "slug": "xauusd",
      "name": "Gold ETF",
      "min_premium": 250000,
      "flagged": [
        {
          "expiry": "2027-09-17",
          "type": "call",
          "strike": 390.0,
          "volume": 2009,
          "open_interest": 405,
          "ratio": 5.0,
          "price": 10.35,
          "premium": 2079315,
          "iv": 0.2478,
          "dte": 262
        },
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 312.0,
          "volume": 1512,
          "open_interest": 31,
          "ratio": 48.8,
          "price": 4.35,
          "premium": 657720,
          "iv": 0.2634,
          "dte": 31
        }
      ]
    },
    "USO": {
      "price": 133.075,
      "price_change": -2.42,
      "price_change_pct": -1.79,
      "iv30": 33.33,
      "iv30_change": 0.56,
      "as_of": "2026-12-29 20:54:40",
      "contracts": 5512,
      "total_call_oi": 554644,
      "total_put_oi": 689748,
      "total_call_vol": 25291,
      "total_put_vol": 25944,
      "put_call_oi_ratio": 1.24,
      "put_call_vol_ratio": 1.03,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-31",
          "dte": 2,
          "atm_strike": 133.0,
          "straddle": 3.1,
          "expected_move": 2.64,
          "expected_move_pct": 1.98,
          "upper": 135.71,
          "lower": 130.44,
          "atm_iv": 39.1
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 31,
          "atm_strike": 133.0,
          "straddle": 10.32,
          "expected_move": 8.78,
          "expected_move_pct": 6.59,
          "upper": 141.85,
          "lower": 124.3,
          "atm_iv": 33.3
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 80,
          "atm_strike": 133.0,
          "straddle": 17.98,
          "expected_move": 15.28,
          "expected_move_pct": 11.48,
          "upper": 148.35,
          "lower": 117.8,
          "atm_iv": 36.3
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 144.0,
          "oi": 19923,
          "vol": 404
        },
        "put_wall": {
          "strike": 120.0,
          "oi": 18391,
          "vol": 374
        },
        "max_pain": 130.0,
        "top_call_oi": [
          {
            "strike": 144.0,
            "oi": 19923
          },
          {
            "strike": 200.0,
            "oi": 17808
          },
          {
            "strike": 150.0,
            "oi": 16016
          },
          {
            "strike": 160.0,
            "oi": 12928
          },
          {
            "strike": 145.0,
            "oi": 12348
          }
        ],
        "top_put_oi": [
          {
            "strike": 120.0,
            "oi": 18391
          },
          {
            "strike": 100.0,
            "oi": 16068
          },
          {
            "strike": 80.0,
            "oi": 15393
          },
          {
            "strike": 125.0,
            "oi": 13661
          },
          {
            "strike": 124.0,
            "oi": 10346
          }
        ],
        "gamma_walls": [
          {
            "strike": 144.0,
            "net_gex": 8421625,
            "call_oi": 19923,
            "put_oi": 314
          },
          {
            "strike": 138.0,
            "net_gex": 5047336,
            "call_oi": 6719,
            "put_oi": 924
          },
          {
            "strike": 125.0,
            "net_gex": -4383032,
            "call_oi": 4172,
            "put_oi": 13661
          },
          {
            "strike": 124.0,
            "net_gex": -4029595,
            "call_oi": 255,
            "put_oi": 10346
          },
          {
            "strike": 120.0,
            "net_gex": -3803946,
            "call_oi": 3632,
            "put_oi": 18391
          },
          {
            "strike": 145.0,
            "net_gex": 3646752,
            "call_oi": 12348,
            "put_oi": 1850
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
      "price": 37.095,
      "price_change": -0.62,
      "price_change_pct": -1.66,
      "iv30": 44.71,
      "iv30_change": 2.5,
      "as_of": "2026-12-29 20:54:43",
      "contracts": 4654,
      "total_call_oi": 4047720,
      "total_put_oi": 1371027,
      "total_call_vol": 106441,
      "total_put_vol": 90854,
      "put_call_oi_ratio": 0.34,
      "put_call_vol_ratio": 0.85,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-04",
          "dte": 6,
          "atm_strike": 37.0,
          "straddle": 1.33,
          "expected_move": 1.13,
          "expected_move_pct": 3.06,
          "upper": 38.23,
          "lower": 35.96,
          "atm_iv": 35.0
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 31,
          "atm_strike": 37.0,
          "straddle": 3.86,
          "expected_move": 3.28,
          "expected_move_pct": 8.83,
          "upper": 40.37,
          "lower": 33.82,
          "atm_iv": 44.7
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 80,
          "atm_strike": 37.0,
          "straddle": 6.02,
          "expected_move": 5.11,
          "expected_move_pct": 13.78,
          "upper": 42.21,
          "lower": 31.98,
          "atm_iv": 43.5
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 210.0,
          "oi": 105772,
          "vol": 1
        },
        "put_wall": {
          "strike": 30.0,
          "oi": 38131,
          "vol": 178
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
            "oi": 81490
          },
          {
            "strike": 40.0,
            "oi": 76805
          },
          {
            "strike": 55.0,
            "oi": 72363
          }
        ],
        "top_put_oi": [
          {
            "strike": 30.0,
            "oi": 38131
          },
          {
            "strike": 40.0,
            "oi": 36232
          },
          {
            "strike": 35.0,
            "oi": 34991
          },
          {
            "strike": 45.0,
            "oi": 34829
          },
          {
            "strike": 50.0,
            "oi": 27890
          }
        ],
        "gamma_walls": [
          {
            "strike": 36.5,
            "net_gex": -4479177,
            "call_oi": 724,
            "put_oi": 26956
          },
          {
            "strike": 40.0,
            "net_gex": 4405800,
            "call_oi": 76805,
            "put_oi": 36232
          },
          {
            "strike": 43.5,
            "net_gex": 3051523,
            "call_oi": 63224,
            "put_oi": 2005
          },
          {
            "strike": 37.0,
            "net_gex": -2144968,
            "call_oi": 12990,
            "put_oi": 14479
          },
          {
            "strike": 36.0,
            "net_gex": -2047723,
            "call_oi": 3373,
            "put_oi": 14618
          },
          {
            "strike": 43.0,
            "net_gex": 1557669,
            "call_oi": 40816,
            "put_oi": 2993
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 0,
      "flagged_put_premium": 601455,
      "ok": true,
      "slug": "xagusd",
      "name": "Silver ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-12-17",
          "type": "put",
          "strike": 35.0,
          "volume": 1515,
          "open_interest": 300,
          "ratio": 5.0,
          "price": 3.97,
          "premium": 601455,
          "iv": 0.4086,
          "dte": 353
        }
      ]
    }
  }
};
