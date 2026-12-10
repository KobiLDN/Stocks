window.OPTIONS_DATA = {
  "generated": "2026-12-10T04:23:03Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 725.25,
      "price_change": 0.39,
      "price_change_pct": 0.05,
      "iv30": 17.04,
      "iv30_change": 0.0,
      "as_of": "2026-12-10 01:04:47",
      "contracts": 13818,
      "total_call_oi": 6485194,
      "total_put_oi": 9876367,
      "total_call_vol": 2021825,
      "total_put_vol": 2061056,
      "put_call_oi_ratio": 1.52,
      "put_call_vol_ratio": 1.02,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-15",
          "dte": 5,
          "atm_strike": 725.0,
          "straddle": 13.87,
          "expected_move": 11.79,
          "expected_move_pct": 1.62,
          "upper": 737.04,
          "lower": 713.46,
          "atm_iv": 18.7
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 29,
          "atm_strike": 725.0,
          "straddle": 28.57,
          "expected_move": 24.28,
          "expected_move_pct": 3.35,
          "upper": 749.53,
          "lower": 700.97,
          "atm_iv": 17.0
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 78,
          "atm_strike": 725.0,
          "straddle": 47.23,
          "expected_move": 40.15,
          "expected_move_pct": 5.54,
          "upper": 765.4,
          "lower": 685.1,
          "atm_iv": 17.4
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 775.0,
          "oi": 203286,
          "vol": 11190
        },
        "put_wall": {
          "strike": 700.0,
          "oi": 210535,
          "vol": 153847
        },
        "max_pain": 730.0,
        "top_call_oi": [
          {
            "strike": 775.0,
            "oi": 203286
          },
          {
            "strike": 750.0,
            "oi": 177516
          },
          {
            "strike": 800.0,
            "oi": 125470
          },
          {
            "strike": 760.0,
            "oi": 99934
          },
          {
            "strike": 770.0,
            "oi": 93288
          }
        ],
        "top_put_oi": [
          {
            "strike": 700.0,
            "oi": 210535
          },
          {
            "strike": 680.0,
            "oi": 157188
          },
          {
            "strike": 650.0,
            "oi": 156366
          },
          {
            "strike": 730.0,
            "oi": 134463
          },
          {
            "strike": 480.0,
            "oi": 127266
          }
        ],
        "gamma_walls": [
          {
            "strike": 730.0,
            "net_gex": -900857426,
            "call_oi": 55915,
            "put_oi": 134463
          },
          {
            "strike": 700.0,
            "net_gex": -810547255,
            "call_oi": 26917,
            "put_oi": 210535
          },
          {
            "strike": 710.0,
            "net_gex": -688981114,
            "call_oi": 21600,
            "put_oi": 126775
          },
          {
            "strike": 720.0,
            "net_gex": -676085214,
            "call_oi": 38126,
            "put_oi": 107361
          },
          {
            "strike": 715.0,
            "net_gex": -674236789,
            "call_oi": 14604,
            "put_oi": 86017
          },
          {
            "strike": 750.0,
            "net_gex": 514731744,
            "call_oi": 177516,
            "put_oi": 52493
          }
        ]
      },
      "flagged_count": 20,
      "flagged_call_premium": 70048433,
      "flagged_put_premium": 13602114,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2026-12-23",
          "type": "call",
          "strike": 665.0,
          "volume": 1594,
          "open_interest": 0,
          "ratio": null,
          "price": 58.24,
          "premium": 9283456,
          "iv": 0.2865,
          "dte": 13
        },
        {
          "expiry": "2026-12-23",
          "type": "call",
          "strike": 655.0,
          "volume": 1245,
          "open_interest": 0,
          "ratio": null,
          "price": 63.25,
          "premium": 7874625,
          "iv": 0.2846,
          "dte": 13
        },
        {
          "expiry": "2027-05-28",
          "type": "put",
          "strike": 700.0,
          "volume": 2711,
          "open_interest": 561,
          "ratio": 4.8,
          "price": 25.9,
          "premium": 7021490,
          "iv": 0.2007,
          "dte": 169
        },
        {
          "expiry": "2026-12-18",
          "type": "call",
          "strike": 727.0,
          "volume": 9097,
          "open_interest": 1550,
          "ratio": 5.9,
          "price": 7.45,
          "premium": 6777265,
          "iv": 0.1871,
          "dte": 8
        },
        {
          "expiry": "2026-12-22",
          "type": "call",
          "strike": 620.0,
          "volume": 609,
          "open_interest": 0,
          "ratio": null,
          "price": 106.3,
          "premium": 6473670,
          "iv": 0.346,
          "dte": 12
        },
        {
          "expiry": "2027-06-17",
          "type": "call",
          "strike": 625.0,
          "volume": 548,
          "open_interest": 158,
          "ratio": 3.5,
          "price": 114.49,
          "premium": 6274052,
          "iv": 0.2489,
          "dte": 189
        },
        {
          "expiry": "2026-12-22",
          "type": "call",
          "strike": 625.0,
          "volume": 598,
          "open_interest": 0,
          "ratio": null,
          "price": 102.82,
          "premium": 6148636,
          "iv": 0.0,
          "dte": 12
        },
        {
          "expiry": "2026-12-22",
          "type": "call",
          "strike": 640.0,
          "volume": 531,
          "open_interest": 0,
          "ratio": null,
          "price": 87.02,
          "premium": 4620762,
          "iv": 0.304,
          "dte": 12
        },
        {
          "expiry": "2026-12-23",
          "type": "call",
          "strike": 670.0,
          "volume": 805,
          "open_interest": 0,
          "ratio": null,
          "price": 52.62,
          "premium": 4235910,
          "iv": 0.2789,
          "dte": 13
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 723.0,
          "volume": 2940,
          "open_interest": 528,
          "ratio": 5.6,
          "price": 13.8,
          "premium": 4057200,
          "iv": 0.1751,
          "dte": 21
        }
      ]
    },
    "QQQ": {
      "price": 654.48,
      "price_change": 3.96,
      "price_change_pct": 0.61,
      "iv30": 26.25,
      "iv30_change": 0.0,
      "as_of": "2026-12-10 01:04:57",
      "contracts": 12668,
      "total_call_oi": 6909679,
      "total_put_oi": 7820613,
      "total_call_vol": 1008826,
      "total_put_vol": 1388445,
      "put_call_oi_ratio": 1.13,
      "put_call_vol_ratio": 1.38,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-15",
          "dte": 5,
          "atm_strike": 654.0,
          "straddle": 20.44,
          "expected_move": 17.37,
          "expected_move_pct": 2.65,
          "upper": 671.85,
          "lower": 637.11,
          "atm_iv": 31.2
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 29,
          "atm_strike": 654.0,
          "straddle": 40.75,
          "expected_move": 34.64,
          "expected_move_pct": 5.29,
          "upper": 689.12,
          "lower": 619.84,
          "atm_iv": 27.2
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 78,
          "atm_strike": 654.0,
          "straddle": 64.08,
          "expected_move": 54.46,
          "expected_move_pct": 8.32,
          "upper": 708.94,
          "lower": 600.02,
          "atm_iv": 26.1
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 715.0,
          "oi": 215529,
          "vol": 5214
        },
        "put_wall": {
          "strike": 600.0,
          "oi": 172506,
          "vol": 53524
        },
        "max_pain": 670.0,
        "top_call_oi": [
          {
            "strike": 715.0,
            "oi": 215529
          },
          {
            "strike": 700.0,
            "oi": 210444
          },
          {
            "strike": 680.0,
            "oi": 192340
          },
          {
            "strike": 720.0,
            "oi": 138885
          },
          {
            "strike": 800.0,
            "oi": 135216
          }
        ],
        "top_put_oi": [
          {
            "strike": 600.0,
            "oi": 172506
          },
          {
            "strike": 550.0,
            "oi": 171877
          },
          {
            "strike": 650.0,
            "oi": 165201
          },
          {
            "strike": 620.0,
            "oi": 163911
          },
          {
            "strike": 580.0,
            "oi": 137279
          }
        ],
        "gamma_walls": [
          {
            "strike": 635.0,
            "net_gex": -438790054,
            "call_oi": 10604,
            "put_oi": 117517
          },
          {
            "strike": 640.0,
            "net_gex": -421270696,
            "call_oi": 24525,
            "put_oi": 119718
          },
          {
            "strike": 650.0,
            "net_gex": -412056801,
            "call_oi": 60084,
            "put_oi": 165201
          },
          {
            "strike": 620.0,
            "net_gex": -386845240,
            "call_oi": 15684,
            "put_oi": 163911
          },
          {
            "strike": 630.0,
            "net_gex": -385828094,
            "call_oi": 19188,
            "put_oi": 134035
          },
          {
            "strike": 645.0,
            "net_gex": -312305962,
            "call_oi": 24602,
            "put_oi": 82278
          }
        ]
      },
      "flagged_count": 4,
      "flagged_call_premium": 3460522,
      "flagged_put_premium": 24334620,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2028-06-16",
          "type": "put",
          "strike": 560.0,
          "volume": 4506,
          "open_interest": 646,
          "ratio": 7.0,
          "price": 35.7,
          "premium": 16086420,
          "iv": 0.2807,
          "dte": 554
        },
        {
          "expiry": "2027-02-26",
          "type": "put",
          "strike": 650.0,
          "volume": 2796,
          "open_interest": 447,
          "ratio": 6.3,
          "price": 29.5,
          "premium": 8248200,
          "iv": 0.2619,
          "dte": 78
        },
        {
          "expiry": "2027-01-22",
          "type": "call",
          "strike": 650.0,
          "volume": 753,
          "open_interest": 75,
          "ratio": 10.0,
          "price": 26.5,
          "premium": 1995450,
          "iv": 0.2612,
          "dte": 43
        },
        {
          "expiry": "2026-12-21",
          "type": "call",
          "strike": 650.0,
          "volume": 889,
          "open_interest": 172,
          "ratio": 5.2,
          "price": 16.48,
          "premium": 1465072,
          "iv": 0.2906,
          "dte": 11
        }
      ]
    },
    "IWM": {
      "price": 272.3355,
      "price_change": 1.95,
      "price_change_pct": 0.72,
      "iv30": 19.63,
      "iv30_change": 0.0,
      "as_of": "2026-12-10 01:04:53",
      "contracts": 5170,
      "total_call_oi": 3210922,
      "total_put_oi": 7328095,
      "total_call_vol": 420410,
      "total_put_vol": 677929,
      "put_call_oi_ratio": 2.28,
      "put_call_vol_ratio": 1.61,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-15",
          "dte": 5,
          "atm_strike": 272.0,
          "straddle": 6.32,
          "expected_move": 5.37,
          "expected_move_pct": 1.97,
          "upper": 277.71,
          "lower": 266.96,
          "atm_iv": 20.9
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 29,
          "atm_strike": 272.5,
          "straddle": 12.38,
          "expected_move": 10.52,
          "expected_move_pct": 3.86,
          "upper": 282.86,
          "lower": 261.81,
          "atm_iv": 19.8
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 71,
          "atm_strike": 270.0,
          "straddle": 19.91,
          "expected_move": 16.93,
          "expected_move_pct": 6.22,
          "upper": 289.26,
          "lower": 255.41,
          "atm_iv": 20.3
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 300.0,
          "oi": 133157,
          "vol": 2237
        },
        "put_wall": {
          "strike": 260.0,
          "oi": 240783,
          "vol": 97200
        },
        "max_pain": 275.0,
        "top_call_oi": [
          {
            "strike": 300.0,
            "oi": 133157
          },
          {
            "strike": 290.0,
            "oi": 131215
          },
          {
            "strike": 295.0,
            "oi": 110740
          },
          {
            "strike": 280.0,
            "oi": 102688
          },
          {
            "strike": 285.0,
            "oi": 100207
          }
        ],
        "top_put_oi": [
          {
            "strike": 260.0,
            "oi": 240783
          },
          {
            "strike": 250.0,
            "oi": 230101
          },
          {
            "strike": 240.0,
            "oi": 209562
          },
          {
            "strike": 270.0,
            "oi": 204640
          },
          {
            "strike": 255.0,
            "oi": 189074
          }
        ],
        "gamma_walls": [
          {
            "strike": 270.0,
            "net_gex": -424566649,
            "call_oi": 47035,
            "put_oi": 204640
          },
          {
            "strike": 260.0,
            "net_gex": -295740498,
            "call_oi": 30806,
            "put_oi": 240783
          },
          {
            "strike": 265.0,
            "net_gex": -233979035,
            "call_oi": 40128,
            "put_oi": 158787
          },
          {
            "strike": 269.0,
            "net_gex": -169766491,
            "call_oi": 4255,
            "put_oi": 49692
          },
          {
            "strike": 255.0,
            "net_gex": -168568456,
            "call_oi": 8045,
            "put_oi": 189074
          },
          {
            "strike": 275.0,
            "net_gex": -150239917,
            "call_oi": 83121,
            "put_oi": 141629
          }
        ]
      },
      "flagged_count": 2,
      "flagged_call_premium": 18557280,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "russell",
      "name": "Russell 2000 ETF",
      "min_premium": 500000,
      "flagged": [
        {
          "expiry": "2028-12-15",
          "type": "call",
          "strike": 270.0,
          "volume": 4000,
          "open_interest": 232,
          "ratio": 17.2,
          "price": 42.89,
          "premium": 17156000,
          "iv": 0.223,
          "dte": 736
        },
        {
          "expiry": "2027-04-16",
          "type": "call",
          "strike": 275.0,
          "volume": 1208,
          "open_interest": 144,
          "ratio": 8.4,
          "price": 11.6,
          "premium": 1401280,
          "iv": 0.201,
          "dte": 127
        }
      ]
    },
    "GLD": {
      "price": 349.5947,
      "price_change": 8.1,
      "price_change_pct": 2.35,
      "iv30": 26.91,
      "iv30_change": 0.0,
      "as_of": "2026-12-10 01:04:46",
      "contracts": 8212,
      "total_call_oi": 3558043,
      "total_put_oi": 1490568,
      "total_call_vol": 229046,
      "total_put_vol": 91652,
      "put_call_oi_ratio": 0.42,
      "put_call_vol_ratio": 0.4,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-15",
          "dte": 5,
          "atm_strike": 350.0,
          "straddle": 11.03,
          "expected_move": 9.37,
          "expected_move_pct": 2.68,
          "upper": 358.97,
          "lower": 340.22,
          "atm_iv": 30.5
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 29,
          "atm_strike": 350.0,
          "straddle": 21.8,
          "expected_move": 18.53,
          "expected_move_pct": 5.3,
          "upper": 368.12,
          "lower": 331.06,
          "atm_iv": 27.0
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 71,
          "atm_strike": 350.0,
          "straddle": 32.55,
          "expected_move": 27.67,
          "expected_move_pct": 7.91,
          "upper": 377.26,
          "lower": 321.93,
          "atm_iv": 26.0
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 450.0,
          "oi": 154950,
          "vol": 647
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 85680,
          "vol": 7437
        },
        "max_pain": 350.0,
        "top_call_oi": [
          {
            "strike": 450.0,
            "oi": 154950
          },
          {
            "strike": 490.0,
            "oi": 139071
          },
          {
            "strike": 485.0,
            "oi": 115562
          },
          {
            "strike": 495.0,
            "oi": 83686
          },
          {
            "strike": 400.0,
            "oi": 79435
          }
        ],
        "top_put_oi": [
          {
            "strike": 330.0,
            "oi": 85680
          },
          {
            "strike": 335.0,
            "oi": 78420
          },
          {
            "strike": 350.0,
            "oi": 62914
          },
          {
            "strike": 355.0,
            "oi": 40932
          },
          {
            "strike": 280.0,
            "oi": 39704
          }
        ],
        "gamma_walls": [
          {
            "strike": 335.0,
            "net_gex": -94722323,
            "call_oi": 6367,
            "put_oi": 78420
          },
          {
            "strike": 330.0,
            "net_gex": -86601418,
            "call_oi": 8542,
            "put_oi": 85680
          },
          {
            "strike": 370.0,
            "net_gex": 46792012,
            "call_oi": 49811,
            "put_oi": 20159
          },
          {
            "strike": 353.0,
            "net_gex": 41796109,
            "call_oi": 19865,
            "put_oi": 985
          },
          {
            "strike": 355.0,
            "net_gex": -39644415,
            "call_oi": 13170,
            "put_oi": 40932
          },
          {
            "strike": 375.0,
            "net_gex": 36721229,
            "call_oi": 38856,
            "put_oi": 9039
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 1053000,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "xauusd",
      "name": "Gold ETF",
      "min_premium": 250000,
      "flagged": [
        {
          "expiry": "2027-09-17",
          "type": "call",
          "strike": 530.0,
          "volume": 3510,
          "open_interest": 65,
          "ratio": 54.0,
          "price": 3.0,
          "premium": 1053000,
          "iv": 0.2892,
          "dte": 281
        }
      ]
    },
    "USO": {
      "price": 137.452,
      "price_change": 0.05,
      "price_change_pct": 0.04,
      "iv30": 33.34,
      "iv30_change": -1.71,
      "as_of": "2026-12-10 01:04:53",
      "contracts": 5682,
      "total_call_oi": 615764,
      "total_put_oi": 743892,
      "total_call_vol": 45648,
      "total_put_vol": 33649,
      "put_call_oi_ratio": 1.21,
      "put_call_vol_ratio": 0.74,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-16",
          "dte": 6,
          "atm_strike": 137.0,
          "straddle": 5.04,
          "expected_move": 4.28,
          "expected_move_pct": 3.11,
          "upper": 141.73,
          "lower": 133.17,
          "atm_iv": 33.1
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 29,
          "atm_strike": 137.5,
          "straddle": 10.4,
          "expected_move": 8.84,
          "expected_move_pct": 6.43,
          "upper": 146.29,
          "lower": 128.61,
          "atm_iv": 33.1
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 71,
          "atm_strike": 135.0,
          "straddle": 17.5,
          "expected_move": 14.88,
          "expected_move_pct": 10.82,
          "upper": 152.33,
          "lower": 122.58,
          "atm_iv": 36.1
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 145.0,
          "oi": 24374,
          "vol": 1698
        },
        "put_wall": {
          "strike": 100.0,
          "oi": 25741,
          "vol": 514
        },
        "max_pain": 135.0,
        "top_call_oi": [
          {
            "strike": 145.0,
            "oi": 24374
          },
          {
            "strike": 200.0,
            "oi": 19038
          },
          {
            "strike": 170.0,
            "oi": 18741
          },
          {
            "strike": 185.0,
            "oi": 17375
          },
          {
            "strike": 152.0,
            "oi": 16206
          }
        ],
        "top_put_oi": [
          {
            "strike": 100.0,
            "oi": 25741
          },
          {
            "strike": 80.0,
            "oi": 24029
          },
          {
            "strike": 130.0,
            "oi": 19666
          },
          {
            "strike": 120.0,
            "oi": 15802
          },
          {
            "strike": 90.0,
            "oi": 12364
          }
        ],
        "gamma_walls": [
          {
            "strike": 145.0,
            "net_gex": 11010538,
            "call_oi": 24374,
            "put_oi": 3014
          },
          {
            "strike": 130.0,
            "net_gex": -7819927,
            "call_oi": 3601,
            "put_oi": 19666
          },
          {
            "strike": 152.0,
            "net_gex": 4029304,
            "call_oi": 16206,
            "put_oi": 534
          },
          {
            "strike": 150.0,
            "net_gex": 3733726,
            "call_oi": 14150,
            "put_oi": 3571
          },
          {
            "strike": 140.0,
            "net_gex": 3454200,
            "call_oi": 9449,
            "put_oi": 7297
          },
          {
            "strike": 138.0,
            "net_gex": 3313184,
            "call_oi": 3038,
            "put_oi": 1595
          }
        ]
      },
      "flagged_count": 4,
      "flagged_call_premium": 723948,
      "flagged_put_premium": 499847,
      "ok": true,
      "slug": "oil",
      "name": "WTI Crude Oil ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 147.0,
          "volume": 2021,
          "open_interest": 156,
          "ratio": 13.0,
          "price": 2.44,
          "premium": 493124,
          "iv": 0.3419,
          "dte": 36
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 130.0,
          "volume": 1154,
          "open_interest": 48,
          "ratio": 24.0,
          "price": 2.23,
          "premium": 257342,
          "iv": 0.3451,
          "dte": 29
        },
        {
          "expiry": "2026-12-18",
          "type": "put",
          "strike": 128.0,
          "volume": 5389,
          "open_interest": 507,
          "ratio": 10.6,
          "price": 0.45,
          "premium": 242505,
          "iv": 0.3986,
          "dte": 8
        },
        {
          "expiry": "2026-12-18",
          "type": "call",
          "strike": 148.0,
          "volume": 5368,
          "open_interest": 540,
          "ratio": 9.9,
          "price": 0.43,
          "premium": 230824,
          "iv": 0.394,
          "dte": 8
        }
      ]
    },
    "SLV": {
      "price": 42.0422,
      "price_change": 1.79,
      "price_change_pct": 4.4,
      "iv30": 50.91,
      "iv30_change": 1.79,
      "as_of": "2026-12-10 01:04:48",
      "contracts": 4988,
      "total_call_oi": 4272038,
      "total_put_oi": 1583891,
      "total_call_vol": 235846,
      "total_put_vol": 70693,
      "put_call_oi_ratio": 0.37,
      "put_call_vol_ratio": 0.3,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-14",
          "dte": 4,
          "atm_strike": 42.0,
          "straddle": 2.42,
          "expected_move": 2.06,
          "expected_move_pct": 4.89,
          "upper": 44.1,
          "lower": 39.99,
          "atm_iv": 60.6
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 29,
          "atm_strike": 42.0,
          "straddle": 4.96,
          "expected_move": 4.21,
          "expected_move_pct": 10.02,
          "upper": 46.25,
          "lower": 37.83,
          "atm_iv": 51.1
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 71,
          "atm_strike": 42.0,
          "straddle": 7.17,
          "expected_move": 6.1,
          "expected_move_pct": 14.51,
          "upper": 48.14,
          "lower": 35.94,
          "atm_iv": 47.9
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 60.0,
          "oi": 122444,
          "vol": 2468
        },
        "put_wall": {
          "strike": 35.0,
          "oi": 67920,
          "vol": 4183
        },
        "max_pain": 44.0,
        "top_call_oi": [
          {
            "strike": 60.0,
            "oi": 122444
          },
          {
            "strike": 100.0,
            "oi": 110625
          },
          {
            "strike": 210.0,
            "oi": 106271
          },
          {
            "strike": 55.0,
            "oi": 101182
          },
          {
            "strike": 50.0,
            "oi": 93350
          }
        ],
        "top_put_oi": [
          {
            "strike": 35.0,
            "oi": 67920
          },
          {
            "strike": 50.0,
            "oi": 57668
          },
          {
            "strike": 45.0,
            "oi": 54799
          },
          {
            "strike": 30.0,
            "oi": 50490
          },
          {
            "strike": 40.0,
            "oi": 42752
          }
        ],
        "gamma_walls": [
          {
            "strike": 45.0,
            "net_gex": 3176547,
            "call_oi": 76834,
            "put_oi": 54799
          },
          {
            "strike": 44.0,
            "net_gex": 3034077,
            "call_oi": 23434,
            "put_oi": 6771
          },
          {
            "strike": 43.0,
            "net_gex": 2954752,
            "call_oi": 40370,
            "put_oi": 15850
          },
          {
            "strike": 46.0,
            "net_gex": 2912496,
            "call_oi": 47260,
            "put_oi": 20920
          },
          {
            "strike": 55.0,
            "net_gex": 2513035,
            "call_oi": 101182,
            "put_oi": 21946
          },
          {
            "strike": 50.0,
            "net_gex": 2219938,
            "call_oi": 93350,
            "put_oi": 57668
          }
        ]
      },
      "flagged_count": 3,
      "flagged_call_premium": 628888,
      "flagged_put_premium": 130624,
      "ok": true,
      "slug": "xagusd",
      "name": "Silver ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2026-12-21",
          "type": "call",
          "strike": 42.0,
          "volume": 2115,
          "open_interest": 32,
          "ratio": 66.1,
          "price": 1.96,
          "premium": 414540,
          "iv": 0.5661,
          "dte": 11
        },
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 48.0,
          "volume": 2614,
          "open_interest": 811,
          "ratio": 3.2,
          "price": 0.82,
          "premium": 214348,
          "iv": 0.5265,
          "dte": 29
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 40.5,
          "volume": 628,
          "open_interest": 18,
          "ratio": 34.9,
          "price": 2.08,
          "premium": 130624,
          "iv": 0.5193,
          "dte": 29
        }
      ]
    }
  }
};
