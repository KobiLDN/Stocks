window.OPTIONS_DATA = {
  "generated": "2026-12-18T14:14:18Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 715.1,
      "price_change": -4.0,
      "price_change_pct": -0.56,
      "iv30": 17.11,
      "iv30_change": 0.32,
      "as_of": "2026-12-18 14:13:27",
      "contracts": 14096,
      "total_call_oi": 7347646,
      "total_put_oi": 11066463,
      "total_call_vol": 3583355,
      "total_put_vol": 2269364,
      "put_call_oi_ratio": 1.51,
      "put_call_vol_ratio": 0.63,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-23",
          "dte": 5,
          "atm_strike": 715.0,
          "straddle": 12.18,
          "expected_move": 10.35,
          "expected_move_pct": 1.45,
          "upper": 725.45,
          "lower": 704.75,
          "atm_iv": 17.5
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 28,
          "atm_strike": 715.0,
          "straddle": 28.0,
          "expected_move": 23.8,
          "expected_move_pct": 3.33,
          "upper": 738.9,
          "lower": 691.3,
          "atm_iv": 17.4
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 70,
          "atm_strike": 715.0,
          "straddle": 45.34,
          "expected_move": 38.54,
          "expected_move_pct": 5.39,
          "upper": 753.64,
          "lower": 676.56,
          "atm_iv": 17.8
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 750.0,
          "oi": 246946,
          "vol": 49671
        },
        "put_wall": {
          "strike": 480.0,
          "oi": 218474,
          "vol": 62
        },
        "max_pain": 725.0,
        "top_call_oi": [
          {
            "strike": 750.0,
            "oi": 246946
          },
          {
            "strike": 775.0,
            "oi": 186181
          },
          {
            "strike": 800.0,
            "oi": 142588
          },
          {
            "strike": 725.0,
            "oi": 109945
          },
          {
            "strike": 730.0,
            "oi": 107830
          }
        ],
        "top_put_oi": [
          {
            "strike": 480.0,
            "oi": 218474
          },
          {
            "strike": 700.0,
            "oi": 193756
          },
          {
            "strike": 650.0,
            "oi": 187197
          },
          {
            "strike": 660.0,
            "oi": 158513
          },
          {
            "strike": 610.0,
            "oi": 145422
          }
        ],
        "gamma_walls": [
          {
            "strike": 710.0,
            "net_gex": -951002645,
            "call_oi": 45827,
            "put_oi": 107998
          },
          {
            "strike": 700.0,
            "net_gex": -940790882,
            "call_oi": 29063,
            "put_oi": 193756
          },
          {
            "strike": 725.0,
            "net_gex": 634120827,
            "call_oi": 109945,
            "put_oi": 46906
          },
          {
            "strike": 750.0,
            "net_gex": 539378397,
            "call_oi": 246946,
            "put_oi": 52736
          },
          {
            "strike": 695.0,
            "net_gex": -469669682,
            "call_oi": 9131,
            "put_oi": 128345
          },
          {
            "strike": 690.0,
            "net_gex": -433925314,
            "call_oi": 8436,
            "put_oi": 137029
          }
        ]
      },
      "flagged_count": 19,
      "flagged_call_premium": 176892146,
      "flagged_put_premium": 9448120,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 180.0,
          "volume": 577,
          "open_interest": 0,
          "ratio": null,
          "price": 537.52,
          "premium": 31014904,
          "iv": 0.0,
          "dte": 28
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 350.0,
          "volume": 726,
          "open_interest": 22,
          "ratio": 33.0,
          "price": 369.2,
          "premium": 26803920,
          "iv": 0.0,
          "dte": 28
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 575.0,
          "volume": 1540,
          "open_interest": 1,
          "ratio": 1540.0,
          "price": 142.7,
          "premium": 21975800,
          "iv": 0.4354,
          "dte": 13
        },
        {
          "expiry": "2026-12-29",
          "type": "call",
          "strike": 715.0,
          "volume": 18994,
          "open_interest": 3436,
          "ratio": 5.5,
          "price": 9.76,
          "premium": 18538144,
          "iv": 0.1581,
          "dte": 11
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 570.0,
          "volume": 1138,
          "open_interest": 0,
          "ratio": null,
          "price": 147.94,
          "premium": 16835572,
          "iv": 0.0,
          "dte": 13
        },
        {
          "expiry": "2026-12-29",
          "type": "call",
          "strike": 722.0,
          "volume": 18392,
          "open_interest": 2703,
          "ratio": 6.8,
          "price": 5.64,
          "premium": 10373088,
          "iv": 0.1491,
          "dte": 11
        },
        {
          "expiry": "2026-12-28",
          "type": "call",
          "strike": 715.0,
          "volume": 11569,
          "open_interest": 1612,
          "ratio": 7.2,
          "price": 8.55,
          "premium": 9891495,
          "iv": 0.1533,
          "dte": 10
        },
        {
          "expiry": "2026-12-30",
          "type": "call",
          "strike": 717.0,
          "volume": 9194,
          "open_interest": 2280,
          "ratio": 4.0,
          "price": 9.04,
          "premium": 8311376,
          "iv": 0.1628,
          "dte": 12
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 605.0,
          "volume": 698,
          "open_interest": 15,
          "ratio": 46.5,
          "price": 113.33,
          "premium": 7910434,
          "iv": 0.3749,
          "dte": 13
        },
        {
          "expiry": "2027-05-28",
          "type": "put",
          "strike": 685.0,
          "volume": 2400,
          "open_interest": 674,
          "ratio": 3.6,
          "price": 20.97,
          "premium": 5032800,
          "iv": 0.2111,
          "dte": 161
        }
      ]
    },
    "QQQ": {
      "price": 663.25,
      "price_change": -4.11,
      "price_change_pct": -0.62,
      "iv30": 24.25,
      "iv30_change": 0.41,
      "as_of": "2026-12-18 14:13:26",
      "contracts": 12120,
      "total_call_oi": 7448528,
      "total_put_oi": 8265737,
      "total_call_vol": 1606426,
      "total_put_vol": 2177482,
      "put_call_oi_ratio": 1.11,
      "put_call_vol_ratio": 1.36,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-23",
          "dte": 5,
          "atm_strike": 663.0,
          "straddle": 15.82,
          "expected_move": 13.45,
          "expected_move_pct": 2.03,
          "upper": 676.7,
          "lower": 649.8,
          "atm_iv": 24.7
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 28,
          "atm_strike": 665.0,
          "straddle": 35.39,
          "expected_move": 30.08,
          "expected_move_pct": 4.54,
          "upper": 693.33,
          "lower": 633.17,
          "atm_iv": 23.8
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 70,
          "atm_strike": 663.0,
          "straddle": 58.49,
          "expected_move": 49.72,
          "expected_move_pct": 7.5,
          "upper": 712.97,
          "lower": 613.53,
          "atm_iv": 25.0
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 700.0,
          "oi": 209654,
          "vol": 64415
        },
        "put_wall": {
          "strike": 600.0,
          "oi": 207101,
          "vol": 84516
        },
        "max_pain": 655.0,
        "top_call_oi": [
          {
            "strike": 700.0,
            "oi": 209654
          },
          {
            "strike": 680.0,
            "oi": 185222
          },
          {
            "strike": 715.0,
            "oi": 140739
          },
          {
            "strike": 800.0,
            "oi": 138281
          },
          {
            "strike": 720.0,
            "oi": 135564
          }
        ],
        "top_put_oi": [
          {
            "strike": 600.0,
            "oi": 207101
          },
          {
            "strike": 550.0,
            "oi": 194893
          },
          {
            "strike": 620.0,
            "oi": 158406
          },
          {
            "strike": 650.0,
            "oi": 156813
          },
          {
            "strike": 630.0,
            "oi": 145793
          }
        ],
        "gamma_walls": [
          {
            "strike": 670.0,
            "net_gex": 866492153,
            "call_oi": 119346,
            "put_oi": 34363
          },
          {
            "strike": 680.0,
            "net_gex": 539707973,
            "call_oi": 185222,
            "put_oi": 59100
          },
          {
            "strike": 675.0,
            "net_gex": 334173410,
            "call_oi": 78796,
            "put_oi": 28518
          },
          {
            "strike": 664.0,
            "net_gex": -327543668,
            "call_oi": 8385,
            "put_oi": 24533
          },
          {
            "strike": 640.0,
            "net_gex": -257427126,
            "call_oi": 50606,
            "put_oi": 132094
          },
          {
            "strike": 630.0,
            "net_gex": -247973355,
            "call_oi": 30773,
            "put_oi": 145793
          }
        ]
      },
      "flagged_count": 2,
      "flagged_call_premium": 7216637,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2028-03-17",
          "type": "call",
          "strike": 780.0,
          "volume": 1031,
          "open_interest": 236,
          "ratio": 4.4,
          "price": 38.17,
          "premium": 3935327,
          "iv": 0.2273,
          "dte": 455
        },
        {
          "expiry": "2028-03-17",
          "type": "call",
          "strike": 775.0,
          "volume": 810,
          "open_interest": 175,
          "ratio": 4.6,
          "price": 40.51,
          "premium": 3281310,
          "iv": 0.2282,
          "dte": 455
        }
      ]
    },
    "IWM": {
      "price": 264.82,
      "price_change": -0.13,
      "price_change_pct": -0.05,
      "iv30": 18.69,
      "iv30_change": 0.06,
      "as_of": "2026-12-18 14:13:22",
      "contracts": 6308,
      "total_call_oi": 3386306,
      "total_put_oi": 7109337,
      "total_call_vol": 345230,
      "total_put_vol": 895012,
      "put_call_oi_ratio": 2.1,
      "put_call_vol_ratio": 2.59,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-23",
          "dte": 5,
          "atm_strike": 265.0,
          "straddle": 4.53,
          "expected_move": 3.85,
          "expected_move_pct": 1.45,
          "upper": 268.67,
          "lower": 260.97,
          "atm_iv": 17.7
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 28,
          "atm_strike": 265.0,
          "straddle": 11.24,
          "expected_move": 9.55,
          "expected_move_pct": 3.61,
          "upper": 274.37,
          "lower": 255.27,
          "atm_iv": 18.9
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 63,
          "atm_strike": 265.0,
          "straddle": 17.39,
          "expected_move": 14.78,
          "expected_move_pct": 5.58,
          "upper": 279.6,
          "lower": 250.04,
          "atm_iv": 19.6
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 300.0,
          "oi": 132564,
          "vol": 170
        },
        "put_wall": {
          "strike": 250.0,
          "oi": 258682,
          "vol": 37281
        },
        "max_pain": 267.0,
        "top_call_oi": [
          {
            "strike": 300.0,
            "oi": 132564
          },
          {
            "strike": 290.0,
            "oi": 132122
          },
          {
            "strike": 295.0,
            "oi": 116282
          },
          {
            "strike": 280.0,
            "oi": 113943
          },
          {
            "strike": 275.0,
            "oi": 99109
          }
        ],
        "top_put_oi": [
          {
            "strike": 250.0,
            "oi": 258682
          },
          {
            "strike": 255.0,
            "oi": 232386
          },
          {
            "strike": 260.0,
            "oi": 222151
          },
          {
            "strike": 240.0,
            "oi": 208471
          },
          {
            "strike": 265.0,
            "oi": 121723
          }
        ],
        "gamma_walls": [
          {
            "strike": 260.0,
            "net_gex": -433996662,
            "call_oi": 44719,
            "put_oi": 222151
          },
          {
            "strike": 265.0,
            "net_gex": -269991167,
            "call_oi": 77877,
            "put_oi": 121723
          },
          {
            "strike": 263.0,
            "net_gex": -254378242,
            "call_oi": 11077,
            "put_oi": 48698
          },
          {
            "strike": 255.0,
            "net_gex": -254357414,
            "call_oi": 10353,
            "put_oi": 232386
          },
          {
            "strike": 264.0,
            "net_gex": -239537585,
            "call_oi": 15930,
            "put_oi": 39413
          },
          {
            "strike": 262.0,
            "net_gex": -236618607,
            "call_oi": 13659,
            "put_oi": 58753
          }
        ]
      },
      "flagged_count": 2,
      "flagged_call_premium": 0,
      "flagged_put_premium": 8316716,
      "ok": true,
      "slug": "russell",
      "name": "Russell 2000 ETF",
      "min_premium": 500000,
      "flagged": [
        {
          "expiry": "2026-12-31",
          "type": "put",
          "strike": 290.0,
          "volume": 2091,
          "open_interest": 661,
          "ratio": 3.2,
          "price": 24.84,
          "premium": 5194044,
          "iv": 0.2182,
          "dte": 13
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 305.0,
          "volume": 784,
          "open_interest": 261,
          "ratio": 3.0,
          "price": 39.83,
          "premium": 3122672,
          "iv": 0.2747,
          "dte": 28
        }
      ]
    },
    "GLD": {
      "price": 333.31,
      "price_change": -5.92,
      "price_change_pct": -1.75,
      "iv30": 25.01,
      "iv30_change": -0.07,
      "as_of": "2026-12-18 14:13:27",
      "contracts": 7878,
      "total_call_oi": 3730340,
      "total_put_oi": 1506233,
      "total_call_vol": 103313,
      "total_put_vol": 144165,
      "put_call_oi_ratio": 0.4,
      "put_call_vol_ratio": 1.4,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-23",
          "dte": 5,
          "atm_strike": 333.0,
          "straddle": 7.9,
          "expected_move": 6.71,
          "expected_move_pct": 2.01,
          "upper": 340.02,
          "lower": 326.6,
          "atm_iv": 24.6
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 28,
          "atm_strike": 333.0,
          "straddle": 18.73,
          "expected_move": 15.92,
          "expected_move_pct": 4.78,
          "upper": 349.23,
          "lower": 317.39,
          "atm_iv": 25.2
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 63,
          "atm_strike": 335.0,
          "straddle": 27.73,
          "expected_move": 23.57,
          "expected_move_pct": 7.07,
          "upper": 356.88,
          "lower": 309.74,
          "atm_iv": 24.9
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 450.0,
          "oi": 154124,
          "vol": 115
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 87411,
          "vol": 5046
        },
        "max_pain": 350.0,
        "top_call_oi": [
          {
            "strike": 450.0,
            "oi": 154124
          },
          {
            "strike": 490.0,
            "oi": 139073
          },
          {
            "strike": 485.0,
            "oi": 115645
          },
          {
            "strike": 495.0,
            "oi": 83477
          },
          {
            "strike": 400.0,
            "oi": 81044
          }
        ],
        "top_put_oi": [
          {
            "strike": 330.0,
            "oi": 87411
          },
          {
            "strike": 335.0,
            "oi": 81797
          },
          {
            "strike": 350.0,
            "oi": 58880
          },
          {
            "strike": 320.0,
            "oi": 44533
          },
          {
            "strike": 280.0,
            "oi": 40108
          }
        ],
        "gamma_walls": [
          {
            "strike": 335.0,
            "net_gex": -192631484,
            "call_oi": 4707,
            "put_oi": 81797
          },
          {
            "strike": 330.0,
            "net_gex": -183874999,
            "call_oi": 7953,
            "put_oi": 87411
          },
          {
            "strike": 320.0,
            "net_gex": -52779854,
            "call_oi": 6181,
            "put_oi": 44533
          },
          {
            "strike": 355.0,
            "net_gex": -42947009,
            "call_oi": 17680,
            "put_oi": 37541
          },
          {
            "strike": 334.0,
            "net_gex": -28091978,
            "call_oi": 1960,
            "put_oi": 5434
          },
          {
            "strike": 353.0,
            "net_gex": 23320213,
            "call_oi": 20464,
            "put_oi": 730
          }
        ]
      },
      "flagged_count": 9,
      "flagged_call_premium": 0,
      "flagged_put_premium": 358048826,
      "ok": true,
      "slug": "xauusd",
      "name": "Gold ETF",
      "min_premium": 250000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 425.0,
          "volume": 20790,
          "open_interest": 3686,
          "ratio": 5.6,
          "price": 86.2,
          "premium": 179209800,
          "iv": 0.0,
          "dte": 28
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 400.0,
          "volume": 9233,
          "open_interest": 2689,
          "ratio": 3.4,
          "price": 61.8,
          "premium": 57059940,
          "iv": 0.0,
          "dte": 28
        },
        {
          "expiry": "2026-12-31",
          "type": "put",
          "strike": 400.0,
          "volume": 8192,
          "open_interest": 1521,
          "ratio": 5.4,
          "price": 60.7,
          "premium": 49725440,
          "iv": 0.0,
          "dte": 13
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 475.0,
          "volume": 1445,
          "open_interest": 250,
          "ratio": 5.8,
          "price": 136.05,
          "premium": 19659225,
          "iv": 0.0,
          "dte": 28
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 395.0,
          "volume": 3546,
          "open_interest": 775,
          "ratio": 4.6,
          "price": 54.81,
          "premium": 19435626,
          "iv": 0.0,
          "dte": 28
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 420.0,
          "volume": 1155,
          "open_interest": 190,
          "ratio": 6.1,
          "price": 81.3,
          "premium": 9390150,
          "iv": 0.0,
          "dte": 28
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 390.0,
          "volume": 1670,
          "open_interest": 394,
          "ratio": 4.2,
          "price": 50.2,
          "premium": 8383400,
          "iv": 0.0,
          "dte": 28
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 405.0,
          "volume": 1270,
          "open_interest": 361,
          "ratio": 3.5,
          "price": 64.2,
          "premium": 8153400,
          "iv": 0.0,
          "dte": 28
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 430.0,
          "volume": 787,
          "open_interest": 120,
          "ratio": 6.6,
          "price": 89.35,
          "premium": 7031845,
          "iv": 0.0,
          "dte": 28
        }
      ]
    },
    "USO": {
      "price": 136.35,
      "price_change": 0.32,
      "price_change_pct": 0.23,
      "iv30": 36.18,
      "iv30_change": 0.09,
      "as_of": "2026-12-18 14:13:23",
      "contracts": 5534,
      "total_call_oi": 659518,
      "total_put_oi": 796279,
      "total_call_vol": 92953,
      "total_put_vol": 68154,
      "put_call_oi_ratio": 1.21,
      "put_call_vol_ratio": 0.73,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-23",
          "dte": 5,
          "atm_strike": 136.0,
          "straddle": 4.78,
          "expected_move": 4.06,
          "expected_move_pct": 2.98,
          "upper": 140.41,
          "lower": 132.29,
          "atm_iv": 34.2
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 28,
          "atm_strike": 136.0,
          "straddle": 11.0,
          "expected_move": 9.35,
          "expected_move_pct": 6.86,
          "upper": 145.7,
          "lower": 127.0,
          "atm_iv": 36.0
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 63,
          "atm_strike": 136.0,
          "straddle": 17.3,
          "expected_move": 14.71,
          "expected_move_pct": 10.78,
          "upper": 151.06,
          "lower": 121.64,
          "atm_iv": 38.2
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 144.0,
          "oi": 21327,
          "vol": 173
        },
        "put_wall": {
          "strike": 120.0,
          "oi": 31663,
          "vol": 18216
        },
        "max_pain": 130.0,
        "top_call_oi": [
          {
            "strike": 144.0,
            "oi": 21327
          },
          {
            "strike": 145.0,
            "oi": 20917
          },
          {
            "strike": 200.0,
            "oi": 19982
          },
          {
            "strike": 150.0,
            "oi": 17502
          },
          {
            "strike": 160.0,
            "oi": 16848
          }
        ],
        "top_put_oi": [
          {
            "strike": 120.0,
            "oi": 31663
          },
          {
            "strike": 100.0,
            "oi": 26293
          },
          {
            "strike": 80.0,
            "oi": 23728
          },
          {
            "strike": 125.0,
            "oi": 16919
          },
          {
            "strike": 115.0,
            "oi": 16093
          }
        ],
        "gamma_walls": [
          {
            "strike": 144.0,
            "net_gex": 9458241,
            "call_oi": 21327,
            "put_oi": 375
          },
          {
            "strike": 138.0,
            "net_gex": 8204352,
            "call_oi": 7776,
            "put_oi": 1451
          },
          {
            "strike": 145.0,
            "net_gex": 6380042,
            "call_oi": 20917,
            "put_oi": 2282
          },
          {
            "strike": 136.0,
            "net_gex": 4729755,
            "call_oi": 4184,
            "put_oi": 2144
          },
          {
            "strike": 150.0,
            "net_gex": 4420998,
            "call_oi": 17502,
            "put_oi": 2326
          },
          {
            "strike": 140.0,
            "net_gex": 4044596,
            "call_oi": 10425,
            "put_oi": 6073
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
      "price": 38.1989,
      "price_change": -1.09,
      "price_change_pct": -2.77,
      "iv30": 46.81,
      "iv30_change": -0.06,
      "as_of": "2026-12-18 14:13:20",
      "contracts": 4796,
      "total_call_oi": 4496277,
      "total_put_oi": 1595263,
      "total_call_vol": 210318,
      "total_put_vol": 168485,
      "put_call_oi_ratio": 0.35,
      "put_call_vol_ratio": 0.8,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-23",
          "dte": 5,
          "atm_strike": 38.0,
          "straddle": 2.18,
          "expected_move": 1.86,
          "expected_move_pct": 4.86,
          "upper": 40.06,
          "lower": 36.34,
          "atm_iv": 49.0
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 28,
          "atm_strike": 38.0,
          "straddle": 4.27,
          "expected_move": 3.63,
          "expected_move_pct": 9.5,
          "upper": 41.83,
          "lower": 34.57,
          "atm_iv": 47.6
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 63,
          "atm_strike": 38.0,
          "straddle": 6.12,
          "expected_move": 5.2,
          "expected_move_pct": 13.61,
          "upper": 43.4,
          "lower": 33.0,
          "atm_iv": 46.7
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 60.0,
          "oi": 122376,
          "vol": 1021
        },
        "put_wall": {
          "strike": 35.0,
          "oi": 67813,
          "vol": 3957
        },
        "max_pain": 42.0,
        "top_call_oi": [
          {
            "strike": 60.0,
            "oi": 122376
          },
          {
            "strike": 100.0,
            "oi": 116096
          },
          {
            "strike": 50.0,
            "oi": 106987
          },
          {
            "strike": 210.0,
            "oi": 105772
          },
          {
            "strike": 55.0,
            "oi": 98429
          }
        ],
        "top_put_oi": [
          {
            "strike": 35.0,
            "oi": 67813
          },
          {
            "strike": 30.0,
            "oi": 53774
          },
          {
            "strike": 50.0,
            "oi": 41524
          },
          {
            "strike": 45.0,
            "oi": 38153
          },
          {
            "strike": 28.0,
            "oi": 33389
          }
        ],
        "gamma_walls": [
          {
            "strike": 40.0,
            "net_gex": 9210603,
            "call_oi": 79076,
            "put_oi": 32731
          },
          {
            "strike": 43.5,
            "net_gex": 5534169,
            "call_oi": 67060,
            "put_oi": 2145
          },
          {
            "strike": 39.0,
            "net_gex": 3419483,
            "call_oi": 26370,
            "put_oi": 19681
          },
          {
            "strike": 43.0,
            "net_gex": 2726329,
            "call_oi": 43126,
            "put_oi": 15978
          },
          {
            "strike": 36.5,
            "net_gex": -2712024,
            "call_oi": 922,
            "put_oi": 30974
          },
          {
            "strike": 41.0,
            "net_gex": 2095484,
            "call_oi": 23449,
            "put_oi": 11160
          }
        ]
      },
      "flagged_count": 3,
      "flagged_call_premium": 0,
      "flagged_put_premium": 89578807,
      "ok": true,
      "slug": "xagusd",
      "name": "Silver ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 95.0,
          "volume": 12028,
          "open_interest": 4009,
          "ratio": 3.0,
          "price": 55.44,
          "premium": 66683232,
          "iv": 0.0,
          "dte": 28
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 70.0,
          "volume": 7075,
          "open_interest": 2356,
          "ratio": 3.0,
          "price": 30.85,
          "premium": 21826375,
          "iv": 0.0,
          "dte": 28
        },
        {
          "expiry": "2026-12-31",
          "type": "put",
          "strike": 53.0,
          "volume": 792,
          "open_interest": 165,
          "ratio": 4.8,
          "price": 13.5,
          "premium": 1069200,
          "iv": 0.0,
          "dte": 13
        }
      ]
    }
  }
};
