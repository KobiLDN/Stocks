window.OPTIONS_DATA = {
  "generated": "2026-12-12T00:44:16Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 707.27,
      "price_change": 1.79,
      "price_change_pct": 0.25,
      "iv30": 19.41,
      "iv30_change": 0.0,
      "as_of": "2026-12-12 00:43:41",
      "contracts": 13338,
      "total_call_oi": 6599105,
      "total_put_oi": 9853107,
      "total_call_vol": 1803200,
      "total_put_vol": 1648829,
      "put_call_oi_ratio": 1.49,
      "put_call_vol_ratio": 0.91,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-17",
          "dte": 5,
          "atm_strike": 707.0,
          "straddle": 15.32,
          "expected_move": 13.02,
          "expected_move_pct": 1.84,
          "upper": 720.29,
          "lower": 694.25,
          "atm_iv": 21.1
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 27,
          "atm_strike": 707.0,
          "straddle": 30.61,
          "expected_move": 26.01,
          "expected_move_pct": 3.68,
          "upper": 733.28,
          "lower": 681.26,
          "atm_iv": 19.5
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 76,
          "atm_strike": 707.0,
          "straddle": 50.96,
          "expected_move": 43.32,
          "expected_move_pct": 6.12,
          "upper": 750.59,
          "lower": 663.95,
          "atm_iv": 19.5
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 775.0,
          "oi": 183809,
          "vol": 16024
        },
        "put_wall": {
          "strike": 700.0,
          "oi": 185676,
          "vol": 135644
        },
        "max_pain": 725.0,
        "top_call_oi": [
          {
            "strike": 775.0,
            "oi": 183809
          },
          {
            "strike": 750.0,
            "oi": 179428
          },
          {
            "strike": 800.0,
            "oi": 126545
          },
          {
            "strike": 770.0,
            "oi": 91517
          },
          {
            "strike": 780.0,
            "oi": 86698
          }
        ],
        "top_put_oi": [
          {
            "strike": 700.0,
            "oi": 185676
          },
          {
            "strike": 680.0,
            "oi": 180211
          },
          {
            "strike": 650.0,
            "oi": 162601
          },
          {
            "strike": 480.0,
            "oi": 127664
          },
          {
            "strike": 690.0,
            "oi": 126023
          }
        ],
        "gamma_walls": [
          {
            "strike": 700.0,
            "net_gex": -1124877873,
            "call_oi": 27178,
            "put_oi": 185676
          },
          {
            "strike": 690.0,
            "net_gex": -650177102,
            "call_oi": 9385,
            "put_oi": 126023
          },
          {
            "strike": 695.0,
            "net_gex": -649727444,
            "call_oi": 8500,
            "put_oi": 110012
          },
          {
            "strike": 680.0,
            "net_gex": -636816436,
            "call_oi": 15601,
            "put_oi": 180211
          },
          {
            "strike": 710.0,
            "net_gex": -513677058,
            "call_oi": 33047,
            "put_oi": 103887
          },
          {
            "strike": 685.0,
            "net_gex": -471698235,
            "call_oi": 7716,
            "put_oi": 106651
          }
        ]
      },
      "flagged_count": 30,
      "flagged_call_premium": 139149857,
      "flagged_put_premium": 22425091,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 596.0,
          "volume": 1192,
          "open_interest": 8,
          "ratio": 149.0,
          "price": 114.02,
          "premium": 13591184,
          "iv": 0.3641,
          "dte": 19
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 588.0,
          "volume": 1000,
          "open_interest": 140,
          "ratio": 7.1,
          "price": 121.87,
          "premium": 12187000,
          "iv": 0.3759,
          "dte": 19
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 598.0,
          "volume": 997,
          "open_interest": 16,
          "ratio": 62.3,
          "price": 111.95,
          "premium": 11161415,
          "iv": 0.3612,
          "dte": 19
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 594.0,
          "volume": 794,
          "open_interest": 3,
          "ratio": 264.7,
          "price": 115.87,
          "premium": 9200078,
          "iv": 0.3658,
          "dte": 19
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 599.0,
          "volume": 808,
          "open_interest": 108,
          "ratio": 7.5,
          "price": 111.04,
          "premium": 8972032,
          "iv": 0.3546,
          "dte": 19
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 601.0,
          "volume": 796,
          "open_interest": 1,
          "ratio": 796.0,
          "price": 109.0,
          "premium": 8676400,
          "iv": 0.3561,
          "dte": 19
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 606.0,
          "volume": 801,
          "open_interest": 6,
          "ratio": 133.5,
          "price": 104.0,
          "premium": 8330400,
          "iv": 0.3478,
          "dte": 19
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 608.0,
          "volume": 796,
          "open_interest": 2,
          "ratio": 398.0,
          "price": 101.99,
          "premium": 8118404,
          "iv": 0.3435,
          "dte": 19
        },
        {
          "expiry": "2028-03-17",
          "type": "put",
          "strike": 740.0,
          "volume": 1268,
          "open_interest": 57,
          "ratio": 22.2,
          "price": 62.6,
          "premium": 7937680,
          "iv": 0.1924,
          "dte": 461
        },
        {
          "expiry": "2027-03-19",
          "type": "call",
          "strike": 565.0,
          "volume": 500,
          "open_interest": 62,
          "ratio": 8.1,
          "price": 152.21,
          "premium": 7610500,
          "iv": 0.3224,
          "dte": 97
        }
      ]
    },
    "QQQ": {
      "price": 641.46,
      "price_change": 7.97,
      "price_change_pct": 1.26,
      "iv30": 27.63,
      "iv30_change": 0.0,
      "as_of": "2026-12-12 00:43:41",
      "contracts": 12314,
      "total_call_oi": 6826865,
      "total_put_oi": 7543288,
      "total_call_vol": 944039,
      "total_put_vol": 1371024,
      "put_call_oi_ratio": 1.1,
      "put_call_vol_ratio": 1.45,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-17",
          "dte": 5,
          "atm_strike": 641.0,
          "straddle": 19.75,
          "expected_move": 16.79,
          "expected_move_pct": 2.62,
          "upper": 658.25,
          "lower": 624.67,
          "atm_iv": 30.0
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 27,
          "atm_strike": 641.0,
          "straddle": 39.5,
          "expected_move": 33.57,
          "expected_move_pct": 5.23,
          "upper": 675.04,
          "lower": 607.88,
          "atm_iv": 27.8
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 76,
          "atm_strike": 641.0,
          "straddle": 64.94,
          "expected_move": 55.2,
          "expected_move_pct": 8.61,
          "upper": 696.66,
          "lower": 586.26,
          "atm_iv": 27.5
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 700.0,
          "oi": 200155,
          "vol": 27177
        },
        "put_wall": {
          "strike": 550.0,
          "oi": 175898,
          "vol": 21056
        },
        "max_pain": 660.0,
        "top_call_oi": [
          {
            "strike": 700.0,
            "oi": 200155
          },
          {
            "strike": 680.0,
            "oi": 197965
          },
          {
            "strike": 715.0,
            "oi": 143497
          },
          {
            "strike": 800.0,
            "oi": 135863
          },
          {
            "strike": 720.0,
            "oi": 133657
          }
        ],
        "top_put_oi": [
          {
            "strike": 550.0,
            "oi": 175898
          },
          {
            "strike": 600.0,
            "oi": 163700
          },
          {
            "strike": 620.0,
            "oi": 144092
          },
          {
            "strike": 610.0,
            "oi": 142977
          },
          {
            "strike": 650.0,
            "oi": 139299
          }
        ],
        "gamma_walls": [
          {
            "strike": 640.0,
            "net_gex": -512093597,
            "call_oi": 26800,
            "put_oi": 126356
          },
          {
            "strike": 635.0,
            "net_gex": -460944551,
            "call_oi": 12256,
            "put_oi": 103664
          },
          {
            "strike": 630.0,
            "net_gex": -439808976,
            "call_oi": 18182,
            "put_oi": 123495
          },
          {
            "strike": 620.0,
            "net_gex": -439044051,
            "call_oi": 15564,
            "put_oi": 144092
          },
          {
            "strike": 625.0,
            "net_gex": -396040525,
            "call_oi": 7538,
            "put_oi": 113890
          },
          {
            "strike": 610.0,
            "net_gex": -335376090,
            "call_oi": 16093,
            "put_oi": 142977
          }
        ]
      },
      "flagged_count": 25,
      "flagged_call_premium": 198259693,
      "flagged_put_premium": 125579573,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-02-19",
          "type": "call",
          "strike": 510.0,
          "volume": 3885,
          "open_interest": 35,
          "ratio": 111.0,
          "price": 139.07,
          "premium": 54028695,
          "iv": 0.3886,
          "dte": 69
        },
        {
          "expiry": "2027-02-19",
          "type": "call",
          "strike": 500.0,
          "volume": 2437,
          "open_interest": 102,
          "ratio": 23.9,
          "price": 148.19,
          "premium": 36113903,
          "iv": 0.3992,
          "dte": 69
        },
        {
          "expiry": "2029-01-19",
          "type": "put",
          "strike": 640.0,
          "volume": 4645,
          "open_interest": 210,
          "ratio": 22.1,
          "price": 70.5,
          "premium": 32747250,
          "iv": 0.2583,
          "dte": 769
        },
        {
          "expiry": "2029-01-19",
          "type": "put",
          "strike": 515.0,
          "volume": 8876,
          "open_interest": 11,
          "ratio": 806.9,
          "price": 29.09,
          "premium": 25820284,
          "iv": 0.2911,
          "dte": 769
        },
        {
          "expiry": "2027-12-17",
          "type": "call",
          "strike": 780.0,
          "volume": 10022,
          "open_interest": 1710,
          "ratio": 5.9,
          "price": 23.5,
          "premium": 23551700,
          "iv": 0.2227,
          "dte": 370
        },
        {
          "expiry": "2027-02-19",
          "type": "call",
          "strike": 520.0,
          "volume": 1757,
          "open_interest": 271,
          "ratio": 6.5,
          "price": 129.96,
          "premium": 22833972,
          "iv": 0.3787,
          "dte": 69
        },
        {
          "expiry": "2028-06-16",
          "type": "put",
          "strike": 610.0,
          "volume": 4353,
          "open_interest": 898,
          "ratio": 4.8,
          "price": 51.77,
          "premium": 22535481,
          "iv": 0.2686,
          "dte": 552
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 505.0,
          "volume": 1597,
          "open_interest": 12,
          "ratio": 133.1,
          "price": 138.17,
          "premium": 22065749,
          "iv": 0.5032,
          "dte": 19
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 480.0,
          "volume": 780,
          "open_interest": 206,
          "ratio": 3.8,
          "price": 162.74,
          "premium": 12693720,
          "iv": 0.5735,
          "dte": 19
        },
        {
          "expiry": "2026-12-24",
          "type": "put",
          "strike": 635.0,
          "volume": 10883,
          "open_interest": 2321,
          "ratio": 4.7,
          "price": 11.59,
          "premium": 12613397,
          "iv": 0.2997,
          "dte": 12
        }
      ]
    },
    "IWM": {
      "price": 263.83,
      "price_change": -0.88,
      "price_change_pct": -0.33,
      "iv30": 21.1,
      "iv30_change": 0.0,
      "as_of": "2026-12-12 00:43:43",
      "contracts": 6288,
      "total_call_oi": 3203092,
      "total_put_oi": 7233662,
      "total_call_vol": 268004,
      "total_put_vol": 636398,
      "put_call_oi_ratio": 2.26,
      "put_call_vol_ratio": 2.37,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-17",
          "dte": 5,
          "atm_strike": 264.0,
          "straddle": 5.97,
          "expected_move": 5.07,
          "expected_move_pct": 1.92,
          "upper": 268.9,
          "lower": 258.76,
          "atm_iv": 20.9
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 27,
          "atm_strike": 264.0,
          "straddle": 12.18,
          "expected_move": 10.36,
          "expected_move_pct": 3.93,
          "upper": 274.19,
          "lower": 253.47,
          "atm_iv": 20.9
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 69,
          "atm_strike": 264.0,
          "straddle": 19.84,
          "expected_move": 16.87,
          "expected_move_pct": 6.39,
          "upper": 280.7,
          "lower": 246.96,
          "atm_iv": 21.4
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 300.0,
          "oi": 132647,
          "vol": 435
        },
        "put_wall": {
          "strike": 250.0,
          "oi": 276122,
          "vol": 33859
        },
        "max_pain": 275.0,
        "top_call_oi": [
          {
            "strike": 300.0,
            "oi": 132647
          },
          {
            "strike": 290.0,
            "oi": 127752
          },
          {
            "strike": 280.0,
            "oi": 115083
          },
          {
            "strike": 295.0,
            "oi": 111560
          },
          {
            "strike": 285.0,
            "oi": 90408
          }
        ],
        "top_put_oi": [
          {
            "strike": 250.0,
            "oi": 276122
          },
          {
            "strike": 260.0,
            "oi": 264854
          },
          {
            "strike": 240.0,
            "oi": 207175
          },
          {
            "strike": 255.0,
            "oi": 190941
          },
          {
            "strike": 290.0,
            "oi": 164605
          }
        ],
        "gamma_walls": [
          {
            "strike": 260.0,
            "net_gex": -568530995,
            "call_oi": 30705,
            "put_oi": 264854
          },
          {
            "strike": 255.0,
            "net_gex": -300617969,
            "call_oi": 8542,
            "put_oi": 190941
          },
          {
            "strike": 250.0,
            "net_gex": -289851446,
            "call_oi": 20173,
            "put_oi": 276122
          },
          {
            "strike": 265.0,
            "net_gex": -268571027,
            "call_oi": 43590,
            "put_oi": 145050
          },
          {
            "strike": 262.0,
            "net_gex": -209850567,
            "call_oi": 1679,
            "put_oi": 67522
          },
          {
            "strike": 270.0,
            "net_gex": -202436218,
            "call_oi": 48903,
            "put_oi": 148156
          }
        ]
      },
      "flagged_count": 10,
      "flagged_call_premium": 11210780,
      "flagged_put_premium": 37252533,
      "ok": true,
      "slug": "russell",
      "name": "Russell 2000 ETF",
      "min_premium": 500000,
      "flagged": [
        {
          "expiry": "2027-10-15",
          "type": "put",
          "strike": 270.0,
          "volume": 10205,
          "open_interest": 224,
          "ratio": 45.6,
          "price": 20.74,
          "premium": 21165170,
          "iv": 0.2211,
          "dte": 307
        },
        {
          "expiry": "2028-01-21",
          "type": "put",
          "strike": 320.0,
          "volume": 1112,
          "open_interest": 91,
          "ratio": 12.2,
          "price": 56.25,
          "premium": 6255000,
          "iv": 0.1956,
          "dte": 405
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 252.0,
          "volume": 16611,
          "open_interest": 0,
          "ratio": null,
          "price": 3.38,
          "premium": 5614518,
          "iv": 0.2453,
          "dte": 34
        },
        {
          "expiry": "2027-12-17",
          "type": "call",
          "strike": 315.0,
          "volume": 7574,
          "open_interest": 1642,
          "ratio": 4.6,
          "price": 7.39,
          "premium": 5597186,
          "iv": 0.1952,
          "dte": 370
        },
        {
          "expiry": "2028-06-16",
          "type": "call",
          "strike": 260.0,
          "volume": 1001,
          "open_interest": 29,
          "ratio": 34.5,
          "price": 37.0,
          "premium": 3703700,
          "iv": 0.2271,
          "dte": 552
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 263.0,
          "volume": 5201,
          "open_interest": 173,
          "ratio": 30.1,
          "price": 5.92,
          "premium": 3078992,
          "iv": 0.2116,
          "dte": 27
        },
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 272.0,
          "volume": 2044,
          "open_interest": 61,
          "ratio": 33.5,
          "price": 4.77,
          "premium": 974988,
          "iv": 0.1977,
          "dte": 48
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 275.0,
          "volume": 10871,
          "open_interest": 1030,
          "ratio": 10.6,
          "price": 0.86,
          "premium": 934906,
          "iv": 0.1816,
          "dte": 19
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 264.0,
          "volume": 838,
          "open_interest": 0,
          "ratio": null,
          "price": 7.22,
          "premium": 605036,
          "iv": 0.2118,
          "dte": 34
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 257.0,
          "volume": 1163,
          "open_interest": 0,
          "ratio": null,
          "price": 4.59,
          "premium": 533817,
          "iv": 0.2306,
          "dte": 34
        }
      ]
    },
    "GLD": {
      "price": 341.6819,
      "price_change": 2.65,
      "price_change_pct": 0.78,
      "iv30": 26.49,
      "iv30_change": 0.0,
      "as_of": "2026-12-12 00:43:51",
      "contracts": 8004,
      "total_call_oi": 3592200,
      "total_put_oi": 1471077,
      "total_call_vol": 96037,
      "total_put_vol": 94564,
      "put_call_oi_ratio": 0.41,
      "put_call_vol_ratio": 0.98,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-17",
          "dte": 5,
          "atm_strike": 342.0,
          "straddle": 9.6,
          "expected_move": 8.16,
          "expected_move_pct": 2.39,
          "upper": 349.84,
          "lower": 333.52,
          "atm_iv": 27.4
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 27,
          "atm_strike": 342.0,
          "straddle": 19.95,
          "expected_move": 16.96,
          "expected_move_pct": 4.96,
          "upper": 358.64,
          "lower": 324.72,
          "atm_iv": 26.3
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 69,
          "atm_strike": 340.0,
          "straddle": 31.55,
          "expected_move": 26.82,
          "expected_move_pct": 7.85,
          "upper": 368.5,
          "lower": 314.86,
          "atm_iv": 26.3
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 450.0,
          "oi": 153920,
          "vol": 229
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 84580,
          "vol": 3326
        },
        "max_pain": 350.0,
        "top_call_oi": [
          {
            "strike": 450.0,
            "oi": 153920
          },
          {
            "strike": 490.0,
            "oi": 139083
          },
          {
            "strike": 485.0,
            "oi": 115556
          },
          {
            "strike": 495.0,
            "oi": 83465
          },
          {
            "strike": 400.0,
            "oi": 79830
          }
        ],
        "top_put_oi": [
          {
            "strike": 330.0,
            "oi": 84580
          },
          {
            "strike": 335.0,
            "oi": 79786
          },
          {
            "strike": 350.0,
            "oi": 61454
          },
          {
            "strike": 355.0,
            "oi": 40567
          },
          {
            "strike": 280.0,
            "oi": 39583
          }
        ],
        "gamma_walls": [
          {
            "strike": 335.0,
            "net_gex": -129126684,
            "call_oi": 3939,
            "put_oi": 79786
          },
          {
            "strike": 330.0,
            "net_gex": -114101196,
            "call_oi": 8015,
            "put_oi": 84580
          },
          {
            "strike": 320.0,
            "net_gex": -37176330,
            "call_oi": 6362,
            "put_oi": 39348
          },
          {
            "strike": 355.0,
            "net_gex": -35016298,
            "call_oi": 17670,
            "put_oi": 40567
          },
          {
            "strike": 353.0,
            "net_gex": 33859363,
            "call_oi": 19891,
            "put_oi": 967
          },
          {
            "strike": 340.0,
            "net_gex": -33549915,
            "call_oi": 12170,
            "put_oi": 22871
          }
        ]
      },
      "flagged_count": 2,
      "flagged_call_premium": 632001,
      "flagged_put_premium": 579150,
      "ok": true,
      "slug": "xauusd",
      "name": "Gold ETF",
      "min_premium": 250000,
      "flagged": [
        {
          "expiry": "2026-12-24",
          "type": "call",
          "strike": 341.0,
          "volume": 879,
          "open_interest": 159,
          "ratio": 5.5,
          "price": 7.19,
          "premium": 632001,
          "iv": 0.2709,
          "dte": 12
        },
        {
          "expiry": "2027-05-21",
          "type": "put",
          "strike": 300.0,
          "volume": 810,
          "open_interest": 149,
          "ratio": 5.4,
          "price": 7.15,
          "premium": 579150,
          "iv": 0.2784,
          "dte": 160
        }
      ]
    },
    "USO": {
      "price": 135.44,
      "price_change": -0.89,
      "price_change_pct": -0.65,
      "iv30": 32.66,
      "iv30_change": -0.68,
      "as_of": "2026-12-11 01:04:55",
      "contracts": 5616,
      "total_call_oi": 579524,
      "total_put_oi": 733293,
      "total_call_vol": 34711,
      "total_put_vol": 15488,
      "put_call_oi_ratio": 1.27,
      "put_call_vol_ratio": 0.45,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-16",
          "dte": 4,
          "atm_strike": 135.0,
          "straddle": 4.59,
          "expected_move": 3.91,
          "expected_move_pct": 2.88,
          "upper": 139.35,
          "lower": 131.53,
          "atm_iv": 32.1
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 27,
          "atm_strike": 135.5,
          "straddle": 10.05,
          "expected_move": 8.54,
          "expected_move_pct": 6.31,
          "upper": 143.98,
          "lower": 126.9,
          "atm_iv": 32.7
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 69,
          "atm_strike": 135.0,
          "straddle": 17.1,
          "expected_move": 14.54,
          "expected_move_pct": 10.73,
          "upper": 149.97,
          "lower": 120.91,
          "atm_iv": 35.7
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 145.0,
          "oi": 18942,
          "vol": 816
        },
        "put_wall": {
          "strike": 100.0,
          "oi": 25664,
          "vol": 58
        },
        "max_pain": 135.0,
        "top_call_oi": [
          {
            "strike": 145.0,
            "oi": 18942
          },
          {
            "strike": 200.0,
            "oi": 18322
          },
          {
            "strike": 170.0,
            "oi": 17644
          },
          {
            "strike": 160.0,
            "oi": 14850
          },
          {
            "strike": 150.0,
            "oi": 12816
          }
        ],
        "top_put_oi": [
          {
            "strike": 100.0,
            "oi": 25664
          },
          {
            "strike": 80.0,
            "oi": 23790
          },
          {
            "strike": 120.0,
            "oi": 15578
          },
          {
            "strike": 130.0,
            "oi": 14866
          },
          {
            "strike": 90.0,
            "oi": 12440
          }
        ],
        "gamma_walls": [
          {
            "strike": 145.0,
            "net_gex": 8013443,
            "call_oi": 18942,
            "put_oi": 2950
          },
          {
            "strike": 130.0,
            "net_gex": -6311101,
            "call_oi": 3862,
            "put_oi": 14866
          },
          {
            "strike": 148.0,
            "net_gex": 3841023,
            "call_oi": 11733,
            "put_oi": 781
          },
          {
            "strike": 144.0,
            "net_gex": 3714677,
            "call_oi": 8539,
            "put_oi": 625
          },
          {
            "strike": 135.0,
            "net_gex": -3389088,
            "call_oi": 4421,
            "put_oi": 7618
          },
          {
            "strike": 150.0,
            "net_gex": 3075985,
            "call_oi": 12816,
            "put_oi": 3508
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 451000,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "oil",
      "name": "WTI Crude Oil ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2026-12-24",
          "type": "call",
          "strike": 135.0,
          "volume": 1000,
          "open_interest": 60,
          "ratio": 16.7,
          "price": 4.51,
          "premium": 451000,
          "iv": 0.3231,
          "dte": 12
        }
      ]
    },
    "SLV": {
      "price": 39.47,
      "price_change": 0.05,
      "price_change_pct": 0.13,
      "iv30": 47.93,
      "iv30_change": -3.5,
      "as_of": "2026-12-12 00:43:51",
      "contracts": 5008,
      "total_call_oi": 4264441,
      "total_put_oi": 1557703,
      "total_call_vol": 188711,
      "total_put_vol": 92441,
      "put_call_oi_ratio": 0.37,
      "put_call_vol_ratio": 0.49,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-16",
          "dte": 4,
          "atm_strike": 39.5,
          "straddle": 1.76,
          "expected_move": 1.5,
          "expected_move_pct": 3.8,
          "upper": 40.97,
          "lower": 37.97,
          "atm_iv": 47.9
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 27,
          "atm_strike": 39.5,
          "straddle": 4.17,
          "expected_move": 3.55,
          "expected_move_pct": 8.99,
          "upper": 43.02,
          "lower": 35.92,
          "atm_iv": 47.9
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 69,
          "atm_strike": 39.0,
          "straddle": 6.49,
          "expected_move": 5.51,
          "expected_move_pct": 13.97,
          "upper": 44.98,
          "lower": 33.96,
          "atm_iv": 47.3
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 60.0,
          "oi": 122468,
          "vol": 1328
        },
        "put_wall": {
          "strike": 35.0,
          "oi": 65380,
          "vol": 5345
        },
        "max_pain": 43.5,
        "top_call_oi": [
          {
            "strike": 60.0,
            "oi": 122468
          },
          {
            "strike": 100.0,
            "oi": 115316
          },
          {
            "strike": 210.0,
            "oi": 106272
          },
          {
            "strike": 55.0,
            "oi": 100976
          },
          {
            "strike": 50.0,
            "oi": 93400
          }
        ],
        "top_put_oi": [
          {
            "strike": 35.0,
            "oi": 65380
          },
          {
            "strike": 30.0,
            "oi": 59539
          },
          {
            "strike": 45.0,
            "oi": 54384
          },
          {
            "strike": 50.0,
            "oi": 42398
          },
          {
            "strike": 28.0,
            "oi": 33285
          }
        ],
        "gamma_walls": [
          {
            "strike": 40.0,
            "net_gex": 3795305,
            "call_oi": 60330,
            "put_oi": 33178
          },
          {
            "strike": 43.5,
            "net_gex": 3478353,
            "call_oi": 40693,
            "put_oi": 2387
          },
          {
            "strike": 36.5,
            "net_gex": -2724270,
            "call_oi": 337,
            "put_oi": 30134
          },
          {
            "strike": 35.0,
            "net_gex": -2690944,
            "call_oi": 25611,
            "put_oi": 65380
          },
          {
            "strike": 43.0,
            "net_gex": 2260360,
            "call_oi": 40056,
            "put_oi": 15634
          },
          {
            "strike": 46.0,
            "net_gex": 1684527,
            "call_oi": 53892,
            "put_oi": 20772
          }
        ]
      },
      "flagged_count": 5,
      "flagged_call_premium": 4121746,
      "flagged_put_premium": 1402312,
      "ok": true,
      "slug": "xagusd",
      "name": "Silver ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-04-16",
          "type": "call",
          "strike": 35.0,
          "volume": 5015,
          "open_interest": 329,
          "ratio": 15.2,
          "price": 7.0,
          "premium": 3510500,
          "iv": 0.4791,
          "dte": 125
        },
        {
          "expiry": "2027-02-19",
          "type": "put",
          "strike": 55.0,
          "volume": 808,
          "open_interest": 97,
          "ratio": 8.3,
          "price": 15.85,
          "premium": 1280680,
          "iv": 0.5561,
          "dte": 69
        },
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 40.0,
          "volume": 2047,
          "open_interest": 401,
          "ratio": 5.1,
          "price": 1.83,
          "premium": 374601,
          "iv": 0.4752,
          "dte": 27
        },
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 45.0,
          "volume": 2491,
          "open_interest": 24,
          "ratio": 103.8,
          "price": 0.95,
          "premium": 236645,
          "iv": 0.4742,
          "dte": 48
        },
        {
          "expiry": "2026-12-31",
          "type": "put",
          "strike": 37.5,
          "volume": 1267,
          "open_interest": 290,
          "ratio": 4.4,
          "price": 0.96,
          "premium": 121632,
          "iv": 0.4953,
          "dte": 19
        }
      ]
    }
  }
};
