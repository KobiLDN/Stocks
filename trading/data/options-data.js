window.OPTIONS_DATA = {
  "generated": "2026-12-31T15:37:27Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 725.855,
      "price_change": -3.75,
      "price_change_pct": -0.51,
      "iv30": 14.1,
      "iv30_change": 0.68,
      "as_of": "2026-12-31 15:36:31",
      "contracts": 14570,
      "total_call_oi": 7051600,
      "total_put_oi": 9402284,
      "total_call_vol": 833669,
      "total_put_vol": 1437745,
      "put_call_oi_ratio": 1.33,
      "put_call_vol_ratio": 1.72,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-05",
          "dte": 5,
          "atm_strike": 726.0,
          "straddle": 8.32,
          "expected_move": 7.07,
          "expected_move_pct": 0.97,
          "upper": 732.93,
          "lower": 718.78,
          "atm_iv": 11.9
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 29,
          "atm_strike": 726.0,
          "straddle": 24.0,
          "expected_move": 20.4,
          "expected_move_pct": 2.81,
          "upper": 746.25,
          "lower": 705.46,
          "atm_iv": 14.4
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 78,
          "atm_strike": 725.0,
          "straddle": 43.0,
          "expected_move": 36.55,
          "expected_move_pct": 5.03,
          "upper": 762.4,
          "lower": 689.31,
          "atm_iv": 15.7
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 750.0,
          "oi": 353580,
          "vol": 32489
        },
        "put_wall": {
          "strike": 700.0,
          "oi": 139084,
          "vol": 14333
        },
        "max_pain": 729.0,
        "top_call_oi": [
          {
            "strike": 750.0,
            "oi": 353580
          },
          {
            "strike": 775.0,
            "oi": 194603
          },
          {
            "strike": 755.0,
            "oi": 192799
          },
          {
            "strike": 765.0,
            "oi": 183512
          },
          {
            "strike": 740.0,
            "oi": 129429
          }
        ],
        "top_put_oi": [
          {
            "strike": 700.0,
            "oi": 139084
          },
          {
            "strike": 650.0,
            "oi": 126876
          },
          {
            "strike": 605.0,
            "oi": 109977
          },
          {
            "strike": 660.0,
            "oi": 109307
          },
          {
            "strike": 550.0,
            "oi": 108322
          }
        ],
        "gamma_walls": [
          {
            "strike": 750.0,
            "net_gex": 1106220410,
            "call_oi": 353580,
            "put_oi": 25170
          },
          {
            "strike": 720.0,
            "net_gex": -1027387108,
            "call_oi": 25344,
            "put_oi": 103775
          },
          {
            "strike": 723.0,
            "net_gex": -911600938,
            "call_oi": 8185,
            "put_oi": 39893
          },
          {
            "strike": 730.0,
            "net_gex": -675014680,
            "call_oi": 62790,
            "put_oi": 92568
          },
          {
            "strike": 755.0,
            "net_gex": 567086234,
            "call_oi": 192799,
            "put_oi": 3000
          },
          {
            "strike": 725.0,
            "net_gex": -546942270,
            "call_oi": 39841,
            "put_oi": 71754
          }
        ]
      },
      "flagged_count": 0,
      "flagged_call_premium": 0,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": []
    },
    "QQQ": {
      "price": 665.06,
      "price_change": -4.57,
      "price_change_pct": -0.68,
      "iv30": 20.46,
      "iv30_change": 0.72,
      "as_of": "2026-12-31 15:36:27",
      "contracts": 11772,
      "total_call_oi": 5731392,
      "total_put_oi": 6846655,
      "total_call_vol": 633414,
      "total_put_vol": 731165,
      "put_call_oi_ratio": 1.19,
      "put_call_vol_ratio": 1.15,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-05",
          "dte": 5,
          "atm_strike": 665.0,
          "straddle": 10.88,
          "expected_move": 9.24,
          "expected_move_pct": 1.39,
          "upper": 674.3,
          "lower": 655.82,
          "atm_iv": 17.1
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 29,
          "atm_strike": 665.0,
          "straddle": 31.41,
          "expected_move": 26.7,
          "expected_move_pct": 4.01,
          "upper": 691.76,
          "lower": 638.36,
          "atm_iv": 20.7
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 78,
          "atm_strike": 665.0,
          "straddle": 55.32,
          "expected_move": 47.02,
          "expected_move_pct": 7.07,
          "upper": 712.08,
          "lower": 618.04,
          "atm_iv": 22.3
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 700.0,
          "oi": 136151,
          "vol": 6242
        },
        "put_wall": {
          "strike": 600.0,
          "oi": 145760,
          "vol": 1759
        },
        "max_pain": 667.0,
        "top_call_oi": [
          {
            "strike": 700.0,
            "oi": 136151
          },
          {
            "strike": 680.0,
            "oi": 133919
          },
          {
            "strike": 695.0,
            "oi": 107004
          },
          {
            "strike": 690.0,
            "oi": 84619
          },
          {
            "strike": 715.0,
            "oi": 68698
          }
        ],
        "top_put_oi": [
          {
            "strike": 600.0,
            "oi": 145760
          },
          {
            "strike": 630.0,
            "oi": 135397
          },
          {
            "strike": 625.0,
            "oi": 120886
          },
          {
            "strike": 620.0,
            "oi": 110031
          },
          {
            "strike": 650.0,
            "oi": 106854
          }
        ],
        "gamma_walls": [
          {
            "strike": 660.0,
            "net_gex": -521809932,
            "call_oi": 40842,
            "put_oi": 98563
          },
          {
            "strike": 680.0,
            "net_gex": 413277180,
            "call_oi": 133919,
            "put_oi": 47143
          },
          {
            "strike": 695.0,
            "net_gex": 345384277,
            "call_oi": 107004,
            "put_oi": 4988
          },
          {
            "strike": 650.0,
            "net_gex": -330040281,
            "call_oi": 39070,
            "put_oi": 106854
          },
          {
            "strike": 665.0,
            "net_gex": -316452456,
            "call_oi": 36936,
            "put_oi": 54692
          },
          {
            "strike": 655.0,
            "net_gex": -305010739,
            "call_oi": 19021,
            "put_oi": 74290
          }
        ]
      },
      "flagged_count": 5,
      "flagged_call_premium": 9838922,
      "flagged_put_premium": 9071568,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-06-30",
          "type": "put",
          "strike": 665.0,
          "volume": 1700,
          "open_interest": 295,
          "ratio": 5.8,
          "price": 38.36,
          "premium": 6521200,
          "iv": 0.2386,
          "dte": 181
        },
        {
          "expiry": "2027-06-30",
          "type": "call",
          "strike": 690.0,
          "volume": 1702,
          "open_interest": 258,
          "ratio": 6.6,
          "price": 37.91,
          "premium": 6452282,
          "iv": 0.2249,
          "dte": 181
        },
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 665.0,
          "volume": 4110,
          "open_interest": 870,
          "ratio": 4.7,
          "price": 8.24,
          "premium": 3386640,
          "iv": 0.1994,
          "dte": 8
        },
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 631.0,
          "volume": 2656,
          "open_interest": 105,
          "ratio": 25.3,
          "price": 5.78,
          "premium": 1535168,
          "iv": 0.2523,
          "dte": 29
        },
        {
          "expiry": "2027-01-22",
          "type": "put",
          "strike": 645.0,
          "volume": 1692,
          "open_interest": 471,
          "ratio": 3.6,
          "price": 6.0,
          "premium": 1015200,
          "iv": 0.2284,
          "dte": 22
        }
      ]
    },
    "IWM": {
      "price": 260.45,
      "price_change": -2.0,
      "price_change_pct": -0.76,
      "iv30": 16.98,
      "iv30_change": 0.63,
      "as_of": "2026-12-31 15:36:30",
      "contracts": 6354,
      "total_call_oi": 2552776,
      "total_put_oi": 5516445,
      "total_call_vol": 123271,
      "total_put_vol": 269797,
      "put_call_oi_ratio": 2.16,
      "put_call_vol_ratio": 2.19,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-05",
          "dte": 5,
          "atm_strike": 260.0,
          "straddle": 3.42,
          "expected_move": 2.91,
          "expected_move_pct": 1.12,
          "upper": 263.36,
          "lower": 257.54,
          "atm_iv": 13.6
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 29,
          "atm_strike": 260.0,
          "straddle": 10.29,
          "expected_move": 8.75,
          "expected_move_pct": 3.36,
          "upper": 269.2,
          "lower": 251.7,
          "atm_iv": 17.3
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 78,
          "atm_strike": 260.0,
          "straddle": 18.12,
          "expected_move": 15.4,
          "expected_move_pct": 5.91,
          "upper": 275.85,
          "lower": 245.05,
          "atm_iv": 18.6
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 280.0,
          "oi": 73616,
          "vol": 1044
        },
        "put_wall": {
          "strike": 255.0,
          "oi": 207047,
          "vol": 9096
        },
        "max_pain": 265.0,
        "top_call_oi": [
          {
            "strike": 280.0,
            "oi": 73616
          },
          {
            "strike": 295.0,
            "oi": 67212
          },
          {
            "strike": 290.0,
            "oi": 66220
          },
          {
            "strike": 300.0,
            "oi": 52900
          },
          {
            "strike": 285.0,
            "oi": 50995
          }
        ],
        "top_put_oi": [
          {
            "strike": 255.0,
            "oi": 207047
          },
          {
            "strike": 250.0,
            "oi": 168356
          },
          {
            "strike": 260.0,
            "oi": 138015
          },
          {
            "strike": 254.0,
            "oi": 117319
          },
          {
            "strike": 240.0,
            "oi": 100712
          }
        ],
        "gamma_walls": [
          {
            "strike": 260.0,
            "net_gex": -700675670,
            "call_oi": 17155,
            "put_oi": 138015
          },
          {
            "strike": 255.0,
            "net_gex": -407866940,
            "call_oi": 6074,
            "put_oi": 207047
          },
          {
            "strike": 262.0,
            "net_gex": -353399610,
            "call_oi": 4629,
            "put_oi": 63985
          },
          {
            "strike": 254.0,
            "net_gex": -240498656,
            "call_oi": 964,
            "put_oi": 117319
          },
          {
            "strike": 250.0,
            "net_gex": -193122516,
            "call_oi": 6959,
            "put_oi": 168356
          },
          {
            "strike": 253.0,
            "net_gex": -147666430,
            "call_oi": 297,
            "put_oi": 78464
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 0,
      "flagged_put_premium": 1304000,
      "ok": true,
      "slug": "russell",
      "name": "Russell 2000 ETF",
      "min_premium": 500000,
      "flagged": [
        {
          "expiry": "2027-10-15",
          "type": "put",
          "strike": 225.0,
          "volume": 2000,
          "open_interest": 239,
          "ratio": 8.4,
          "price": 6.52,
          "premium": 1304000,
          "iv": 0.2513,
          "dte": 288
        }
      ]
    },
    "GLD": {
      "price": 328.33,
      "price_change": 6.1,
      "price_change_pct": 1.89,
      "iv30": 26.06,
      "iv30_change": 0.89,
      "as_of": "2026-12-31 15:36:24",
      "contracts": 7574,
      "total_call_oi": 3068367,
      "total_put_oi": 1311031,
      "total_call_vol": 43009,
      "total_put_vol": 23063,
      "put_call_oi_ratio": 0.43,
      "put_call_vol_ratio": 0.54,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-05",
          "dte": 5,
          "atm_strike": 328.0,
          "straddle": 6.6,
          "expected_move": 5.61,
          "expected_move_pct": 1.71,
          "upper": 333.94,
          "lower": 322.72,
          "atm_iv": 20.9
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 29,
          "atm_strike": 328.0,
          "straddle": 19.4,
          "expected_move": 16.49,
          "expected_move_pct": 5.02,
          "upper": 344.82,
          "lower": 311.84,
          "atm_iv": 26.0
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 78,
          "atm_strike": 330.0,
          "straddle": 30.83,
          "expected_move": 26.2,
          "expected_move_pct": 7.98,
          "upper": 354.53,
          "lower": 302.13,
          "atm_iv": 25.2
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 490.0,
          "oi": 81353,
          "vol": 0
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 75516,
          "vol": 191
        },
        "max_pain": 339.0,
        "top_call_oi": [
          {
            "strike": 490.0,
            "oi": 81353
          },
          {
            "strike": 450.0,
            "oi": 80272
          },
          {
            "strike": 495.0,
            "oi": 79029
          },
          {
            "strike": 485.0,
            "oi": 52768
          },
          {
            "strike": 350.0,
            "oi": 49587
          }
        ],
        "top_put_oi": [
          {
            "strike": 330.0,
            "oi": 75516
          },
          {
            "strike": 335.0,
            "oi": 73373
          },
          {
            "strike": 350.0,
            "oi": 48336
          },
          {
            "strike": 280.0,
            "oi": 38419
          },
          {
            "strike": 320.0,
            "oi": 37388
          }
        ],
        "gamma_walls": [
          {
            "strike": 335.0,
            "net_gex": -151783197,
            "call_oi": 7946,
            "put_oi": 73373
          },
          {
            "strike": 330.0,
            "net_gex": -115212246,
            "call_oi": 14435,
            "put_oi": 75516
          },
          {
            "strike": 320.0,
            "net_gex": -62463262,
            "call_oi": 6514,
            "put_oi": 37388
          },
          {
            "strike": 325.0,
            "net_gex": -33624631,
            "call_oi": 6338,
            "put_oi": 11872
          },
          {
            "strike": 310.0,
            "net_gex": -17837699,
            "call_oi": 2487,
            "put_oi": 17769
          },
          {
            "strike": 360.0,
            "net_gex": 17539878,
            "call_oi": 32051,
            "put_oi": 3538
          }
        ]
      },
      "flagged_count": 0,
      "flagged_call_premium": 0,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "xauusd",
      "name": "Gold ETF",
      "min_premium": 250000,
      "flagged": []
    },
    "USO": {
      "price": 137.35,
      "price_change": 7.04,
      "price_change_pct": 5.4,
      "iv30": 40.11,
      "iv30_change": 5.22,
      "as_of": "2026-12-31 15:36:32",
      "contracts": 5540,
      "total_call_oi": 568111,
      "total_put_oi": 687616,
      "total_call_vol": 40655,
      "total_put_vol": 19291,
      "put_call_oi_ratio": 1.21,
      "put_call_vol_ratio": 0.47,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-06",
          "dte": 6,
          "atm_strike": 137.0,
          "straddle": 6.01,
          "expected_move": 5.11,
          "expected_move_pct": 3.72,
          "upper": 142.46,
          "lower": 132.24,
          "atm_iv": 42.0
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 29,
          "atm_strike": 137.5,
          "straddle": 12.43,
          "expected_move": 10.56,
          "expected_move_pct": 7.69,
          "upper": 147.91,
          "lower": 126.79,
          "atm_iv": 40.0
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 78,
          "atm_strike": 137.0,
          "straddle": 20.2,
          "expected_move": 17.17,
          "expected_move_pct": 12.5,
          "upper": 154.52,
          "lower": 120.18,
          "atm_iv": 40.0
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 144.0,
          "oi": 19945,
          "vol": 683
        },
        "put_wall": {
          "strike": 120.0,
          "oi": 16956,
          "vol": 465
        },
        "max_pain": 130.0,
        "top_call_oi": [
          {
            "strike": 144.0,
            "oi": 19945
          },
          {
            "strike": 200.0,
            "oi": 17790
          },
          {
            "strike": 150.0,
            "oi": 16481
          },
          {
            "strike": 145.0,
            "oi": 14322
          },
          {
            "strike": 160.0,
            "oi": 11405
          }
        ],
        "top_put_oi": [
          {
            "strike": 120.0,
            "oi": 16956
          },
          {
            "strike": 80.0,
            "oi": 15398
          },
          {
            "strike": 100.0,
            "oi": 13443
          },
          {
            "strike": 115.0,
            "oi": 11536
          },
          {
            "strike": 110.0,
            "oi": 11043
          }
        ],
        "gamma_walls": [
          {
            "strike": 138.0,
            "net_gex": 13457317,
            "call_oi": 4733,
            "put_oi": 689
          },
          {
            "strike": 144.0,
            "net_gex": 10452298,
            "call_oi": 19945,
            "put_oi": 237
          },
          {
            "strike": 145.0,
            "net_gex": 5646580,
            "call_oi": 14322,
            "put_oi": 1600
          },
          {
            "strike": 150.0,
            "net_gex": 4602745,
            "call_oi": 16481,
            "put_oi": 1583
          },
          {
            "strike": 142.0,
            "net_gex": 3890890,
            "call_oi": 7158,
            "put_oi": 342
          },
          {
            "strike": 137.5,
            "net_gex": 3366763,
            "call_oi": 4165,
            "put_oi": 58
          }
        ]
      },
      "flagged_count": 3,
      "flagged_call_premium": 3584350,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "oil",
      "name": "WTI Crude Oil ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-07-16",
          "type": "call",
          "strike": 180.0,
          "volume": 4008,
          "open_interest": 37,
          "ratio": 108.3,
          "price": 4.97,
          "premium": 1991976,
          "iv": 0.4057,
          "dte": 197
        },
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 139.0,
          "volume": 3158,
          "open_interest": 268,
          "ratio": 11.8,
          "price": 3.05,
          "premium": 963190,
          "iv": 0.4402,
          "dte": 8
        },
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 143.0,
          "volume": 3277,
          "open_interest": 58,
          "ratio": 56.5,
          "price": 1.92,
          "premium": 629184,
          "iv": 0.4748,
          "dte": 8
        }
      ]
    },
    "SLV": {
      "price": 38.57,
      "price_change": 2.15,
      "price_change_pct": 5.9,
      "iv30": 47.44,
      "iv30_change": 2.74,
      "as_of": "2026-12-31 15:36:19",
      "contracts": 4674,
      "total_call_oi": 4092123,
      "total_put_oi": 1344823,
      "total_call_vol": 76142,
      "total_put_vol": 39062,
      "put_call_oi_ratio": 0.33,
      "put_call_vol_ratio": 0.51,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-04",
          "dte": 4,
          "atm_strike": 38.5,
          "straddle": 1.1,
          "expected_move": 0.94,
          "expected_move_pct": 2.42,
          "upper": 39.51,
          "lower": 37.63,
          "atm_iv": 33.1
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 29,
          "atm_strike": 38.5,
          "straddle": 4.12,
          "expected_move": 3.51,
          "expected_move_pct": 9.09,
          "upper": 42.08,
          "lower": 35.06,
          "atm_iv": 47.3
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 78,
          "atm_strike": 39.0,
          "straddle": 6.6,
          "expected_move": 5.61,
          "expected_move_pct": 14.54,
          "upper": 44.18,
          "lower": 32.96,
          "atm_iv": 46.2
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 210.0,
          "oi": 105760,
          "vol": 0
        },
        "put_wall": {
          "strike": 30.0,
          "oi": 37675,
          "vol": 198
        },
        "max_pain": 40.0,
        "top_call_oi": [
          {
            "strike": 210.0,
            "oi": 105760
          },
          {
            "strike": 100.0,
            "oi": 87694
          },
          {
            "strike": 50.0,
            "oi": 82577
          },
          {
            "strike": 40.0,
            "oi": 74313
          },
          {
            "strike": 55.0,
            "oi": 72436
          }
        ],
        "top_put_oi": [
          {
            "strike": 30.0,
            "oi": 37675
          },
          {
            "strike": 35.0,
            "oi": 36721
          },
          {
            "strike": 45.0,
            "oi": 34245
          },
          {
            "strike": 40.0,
            "oi": 33308
          },
          {
            "strike": 36.5,
            "oi": 27842
          }
        ],
        "gamma_walls": [
          {
            "strike": 39.0,
            "net_gex": 6433221,
            "call_oi": 18607,
            "put_oi": 8328
          },
          {
            "strike": 40.0,
            "net_gex": 6074127,
            "call_oi": 74313,
            "put_oi": 33308
          },
          {
            "strike": 43.5,
            "net_gex": 4947833,
            "call_oi": 63372,
            "put_oi": 2004
          },
          {
            "strike": 36.5,
            "net_gex": -3138492,
            "call_oi": 2894,
            "put_oi": 27842
          },
          {
            "strike": 43.0,
            "net_gex": 3001530,
            "call_oi": 48017,
            "put_oi": 2360
          },
          {
            "strike": 38.5,
            "net_gex": 2607925,
            "call_oi": 5667,
            "put_oi": 2904
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 127098,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "xagusd",
      "name": "Silver ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-01-22",
          "type": "call",
          "strike": 39.5,
          "volume": 921,
          "open_interest": 183,
          "ratio": 5.0,
          "price": 1.38,
          "premium": 127098,
          "iv": 0.4646,
          "dte": 22
        }
      ]
    }
  }
};
