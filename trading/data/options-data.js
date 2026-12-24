window.OPTIONS_DATA = {
  "generated": "2026-12-24T19:38:04Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 740.2,
      "price_change": 5.79,
      "price_change_pct": 0.79,
      "iv30": 11.48,
      "iv30_change": -0.59,
      "as_of": "2026-12-24 19:37:32",
      "contracts": 13996,
      "total_call_oi": 6903055,
      "total_put_oi": 9296891,
      "total_call_vol": 5739610,
      "total_put_vol": 3391066,
      "put_call_oi_ratio": 1.35,
      "put_call_vol_ratio": 0.59,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-29",
          "dte": 5,
          "atm_strike": 740.0,
          "straddle": 4.91,
          "expected_move": 4.17,
          "expected_move_pct": 0.56,
          "upper": 744.37,
          "lower": 736.03,
          "atm_iv": 6.9
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 29,
          "atm_strike": 740.0,
          "straddle": 19.59,
          "expected_move": 16.66,
          "expected_move_pct": 2.25,
          "upper": 756.86,
          "lower": 723.54,
          "atm_iv": 11.6
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 85,
          "atm_strike": 740.0,
          "straddle": 42.3,
          "expected_move": 35.95,
          "expected_move_pct": 4.86,
          "upper": 776.16,
          "lower": 704.25,
          "atm_iv": 14.5
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 750.0,
          "oi": 317542,
          "vol": 116239
        },
        "put_wall": {
          "strike": 700.0,
          "oi": 143856,
          "vol": 28150
        },
        "max_pain": 725.0,
        "top_call_oi": [
          {
            "strike": 750.0,
            "oi": 317542
          },
          {
            "strike": 755.0,
            "oi": 191535
          },
          {
            "strike": 775.0,
            "oi": 174960
          },
          {
            "strike": 765.0,
            "oi": 146135
          },
          {
            "strike": 745.0,
            "oi": 124551
          }
        ],
        "top_put_oi": [
          {
            "strike": 700.0,
            "oi": 143856
          },
          {
            "strike": 650.0,
            "oi": 131653
          },
          {
            "strike": 660.0,
            "oi": 119043
          },
          {
            "strike": 550.0,
            "oi": 111228
          },
          {
            "strike": 605.0,
            "oi": 109525
          }
        ],
        "gamma_walls": [
          {
            "strike": 740.0,
            "net_gex": 6812728824,
            "call_oi": 112272,
            "put_oi": 31636
          },
          {
            "strike": 739.0,
            "net_gex": 3870641216,
            "call_oi": 27146,
            "put_oi": 2784
          },
          {
            "strike": 750.0,
            "net_gex": 3142298409,
            "call_oi": 317542,
            "put_oi": 25889
          },
          {
            "strike": 745.0,
            "net_gex": 1500330409,
            "call_oi": 124551,
            "put_oi": 34732
          },
          {
            "strike": 755.0,
            "net_gex": 1386062087,
            "call_oi": 191535,
            "put_oi": 8263
          },
          {
            "strike": 738.0,
            "net_gex": 916992234,
            "call_oi": 27534,
            "put_oi": 5953
          }
        ]
      },
      "flagged_count": 18,
      "flagged_call_premium": 18929346,
      "flagged_put_premium": 51086347,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-06-17",
          "type": "put",
          "strike": 800.0,
          "volume": 3697,
          "open_interest": 210,
          "ratio": 17.6,
          "price": 61.0,
          "premium": 22551700,
          "iv": 0.132,
          "dte": 175
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 754.0,
          "volume": 5002,
          "open_interest": 3,
          "ratio": 1667.3,
          "price": 15.66,
          "premium": 7833132,
          "iv": 0.0654,
          "dte": 22
        },
        {
          "expiry": "2027-09-30",
          "type": "call",
          "strike": 830.0,
          "volume": 4535,
          "open_interest": 319,
          "ratio": 14.2,
          "price": 12.98,
          "premium": 5886430,
          "iv": 0.1351,
          "dte": 280
        },
        {
          "expiry": "2027-06-17",
          "type": "put",
          "strike": 805.0,
          "volume": 801,
          "open_interest": 1,
          "ratio": 801.0,
          "price": 65.04,
          "premium": 5209704,
          "iv": 0.1192,
          "dte": 175
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 704.0,
          "volume": 33292,
          "open_interest": 829,
          "ratio": 40.2,
          "price": 1.56,
          "premium": 5193552,
          "iv": 0.1693,
          "dte": 22
        },
        {
          "expiry": "2027-09-30",
          "type": "call",
          "strike": 840.0,
          "volume": 4547,
          "open_interest": 1072,
          "ratio": 4.2,
          "price": 10.45,
          "premium": 4751615,
          "iv": 0.1323,
          "dte": 280
        },
        {
          "expiry": "2027-09-30",
          "type": "call",
          "strike": 890.0,
          "volume": 9068,
          "open_interest": 384,
          "ratio": 23.6,
          "price": 3.03,
          "premium": 2747604,
          "iv": 0.1234,
          "dte": 280
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 745.0,
          "volume": 3028,
          "open_interest": 190,
          "ratio": 15.9,
          "price": 8.54,
          "premium": 2585912,
          "iv": 0.097,
          "dte": 15
        },
        {
          "expiry": "2027-05-28",
          "type": "put",
          "strike": 725.0,
          "volume": 1006,
          "open_interest": 101,
          "ratio": 10.0,
          "price": 21.4,
          "premium": 2152840,
          "iv": 0.1727,
          "dte": 155
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 739.0,
          "volume": 2688,
          "open_interest": 227,
          "ratio": 11.8,
          "price": 7.31,
          "premium": 1964928,
          "iv": 0.114,
          "dte": 22
        }
      ]
    },
    "QQQ": {
      "price": 680.88,
      "price_change": 3.58,
      "price_change_pct": 0.53,
      "iv30": 16.89,
      "iv30_change": -0.76,
      "as_of": "2026-12-24 19:37:39",
      "contracts": 11664,
      "total_call_oi": 5691469,
      "total_put_oi": 6886910,
      "total_call_vol": 2777925,
      "total_put_vol": 1897046,
      "put_call_oi_ratio": 1.21,
      "put_call_vol_ratio": 0.68,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-29",
          "dte": 5,
          "atm_strike": 681.0,
          "straddle": 6.87,
          "expected_move": 5.84,
          "expected_move_pct": 0.86,
          "upper": 686.72,
          "lower": 675.04,
          "atm_iv": 10.6
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 29,
          "atm_strike": 681.0,
          "straddle": 26.03,
          "expected_move": 22.13,
          "expected_move_pct": 3.25,
          "upper": 703.01,
          "lower": 658.75,
          "atm_iv": 16.8
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 85,
          "atm_strike": 680.0,
          "straddle": 55.31,
          "expected_move": 47.02,
          "expected_move_pct": 6.91,
          "upper": 727.9,
          "lower": 633.86,
          "atm_iv": 20.8
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 700.0,
          "oi": 141293,
          "vol": 43716
        },
        "put_wall": {
          "strike": 600.0,
          "oi": 149827,
          "vol": 12901
        },
        "max_pain": 665.0,
        "top_call_oi": [
          {
            "strike": 700.0,
            "oi": 141293
          },
          {
            "strike": 680.0,
            "oi": 132741
          },
          {
            "strike": 690.0,
            "oi": 88908
          },
          {
            "strike": 670.0,
            "oi": 80438
          },
          {
            "strike": 685.0,
            "oi": 75210
          }
        ],
        "top_put_oi": [
          {
            "strike": 600.0,
            "oi": 149827
          },
          {
            "strike": 630.0,
            "oi": 141677
          },
          {
            "strike": 625.0,
            "oi": 115521
          },
          {
            "strike": 620.0,
            "oi": 112121
          },
          {
            "strike": 550.0,
            "oi": 108510
          }
        ],
        "gamma_walls": [
          {
            "strike": 680.0,
            "net_gex": 6929714403,
            "call_oi": 132741,
            "put_oi": 53244
          },
          {
            "strike": 681.0,
            "net_gex": 710731938,
            "call_oi": 20741,
            "put_oi": 1441
          },
          {
            "strike": 685.0,
            "net_gex": 499843719,
            "call_oi": 75210,
            "put_oi": 12450
          },
          {
            "strike": 690.0,
            "net_gex": 472632164,
            "call_oi": 88908,
            "put_oi": 18908
          },
          {
            "strike": 700.0,
            "net_gex": 414900636,
            "call_oi": 141293,
            "put_oi": 37979
          },
          {
            "strike": 679.0,
            "net_gex": 357720094,
            "call_oi": 10167,
            "put_oi": 2096
          }
        ]
      },
      "flagged_count": 5,
      "flagged_call_premium": 7419924,
      "flagged_put_premium": 10071476,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-01-22",
          "type": "put",
          "strike": 675.0,
          "volume": 7954,
          "open_interest": 670,
          "ratio": 11.9,
          "price": 9.74,
          "premium": 7747196,
          "iv": 0.175,
          "dte": 29
        },
        {
          "expiry": "2027-01-22",
          "type": "call",
          "strike": 695.0,
          "volume": 8222,
          "open_interest": 638,
          "ratio": 12.9,
          "price": 6.66,
          "premium": 5475852,
          "iv": 0.1546,
          "dte": 29
        },
        {
          "expiry": "2027-01-04",
          "type": "call",
          "strike": 688.0,
          "volume": 7254,
          "open_interest": 71,
          "ratio": 102.2,
          "price": 2.68,
          "premium": 1944072,
          "iv": 0.119,
          "dte": 11
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 668.0,
          "volume": 2904,
          "open_interest": 243,
          "ratio": 12.0,
          "price": 4.4,
          "premium": 1277760,
          "iv": 0.1718,
          "dte": 15
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 683.0,
          "volume": 918,
          "open_interest": 204,
          "ratio": 4.5,
          "price": 11.4,
          "premium": 1046520,
          "iv": 0.1629,
          "dte": 22
        }
      ]
    },
    "IWM": {
      "price": 268.09,
      "price_change": 1.3,
      "price_change_pct": 0.49,
      "iv30": 14.19,
      "iv30_change": -0.44,
      "as_of": "2026-12-24 19:37:34",
      "contracts": 6054,
      "total_call_oi": 2513466,
      "total_put_oi": 5336618,
      "total_call_vol": 438180,
      "total_put_vol": 542529,
      "put_call_oi_ratio": 2.12,
      "put_call_vol_ratio": 1.24,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-29",
          "dte": 5,
          "atm_strike": 268.0,
          "straddle": 2.22,
          "expected_move": 1.88,
          "expected_move_pct": 0.7,
          "upper": 269.97,
          "lower": 266.21,
          "atm_iv": 8.7
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 29,
          "atm_strike": 268.0,
          "straddle": 8.7,
          "expected_move": 7.39,
          "expected_move_pct": 2.76,
          "upper": 275.48,
          "lower": 260.69,
          "atm_iv": 14.2
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 85,
          "atm_strike": 270.0,
          "straddle": 17.78,
          "expected_move": 15.11,
          "expected_move_pct": 5.64,
          "upper": 283.2,
          "lower": 252.98,
          "atm_iv": 17.0
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 280.0,
          "oi": 76181,
          "vol": 3435
        },
        "put_wall": {
          "strike": 250.0,
          "oi": 189813,
          "vol": 5875
        },
        "max_pain": 266.0,
        "top_call_oi": [
          {
            "strike": 280.0,
            "oi": 76181
          },
          {
            "strike": 290.0,
            "oi": 69990
          },
          {
            "strike": 295.0,
            "oi": 67131
          },
          {
            "strike": 300.0,
            "oi": 53482
          },
          {
            "strike": 285.0,
            "oi": 52466
          }
        ],
        "top_put_oi": [
          {
            "strike": 250.0,
            "oi": 189813
          },
          {
            "strike": 255.0,
            "oi": 152513
          },
          {
            "strike": 260.0,
            "oi": 137089
          },
          {
            "strike": 240.0,
            "oi": 103709
          },
          {
            "strike": 253.0,
            "oi": 83891
          }
        ],
        "gamma_walls": [
          {
            "strike": 268.0,
            "net_gex": 624624135,
            "call_oi": 17710,
            "put_oi": 7707
          },
          {
            "strike": 260.0,
            "net_gex": -195685686,
            "call_oi": 18465,
            "put_oi": 137089
          },
          {
            "strike": 255.0,
            "net_gex": -155767027,
            "call_oi": 6518,
            "put_oi": 152513
          },
          {
            "strike": 262.0,
            "net_gex": -118588728,
            "call_oi": 8043,
            "put_oi": 57741
          },
          {
            "strike": 250.0,
            "net_gex": -112164384,
            "call_oi": 7036,
            "put_oi": 189813
          },
          {
            "strike": 265.0,
            "net_gex": -109581870,
            "call_oi": 42568,
            "put_oi": 77642
          }
        ]
      },
      "flagged_count": 5,
      "flagged_call_premium": 636640,
      "flagged_put_premium": 9408325,
      "ok": true,
      "slug": "russell",
      "name": "Russell 2000 ETF",
      "min_premium": 500000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 256.0,
          "volume": 73221,
          "open_interest": 2835,
          "ratio": 25.8,
          "price": 0.83,
          "premium": 6077343,
          "iv": 0.18,
          "dte": 22
        },
        {
          "expiry": "2027-01-22",
          "type": "put",
          "strike": 257.0,
          "volume": 9751,
          "open_interest": 287,
          "ratio": 34.0,
          "price": 1.26,
          "premium": 1228626,
          "iv": 0.1752,
          "dte": 29
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 264.0,
          "volume": 8456,
          "open_interest": 544,
          "ratio": 15.5,
          "price": 1.32,
          "premium": 1116192,
          "iv": 0.1407,
          "dte": 15
        },
        {
          "expiry": "2027-01-22",
          "type": "put",
          "strike": 255.0,
          "volume": 9764,
          "open_interest": 1075,
          "ratio": 9.1,
          "price": 1.01,
          "premium": 986164,
          "iv": 0.1825,
          "dte": 29
        },
        {
          "expiry": "2027-01-04",
          "type": "call",
          "strike": 269.0,
          "volume": 3979,
          "open_interest": 34,
          "ratio": 117.0,
          "price": 1.6,
          "premium": 636640,
          "iv": 0.1035,
          "dte": 11
        }
      ]
    },
    "GLD": {
      "price": 332.44,
      "price_change": 1.13,
      "price_change_pct": 0.34,
      "iv30": 23.25,
      "iv30_change": -0.9,
      "as_of": "2026-12-24 19:37:34",
      "contracts": 7408,
      "total_call_oi": 3047643,
      "total_put_oi": 1365928,
      "total_call_vol": 105029,
      "total_put_vol": 49432,
      "put_call_oi_ratio": 0.45,
      "put_call_vol_ratio": 0.47,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-29",
          "dte": 5,
          "atm_strike": 332.0,
          "straddle": 5.18,
          "expected_move": 4.4,
          "expected_move_pct": 1.32,
          "upper": 336.84,
          "lower": 328.04,
          "atm_iv": 16.3
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 29,
          "atm_strike": 332.0,
          "straddle": 17.52,
          "expected_move": 14.9,
          "expected_move_pct": 4.48,
          "upper": 347.34,
          "lower": 317.54,
          "atm_iv": 23.2
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 85,
          "atm_strike": 330.0,
          "straddle": 30.98,
          "expected_move": 26.33,
          "expected_move_pct": 7.92,
          "upper": 358.77,
          "lower": 306.11,
          "atm_iv": 23.9
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 490.0,
          "oi": 81324,
          "vol": 4
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 79885,
          "vol": 2115
        },
        "max_pain": 343.0,
        "top_call_oi": [
          {
            "strike": 490.0,
            "oi": 81324
          },
          {
            "strike": 450.0,
            "oi": 80065
          },
          {
            "strike": 495.0,
            "oi": 79079
          },
          {
            "strike": 350.0,
            "oi": 57123
          },
          {
            "strike": 485.0,
            "oi": 52663
          }
        ],
        "top_put_oi": [
          {
            "strike": 330.0,
            "oi": 79885
          },
          {
            "strike": 335.0,
            "oi": 78099
          },
          {
            "strike": 350.0,
            "oi": 50116
          },
          {
            "strike": 320.0,
            "oi": 38817
          },
          {
            "strike": 280.0,
            "oi": 38117
          }
        ],
        "gamma_walls": [
          {
            "strike": 330.0,
            "net_gex": -166271931,
            "call_oi": 8981,
            "put_oi": 79885
          },
          {
            "strike": 335.0,
            "net_gex": -161530592,
            "call_oi": 8081,
            "put_oi": 78099
          },
          {
            "strike": 333.0,
            "net_gex": 62820977,
            "call_oi": 3740,
            "put_oi": 2333
          },
          {
            "strike": 320.0,
            "net_gex": -54290197,
            "call_oi": 6202,
            "put_oi": 38817
          },
          {
            "strike": 340.0,
            "net_gex": 30780473,
            "call_oi": 29357,
            "put_oi": 10650
          },
          {
            "strike": 355.0,
            "net_gex": -27184558,
            "call_oi": 21512,
            "put_oi": 36546
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 2858295,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "xauusd",
      "name": "Gold ETF",
      "min_premium": 250000,
      "flagged": [
        {
          "expiry": "2029-01-19",
          "type": "call",
          "strike": 365.0,
          "volume": 561,
          "open_interest": 102,
          "ratio": 5.5,
          "price": 50.95,
          "premium": 2858295,
          "iv": 0.2574,
          "dte": 757
        }
      ]
    },
    "USO": {
      "price": 136.04,
      "price_change": -1.45,
      "price_change_pct": -1.05,
      "iv30": 32.2,
      "iv30_change": -1.82,
      "as_of": "2026-12-24 19:37:41",
      "contracts": 5506,
      "total_call_oi": 560323,
      "total_put_oi": 691472,
      "total_call_vol": 39763,
      "total_put_vol": 19229,
      "put_call_oi_ratio": 1.23,
      "put_call_vol_ratio": 0.48,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-30",
          "dte": 6,
          "atm_strike": 136.0,
          "straddle": 3.75,
          "expected_move": 3.19,
          "expected_move_pct": 2.35,
          "upper": 139.23,
          "lower": 132.85,
          "atm_iv": 26.9
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 29,
          "atm_strike": 136.0,
          "straddle": 9.88,
          "expected_move": 8.39,
          "expected_move_pct": 6.17,
          "upper": 144.43,
          "lower": 127.65,
          "atm_iv": 32.2
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 85,
          "atm_strike": 136.0,
          "straddle": 19.33,
          "expected_move": 16.43,
          "expected_move_pct": 12.07,
          "upper": 152.47,
          "lower": 119.61,
          "atm_iv": 37.0
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 144.0,
          "oi": 19960,
          "vol": 227
        },
        "put_wall": {
          "strike": 120.0,
          "oi": 16939,
          "vol": 4482
        },
        "max_pain": 130.0,
        "top_call_oi": [
          {
            "strike": 144.0,
            "oi": 19960
          },
          {
            "strike": 200.0,
            "oi": 18336
          },
          {
            "strike": 150.0,
            "oi": 17720
          },
          {
            "strike": 160.0,
            "oi": 15324
          },
          {
            "strike": 145.0,
            "oi": 12315
          }
        ],
        "top_put_oi": [
          {
            "strike": 120.0,
            "oi": 16939
          },
          {
            "strike": 100.0,
            "oi": 16005
          },
          {
            "strike": 80.0,
            "oi": 15397
          },
          {
            "strike": 125.0,
            "oi": 13656
          },
          {
            "strike": 115.0,
            "oi": 12655
          }
        ],
        "gamma_walls": [
          {
            "strike": 144.0,
            "net_gex": 10808467,
            "call_oi": 19960,
            "put_oi": 336
          },
          {
            "strike": 135.0,
            "net_gex": 5533637,
            "call_oi": 4566,
            "put_oi": 3216
          },
          {
            "strike": 145.0,
            "net_gex": 4821696,
            "call_oi": 12315,
            "put_oi": 1862
          },
          {
            "strike": 150.0,
            "net_gex": 4399306,
            "call_oi": 17720,
            "put_oi": 1711
          },
          {
            "strike": 138.0,
            "net_gex": 3917007,
            "call_oi": 6641,
            "put_oi": 1043
          },
          {
            "strike": 136.0,
            "net_gex": -3704891,
            "call_oi": 1516,
            "put_oi": 1691
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 205824,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "oil",
      "name": "WTI Crude Oil ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 154.0,
          "volume": 4288,
          "open_interest": 148,
          "ratio": 29.0,
          "price": 0.48,
          "premium": 205824,
          "iv": 0.3566,
          "dte": 22
        }
      ]
    },
    "SLV": {
      "price": 38.29,
      "price_change": 0.44,
      "price_change_pct": 1.16,
      "iv30": 41.06,
      "iv30_change": -3.12,
      "as_of": "2026-12-24 19:37:36",
      "contracts": 4712,
      "total_call_oi": 4073508,
      "total_put_oi": 1396235,
      "total_call_vol": 126579,
      "total_put_vol": 42384,
      "put_call_oi_ratio": 0.34,
      "put_call_vol_ratio": 0.33,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-28",
          "dte": 4,
          "atm_strike": 38.5,
          "straddle": 0.8,
          "expected_move": 0.68,
          "expected_move_pct": 1.79,
          "upper": 38.97,
          "lower": 37.61,
          "atm_iv": 24.4
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-22",
          "dte": 29,
          "atm_strike": 38.5,
          "straddle": 3.56,
          "expected_move": 3.02,
          "expected_move_pct": 7.89,
          "upper": 41.31,
          "lower": 35.27,
          "atm_iv": 41.0
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 85,
          "atm_strike": 38.0,
          "straddle": 6.23,
          "expected_move": 5.29,
          "expected_move_pct": 13.82,
          "upper": 43.58,
          "lower": 33.0,
          "atm_iv": 42.3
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
          "oi": 41661,
          "vol": 3951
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
            "strike": 40.0,
            "oi": 84358
          },
          {
            "strike": 50.0,
            "oi": 83609
          },
          {
            "strike": 55.0,
            "oi": 72200
          }
        ],
        "top_put_oi": [
          {
            "strike": 35.0,
            "oi": 41661
          },
          {
            "strike": 30.0,
            "oi": 38855
          },
          {
            "strike": 45.0,
            "oi": 37547
          },
          {
            "strike": 40.0,
            "oi": 37078
          },
          {
            "strike": 50.0,
            "oi": 29079
          }
        ],
        "gamma_walls": [
          {
            "strike": 40.0,
            "net_gex": 5989993,
            "call_oi": 84358,
            "put_oi": 37078
          },
          {
            "strike": 38.5,
            "net_gex": 5263237,
            "call_oi": 9310,
            "put_oi": 4260
          },
          {
            "strike": 43.5,
            "net_gex": 4736364,
            "call_oi": 64468,
            "put_oi": 2046
          },
          {
            "strike": 36.5,
            "net_gex": -3244088,
            "call_oi": 686,
            "put_oi": 27487
          },
          {
            "strike": 43.0,
            "net_gex": 2821647,
            "call_oi": 42988,
            "put_oi": 2972
          },
          {
            "strike": 39.0,
            "net_gex": 2696771,
            "call_oi": 19363,
            "put_oi": 10521
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 2181950,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "xagusd",
      "name": "Silver ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2029-01-19",
          "type": "call",
          "strike": 85.0,
          "volume": 7550,
          "open_interest": 98,
          "ratio": 77.0,
          "price": 2.89,
          "premium": 2181950,
          "iv": 0.4966,
          "dte": 757
        }
      ]
    }
  }
};
