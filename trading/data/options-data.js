window.OPTIONS_DATA = {
  "generated": "2026-12-28T18:02:56Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 737.06,
      "price_change": -3.17,
      "price_change_pct": -0.43,
      "iv30": 12.44,
      "iv30_change": 0.94,
      "as_of": "2026-12-28 18:02:35",
      "contracts": 14160,
      "total_call_oi": 6767422,
      "total_put_oi": 9148778,
      "total_call_vol": 3505945,
      "total_put_vol": 3175032,
      "put_call_oi_ratio": 1.35,
      "put_call_vol_ratio": 0.91,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-31",
          "dte": 3,
          "atm_strike": 737.0,
          "straddle": 7.0,
          "expected_move": 5.95,
          "expected_move_pct": 0.81,
          "upper": 743.01,
          "lower": 731.11,
          "atm_iv": 12.6
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 32,
          "atm_strike": 737.0,
          "straddle": 23.18,
          "expected_move": 19.7,
          "expected_move_pct": 2.67,
          "upper": 756.76,
          "lower": 717.36,
          "atm_iv": 13.0
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 81,
          "atm_strike": 735.0,
          "straddle": 42.54,
          "expected_move": 36.16,
          "expected_move_pct": 4.91,
          "upper": 773.22,
          "lower": 700.9,
          "atm_iv": 14.9
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 750.0,
          "oi": 343382,
          "vol": 32231
        },
        "put_wall": {
          "strike": 700.0,
          "oi": 130194,
          "vol": 21982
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
            "net_gex": 3117680314,
            "call_oi": 343382,
            "put_oi": 26580
          },
          {
            "strike": 736.0,
            "net_gex": 1463918767,
            "call_oi": 37300,
            "put_oi": 6754
          },
          {
            "strike": 745.0,
            "net_gex": 1405877956,
            "call_oi": 130586,
            "put_oi": 33248
          },
          {
            "strike": 755.0,
            "net_gex": 1346960546,
            "call_oi": 220733,
            "put_oi": 8302
          },
          {
            "strike": 740.0,
            "net_gex": 1154905567,
            "call_oi": 92290,
            "put_oi": 42075
          },
          {
            "strike": 741.0,
            "net_gex": 847705380,
            "call_oi": 39541,
            "put_oi": 5771
          }
        ]
      },
      "flagged_count": 11,
      "flagged_call_premium": 8325090,
      "flagged_put_premium": 63078485,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 754.0,
          "volume": 11428,
          "open_interest": 204,
          "ratio": 56.0,
          "price": 19.65,
          "premium": 22456020,
          "iv": 0.1098,
          "dte": 32
        },
        {
          "expiry": "2027-02-05",
          "type": "put",
          "strike": 753.0,
          "volume": 11421,
          "open_interest": 0,
          "ratio": null,
          "price": 19.43,
          "premium": 22191003,
          "iv": 0.1061,
          "dte": 39
        },
        {
          "expiry": "2027-02-05",
          "type": "put",
          "strike": 751.0,
          "volume": 2001,
          "open_interest": 0,
          "ratio": null,
          "price": 18.7,
          "premium": 3741870,
          "iv": 0.1092,
          "dte": 39
        },
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 752.0,
          "volume": 2002,
          "open_interest": 372,
          "ratio": 5.4,
          "price": 17.4,
          "premium": 3483480,
          "iv": 0.1121,
          "dte": 32
        },
        {
          "expiry": "2027-02-05",
          "type": "call",
          "strike": 725.0,
          "volume": 1502,
          "open_interest": 0,
          "ratio": null,
          "price": 23.19,
          "premium": 3483138,
          "iv": 0.1494,
          "dte": 39
        },
        {
          "expiry": "2027-02-05",
          "type": "call",
          "strike": 726.0,
          "volume": 1502,
          "open_interest": 1,
          "ratio": 1502.0,
          "price": 22.44,
          "premium": 3370488,
          "iv": 0.1482,
          "dte": 39
        },
        {
          "expiry": "2027-02-05",
          "type": "put",
          "strike": 752.0,
          "volume": 1607,
          "open_interest": 0,
          "ratio": null,
          "price": 19.63,
          "premium": 3154541,
          "iv": 0.1165,
          "dte": 39
        },
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 755.0,
          "volume": 1609,
          "open_interest": 533,
          "ratio": 3.0,
          "price": 19.52,
          "premium": 3140768,
          "iv": 0.0986,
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
          "iv": 0.1274,
          "dte": 39
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 732.0,
          "volume": 4743,
          "open_interest": 641,
          "ratio": 7.4,
          "price": 3.89,
          "premium": 1845027,
          "iv": 0.1264,
          "dte": 11
        }
      ]
    },
    "QQQ": {
      "price": 675.35,
      "price_change": -5.49,
      "price_change_pct": -0.81,
      "iv30": 18.26,
      "iv30_change": 1.36,
      "as_of": "2026-12-28 18:02:34",
      "contracts": 11532,
      "total_call_oi": 5547526,
      "total_put_oi": 6780942,
      "total_call_vol": 1845081,
      "total_put_vol": 1910966,
      "put_call_oi_ratio": 1.22,
      "put_call_vol_ratio": 1.04,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-31",
          "dte": 3,
          "atm_strike": 675.0,
          "straddle": 9.04,
          "expected_move": 7.68,
          "expected_move_pct": 1.14,
          "upper": 683.03,
          "lower": 667.67,
          "atm_iv": 17.8
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 32,
          "atm_strike": 675.0,
          "straddle": 30.47,
          "expected_move": 25.9,
          "expected_move_pct": 3.83,
          "upper": 701.25,
          "lower": 649.45,
          "atm_iv": 18.9
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 81,
          "atm_strike": 675.0,
          "straddle": 54.05,
          "expected_move": 45.94,
          "expected_move_pct": 6.8,
          "upper": 721.29,
          "lower": 629.41,
          "atm_iv": 21.0
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 700.0,
          "oi": 131573,
          "vol": 23533
        },
        "put_wall": {
          "strike": 600.0,
          "oi": 141992,
          "vol": 8865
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
            "net_gex": 423523541,
            "call_oi": 113695,
            "put_oi": 64785
          },
          {
            "strike": 685.0,
            "net_gex": 352871374,
            "call_oi": 65207,
            "put_oi": 15223
          },
          {
            "strike": 690.0,
            "net_gex": 351982531,
            "call_oi": 80634,
            "put_oi": 19411
          },
          {
            "strike": 695.0,
            "net_gex": 319526989,
            "call_oi": 75024,
            "put_oi": 12579
          },
          {
            "strike": 660.0,
            "net_gex": -284339924,
            "call_oi": 42119,
            "put_oi": 96210
          },
          {
            "strike": 700.0,
            "net_gex": 281130638,
            "call_oi": 131573,
            "put_oi": 38286
          }
        ]
      },
      "flagged_count": 4,
      "flagged_call_premium": 8549082,
      "flagged_put_premium": 4269945,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 692.0,
          "volume": 17889,
          "open_interest": 232,
          "ratio": 77.1,
          "price": 4.08,
          "premium": 7298712,
          "iv": 0.1598,
          "dte": 18
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 650.0,
          "volume": 12966,
          "open_interest": 3547,
          "ratio": 3.7,
          "price": 1.82,
          "premium": 2359812,
          "iv": 0.2144,
          "dte": 11
        },
        {
          "expiry": "2027-06-17",
          "type": "put",
          "strike": 505.0,
          "volume": 3357,
          "open_interest": 844,
          "ratio": 4.0,
          "price": 5.69,
          "premium": 1910133,
          "iv": 0.3422,
          "dte": 171
        },
        {
          "expiry": "2027-01-06",
          "type": "call",
          "strike": 689.0,
          "volume": 7578,
          "open_interest": 87,
          "ratio": 87.1,
          "price": 1.65,
          "premium": 1250370,
          "iv": 0.1388,
          "dte": 9
        }
      ]
    },
    "IWM": {
      "price": 266.9475,
      "price_change": -1.12,
      "price_change_pct": -0.42,
      "iv30": 15.15,
      "iv30_change": 0.95,
      "as_of": "2026-12-28 18:02:27",
      "contracts": 6130,
      "total_call_oi": 2458907,
      "total_put_oi": 5347489,
      "total_call_vol": 389133,
      "total_put_vol": 445305,
      "put_call_oi_ratio": 2.17,
      "put_call_vol_ratio": 1.14,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-31",
          "dte": 3,
          "atm_strike": 267.0,
          "straddle": 3.05,
          "expected_move": 2.59,
          "expected_move_pct": 0.97,
          "upper": 269.54,
          "lower": 264.36,
          "atm_iv": 15.2
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 32,
          "atm_strike": 267.0,
          "straddle": 9.99,
          "expected_move": 8.5,
          "expected_move_pct": 3.18,
          "upper": 275.44,
          "lower": 258.45,
          "atm_iv": 15.6
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 81,
          "atm_strike": 265.0,
          "straddle": 18.21,
          "expected_move": 15.48,
          "expected_move_pct": 5.8,
          "upper": 282.43,
          "lower": 251.47,
          "atm_iv": 17.8
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 280.0,
          "oi": 75900,
          "vol": 1331
        },
        "put_wall": {
          "strike": 250.0,
          "oi": 179202,
          "vol": 1787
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
            "net_gex": -209129106,
            "call_oi": 17894,
            "put_oi": 120511
          },
          {
            "strike": 255.0,
            "net_gex": -177370744,
            "call_oi": 6349,
            "put_oi": 155955
          },
          {
            "strike": 262.0,
            "net_gex": -137587676,
            "call_oi": 3312,
            "put_oi": 55000
          },
          {
            "strike": 265.0,
            "net_gex": -131821218,
            "call_oi": 37750,
            "put_oi": 74822
          },
          {
            "strike": 250.0,
            "net_gex": -119424802,
            "call_oi": 6984,
            "put_oi": 179202
          },
          {
            "strike": 256.0,
            "net_gex": -108632207,
            "call_oi": 1676,
            "put_oi": 77822
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 0,
      "flagged_put_premium": 640064,
      "ok": true,
      "slug": "russell",
      "name": "Russell 2000 ETF",
      "min_premium": 500000,
      "flagged": [
        {
          "expiry": "2027-01-22",
          "type": "put",
          "strike": 258.0,
          "volume": 4384,
          "open_interest": 833,
          "ratio": 5.3,
          "price": 1.46,
          "premium": 640064,
          "iv": 0.1758,
          "dte": 25
        }
      ]
    },
    "GLD": {
      "price": 328.575,
      "price_change": -3.87,
      "price_change_pct": -1.16,
      "iv30": 24.09,
      "iv30_change": 0.84,
      "as_of": "2026-12-28 18:02:31",
      "contracts": 7330,
      "total_call_oi": 3009361,
      "total_put_oi": 1348562,
      "total_call_vol": 81355,
      "total_put_vol": 40715,
      "put_call_oi_ratio": 0.45,
      "put_call_vol_ratio": 0.5,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-31",
          "dte": 3,
          "atm_strike": 329.0,
          "straddle": 5.86,
          "expected_move": 4.98,
          "expected_move_pct": 1.52,
          "upper": 333.56,
          "lower": 323.59,
          "atm_iv": 23.9
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 32,
          "atm_strike": 329.0,
          "straddle": 18.9,
          "expected_move": 16.06,
          "expected_move_pct": 4.89,
          "upper": 344.64,
          "lower": 312.51,
          "atm_iv": 24.1
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 81,
          "atm_strike": 330.0,
          "straddle": 30.02,
          "expected_move": 25.52,
          "expected_move_pct": 7.77,
          "upper": 354.1,
          "lower": 303.05,
          "atm_iv": 24.1
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 490.0,
          "oi": 81322,
          "vol": 13
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 78045,
          "vol": 2843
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
            "net_gex": -189328444,
            "call_oi": 7826,
            "put_oi": 78045
          },
          {
            "strike": 335.0,
            "net_gex": -167324675,
            "call_oi": 7087,
            "put_oi": 77543
          },
          {
            "strike": 320.0,
            "net_gex": -67014669,
            "call_oi": 6148,
            "put_oi": 37165
          },
          {
            "strike": 329.0,
            "net_gex": -43042718,
            "call_oi": 1511,
            "put_oi": 2940
          },
          {
            "strike": 355.0,
            "net_gex": -23632833,
            "call_oi": 20657,
            "put_oi": 36548
          },
          {
            "strike": 327.0,
            "net_gex": -17243605,
            "call_oi": 675,
            "put_oi": 2823
          }
        ]
      },
      "flagged_count": 2,
      "flagged_call_premium": 658122,
      "flagged_put_premium": 739900,
      "ok": true,
      "slug": "xauusd",
      "name": "Gold ETF",
      "min_premium": 250000,
      "flagged": [
        {
          "expiry": "2027-01-07",
          "type": "put",
          "strike": 330.0,
          "volume": 1510,
          "open_interest": 0,
          "ratio": null,
          "price": 4.9,
          "premium": 739900,
          "iv": 0.2241,
          "dte": 10
        },
        {
          "expiry": "2027-01-07",
          "type": "call",
          "strike": 330.0,
          "volume": 1506,
          "open_interest": 4,
          "ratio": 376.5,
          "price": 4.37,
          "premium": 658122,
          "iv": 0.2216,
          "dte": 10
        }
      ]
    },
    "USO": {
      "price": 134.535,
      "price_change": -1.49,
      "price_change_pct": -1.09,
      "iv30": 33.24,
      "iv30_change": 1.02,
      "as_of": "2026-12-28 18:02:33",
      "contracts": 5448,
      "total_call_oi": 546956,
      "total_put_oi": 683131,
      "total_call_vol": 20732,
      "total_put_vol": 21261,
      "put_call_oi_ratio": 1.25,
      "put_call_vol_ratio": 1.03,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-31",
          "dte": 3,
          "atm_strike": 135.0,
          "straddle": 3.78,
          "expected_move": 3.22,
          "expected_move_pct": 2.39,
          "upper": 137.75,
          "lower": 131.32,
          "atm_iv": 37.5
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 32,
          "atm_strike": 135.0,
          "straddle": 10.62,
          "expected_move": 9.03,
          "expected_move_pct": 6.71,
          "upper": 143.57,
          "lower": 125.5,
          "atm_iv": 33.3
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 81,
          "atm_strike": 135.0,
          "straddle": 18.52,
          "expected_move": 15.75,
          "expected_move_pct": 11.7,
          "upper": 150.28,
          "lower": 118.79,
          "atm_iv": 36.7
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 144.0,
          "oi": 19877,
          "vol": 256
        },
        "put_wall": {
          "strike": 120.0,
          "oi": 17681,
          "vol": 973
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
            "net_gex": 9564068,
            "call_oi": 19877,
            "put_oi": 314
          },
          {
            "strike": 138.0,
            "net_gex": 6374672,
            "call_oi": 6519,
            "put_oi": 927
          },
          {
            "strike": 145.0,
            "net_gex": 4237215,
            "call_oi": 12561,
            "put_oi": 1863
          },
          {
            "strike": 125.0,
            "net_gex": -3781905,
            "call_oi": 4171,
            "put_oi": 13427
          },
          {
            "strike": 150.0,
            "net_gex": 3367132,
            "call_oi": 16723,
            "put_oi": 1712
          },
          {
            "strike": 120.0,
            "net_gex": -3299960,
            "call_oi": 3596,
            "put_oi": 17681
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 0,
      "flagged_put_premium": 142080,
      "ok": true,
      "slug": "oil",
      "name": "WTI Crude Oil ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 133.0,
          "volume": 592,
          "open_interest": 132,
          "ratio": 4.5,
          "price": 2.4,
          "premium": 142080,
          "iv": 0.3265,
          "dte": 11
        }
      ]
    },
    "SLV": {
      "price": 37.5835,
      "price_change": -0.72,
      "price_change_pct": -1.87,
      "iv30": 41.64,
      "iv30_change": 0.57,
      "as_of": "2026-12-28 18:02:32",
      "contracts": 4712,
      "total_call_oi": 4034184,
      "total_put_oi": 1375950,
      "total_call_vol": 92258,
      "total_put_vol": 39478,
      "put_call_oi_ratio": 0.34,
      "put_call_vol_ratio": 0.43,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-31",
          "dte": 3,
          "atm_strike": 37.5,
          "straddle": 1.23,
          "expected_move": 1.05,
          "expected_move_pct": 2.78,
          "upper": 38.63,
          "lower": 36.54,
          "atm_iv": 44.0
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 32,
          "atm_strike": 37.5,
          "straddle": 3.73,
          "expected_move": 3.17,
          "expected_move_pct": 8.42,
          "upper": 40.75,
          "lower": 34.42,
          "atm_iv": 41.8
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 81,
          "atm_strike": 38.0,
          "straddle": 6.01,
          "expected_move": 5.11,
          "expected_move_pct": 13.6,
          "upper": 42.7,
          "lower": 32.47,
          "atm_iv": 42.4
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
          "vol": 41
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
            "net_gex": 4913463,
            "call_oi": 75303,
            "put_oi": 36420
          },
          {
            "strike": 36.5,
            "net_gex": -3904042,
            "call_oi": 630,
            "put_oi": 25940
          },
          {
            "strike": 43.5,
            "net_gex": 3596116,
            "call_oi": 63201,
            "put_oi": 2050
          },
          {
            "strike": 37.5,
            "net_gex": -2414006,
            "call_oi": 2588,
            "put_oi": 7891
          },
          {
            "strike": 37.0,
            "net_gex": -2359010,
            "call_oi": 13021,
            "put_oi": 17244
          },
          {
            "strike": 43.0,
            "net_gex": 1945802,
            "call_oi": 40729,
            "put_oi": 2976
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
