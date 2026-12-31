window.OPTIONS_DATA = {
  "generated": "2026-12-31T20:38:42Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 723.43,
      "price_change": -6.18,
      "price_change_pct": -0.85,
      "iv30": 14.42,
      "iv30_change": 1.0,
      "as_of": "2026-12-31 20:37:41",
      "contracts": 14570,
      "total_call_oi": 7051600,
      "total_put_oi": 9402284,
      "total_call_vol": 4703970,
      "total_put_vol": 7279125,
      "put_call_oi_ratio": 1.33,
      "put_call_vol_ratio": 1.55,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-05",
          "dte": 5,
          "atm_strike": 723.0,
          "straddle": 8.08,
          "expected_move": 6.87,
          "expected_move_pct": 0.95,
          "upper": 730.3,
          "lower": 716.56,
          "atm_iv": 11.8
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 29,
          "atm_strike": 723.0,
          "straddle": 24.46,
          "expected_move": 20.79,
          "expected_move_pct": 2.87,
          "upper": 744.22,
          "lower": 702.64,
          "atm_iv": 14.8
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 78,
          "atm_strike": 725.0,
          "straddle": 42.89,
          "expected_move": 36.46,
          "expected_move_pct": 5.04,
          "upper": 759.89,
          "lower": 686.97,
          "atm_iv": 15.8
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 750.0,
          "oi": 353580,
          "vol": 66894
        },
        "put_wall": {
          "strike": 700.0,
          "oi": 139084,
          "vol": 69031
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
            "strike": 723.0,
            "net_gex": -1946631809,
            "call_oi": 8185,
            "put_oi": 39893
          },
          {
            "strike": 720.0,
            "net_gex": -1290460701,
            "call_oi": 25344,
            "put_oi": 103775
          },
          {
            "strike": 750.0,
            "net_gex": 864885722,
            "call_oi": 353580,
            "put_oi": 25170
          },
          {
            "strike": 725.0,
            "net_gex": -625387918,
            "call_oi": 39841,
            "put_oi": 71754
          },
          {
            "strike": 724.0,
            "net_gex": -575119900,
            "call_oi": 5798,
            "put_oi": 18411
          },
          {
            "strike": 715.0,
            "net_gex": -484558621,
            "call_oi": 28655,
            "put_oi": 80343
          }
        ]
      },
      "flagged_count": 18,
      "flagged_call_premium": 23022834,
      "flagged_put_premium": 42715895,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-03-19",
          "type": "put",
          "strike": 615.0,
          "volume": 48041,
          "open_interest": 6497,
          "ratio": 7.4,
          "price": 3.04,
          "premium": 14604464,
          "iv": 0.2649,
          "dte": 78
        },
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 691.0,
          "volume": 18069,
          "open_interest": 325,
          "ratio": 55.6,
          "price": 4.06,
          "premium": 7336014,
          "iv": 0.192,
          "dte": 29
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 720.0,
          "volume": 15467,
          "open_interest": 3921,
          "ratio": 3.9,
          "price": 4.35,
          "premium": 6728145,
          "iv": 0.1442,
          "dte": 8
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
          "iv": 0.1739,
          "dte": 442
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 723.0,
          "volume": 5526,
          "open_interest": 934,
          "ratio": 5.9,
          "price": 9.55,
          "premium": 5277330,
          "iv": 0.145,
          "dte": 15
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 722.0,
          "volume": 3624,
          "open_interest": 992,
          "ratio": 3.7,
          "price": 10.2,
          "premium": 3696480,
          "iv": 0.1464,
          "dte": 15
        },
        {
          "expiry": "2028-03-17",
          "type": "put",
          "strike": 680.0,
          "volume": 800,
          "open_interest": 33,
          "ratio": 24.2,
          "price": 33.97,
          "premium": 2717600,
          "iv": 0.2108,
          "dte": 442
        },
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 723.0,
          "volume": 3487,
          "open_interest": 838,
          "ratio": 4.2,
          "price": 6.63,
          "premium": 2311881,
          "iv": 0.1393,
          "dte": 8
        },
        {
          "expiry": "2027-02-05",
          "type": "put",
          "strike": 725.0,
          "volume": 1627,
          "open_interest": 119,
          "ratio": 13.7,
          "price": 13.18,
          "premium": 2144386,
          "iv": 0.1483,
          "dte": 36
        },
        {
          "expiry": "2027-01-22",
          "type": "put",
          "strike": 745.0,
          "volume": 923,
          "open_interest": 107,
          "ratio": 8.6,
          "price": 22.25,
          "premium": 2053675,
          "iv": 0.1121,
          "dte": 22
        }
      ]
    },
    "QQQ": {
      "price": 662.93,
      "price_change": -6.7,
      "price_change_pct": -1.0,
      "iv30": 20.62,
      "iv30_change": 0.89,
      "as_of": "2026-12-31 20:37:37",
      "contracts": 11772,
      "total_call_oi": 5731392,
      "total_put_oi": 6846655,
      "total_call_vol": 3400558,
      "total_put_vol": 3803365,
      "put_call_oi_ratio": 1.19,
      "put_call_vol_ratio": 1.12,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-05",
          "dte": 5,
          "atm_strike": 663.0,
          "straddle": 10.3,
          "expected_move": 8.76,
          "expected_move_pct": 1.32,
          "upper": 671.68,
          "lower": 654.17,
          "atm_iv": 16.5
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 29,
          "atm_strike": 663.0,
          "straddle": 31.41,
          "expected_move": 26.7,
          "expected_move_pct": 4.03,
          "upper": 689.63,
          "lower": 636.23,
          "atm_iv": 20.9
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 78,
          "atm_strike": 665.0,
          "straddle": 54.88,
          "expected_move": 46.64,
          "expected_move_pct": 7.04,
          "upper": 709.57,
          "lower": 616.29,
          "atm_iv": 22.2
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 700.0,
          "oi": 136151,
          "vol": 25066
        },
        "put_wall": {
          "strike": 600.0,
          "oi": 145760,
          "vol": 12494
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
            "net_gex": -658473057,
            "call_oi": 40842,
            "put_oi": 98563
          },
          {
            "strike": 665.0,
            "net_gex": -418857808,
            "call_oi": 36936,
            "put_oi": 54692
          },
          {
            "strike": 661.0,
            "net_gex": -412833073,
            "call_oi": 3137,
            "put_oi": 11654
          },
          {
            "strike": 680.0,
            "net_gex": 343264301,
            "call_oi": 133919,
            "put_oi": 47143
          },
          {
            "strike": 650.0,
            "net_gex": -325663016,
            "call_oi": 39070,
            "put_oi": 106854
          },
          {
            "strike": 695.0,
            "net_gex": 310548419,
            "call_oi": 107004,
            "put_oi": 4988
          }
        ]
      },
      "flagged_count": 23,
      "flagged_call_premium": 38789729,
      "flagged_put_premium": 567890636,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-06-17",
          "type": "put",
          "strike": 620.0,
          "volume": 212181,
          "open_interest": 16541,
          "ratio": 12.8,
          "price": 23.48,
          "premium": 498200988,
          "iv": 0.2645,
          "dte": 168
        },
        {
          "expiry": "2027-05-21",
          "type": "put",
          "strike": 650.0,
          "volume": 7575,
          "open_interest": 2073,
          "ratio": 3.7,
          "price": 30.36,
          "premium": 22997700,
          "iv": 0.2443,
          "dte": 141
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
          "iv": 0.3896,
          "dte": 29
        },
        {
          "expiry": "2027-01-22",
          "type": "put",
          "strike": 635.0,
          "volume": 15355,
          "open_interest": 2228,
          "ratio": 6.9,
          "price": 4.97,
          "premium": 7631435,
          "iv": 0.241,
          "dte": 22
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
          "iv": 0.2382,
          "dte": 181
        },
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 653.0,
          "volume": 5811,
          "open_interest": 100,
          "ratio": 58.1,
          "price": 11.71,
          "premium": 6804681,
          "iv": 0.2213,
          "dte": 29
        },
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 660.0,
          "volume": 6789,
          "open_interest": 844,
          "ratio": 8.0,
          "price": 9.88,
          "premium": 6707532,
          "iv": 0.2024,
          "dte": 8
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
          "iv": 0.225,
          "dte": 181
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
          "iv": 0.2576,
          "dte": 442
        },
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 665.0,
          "volume": 6466,
          "open_interest": 870,
          "ratio": 7.4,
          "price": 7.0,
          "premium": 4526200,
          "iv": 0.195,
          "dte": 8
        }
      ]
    },
    "IWM": {
      "price": 260.09,
      "price_change": -2.36,
      "price_change_pct": -0.9,
      "iv30": 16.95,
      "iv30_change": 0.6,
      "as_of": "2026-12-31 20:37:41",
      "contracts": 6354,
      "total_call_oi": 2552776,
      "total_put_oi": 5516445,
      "total_call_vol": 494830,
      "total_put_vol": 1084238,
      "put_call_oi_ratio": 2.16,
      "put_call_vol_ratio": 2.19,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-05",
          "dte": 5,
          "atm_strike": 260.0,
          "straddle": 3.17,
          "expected_move": 2.69,
          "expected_move_pct": 1.04,
          "upper": 262.78,
          "lower": 257.4,
          "atm_iv": 12.9
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 29,
          "atm_strike": 260.0,
          "straddle": 10.13,
          "expected_move": 8.61,
          "expected_move_pct": 3.31,
          "upper": 268.7,
          "lower": 251.48,
          "atm_iv": 17.1
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 78,
          "atm_strike": 260.0,
          "straddle": 17.97,
          "expected_move": 15.27,
          "expected_move_pct": 5.87,
          "upper": 275.36,
          "lower": 244.82,
          "atm_iv": 18.5
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 280.0,
          "oi": 73616,
          "vol": 9252
        },
        "put_wall": {
          "strike": 255.0,
          "oi": 207047,
          "vol": 31967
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
            "net_gex": -1273839881,
            "call_oi": 17155,
            "put_oi": 138015
          },
          {
            "strike": 255.0,
            "net_gex": -406792443,
            "call_oi": 6074,
            "put_oi": 207047
          },
          {
            "strike": 254.0,
            "net_gex": -250020966,
            "call_oi": 964,
            "put_oi": 117319
          },
          {
            "strike": 262.0,
            "net_gex": -233903843,
            "call_oi": 4629,
            "put_oi": 63985
          },
          {
            "strike": 250.0,
            "net_gex": -197262977,
            "call_oi": 6959,
            "put_oi": 168356
          },
          {
            "strike": 261.0,
            "net_gex": -154273586,
            "call_oi": 3521,
            "put_oi": 18401
          }
        ]
      },
      "flagged_count": 10,
      "flagged_call_premium": 6451001,
      "flagged_put_premium": 28118134,
      "ok": true,
      "slug": "russell",
      "name": "Russell 2000 ETF",
      "min_premium": 500000,
      "flagged": [
        {
          "expiry": "2027-02-19",
          "type": "put",
          "strike": 248.0,
          "volume": 32071,
          "open_interest": 433,
          "ratio": 74.1,
          "price": 3.29,
          "premium": 10551359,
          "iv": 0.2087,
          "dte": 50
        },
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 253.0,
          "volume": 36217,
          "open_interest": 300,
          "ratio": 120.7,
          "price": 2.74,
          "premium": 9923458,
          "iv": 0.1939,
          "dte": 29
        },
        {
          "expiry": "2027-02-19",
          "type": "put",
          "strike": 247.0,
          "volume": 21101,
          "open_interest": 380,
          "ratio": 55.5,
          "price": 2.97,
          "premium": 6266997,
          "iv": 0.2115,
          "dte": 50
        },
        {
          "expiry": "2027-02-19",
          "type": "call",
          "strike": 263.0,
          "volume": 2997,
          "open_interest": 732,
          "ratio": 4.1,
          "price": 5.69,
          "premium": 1705293,
          "iv": 0.1694,
          "dte": 50
        },
        {
          "expiry": "2027-01-22",
          "type": "call",
          "strike": 261.0,
          "volume": 4527,
          "open_interest": 124,
          "ratio": 36.5,
          "price": 3.75,
          "premium": 1697625,
          "iv": 0.1619,
          "dte": 22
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
          "iv": 0.2477,
          "dte": 288
        },
        {
          "expiry": "2027-01-11",
          "type": "call",
          "strike": 263.0,
          "volume": 8285,
          "open_interest": 150,
          "ratio": 55.2,
          "price": 1.44,
          "premium": 1193040,
          "iv": 0.1413,
          "dte": 11
        },
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 263.0,
          "volume": 6236,
          "open_interest": 1579,
          "ratio": 3.9,
          "price": 1.22,
          "premium": 760792,
          "iv": 0.1508,
          "dte": 8
        },
        {
          "expiry": "2027-01-11",
          "type": "call",
          "strike": 262.0,
          "volume": 3224,
          "open_interest": 137,
          "ratio": 23.5,
          "price": 1.83,
          "premium": 589992,
          "iv": 0.1435,
          "dte": 11
        },
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 260.0,
          "volume": 2009,
          "open_interest": 224,
          "ratio": 9.0,
          "price": 2.51,
          "premium": 504259,
          "iv": 0.1581,
          "dte": 8
        }
      ]
    },
    "GLD": {
      "price": 327.55,
      "price_change": 5.32,
      "price_change_pct": 1.65,
      "iv30": 26.5,
      "iv30_change": 1.33,
      "as_of": "2026-12-31 20:37:35",
      "contracts": 7574,
      "total_call_oi": 3068367,
      "total_put_oi": 1311031,
      "total_call_vol": 131442,
      "total_put_vol": 76111,
      "put_call_oi_ratio": 0.43,
      "put_call_vol_ratio": 0.58,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-05",
          "dte": 5,
          "atm_strike": 328.0,
          "straddle": 6.36,
          "expected_move": 5.4,
          "expected_move_pct": 1.65,
          "upper": 332.95,
          "lower": 322.15,
          "atm_iv": 20.7
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 29,
          "atm_strike": 328.0,
          "straddle": 19.62,
          "expected_move": 16.68,
          "expected_move_pct": 5.09,
          "upper": 344.23,
          "lower": 310.87,
          "atm_iv": 26.5
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 78,
          "atm_strike": 330.0,
          "straddle": 31.45,
          "expected_move": 26.73,
          "expected_move_pct": 8.16,
          "upper": 354.28,
          "lower": 300.82,
          "atm_iv": 25.8
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 490.0,
          "oi": 81353,
          "vol": 271
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 75516,
          "vol": 1135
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
            "net_gex": -153822035,
            "call_oi": 7946,
            "put_oi": 73373
          },
          {
            "strike": 330.0,
            "net_gex": -141496717,
            "call_oi": 14435,
            "put_oi": 75516
          },
          {
            "strike": 320.0,
            "net_gex": -59701588,
            "call_oi": 6514,
            "put_oi": 37388
          },
          {
            "strike": 327.0,
            "net_gex": 35072120,
            "call_oi": 2554,
            "put_oi": 2261
          },
          {
            "strike": 328.0,
            "net_gex": 18493234,
            "call_oi": 2071,
            "put_oi": 1865
          },
          {
            "strike": 310.0,
            "net_gex": -18077038,
            "call_oi": 2487,
            "put_oi": 17769
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 289174,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "xauusd",
      "name": "Gold ETF",
      "min_premium": 250000,
      "flagged": [
        {
          "expiry": "2027-01-11",
          "type": "call",
          "strike": 338.0,
          "volume": 1514,
          "open_interest": 3,
          "ratio": 504.7,
          "price": 1.91,
          "premium": 289174,
          "iv": 0.2439,
          "dte": 11
        }
      ]
    },
    "USO": {
      "price": 136.27,
      "price_change": 5.96,
      "price_change_pct": 4.57,
      "iv30": 40.53,
      "iv30_change": 5.65,
      "as_of": "2026-12-31 20:37:43",
      "contracts": 5540,
      "total_call_oi": 568111,
      "total_put_oi": 687616,
      "total_call_vol": 110793,
      "total_put_vol": 49914,
      "put_call_oi_ratio": 1.21,
      "put_call_vol_ratio": 0.45,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-06",
          "dte": 6,
          "atm_strike": 136.0,
          "straddle": 5.84,
          "expected_move": 4.96,
          "expected_move_pct": 3.64,
          "upper": 141.23,
          "lower": 131.31,
          "atm_iv": 41.7
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 29,
          "atm_strike": 136.5,
          "straddle": 12.38,
          "expected_move": 10.52,
          "expected_move_pct": 7.72,
          "upper": 146.79,
          "lower": 125.75,
          "atm_iv": 40.3
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 78,
          "atm_strike": 136.0,
          "straddle": 20.15,
          "expected_move": 17.13,
          "expected_move_pct": 12.57,
          "upper": 153.4,
          "lower": 119.14,
          "atm_iv": 40.3
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 144.0,
          "oi": 19945,
          "vol": 1230
        },
        "put_wall": {
          "strike": 120.0,
          "oi": 16956,
          "vol": 1218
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
            "strike": 144.0,
            "net_gex": 9998641,
            "call_oi": 19945,
            "put_oi": 237
          },
          {
            "strike": 138.0,
            "net_gex": 6342341,
            "call_oi": 4733,
            "put_oi": 689
          },
          {
            "strike": 145.0,
            "net_gex": 5284731,
            "call_oi": 14322,
            "put_oi": 1600
          },
          {
            "strike": 150.0,
            "net_gex": 4200905,
            "call_oi": 16481,
            "put_oi": 1583
          },
          {
            "strike": 137.5,
            "net_gex": 3366844,
            "call_oi": 4165,
            "put_oi": 58
          },
          {
            "strike": 136.0,
            "net_gex": 3124434,
            "call_oi": 3160,
            "put_oi": 897
          }
        ]
      },
      "flagged_count": 8,
      "flagged_call_premium": 7459858,
      "flagged_put_premium": 817860,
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
          "iv": 0.4116,
          "dte": 232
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
          "iv": 0.4095,
          "dte": 197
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
          "iv": 0.4065,
          "dte": 260
        },
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 139.0,
          "volume": 3565,
          "open_interest": 268,
          "ratio": 13.3,
          "price": 2.55,
          "premium": 909075,
          "iv": 0.4482,
          "dte": 8
        },
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 143.0,
          "volume": 3311,
          "open_interest": 58,
          "ratio": 57.1,
          "price": 1.61,
          "premium": 533071,
          "iv": 0.4792,
          "dte": 8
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
          "iv": 0.406,
          "dte": 106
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
          "iv": 0.4642,
          "dte": 50
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 136.0,
          "volume": 592,
          "open_interest": 134,
          "ratio": 4.4,
          "price": 3.25,
          "premium": 192400,
          "iv": 0.432,
          "dte": 8
        }
      ]
    },
    "SLV": {
      "price": 38.275,
      "price_change": 1.85,
      "price_change_pct": 5.09,
      "iv30": 47.76,
      "iv30_change": 3.06,
      "as_of": "2026-12-31 20:37:30",
      "contracts": 4674,
      "total_call_oi": 4092123,
      "total_put_oi": 1344823,
      "total_call_vol": 183168,
      "total_put_vol": 99211,
      "put_call_oi_ratio": 0.33,
      "put_call_vol_ratio": 0.54,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-04",
          "dte": 4,
          "atm_strike": 38.5,
          "straddle": 1.03,
          "expected_move": 0.88,
          "expected_move_pct": 2.29,
          "upper": 39.15,
          "lower": 37.4,
          "atm_iv": 31.4
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 29,
          "atm_strike": 38.5,
          "straddle": 4.14,
          "expected_move": 3.52,
          "expected_move_pct": 9.21,
          "upper": 41.8,
          "lower": 34.75,
          "atm_iv": 47.9
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 78,
          "atm_strike": 38.0,
          "straddle": 6.65,
          "expected_move": 5.65,
          "expected_move_pct": 14.77,
          "upper": 43.93,
          "lower": 32.62,
          "atm_iv": 47.3
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 210.0,
          "oi": 105760,
          "vol": 79
        },
        "put_wall": {
          "strike": 30.0,
          "oi": 37675,
          "vol": 848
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
            "strike": 40.0,
            "net_gex": 5424396,
            "call_oi": 74313,
            "put_oi": 33308
          },
          {
            "strike": 43.5,
            "net_gex": 4534444,
            "call_oi": 63372,
            "put_oi": 2004
          },
          {
            "strike": 38.5,
            "net_gex": 3892954,
            "call_oi": 5667,
            "put_oi": 2904
          },
          {
            "strike": 36.5,
            "net_gex": -3270999,
            "call_oi": 2894,
            "put_oi": 27842
          },
          {
            "strike": 43.0,
            "net_gex": 2797052,
            "call_oi": 48017,
            "put_oi": 2360
          },
          {
            "strike": 38.0,
            "net_gex": 2426245,
            "call_oi": 13406,
            "put_oi": 8700
          }
        ]
      },
      "flagged_count": 3,
      "flagged_call_premium": 261248,
      "flagged_put_premium": 197778,
      "ok": true,
      "slug": "xagusd",
      "name": "Silver ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-01-11",
          "type": "put",
          "strike": 38.0,
          "volume": 1939,
          "open_interest": 8,
          "ratio": 242.4,
          "price": 1.02,
          "premium": 197778,
          "iv": 0.4394,
          "dte": 11
        },
        {
          "expiry": "2027-01-22",
          "type": "call",
          "strike": 41.0,
          "volume": 1612,
          "open_interest": 535,
          "ratio": 3.0,
          "price": 0.83,
          "premium": 133796,
          "iv": 0.4783,
          "dte": 22
        },
        {
          "expiry": "2027-01-22",
          "type": "call",
          "strike": 39.5,
          "volume": 988,
          "open_interest": 183,
          "ratio": 5.4,
          "price": 1.29,
          "premium": 127452,
          "iv": 0.4699,
          "dte": 22
        }
      ]
    }
  }
};
