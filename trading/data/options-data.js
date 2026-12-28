window.OPTIONS_DATA = {
  "generated": "2026-12-28T23:28:19Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 738.54,
      "price_change": -1.65,
      "price_change_pct": -0.22,
      "iv30": 12.06,
      "iv30_change": 0.0,
      "as_of": "2026-12-28 23:27:47",
      "contracts": 14160,
      "total_call_oi": 6767422,
      "total_put_oi": 9148778,
      "total_call_vol": 6686037,
      "total_put_vol": 5421724,
      "put_call_oi_ratio": 1.35,
      "put_call_vol_ratio": 0.81,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-31",
          "dte": 3,
          "atm_strike": 739.0,
          "straddle": 6.49,
          "expected_move": 5.52,
          "expected_move_pct": 0.75,
          "upper": 744.06,
          "lower": 733.02,
          "atm_iv": 11.9
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 32,
          "atm_strike": 739.0,
          "straddle": 22.42,
          "expected_move": 19.06,
          "expected_move_pct": 2.58,
          "upper": 757.6,
          "lower": 719.48,
          "atm_iv": 12.6
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 81,
          "atm_strike": 740.0,
          "straddle": 40.56,
          "expected_move": 34.48,
          "expected_move_pct": 4.67,
          "upper": 773.02,
          "lower": 704.06,
          "atm_iv": 14.2
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 750.0,
          "oi": 343382,
          "vol": 88478
        },
        "put_wall": {
          "strike": 700.0,
          "oi": 130194,
          "vol": 38535
        },
        "max_pain": 728.0,
        "top_call_oi": [
          {
            "strike": 750.0,
            "oi": 343382
          },
          {
            "strike": 755.0,
            "oi": 220733
          },
          {
            "strike": 775.0,
            "oi": 197938
          },
          {
            "strike": 765.0,
            "oi": 172973
          },
          {
            "strike": 745.0,
            "oi": 130586
          }
        ],
        "top_put_oi": [
          {
            "strike": 700.0,
            "oi": 130194
          },
          {
            "strike": 650.0,
            "oi": 125692
          },
          {
            "strike": 660.0,
            "oi": 110270
          },
          {
            "strike": 550.0,
            "oi": 108621
          },
          {
            "strike": 605.0,
            "oi": 108428
          }
        ],
        "gamma_walls": [
          {
            "strike": 750.0,
            "net_gex": 3536631831,
            "call_oi": 343382,
            "put_oi": 26580
          },
          {
            "strike": 745.0,
            "net_gex": 1658852522,
            "call_oi": 130586,
            "put_oi": 33248
          },
          {
            "strike": 755.0,
            "net_gex": 1493525818,
            "call_oi": 220733,
            "put_oi": 8302
          },
          {
            "strike": 740.0,
            "net_gex": 1359064003,
            "call_oi": 92290,
            "put_oi": 42075
          },
          {
            "strike": 741.0,
            "net_gex": 959137200,
            "call_oi": 39541,
            "put_oi": 5771
          },
          {
            "strike": 739.0,
            "net_gex": 709056986,
            "call_oi": 26217,
            "put_oi": 16946
          }
        ]
      },
      "flagged_count": 28,
      "flagged_call_premium": 32375616,
      "flagged_put_premium": 73941919,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-02-05",
          "type": "put",
          "strike": 753.0,
          "volume": 11428,
          "open_interest": 0,
          "ratio": null,
          "price": 17.96,
          "premium": 20524688,
          "iv": 0.114,
          "dte": 39
        },
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 754.0,
          "volume": 11432,
          "open_interest": 204,
          "ratio": 56.0,
          "price": 17.68,
          "premium": 20211776,
          "iv": 0.1088,
          "dte": 32
        },
        {
          "expiry": "2027-06-30",
          "type": "put",
          "strike": 795.0,
          "volume": 1695,
          "open_interest": 562,
          "ratio": 3.0,
          "price": 57.52,
          "premium": 9749640,
          "iv": 0.133,
          "dte": 184
        },
        {
          "expiry": "2027-01-22",
          "type": "call",
          "strike": 740.0,
          "volume": 5380,
          "open_interest": 1367,
          "ratio": 3.9,
          "price": 9.72,
          "premium": 5229360,
          "iv": 0.1176,
          "dte": 25
        },
        {
          "expiry": "2027-02-05",
          "type": "call",
          "strike": 725.0,
          "volume": 1505,
          "open_interest": 0,
          "ratio": null,
          "price": 24.6,
          "premium": 3702300,
          "iv": 0.147,
          "dte": 39
        },
        {
          "expiry": "2027-02-05",
          "type": "call",
          "strike": 726.0,
          "volume": 1503,
          "open_interest": 1,
          "ratio": 1503.0,
          "price": 23.0,
          "premium": 3456900,
          "iv": 0.1458,
          "dte": 39
        },
        {
          "expiry": "2027-02-05",
          "type": "put",
          "strike": 751.0,
          "volume": 2003,
          "open_interest": 0,
          "ratio": null,
          "price": 16.61,
          "premium": 3326983,
          "iv": 0.1161,
          "dte": 39
        },
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 752.0,
          "volume": 2004,
          "open_interest": 372,
          "ratio": 5.4,
          "price": 16.15,
          "premium": 3236460,
          "iv": 0.1185,
          "dte": 32
        },
        {
          "expiry": "2027-02-05",
          "type": "put",
          "strike": 748.0,
          "volume": 1766,
          "open_interest": 0,
          "ratio": null,
          "price": 17.36,
          "premium": 3065776,
          "iv": 0.1261,
          "dte": 39
        },
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 755.0,
          "volume": 1615,
          "open_interest": 533,
          "ratio": 3.0,
          "price": 18.5,
          "premium": 2987750,
          "iv": 0.1075,
          "dte": 32
        }
      ]
    },
    "QQQ": {
      "price": 678.46,
      "price_change": -2.17,
      "price_change_pct": -0.32,
      "iv30": 17.61,
      "iv30_change": 0.0,
      "as_of": "2026-12-28 23:27:45",
      "contracts": 11532,
      "total_call_oi": 5547526,
      "total_put_oi": 6780942,
      "total_call_vol": 3456293,
      "total_put_vol": 3242927,
      "put_call_oi_ratio": 1.22,
      "put_call_vol_ratio": 0.94,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-31",
          "dte": 3,
          "atm_strike": 678.0,
          "straddle": 8.76,
          "expected_move": 7.45,
          "expected_move_pct": 1.1,
          "upper": 685.91,
          "lower": 671.01,
          "atm_iv": 17.5
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 32,
          "atm_strike": 678.0,
          "straddle": 29.63,
          "expected_move": 25.19,
          "expected_move_pct": 3.71,
          "upper": 703.65,
          "lower": 653.27,
          "atm_iv": 18.3
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 81,
          "atm_strike": 680.0,
          "straddle": 53.2,
          "expected_move": 45.22,
          "expected_move_pct": 6.66,
          "upper": 723.68,
          "lower": 633.24,
          "atm_iv": 20.6
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 700.0,
          "oi": 131573,
          "vol": 39661
        },
        "put_wall": {
          "strike": 600.0,
          "oi": 141992,
          "vol": 11038
        },
        "max_pain": 670.0,
        "top_call_oi": [
          {
            "strike": 700.0,
            "oi": 131573
          },
          {
            "strike": 680.0,
            "oi": 113695
          },
          {
            "strike": 690.0,
            "oi": 80634
          },
          {
            "strike": 695.0,
            "oi": 75024
          },
          {
            "strike": 670.0,
            "oi": 71276
          }
        ],
        "top_put_oi": [
          {
            "strike": 600.0,
            "oi": 141992
          },
          {
            "strike": 630.0,
            "oi": 134373
          },
          {
            "strike": 625.0,
            "oi": 115027
          },
          {
            "strike": 620.0,
            "oi": 107380
          },
          {
            "strike": 550.0,
            "oi": 100411
          }
        ],
        "gamma_walls": [
          {
            "strike": 680.0,
            "net_gex": 463637057,
            "call_oi": 113695,
            "put_oi": 64785
          },
          {
            "strike": 685.0,
            "net_gex": 435664142,
            "call_oi": 65207,
            "put_oi": 15223
          },
          {
            "strike": 690.0,
            "net_gex": 433294108,
            "call_oi": 80634,
            "put_oi": 19411
          },
          {
            "strike": 700.0,
            "net_gex": 363634368,
            "call_oi": 131573,
            "put_oi": 38286
          },
          {
            "strike": 695.0,
            "net_gex": 360675738,
            "call_oi": 75024,
            "put_oi": 12579
          },
          {
            "strike": 660.0,
            "net_gex": -234968255,
            "call_oi": 42119,
            "put_oi": 96210
          }
        ]
      },
      "flagged_count": 15,
      "flagged_call_premium": 29289992,
      "flagged_put_premium": 43191645,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 677.0,
          "volume": 18331,
          "open_interest": 671,
          "ratio": 27.3,
          "price": 8.79,
          "premium": 16112949,
          "iv": 0.1734,
          "dte": 18
        },
        {
          "expiry": "2029-06-15",
          "type": "call",
          "strike": 540.0,
          "volume": 586,
          "open_interest": 6,
          "ratio": 97.7,
          "price": 225.66,
          "premium": 13223676,
          "iv": 0.2813,
          "dte": 900
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 692.0,
          "volume": 20599,
          "open_interest": 232,
          "ratio": 88.8,
          "price": 4.98,
          "premium": 10258302,
          "iv": 0.1574,
          "dte": 18
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 750.0,
          "volume": 1408,
          "open_interest": 437,
          "ratio": 3.2,
          "price": 70.74,
          "premium": 9960192,
          "iv": 0.0,
          "dte": 18
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 735.0,
          "volume": 682,
          "open_interest": 188,
          "ratio": 3.6,
          "price": 58.42,
          "premium": 3984244,
          "iv": 0.0,
          "dte": 18
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 725.0,
          "volume": 681,
          "open_interest": 147,
          "ratio": 4.6,
          "price": 48.43,
          "premium": 3298083,
          "iv": 0.0,
          "dte": 18
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 670.0,
          "volume": 5477,
          "open_interest": 1172,
          "ratio": 4.7,
          "price": 4.27,
          "premium": 2338679,
          "iv": 0.1755,
          "dte": 11
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 679.0,
          "volume": 2182,
          "open_interest": 235,
          "ratio": 9.3,
          "price": 9.65,
          "premium": 2105630,
          "iv": 0.1715,
          "dte": 18
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 650.0,
          "volume": 14812,
          "open_interest": 3547,
          "ratio": 4.2,
          "price": 1.36,
          "premium": 2014432,
          "iv": 0.2149,
          "dte": 11
        },
        {
          "expiry": "2027-01-06",
          "type": "call",
          "strike": 689.0,
          "volume": 7589,
          "open_interest": 87,
          "ratio": 87.2,
          "price": 2.48,
          "premium": 1882072,
          "iv": 0.1379,
          "dte": 9
        }
      ]
    },
    "IWM": {
      "price": 267.24,
      "price_change": -0.86,
      "price_change_pct": -0.32,
      "iv30": 14.87,
      "iv30_change": 0.0,
      "as_of": "2026-12-28 23:27:38",
      "contracts": 6130,
      "total_call_oi": 2458907,
      "total_put_oi": 5347489,
      "total_call_vol": 570895,
      "total_put_vol": 735559,
      "put_call_oi_ratio": 2.17,
      "put_call_vol_ratio": 1.29,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-31",
          "dte": 3,
          "atm_strike": 267.0,
          "straddle": 2.93,
          "expected_move": 2.49,
          "expected_move_pct": 0.93,
          "upper": 269.73,
          "lower": 264.75,
          "atm_iv": 14.7
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 32,
          "atm_strike": 267.0,
          "straddle": 9.94,
          "expected_move": 8.44,
          "expected_move_pct": 3.16,
          "upper": 275.68,
          "lower": 258.8,
          "atm_iv": 15.5
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 81,
          "atm_strike": 265.0,
          "straddle": 18.22,
          "expected_move": 15.49,
          "expected_move_pct": 5.8,
          "upper": 282.73,
          "lower": 251.75,
          "atm_iv": 17.7
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 280.0,
          "oi": 75900,
          "vol": 2600
        },
        "put_wall": {
          "strike": 250.0,
          "oi": 179202,
          "vol": 3327
        },
        "max_pain": 267.0,
        "top_call_oi": [
          {
            "strike": 280.0,
            "oi": 75900
          },
          {
            "strike": 290.0,
            "oi": 68538
          },
          {
            "strike": 295.0,
            "oi": 66412
          },
          {
            "strike": 300.0,
            "oi": 53293
          },
          {
            "strike": 285.0,
            "oi": 51329
          }
        ],
        "top_put_oi": [
          {
            "strike": 250.0,
            "oi": 179202
          },
          {
            "strike": 255.0,
            "oi": 155955
          },
          {
            "strike": 260.0,
            "oi": 120511
          },
          {
            "strike": 240.0,
            "oi": 102591
          },
          {
            "strike": 245.0,
            "oi": 80409
          }
        ],
        "gamma_walls": [
          {
            "strike": 260.0,
            "net_gex": -187417090,
            "call_oi": 17894,
            "put_oi": 120511
          },
          {
            "strike": 255.0,
            "net_gex": -163845266,
            "call_oi": 6349,
            "put_oi": 155955
          },
          {
            "strike": 262.0,
            "net_gex": -125102033,
            "call_oi": 3312,
            "put_oi": 55000
          },
          {
            "strike": 265.0,
            "net_gex": -124854165,
            "call_oi": 37750,
            "put_oi": 74822
          },
          {
            "strike": 250.0,
            "net_gex": -109878603,
            "call_oi": 6984,
            "put_oi": 179202
          },
          {
            "strike": 256.0,
            "net_gex": -102831681,
            "call_oi": 1676,
            "put_oi": 77822
          }
        ]
      },
      "flagged_count": 6,
      "flagged_call_premium": 0,
      "flagged_put_premium": 33456099,
      "ok": true,
      "slug": "russell",
      "name": "Russell 2000 ETF",
      "min_premium": 500000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 285.0,
          "volume": 7977,
          "open_interest": 2251,
          "ratio": 3.5,
          "price": 18.01,
          "premium": 14366577,
          "iv": 0.1774,
          "dte": 18
        },
        {
          "expiry": "2027-03-19",
          "type": "put",
          "strike": 305.0,
          "volume": 2282,
          "open_interest": 755,
          "ratio": 3.0,
          "price": 38.1,
          "premium": 8694420,
          "iv": 0.2104,
          "dte": 81
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 295.0,
          "volume": 2428,
          "open_interest": 685,
          "ratio": 3.5,
          "price": 27.45,
          "premium": 6664860,
          "iv": 0.2529,
          "dte": 18
        },
        {
          "expiry": "2027-02-19",
          "type": "put",
          "strike": 254.0,
          "volume": 7047,
          "open_interest": 1151,
          "ratio": 6.1,
          "price": 2.45,
          "premium": 1726515,
          "iv": 0.1951,
          "dte": 53
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 261.0,
          "volume": 10328,
          "open_interest": 2152,
          "ratio": 4.8,
          "price": 1.37,
          "premium": 1414936,
          "iv": 0.166,
          "dte": 18
        },
        {
          "expiry": "2027-01-22",
          "type": "put",
          "strike": 258.0,
          "volume": 4427,
          "open_interest": 833,
          "ratio": 5.3,
          "price": 1.33,
          "premium": 588791,
          "iv": 0.1754,
          "dte": 25
        }
      ]
    },
    "GLD": {
      "price": 329.1068,
      "price_change": -3.42,
      "price_change_pct": -1.03,
      "iv30": 24.59,
      "iv30_change": 0.0,
      "as_of": "2026-12-28 23:27:43",
      "contracts": 7330,
      "total_call_oi": 3009361,
      "total_put_oi": 1348562,
      "total_call_vol": 145811,
      "total_put_vol": 114855,
      "put_call_oi_ratio": 0.45,
      "put_call_vol_ratio": 0.79,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-31",
          "dte": 3,
          "atm_strike": 329.0,
          "straddle": 6.0,
          "expected_move": 5.1,
          "expected_move_pct": 1.55,
          "upper": 334.21,
          "lower": 324.01,
          "atm_iv": 25.0
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 32,
          "atm_strike": 329.0,
          "straddle": 19.3,
          "expected_move": 16.41,
          "expected_move_pct": 4.98,
          "upper": 345.51,
          "lower": 312.7,
          "atm_iv": 24.7
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 81,
          "atm_strike": 330.0,
          "straddle": 30.35,
          "expected_move": 25.8,
          "expected_move_pct": 7.84,
          "upper": 354.9,
          "lower": 303.31,
          "atm_iv": 24.4
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 490.0,
          "oi": 81322,
          "vol": 116
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 78045,
          "vol": 3326
        },
        "max_pain": 345.0,
        "top_call_oi": [
          {
            "strike": 490.0,
            "oi": 81322
          },
          {
            "strike": 450.0,
            "oi": 80266
          },
          {
            "strike": 495.0,
            "oi": 79069
          },
          {
            "strike": 485.0,
            "oi": 52652
          },
          {
            "strike": 350.0,
            "oi": 51127
          }
        ],
        "top_put_oi": [
          {
            "strike": 330.0,
            "oi": 78045
          },
          {
            "strike": 335.0,
            "oi": 77543
          },
          {
            "strike": 350.0,
            "oi": 50145
          },
          {
            "strike": 280.0,
            "oi": 38048
          },
          {
            "strike": 320.0,
            "oi": 37165
          }
        ],
        "gamma_walls": [
          {
            "strike": 330.0,
            "net_gex": -183559891,
            "call_oi": 7826,
            "put_oi": 78045
          },
          {
            "strike": 335.0,
            "net_gex": -167266733,
            "call_oi": 7087,
            "put_oi": 77543
          },
          {
            "strike": 329.0,
            "net_gex": -127470350,
            "call_oi": 1511,
            "put_oi": 2940
          },
          {
            "strike": 320.0,
            "net_gex": -64518802,
            "call_oi": 6148,
            "put_oi": 37165
          },
          {
            "strike": 355.0,
            "net_gex": -23568752,
            "call_oi": 20657,
            "put_oi": 36548
          },
          {
            "strike": 353.0,
            "net_gex": 17373249,
            "call_oi": 15899,
            "put_oi": 628
          }
        ]
      },
      "flagged_count": 4,
      "flagged_call_premium": 8021301,
      "flagged_put_premium": 88123348,
      "ok": true,
      "slug": "xauusd",
      "name": "Gold ETF",
      "min_premium": 250000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 425.0,
          "volume": 9029,
          "open_interest": 2686,
          "ratio": 3.4,
          "price": 96.7,
          "premium": 87310430,
          "iv": 0.5912,
          "dte": 18
        },
        {
          "expiry": "2027-04-16",
          "type": "call",
          "strike": 320.0,
          "volume": 3005,
          "open_interest": 9,
          "ratio": 333.9,
          "price": 24.35,
          "premium": 7317175,
          "iv": 0.2433,
          "dte": 109
        },
        {
          "expiry": "2027-01-07",
          "type": "put",
          "strike": 330.0,
          "volume": 1511,
          "open_interest": 0,
          "ratio": null,
          "price": 5.38,
          "premium": 812918,
          "iv": 0.2315,
          "dte": 10
        },
        {
          "expiry": "2027-01-07",
          "type": "call",
          "strike": 330.0,
          "volume": 1511,
          "open_interest": 4,
          "ratio": 377.8,
          "price": 4.66,
          "premium": 704126,
          "iv": 0.2277,
          "dte": 10
        }
      ]
    },
    "USO": {
      "price": 135.4,
      "price_change": -0.52,
      "price_change_pct": -0.38,
      "iv30": 32.77,
      "iv30_change": 0.55,
      "as_of": "2026-12-28 23:27:45",
      "contracts": 5448,
      "total_call_oi": 546956,
      "total_put_oi": 683131,
      "total_call_vol": 30296,
      "total_put_vol": 30068,
      "put_call_oi_ratio": 1.25,
      "put_call_vol_ratio": 0.99,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-31",
          "dte": 3,
          "atm_strike": 135.0,
          "straddle": 3.66,
          "expected_move": 3.11,
          "expected_move_pct": 2.3,
          "upper": 138.51,
          "lower": 132.29,
          "atm_iv": 37.0
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 32,
          "atm_strike": 135.5,
          "straddle": 10.55,
          "expected_move": 8.97,
          "expected_move_pct": 6.62,
          "upper": 144.37,
          "lower": 126.43,
          "atm_iv": 32.9
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 81,
          "atm_strike": 135.0,
          "straddle": 18.45,
          "expected_move": 15.68,
          "expected_move_pct": 11.58,
          "upper": 151.08,
          "lower": 119.72,
          "atm_iv": 36.4
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 144.0,
          "oi": 19877,
          "vol": 297
        },
        "put_wall": {
          "strike": 120.0,
          "oi": 17681,
          "vol": 1125
        },
        "max_pain": 130.0,
        "top_call_oi": [
          {
            "strike": 144.0,
            "oi": 19877
          },
          {
            "strike": 200.0,
            "oi": 17814
          },
          {
            "strike": 150.0,
            "oi": 16723
          },
          {
            "strike": 145.0,
            "oi": 12561
          },
          {
            "strike": 160.0,
            "oi": 12151
          }
        ],
        "top_put_oi": [
          {
            "strike": 120.0,
            "oi": 17681
          },
          {
            "strike": 100.0,
            "oi": 15865
          },
          {
            "strike": 80.0,
            "oi": 15393
          },
          {
            "strike": 125.0,
            "oi": 13427
          },
          {
            "strike": 45.0,
            "oi": 9213
          }
        ],
        "gamma_walls": [
          {
            "strike": 144.0,
            "net_gex": 10625887,
            "call_oi": 19877,
            "put_oi": 314
          },
          {
            "strike": 138.0,
            "net_gex": 7645126,
            "call_oi": 6519,
            "put_oi": 927
          },
          {
            "strike": 145.0,
            "net_gex": 4700905,
            "call_oi": 12561,
            "put_oi": 1863
          },
          {
            "strike": 142.0,
            "net_gex": 3819648,
            "call_oi": 6167,
            "put_oi": 486
          },
          {
            "strike": 150.0,
            "net_gex": 3783090,
            "call_oi": 16723,
            "put_oi": 1712
          },
          {
            "strike": 125.0,
            "net_gex": -3300185,
            "call_oi": 4171,
            "put_oi": 13427
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 0,
      "flagged_put_premium": 159402,
      "ok": true,
      "slug": "oil",
      "name": "WTI Crude Oil ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 133.0,
          "volume": 857,
          "open_interest": 132,
          "ratio": 6.5,
          "price": 1.86,
          "premium": 159402,
          "iv": 0.3253,
          "dte": 11
        }
      ]
    },
    "SLV": {
      "price": 37.8,
      "price_change": -0.58,
      "price_change_pct": -1.51,
      "iv30": 42.2,
      "iv30_change": 1.13,
      "as_of": "2026-12-28 23:27:43",
      "contracts": 4712,
      "total_call_oi": 4034184,
      "total_put_oi": 1375950,
      "total_call_vol": 133288,
      "total_put_vol": 63514,
      "put_call_oi_ratio": 0.34,
      "put_call_vol_ratio": 0.48,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-31",
          "dte": 3,
          "atm_strike": 38.0,
          "straddle": 1.25,
          "expected_move": 1.07,
          "expected_move_pct": 2.82,
          "upper": 38.87,
          "lower": 36.73,
          "atm_iv": 45.2
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 32,
          "atm_strike": 38.0,
          "straddle": 3.81,
          "expected_move": 3.23,
          "expected_move_pct": 8.56,
          "upper": 41.03,
          "lower": 34.57,
          "atm_iv": 42.5
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 81,
          "atm_strike": 38.0,
          "straddle": 6.08,
          "expected_move": 5.17,
          "expected_move_pct": 13.67,
          "upper": 42.97,
          "lower": 32.63,
          "atm_iv": 42.8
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
          "strike": 30.0,
          "oi": 38123,
          "vol": 191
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
            "oi": 81436
          },
          {
            "strike": 40.0,
            "oi": 75303
          },
          {
            "strike": 55.0,
            "oi": 72144
          }
        ],
        "top_put_oi": [
          {
            "strike": 30.0,
            "oi": 38123
          },
          {
            "strike": 45.0,
            "oi": 37513
          },
          {
            "strike": 40.0,
            "oi": 36420
          },
          {
            "strike": 35.0,
            "oi": 34855
          },
          {
            "strike": 50.0,
            "oi": 28232
          }
        ],
        "gamma_walls": [
          {
            "strike": 40.0,
            "net_gex": 5081692,
            "call_oi": 75303,
            "put_oi": 36420
          },
          {
            "strike": 43.5,
            "net_gex": 3813846,
            "call_oi": 63201,
            "put_oi": 2050
          },
          {
            "strike": 36.5,
            "net_gex": -3753037,
            "call_oi": 630,
            "put_oi": 25940
          },
          {
            "strike": 43.0,
            "net_gex": 2043398,
            "call_oi": 40729,
            "put_oi": 2976
          },
          {
            "strike": 39.0,
            "net_gex": 1697653,
            "call_oi": 18713,
            "put_oi": 9474
          },
          {
            "strike": 36.0,
            "net_gex": -1613582,
            "call_oi": 3240,
            "put_oi": 15128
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
