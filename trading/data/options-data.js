window.OPTIONS_DATA = {
  "generated": "2026-12-10T09:54:23Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 719.14,
      "price_change": -5.61,
      "price_change_pct": -0.77,
      "iv30": 17.07,
      "iv30_change": 0.04,
      "as_of": "2026-12-10 09:53:17",
      "contracts": 13818,
      "total_call_oi": 6906234,
      "total_put_oi": 10153527,
      "total_call_vol": 2021825,
      "total_put_vol": 2061056,
      "put_call_oi_ratio": 1.47,
      "put_call_vol_ratio": 1.02,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-15",
          "dte": 5,
          "atm_strike": 719.0,
          "straddle": 15.57,
          "expected_move": 13.23,
          "expected_move_pct": 1.84,
          "upper": 732.37,
          "lower": 705.91,
          "atm_iv": 19.9
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 29,
          "atm_strike": 719.0,
          "straddle": 29.95,
          "expected_move": 25.46,
          "expected_move_pct": 3.54,
          "upper": 744.6,
          "lower": 693.68,
          "atm_iv": 17.8
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 78,
          "atm_strike": 719.0,
          "straddle": 49.44,
          "expected_move": 42.02,
          "expected_move_pct": 5.84,
          "upper": 761.16,
          "lower": 677.12,
          "atm_iv": 18.0
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 750.0,
          "oi": 220609,
          "vol": 93868
        },
        "put_wall": {
          "strike": 700.0,
          "oi": 227326,
          "vol": 153847
        },
        "max_pain": 730.0,
        "top_call_oi": [
          {
            "strike": 750.0,
            "oi": 220609
          },
          {
            "strike": 775.0,
            "oi": 203700
          },
          {
            "strike": 800.0,
            "oi": 127687
          },
          {
            "strike": 760.0,
            "oi": 98314
          },
          {
            "strike": 770.0,
            "oi": 96218
          }
        ],
        "top_put_oi": [
          {
            "strike": 700.0,
            "oi": 227326
          },
          {
            "strike": 680.0,
            "oi": 169142
          },
          {
            "strike": 650.0,
            "oi": 160293
          },
          {
            "strike": 710.0,
            "oi": 135403
          },
          {
            "strike": 730.0,
            "oi": 130920
          }
        ],
        "gamma_walls": [
          {
            "strike": 700.0,
            "net_gex": -860800269,
            "call_oi": 26809,
            "put_oi": 227326
          },
          {
            "strike": 710.0,
            "net_gex": -737094675,
            "call_oi": 23780,
            "put_oi": 135403
          },
          {
            "strike": 750.0,
            "net_gex": 685918927,
            "call_oi": 220609,
            "put_oi": 52438
          },
          {
            "strike": 720.0,
            "net_gex": -614236865,
            "call_oi": 43736,
            "put_oi": 109218
          },
          {
            "strike": 715.0,
            "net_gex": -561749129,
            "call_oi": 19038,
            "put_oi": 80036
          },
          {
            "strike": 730.0,
            "net_gex": -461859119,
            "call_oi": 83265,
            "put_oi": 130920
          }
        ]
      },
      "flagged_count": 2,
      "flagged_call_premium": 1218204,
      "flagged_put_premium": 7021490,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-05-28",
          "type": "put",
          "strike": 700.0,
          "volume": 2711,
          "open_interest": 667,
          "ratio": 4.1,
          "price": 25.9,
          "premium": 7021490,
          "iv": 0.2007,
          "dte": 169
        },
        {
          "expiry": "2027-01-22",
          "type": "call",
          "strike": 725.0,
          "volume": 684,
          "open_interest": 147,
          "ratio": 4.7,
          "price": 17.81,
          "premium": 1218204,
          "iv": 0.1699,
          "dte": 43
        }
      ]
    },
    "QQQ": {
      "price": 645.64,
      "price_change": -7.92,
      "price_change_pct": -1.21,
      "iv30": 26.29,
      "iv30_change": 0.04,
      "as_of": "2026-12-10 09:53:14",
      "contracts": 12938,
      "total_call_oi": 7045803,
      "total_put_oi": 8100468,
      "total_call_vol": 1008826,
      "total_put_vol": 1388445,
      "put_call_oi_ratio": 1.15,
      "put_call_vol_ratio": 1.38,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-15",
          "dte": 5,
          "atm_strike": 646.0,
          "straddle": 22.28,
          "expected_move": 18.94,
          "expected_move_pct": 2.93,
          "upper": 664.58,
          "lower": 626.7,
          "atm_iv": 32.2
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 29,
          "atm_strike": 646.0,
          "straddle": 40.88,
          "expected_move": 34.75,
          "expected_move_pct": 5.38,
          "upper": 680.39,
          "lower": 610.89,
          "atm_iv": 27.8
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 78,
          "atm_strike": 646.0,
          "straddle": 64.45,
          "expected_move": 54.78,
          "expected_move_pct": 8.48,
          "upper": 700.42,
          "lower": 590.86,
          "atm_iv": 26.5
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 700.0,
          "oi": 217665,
          "vol": 29268
        },
        "put_wall": {
          "strike": 640.0,
          "oi": 181944,
          "vol": 151464
        },
        "max_pain": 665.0,
        "top_call_oi": [
          {
            "strike": 700.0,
            "oi": 217665
          },
          {
            "strike": 680.0,
            "oi": 206243
          },
          {
            "strike": 715.0,
            "oi": 155289
          },
          {
            "strike": 720.0,
            "oi": 137924
          },
          {
            "strike": 800.0,
            "oi": 135705
          }
        ],
        "top_put_oi": [
          {
            "strike": 640.0,
            "oi": 181944
          },
          {
            "strike": 600.0,
            "oi": 176549
          },
          {
            "strike": 610.0,
            "oi": 173549
          },
          {
            "strike": 550.0,
            "oi": 171298
          },
          {
            "strike": 620.0,
            "oi": 169970
          }
        ],
        "gamma_walls": [
          {
            "strike": 640.0,
            "net_gex": -746018451,
            "call_oi": 24536,
            "put_oi": 181944
          },
          {
            "strike": 635.0,
            "net_gex": -445696891,
            "call_oi": 10813,
            "put_oi": 122729
          },
          {
            "strike": 650.0,
            "net_gex": -438638478,
            "call_oi": 66739,
            "put_oi": 168638
          },
          {
            "strike": 620.0,
            "net_gex": -390251372,
            "call_oi": 15810,
            "put_oi": 169970
          },
          {
            "strike": 630.0,
            "net_gex": -376530345,
            "call_oi": 19341,
            "put_oi": 134516
          },
          {
            "strike": 680.0,
            "net_gex": 332378112,
            "call_oi": 206243,
            "put_oi": 111672
          }
        ]
      },
      "flagged_count": 0,
      "flagged_call_premium": 0,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": []
    },
    "IWM": {
      "price": 270.2,
      "price_change": -2.29,
      "price_change_pct": -0.84,
      "iv30": 19.59,
      "iv30_change": -0.03,
      "as_of": "2026-12-10 09:53:19",
      "contracts": 5264,
      "total_call_oi": 3333115,
      "total_put_oi": 7433841,
      "total_call_vol": 420410,
      "total_put_vol": 677929,
      "put_call_oi_ratio": 2.23,
      "put_call_vol_ratio": 1.61,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-15",
          "dte": 5,
          "atm_strike": 270.0,
          "straddle": 6.75,
          "expected_move": 5.74,
          "expected_move_pct": 2.12,
          "upper": 275.94,
          "lower": 264.46,
          "atm_iv": 21.8
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 29,
          "atm_strike": 270.0,
          "straddle": 12.75,
          "expected_move": 10.84,
          "expected_move_pct": 4.01,
          "upper": 281.04,
          "lower": 259.36,
          "atm_iv": 20.3
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 71,
          "atm_strike": 270.0,
          "straddle": 19.91,
          "expected_move": 16.93,
          "expected_move_pct": 6.26,
          "upper": 287.13,
          "lower": 253.27,
          "atm_iv": 20.3
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 300.0,
          "oi": 132863,
          "vol": 2237
        },
        "put_wall": {
          "strike": 260.0,
          "oi": 266352,
          "vol": 97200
        },
        "max_pain": 275.0,
        "top_call_oi": [
          {
            "strike": 300.0,
            "oi": 132863
          },
          {
            "strike": 290.0,
            "oi": 131700
          },
          {
            "strike": 280.0,
            "oi": 111958
          },
          {
            "strike": 295.0,
            "oi": 111194
          },
          {
            "strike": 285.0,
            "oi": 98423
          }
        ],
        "top_put_oi": [
          {
            "strike": 260.0,
            "oi": 266352
          },
          {
            "strike": 250.0,
            "oi": 254995
          },
          {
            "strike": 240.0,
            "oi": 213050
          },
          {
            "strike": 255.0,
            "oi": 195492
          },
          {
            "strike": 270.0,
            "oi": 194617
          }
        ],
        "gamma_walls": [
          {
            "strike": 270.0,
            "net_gex": -378464999,
            "call_oi": 52087,
            "put_oi": 194617
          },
          {
            "strike": 260.0,
            "net_gex": -318215479,
            "call_oi": 31002,
            "put_oi": 266352
          },
          {
            "strike": 265.0,
            "net_gex": -235748897,
            "call_oi": 41960,
            "put_oi": 163681
          },
          {
            "strike": 269.0,
            "net_gex": -177536571,
            "call_oi": 5912,
            "put_oi": 53939
          },
          {
            "strike": 255.0,
            "net_gex": -171836271,
            "call_oi": 7963,
            "put_oi": 195492
          },
          {
            "strike": 268.0,
            "net_gex": -166230239,
            "call_oi": 3563,
            "put_oi": 55416
          }
        ]
      },
      "flagged_count": 0,
      "flagged_call_premium": 0,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "russell",
      "name": "Russell 2000 ETF",
      "min_premium": 500000,
      "flagged": []
    },
    "GLD": {
      "price": 344.44,
      "price_change": -8.23,
      "price_change_pct": -2.33,
      "iv30": 26.81,
      "iv30_change": -0.11,
      "as_of": "2026-12-10 09:53:13",
      "contracts": 8304,
      "total_call_oi": 3661847,
      "total_put_oi": 1530580,
      "total_call_vol": 229046,
      "total_put_vol": 91652,
      "put_call_oi_ratio": 0.42,
      "put_call_vol_ratio": 0.4,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-15",
          "dte": 5,
          "atm_strike": 344.0,
          "straddle": 12.93,
          "expected_move": 10.99,
          "expected_move_pct": 3.19,
          "upper": 355.43,
          "lower": 333.45,
          "atm_iv": 31.8
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 29,
          "atm_strike": 344.0,
          "straddle": 22.9,
          "expected_move": 19.46,
          "expected_move_pct": 5.65,
          "upper": 363.9,
          "lower": 324.98,
          "atm_iv": 27.4
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 71,
          "atm_strike": 345.0,
          "straddle": 33.12,
          "expected_move": 28.16,
          "expected_move_pct": 8.17,
          "upper": 372.6,
          "lower": 316.28,
          "atm_iv": 26.1
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 450.0,
          "oi": 154388,
          "vol": 647
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 89104,
          "vol": 7437
        },
        "max_pain": 350.0,
        "top_call_oi": [
          {
            "strike": 450.0,
            "oi": 154388
          },
          {
            "strike": 490.0,
            "oi": 139079
          },
          {
            "strike": 485.0,
            "oi": 115555
          },
          {
            "strike": 495.0,
            "oi": 83697
          },
          {
            "strike": 400.0,
            "oi": 79990
          }
        ],
        "top_put_oi": [
          {
            "strike": 330.0,
            "oi": 89104
          },
          {
            "strike": 335.0,
            "oi": 80008
          },
          {
            "strike": 350.0,
            "oi": 62856
          },
          {
            "strike": 355.0,
            "oi": 40860
          },
          {
            "strike": 320.0,
            "oi": 40113
          }
        ],
        "gamma_walls": [
          {
            "strike": 335.0,
            "net_gex": -94378157,
            "call_oi": 6361,
            "put_oi": 80008
          },
          {
            "strike": 330.0,
            "net_gex": -87776388,
            "call_oi": 8357,
            "put_oi": 89104
          },
          {
            "strike": 353.0,
            "net_gex": 58874573,
            "call_oi": 23984,
            "put_oi": 1019
          },
          {
            "strike": 370.0,
            "net_gex": 51180341,
            "call_oi": 53727,
            "put_oi": 20173
          },
          {
            "strike": 375.0,
            "net_gex": 36023840,
            "call_oi": 39221,
            "put_oi": 9112
          },
          {
            "strike": 390.0,
            "net_gex": 33898305,
            "call_oi": 49610,
            "put_oi": 2026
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
      "price": 137.02,
      "price_change": -0.02,
      "price_change_pct": -0.01,
      "iv30": 33.59,
      "iv30_change": 0.25,
      "as_of": "2026-12-10 09:53:09",
      "contracts": 5766,
      "total_call_oi": 631488,
      "total_put_oi": 757062,
      "total_call_vol": 45648,
      "total_put_vol": 33649,
      "put_call_oi_ratio": 1.2,
      "put_call_vol_ratio": 0.74,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-16",
          "dte": 6,
          "atm_strike": 137.0,
          "straddle": 5.04,
          "expected_move": 4.28,
          "expected_move_pct": 3.12,
          "upper": 141.3,
          "lower": 132.74,
          "atm_iv": 33.1
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 29,
          "atm_strike": 137.0,
          "straddle": 10.45,
          "expected_move": 8.88,
          "expected_move_pct": 6.48,
          "upper": 145.9,
          "lower": 128.14,
          "atm_iv": 33.3
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 71,
          "atm_strike": 135.0,
          "straddle": 17.5,
          "expected_move": 14.88,
          "expected_move_pct": 10.86,
          "upper": 151.9,
          "lower": 122.15,
          "atm_iv": 36.1
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 145.0,
          "oi": 24727,
          "vol": 1698
        },
        "put_wall": {
          "strike": 100.0,
          "oi": 25671,
          "vol": 514
        },
        "max_pain": 135.0,
        "top_call_oi": [
          {
            "strike": 145.0,
            "oi": 24727
          },
          {
            "strike": 200.0,
            "oi": 19245
          },
          {
            "strike": 170.0,
            "oi": 18648
          },
          {
            "strike": 185.0,
            "oi": 17841
          },
          {
            "strike": 160.0,
            "oi": 16362
          }
        ],
        "top_put_oi": [
          {
            "strike": 100.0,
            "oi": 25671
          },
          {
            "strike": 80.0,
            "oi": 23791
          },
          {
            "strike": 130.0,
            "oi": 23631
          },
          {
            "strike": 120.0,
            "oi": 16043
          },
          {
            "strike": 90.0,
            "oi": 12539
          }
        ],
        "gamma_walls": [
          {
            "strike": 145.0,
            "net_gex": 11086655,
            "call_oi": 24727,
            "put_oi": 3021
          },
          {
            "strike": 130.0,
            "net_gex": -9694010,
            "call_oi": 4014,
            "put_oi": 23631
          },
          {
            "strike": 148.0,
            "net_gex": 5094635,
            "call_oi": 14154,
            "put_oi": 793
          },
          {
            "strike": 144.0,
            "net_gex": 4687248,
            "call_oi": 10239,
            "put_oi": 693
          },
          {
            "strike": 135.0,
            "net_gex": -3942932,
            "call_oi": 4546,
            "put_oi": 8313
          },
          {
            "strike": 140.0,
            "net_gex": 3938349,
            "call_oi": 9851,
            "put_oi": 7330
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
      "price": 40.68,
      "price_change": -1.77,
      "price_change_pct": -4.16,
      "iv30": 50.96,
      "iv30_change": 0.06,
      "as_of": "2026-12-10 09:53:07",
      "contracts": 5038,
      "total_call_oi": 4332408,
      "total_put_oi": 1601574,
      "total_call_vol": 235846,
      "total_put_vol": 70693,
      "put_call_oi_ratio": 0.37,
      "put_call_vol_ratio": 0.3,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-14",
          "dte": 4,
          "atm_strike": 40.5,
          "straddle": 2.9,
          "expected_move": 2.47,
          "expected_move_pct": 6.07,
          "upper": 43.15,
          "lower": 38.21,
          "atm_iv": 62.3
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 29,
          "atm_strike": 40.5,
          "straddle": 5.2,
          "expected_move": 4.42,
          "expected_move_pct": 10.87,
          "upper": 45.1,
          "lower": 36.26,
          "atm_iv": 51.8
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 71,
          "atm_strike": 41.0,
          "straddle": 7.28,
          "expected_move": 6.19,
          "expected_move_pct": 15.21,
          "upper": 46.87,
          "lower": 34.49,
          "atm_iv": 48.5
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 60.0,
          "oi": 122462,
          "vol": 2468
        },
        "put_wall": {
          "strike": 35.0,
          "oi": 68601,
          "vol": 4183
        },
        "max_pain": 43.5,
        "top_call_oi": [
          {
            "strike": 60.0,
            "oi": 122462
          },
          {
            "strike": 100.0,
            "oi": 115314
          },
          {
            "strike": 210.0,
            "oi": 106272
          },
          {
            "strike": 55.0,
            "oi": 102653
          },
          {
            "strike": 50.0,
            "oi": 93147
          }
        ],
        "top_put_oi": [
          {
            "strike": 35.0,
            "oi": 68601
          },
          {
            "strike": 50.0,
            "oi": 57559
          },
          {
            "strike": 45.0,
            "oi": 55060
          },
          {
            "strike": 30.0,
            "oi": 50488
          },
          {
            "strike": 40.0,
            "oi": 44430
          }
        ],
        "gamma_walls": [
          {
            "strike": 45.0,
            "net_gex": 3415009,
            "call_oi": 80463,
            "put_oi": 55060
          },
          {
            "strike": 43.5,
            "net_gex": 3377694,
            "call_oi": 31530,
            "put_oi": 2410
          },
          {
            "strike": 43.0,
            "net_gex": 3150914,
            "call_oi": 42552,
            "put_oi": 16172
          },
          {
            "strike": 44.0,
            "net_gex": 3109123,
            "call_oi": 25663,
            "put_oi": 6939
          },
          {
            "strike": 46.0,
            "net_gex": 3040488,
            "call_oi": 50355,
            "put_oi": 20902
          },
          {
            "strike": 55.0,
            "net_gex": 2379004,
            "call_oi": 102653,
            "put_oi": 21944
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
