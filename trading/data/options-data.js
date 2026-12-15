window.OPTIONS_DATA = {
  "generated": "2026-12-15T03:58:16Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 700.2,
      "price_change": -7.86,
      "price_change_pct": -1.11,
      "iv30": 20.4,
      "iv30_change": 0.0,
      "as_of": "2026-12-15 01:05:01",
      "contracts": 13714,
      "total_call_oi": 6677639,
      "total_put_oi": 9902461,
      "total_call_vol": 1880185,
      "total_put_vol": 2097905,
      "put_call_oi_ratio": 1.48,
      "put_call_vol_ratio": 1.12,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-21",
          "dte": 6,
          "atm_strike": 700.0,
          "straddle": 17.34,
          "expected_move": 14.74,
          "expected_move_pct": 2.1,
          "upper": 714.94,
          "lower": 685.46,
          "atm_iv": 22.1
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 31,
          "atm_strike": 700.0,
          "straddle": 33.87,
          "expected_move": 28.79,
          "expected_move_pct": 4.11,
          "upper": 728.99,
          "lower": 671.41,
          "atm_iv": 20.4
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 73,
          "atm_strike": 700.0,
          "straddle": 50.75,
          "expected_move": 43.14,
          "expected_move_pct": 6.16,
          "upper": 743.34,
          "lower": 657.06,
          "atm_iv": 20.0
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 775.0,
          "oi": 184365,
          "vol": 16972
        },
        "put_wall": {
          "strike": 700.0,
          "oi": 205153,
          "vol": 170193
        },
        "max_pain": 725.0,
        "top_call_oi": [
          {
            "strike": 775.0,
            "oi": 184365
          },
          {
            "strike": 750.0,
            "oi": 181412
          },
          {
            "strike": 800.0,
            "oi": 132595
          },
          {
            "strike": 770.0,
            "oi": 90856
          },
          {
            "strike": 780.0,
            "oi": 90749
          }
        ],
        "top_put_oi": [
          {
            "strike": 700.0,
            "oi": 205153
          },
          {
            "strike": 650.0,
            "oi": 164634
          },
          {
            "strike": 680.0,
            "oi": 164483
          },
          {
            "strike": 690.0,
            "oi": 130309
          },
          {
            "strike": 670.0,
            "oi": 128514
          }
        ],
        "gamma_walls": [
          {
            "strike": 700.0,
            "net_gex": -1370946297,
            "call_oi": 32543,
            "put_oi": 205153
          },
          {
            "strike": 690.0,
            "net_gex": -888333600,
            "call_oi": 9815,
            "put_oi": 130309
          },
          {
            "strike": 695.0,
            "net_gex": -869090157,
            "call_oi": 8196,
            "put_oi": 126396
          },
          {
            "strike": 680.0,
            "net_gex": -777961169,
            "call_oi": 15728,
            "put_oi": 164483
          },
          {
            "strike": 685.0,
            "net_gex": -646945938,
            "call_oi": 8635,
            "put_oi": 114007
          },
          {
            "strike": 710.0,
            "net_gex": -484170513,
            "call_oi": 37250,
            "put_oi": 105890
          }
        ]
      },
      "flagged_count": 17,
      "flagged_call_premium": 35020372,
      "flagged_put_premium": 37407777,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-03-19",
          "type": "call",
          "strike": 410.0,
          "volume": 502,
          "open_interest": 27,
          "ratio": 18.6,
          "price": 302.49,
          "premium": 15184998,
          "iv": 0.5268,
          "dte": 94
        },
        {
          "expiry": "2026-12-31",
          "type": "put",
          "strike": 684.0,
          "volume": 16174,
          "open_interest": 5263,
          "ratio": 3.1,
          "price": 7.77,
          "premium": 12567198,
          "iv": 0.2326,
          "dte": 16
        },
        {
          "expiry": "2026-12-31",
          "type": "put",
          "strike": 678.0,
          "volume": 11374,
          "open_interest": 1588,
          "ratio": 7.2,
          "price": 6.5,
          "premium": 7393100,
          "iv": 0.2415,
          "dte": 16
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 697.0,
          "volume": 3547,
          "open_interest": 0,
          "ratio": null,
          "price": 16.76,
          "premium": 5944772,
          "iv": 0.2076,
          "dte": 31
        },
        {
          "expiry": "2027-06-30",
          "type": "call",
          "strike": 650.0,
          "volume": 612,
          "open_interest": 146,
          "ratio": 4.2,
          "price": 82.86,
          "premium": 5071032,
          "iv": 0.233,
          "dte": 197
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 667.0,
          "volume": 5834,
          "open_interest": 0,
          "ratio": null,
          "price": 7.6,
          "premium": 4433840,
          "iv": 0.2467,
          "dte": 31
        },
        {
          "expiry": "2027-02-26",
          "type": "call",
          "strike": 676.0,
          "volume": 713,
          "open_interest": 0,
          "ratio": null,
          "price": 44.82,
          "premium": 3195666,
          "iv": 0.2243,
          "dte": 73
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 674.0,
          "volume": 711,
          "open_interest": 0,
          "ratio": null,
          "price": 39.19,
          "premium": 2786409,
          "iv": 0.2377,
          "dte": 31
        },
        {
          "expiry": "2027-05-28",
          "type": "put",
          "strike": 665.0,
          "volume": 1207,
          "open_interest": 36,
          "ratio": 33.5,
          "price": 21.88,
          "premium": 2640916,
          "iv": 0.2274,
          "dte": 164
        },
        {
          "expiry": "2027-05-28",
          "type": "call",
          "strike": 730.0,
          "volume": 846,
          "open_interest": 89,
          "ratio": 9.5,
          "price": 27.12,
          "premium": 2294352,
          "iv": 0.1843,
          "dte": 164
        }
      ]
    },
    "QQQ": {
      "price": 635.0,
      "price_change": -8.77,
      "price_change_pct": -1.37,
      "iv30": 27.97,
      "iv30_change": 0.0,
      "as_of": "2026-12-15 01:05:01",
      "contracts": 12152,
      "total_call_oi": 6911011,
      "total_put_oi": 7680868,
      "total_call_vol": 1070219,
      "total_put_vol": 1545528,
      "put_call_oi_ratio": 1.11,
      "put_call_vol_ratio": 1.44,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-21",
          "dte": 6,
          "atm_strike": 635.0,
          "straddle": 21.94,
          "expected_move": 18.65,
          "expected_move_pct": 2.94,
          "upper": 653.65,
          "lower": 616.35,
          "atm_iv": 30.7
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 31,
          "atm_strike": 635.0,
          "straddle": 42.12,
          "expected_move": 35.8,
          "expected_move_pct": 5.64,
          "upper": 670.8,
          "lower": 599.2,
          "atm_iv": 28.0
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 73,
          "atm_strike": 635.0,
          "straddle": 62.49,
          "expected_move": 53.12,
          "expected_move_pct": 8.36,
          "upper": 688.12,
          "lower": 581.88,
          "atm_iv": 27.3
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 680.0,
          "oi": 208108,
          "vol": 28582
        },
        "put_wall": {
          "strike": 550.0,
          "oi": 174243,
          "vol": 36703
        },
        "max_pain": 660.0,
        "top_call_oi": [
          {
            "strike": 680.0,
            "oi": 208108
          },
          {
            "strike": 700.0,
            "oi": 202502
          },
          {
            "strike": 715.0,
            "oi": 142252
          },
          {
            "strike": 800.0,
            "oi": 138456
          },
          {
            "strike": 720.0,
            "oi": 134364
          }
        ],
        "top_put_oi": [
          {
            "strike": 550.0,
            "oi": 174243
          },
          {
            "strike": 600.0,
            "oi": 171190
          },
          {
            "strike": 620.0,
            "oi": 148168
          },
          {
            "strike": 610.0,
            "oi": 142399
          },
          {
            "strike": 650.0,
            "oi": 139466
          }
        ],
        "gamma_walls": [
          {
            "strike": 635.0,
            "net_gex": -636316227,
            "call_oi": 12927,
            "put_oi": 121532
          },
          {
            "strike": 630.0,
            "net_gex": -609576120,
            "call_oi": 18862,
            "put_oi": 135587
          },
          {
            "strike": 640.0,
            "net_gex": -552627242,
            "call_oi": 29381,
            "put_oi": 127626
          },
          {
            "strike": 620.0,
            "net_gex": -548197654,
            "call_oi": 17459,
            "put_oi": 148168
          },
          {
            "strike": 625.0,
            "net_gex": -522541092,
            "call_oi": 7929,
            "put_oi": 123835
          },
          {
            "strike": 610.0,
            "net_gex": -403985281,
            "call_oi": 16561,
            "put_oi": 142399
          }
        ]
      },
      "flagged_count": 17,
      "flagged_call_premium": 8749193,
      "flagged_put_premium": 28222288,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-12-17",
          "type": "put",
          "strike": 420.0,
          "volume": 8022,
          "open_interest": 1632,
          "ratio": 4.9,
          "price": 9.51,
          "premium": 7628922,
          "iv": 0.3694,
          "dte": 367
        },
        {
          "expiry": "2028-12-15",
          "type": "put",
          "strike": 355.0,
          "volume": 4014,
          "open_interest": 124,
          "ratio": 32.4,
          "price": 9.27,
          "premium": 3720978,
          "iv": 0.3511,
          "dte": 731
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 615.0,
          "volume": 2161,
          "open_interest": 715,
          "ratio": 3.0,
          "price": 11.63,
          "premium": 2513243,
          "iv": 0.3077,
          "dte": 24
        },
        {
          "expiry": "2028-12-15",
          "type": "call",
          "strike": 1130.0,
          "volume": 4003,
          "open_interest": 44,
          "ratio": 91.0,
          "price": 5.92,
          "premium": 2369776,
          "iv": 0.2035,
          "dte": 731
        },
        {
          "expiry": "2026-12-28",
          "type": "put",
          "strike": 630.0,
          "volume": 1797,
          "open_interest": 0,
          "ratio": null,
          "price": 12.96,
          "premium": 2328912,
          "iv": 0.2857,
          "dte": 13
        },
        {
          "expiry": "2028-12-15",
          "type": "put",
          "strike": 505.0,
          "volume": 800,
          "open_interest": 68,
          "ratio": 11.8,
          "price": 27.95,
          "premium": 2236000,
          "iv": 0.2941,
          "dte": 731
        },
        {
          "expiry": "2026-12-24",
          "type": "call",
          "strike": 640.0,
          "volume": 2153,
          "open_interest": 645,
          "ratio": 3.3,
          "price": 9.59,
          "premium": 2064727,
          "iv": 0.3011,
          "dte": 9
        },
        {
          "expiry": "2027-04-16",
          "type": "call",
          "strike": 645.0,
          "volume": 533,
          "open_interest": 66,
          "ratio": 8.1,
          "price": 37.45,
          "premium": 1996085,
          "iv": 0.265,
          "dte": 122
        },
        {
          "expiry": "2027-02-26",
          "type": "put",
          "strike": 583.0,
          "volume": 1325,
          "open_interest": 197,
          "ratio": 6.7,
          "price": 13.33,
          "premium": 1766225,
          "iv": 0.3172,
          "dte": 73
        },
        {
          "expiry": "2026-12-28",
          "type": "put",
          "strike": 640.0,
          "volume": 856,
          "open_interest": 0,
          "ratio": null,
          "price": 17.4,
          "premium": 1489440,
          "iv": 0.2698,
          "dte": 13
        }
      ]
    },
    "IWM": {
      "price": 261.64,
      "price_change": -2.33,
      "price_change_pct": -0.89,
      "iv30": 21.5,
      "iv30_change": 0.0,
      "as_of": "2026-12-15 01:04:59",
      "contracts": 6146,
      "total_call_oi": 3275613,
      "total_put_oi": 7298493,
      "total_call_vol": 767323,
      "total_put_vol": 759877,
      "put_call_oi_ratio": 2.23,
      "put_call_vol_ratio": 0.99,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-21",
          "dte": 6,
          "atm_strike": 262.0,
          "straddle": 6.57,
          "expected_move": 5.58,
          "expected_move_pct": 2.13,
          "upper": 267.22,
          "lower": 256.06,
          "atm_iv": 22.6
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 31,
          "atm_strike": 262.0,
          "straddle": 13.5,
          "expected_move": 11.48,
          "expected_move_pct": 4.39,
          "upper": 273.12,
          "lower": 250.16,
          "atm_iv": 21.7
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 66,
          "atm_strike": 262.0,
          "straddle": 19.28,
          "expected_move": 16.39,
          "expected_move_pct": 6.26,
          "upper": 278.03,
          "lower": 245.25,
          "atm_iv": 21.4
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 300.0,
          "oi": 132739,
          "vol": 148
        },
        "put_wall": {
          "strike": 250.0,
          "oi": 280072,
          "vol": 64415
        },
        "max_pain": 275.0,
        "top_call_oi": [
          {
            "strike": 300.0,
            "oi": 132739
          },
          {
            "strike": 290.0,
            "oi": 127281
          },
          {
            "strike": 295.0,
            "oi": 111601
          },
          {
            "strike": 280.0,
            "oi": 111389
          },
          {
            "strike": 275.0,
            "oi": 93802
          }
        ],
        "top_put_oi": [
          {
            "strike": 250.0,
            "oi": 280072
          },
          {
            "strike": 260.0,
            "oi": 267413
          },
          {
            "strike": 255.0,
            "oi": 207949
          },
          {
            "strike": 240.0,
            "oi": 205523
          },
          {
            "strike": 290.0,
            "oi": 164607
          }
        ],
        "gamma_walls": [
          {
            "strike": 260.0,
            "net_gex": -672074331,
            "call_oi": 30862,
            "put_oi": 267413
          },
          {
            "strike": 255.0,
            "net_gex": -393822768,
            "call_oi": 9169,
            "put_oi": 207949
          },
          {
            "strike": 250.0,
            "net_gex": -332976544,
            "call_oi": 20189,
            "put_oi": 280072
          },
          {
            "strike": 265.0,
            "net_gex": -273338088,
            "call_oi": 46705,
            "put_oi": 144756
          },
          {
            "strike": 262.0,
            "net_gex": -248981994,
            "call_oi": 3006,
            "put_oi": 70310
          },
          {
            "strike": 263.0,
            "net_gex": -229906954,
            "call_oi": 5156,
            "put_oi": 68800
          }
        ]
      },
      "flagged_count": 26,
      "flagged_call_premium": 188806549,
      "flagged_put_premium": 26400316,
      "ok": true,
      "slug": "russell",
      "name": "Russell 2000 ETF",
      "min_premium": 500000,
      "flagged": [
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 205.0,
          "volume": 5252,
          "open_interest": 1250,
          "ratio": 4.2,
          "price": 56.85,
          "premium": 29857620,
          "iv": 0.0,
          "dte": 16
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 190.0,
          "volume": 2520,
          "open_interest": 419,
          "ratio": 6.0,
          "price": 72.1,
          "premium": 18169200,
          "iv": 0.0,
          "dte": 31
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 195.0,
          "volume": 2510,
          "open_interest": 802,
          "ratio": 3.1,
          "price": 67.08,
          "premium": 16837080,
          "iv": 0.0,
          "dte": 31
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 192.0,
          "volume": 2270,
          "open_interest": 731,
          "ratio": 3.1,
          "price": 70.07,
          "premium": 15905890,
          "iv": 0.0,
          "dte": 31
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 220.0,
          "volume": 3661,
          "open_interest": 1028,
          "ratio": 3.6,
          "price": 42.09,
          "premium": 15409149,
          "iv": 0.0,
          "dte": 16
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 191.0,
          "volume": 1910,
          "open_interest": 603,
          "ratio": 3.2,
          "price": 71.07,
          "premium": 13574370,
          "iv": 0.0,
          "dte": 31
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 100.0,
          "volume": 770,
          "open_interest": 70,
          "ratio": 11.0,
          "price": 161.62,
          "premium": 12444740,
          "iv": 0.0,
          "dte": 31
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 193.0,
          "volume": 1620,
          "open_interest": 511,
          "ratio": 3.2,
          "price": 69.13,
          "premium": 11199060,
          "iv": 0.0,
          "dte": 31
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 175.0,
          "volume": 1260,
          "open_interest": 293,
          "ratio": 4.3,
          "price": 86.62,
          "premium": 10914120,
          "iv": 0.0,
          "dte": 31
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 180.0,
          "volume": 1260,
          "open_interest": 297,
          "ratio": 4.2,
          "price": 82.3,
          "premium": 10369800,
          "iv": 0.0,
          "dte": 31
        }
      ]
    },
    "GLD": {
      "price": 337.04,
      "price_change": -5.43,
      "price_change_pct": -1.59,
      "iv30": 27.7,
      "iv30_change": 0.0,
      "as_of": "2026-12-15 01:05:04",
      "contracts": 7828,
      "total_call_oi": 3612684,
      "total_put_oi": 1489122,
      "total_call_vol": 91264,
      "total_put_vol": 86452,
      "put_call_oi_ratio": 0.41,
      "put_call_vol_ratio": 0.95,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-21",
          "dte": 6,
          "atm_strike": 337.0,
          "straddle": 10.55,
          "expected_move": 8.97,
          "expected_move_pct": 2.66,
          "upper": 346.01,
          "lower": 328.07,
          "atm_iv": 28.2
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 31,
          "atm_strike": 337.0,
          "straddle": 22.15,
          "expected_move": 18.83,
          "expected_move_pct": 5.59,
          "upper": 355.87,
          "lower": 318.21,
          "atm_iv": 27.8
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 66,
          "atm_strike": 335.0,
          "straddle": 30.95,
          "expected_move": 26.31,
          "expected_move_pct": 7.81,
          "upper": 363.35,
          "lower": 310.73,
          "atm_iv": 26.8
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 450.0,
          "oi": 153890,
          "vol": 254
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 83906,
          "vol": 2362
        },
        "max_pain": 350.0,
        "top_call_oi": [
          {
            "strike": 450.0,
            "oi": 153890
          },
          {
            "strike": 490.0,
            "oi": 139088
          },
          {
            "strike": 485.0,
            "oi": 115555
          },
          {
            "strike": 495.0,
            "oi": 83463
          },
          {
            "strike": 400.0,
            "oi": 79945
          }
        ],
        "top_put_oi": [
          {
            "strike": 330.0,
            "oi": 83906
          },
          {
            "strike": 335.0,
            "oi": 79300
          },
          {
            "strike": 350.0,
            "oi": 61528
          },
          {
            "strike": 320.0,
            "oi": 42663
          },
          {
            "strike": 355.0,
            "oi": 40499
          }
        ],
        "gamma_walls": [
          {
            "strike": 335.0,
            "net_gex": -139844785,
            "call_oi": 3973,
            "put_oi": 79300
          },
          {
            "strike": 330.0,
            "net_gex": -127380309,
            "call_oi": 7962,
            "put_oi": 83906
          },
          {
            "strike": 320.0,
            "net_gex": -50353125,
            "call_oi": 6356,
            "put_oi": 42663
          },
          {
            "strike": 355.0,
            "net_gex": -38793702,
            "call_oi": 18737,
            "put_oi": 40499
          },
          {
            "strike": 340.0,
            "net_gex": -31962280,
            "call_oi": 12477,
            "put_oi": 22275
          },
          {
            "strike": 353.0,
            "net_gex": 25996833,
            "call_oi": 20339,
            "put_oi": 965
          }
        ]
      },
      "flagged_count": 2,
      "flagged_call_premium": 436335,
      "flagged_put_premium": 369238,
      "ok": true,
      "slug": "xauusd",
      "name": "Gold ETF",
      "min_premium": 250000,
      "flagged": [
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 370.0,
          "volume": 1531,
          "open_interest": 7,
          "ratio": 218.7,
          "price": 2.85,
          "premium": 436335,
          "iv": 0.2628,
          "dte": 45
        },
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 315.0,
          "volume": 706,
          "open_interest": 106,
          "ratio": 6.7,
          "price": 5.23,
          "premium": 369238,
          "iv": 0.2951,
          "dte": 45
        }
      ]
    },
    "USO": {
      "price": 129.6396,
      "price_change": 0.7,
      "price_change_pct": 0.54,
      "iv30": 35.92,
      "iv30_change": 0.28,
      "as_of": "2026-12-15 01:05:04",
      "contracts": 5470,
      "total_call_oi": 637506,
      "total_put_oi": 757037,
      "total_call_vol": 50390,
      "total_put_vol": 41769,
      "put_call_oi_ratio": 1.19,
      "put_call_vol_ratio": 0.83,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-18",
          "dte": 3,
          "atm_strike": 130.0,
          "straddle": 4.55,
          "expected_move": 3.87,
          "expected_move_pct": 2.99,
          "upper": 133.51,
          "lower": 125.77,
          "atm_iv": 41.7
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 31,
          "atm_strike": 130.0,
          "straddle": 11.08,
          "expected_move": 9.41,
          "expected_move_pct": 7.26,
          "upper": 139.05,
          "lower": 120.23,
          "atm_iv": 36.1
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 66,
          "atm_strike": 130.0,
          "straddle": 16.65,
          "expected_move": 14.15,
          "expected_move_pct": 10.92,
          "upper": 143.79,
          "lower": 115.49,
          "atm_iv": 37.4
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 145.0,
          "oi": 24174,
          "vol": 881
        },
        "put_wall": {
          "strike": 120.0,
          "oi": 31666,
          "vol": 2486
        },
        "max_pain": 132.0,
        "top_call_oi": [
          {
            "strike": 145.0,
            "oi": 24174
          },
          {
            "strike": 200.0,
            "oi": 19619
          },
          {
            "strike": 144.0,
            "oi": 17779
          },
          {
            "strike": 170.0,
            "oi": 17083
          },
          {
            "strike": 138.0,
            "oi": 15239
          }
        ],
        "top_put_oi": [
          {
            "strike": 120.0,
            "oi": 31666
          },
          {
            "strike": 100.0,
            "oi": 25668
          },
          {
            "strike": 80.0,
            "oi": 23733
          },
          {
            "strike": 115.0,
            "oi": 17288
          },
          {
            "strike": 130.0,
            "oi": 12730
          }
        ],
        "gamma_walls": [
          {
            "strike": 120.0,
            "net_gex": -9747939,
            "call_oi": 4650,
            "put_oi": 31666
          },
          {
            "strike": 138.0,
            "net_gex": 6907060,
            "call_oi": 15239,
            "put_oi": 1526
          },
          {
            "strike": 126.0,
            "net_gex": -6311376,
            "call_oi": 442,
            "put_oi": 6879
          },
          {
            "strike": 144.0,
            "net_gex": 5213405,
            "call_oi": 17779,
            "put_oi": 623
          },
          {
            "strike": 145.0,
            "net_gex": 5103159,
            "call_oi": 24174,
            "put_oi": 2842
          },
          {
            "strike": 130.0,
            "net_gex": -4802666,
            "call_oi": 7311,
            "put_oi": 12730
          }
        ]
      },
      "flagged_count": 6,
      "flagged_call_premium": 2477920,
      "flagged_put_premium": 7045004,
      "ok": true,
      "slug": "oil",
      "name": "WTI Crude Oil ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-04-16",
          "type": "put",
          "strike": 130.0,
          "volume": 4187,
          "open_interest": 317,
          "ratio": 13.2,
          "price": 10.92,
          "premium": 4572204,
          "iv": 0.3862,
          "dte": 122
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 128.0,
          "volume": 5008,
          "open_interest": 525,
          "ratio": 9.5,
          "price": 4.4,
          "premium": 2203520,
          "iv": 0.3621,
          "dte": 31
        },
        {
          "expiry": "2027-09-17",
          "type": "call",
          "strike": 141.0,
          "volume": 1481,
          "open_interest": 46,
          "ratio": 32.2,
          "price": 14.15,
          "premium": 2095615,
          "iv": 0.3905,
          "dte": 276
        },
        {
          "expiry": "2027-03-19",
          "type": "put",
          "strike": 117.0,
          "volume": 612,
          "open_interest": 107,
          "ratio": 5.7,
          "price": 4.4,
          "premium": 269280,
          "iv": 0.3894,
          "dte": 94
        },
        {
          "expiry": "2028-06-16",
          "type": "call",
          "strike": 240.0,
          "volume": 518,
          "open_interest": 164,
          "ratio": 3.2,
          "price": 3.96,
          "premium": 205128,
          "iv": 0.3627,
          "dte": 549
        },
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 147.5,
          "volume": 1001,
          "open_interest": 0,
          "ratio": null,
          "price": 1.77,
          "premium": 177177,
          "iv": 0.379,
          "dte": 45
        }
      ]
    },
    "SLV": {
      "price": 37.99,
      "price_change": -1.57,
      "price_change_pct": -3.99,
      "iv30": 51.09,
      "iv30_change": 3.16,
      "as_of": "2026-12-15 01:05:04",
      "contracts": 4852,
      "total_call_oi": 4296788,
      "total_put_oi": 1556669,
      "total_call_vol": 178842,
      "total_put_vol": 83129,
      "put_call_oi_ratio": 0.36,
      "put_call_vol_ratio": 0.46,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-21",
          "dte": 6,
          "atm_strike": 38.0,
          "straddle": 2.32,
          "expected_move": 1.97,
          "expected_move_pct": 5.19,
          "upper": 39.96,
          "lower": 36.02,
          "atm_iv": 55.3
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 31,
          "atm_strike": 38.0,
          "straddle": 4.6,
          "expected_move": 3.91,
          "expected_move_pct": 10.29,
          "upper": 41.9,
          "lower": 34.08,
          "atm_iv": 51.3
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 66,
          "atm_strike": 38.0,
          "straddle": 6.3,
          "expected_move": 5.35,
          "expected_move_pct": 14.1,
          "upper": 43.34,
          "lower": 32.64,
          "atm_iv": 49.1
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 60.0,
          "oi": 122723,
          "vol": 445
        },
        "put_wall": {
          "strike": 35.0,
          "oi": 65790,
          "vol": 18398
        },
        "max_pain": 43.0,
        "top_call_oi": [
          {
            "strike": 60.0,
            "oi": 122723
          },
          {
            "strike": 100.0,
            "oi": 115134
          },
          {
            "strike": 210.0,
            "oi": 106272
          },
          {
            "strike": 55.0,
            "oi": 101227
          },
          {
            "strike": 50.0,
            "oi": 94079
          }
        ],
        "top_put_oi": [
          {
            "strike": 35.0,
            "oi": 65790
          },
          {
            "strike": 45.0,
            "oi": 53857
          },
          {
            "strike": 30.0,
            "oi": 52907
          },
          {
            "strike": 50.0,
            "oi": 42357
          },
          {
            "strike": 28.0,
            "oi": 33285
          }
        ],
        "gamma_walls": [
          {
            "strike": 35.0,
            "net_gex": -4183231,
            "call_oi": 25615,
            "put_oi": 65790
          },
          {
            "strike": 43.5,
            "net_gex": 3609592,
            "call_oi": 53576,
            "put_oi": 2303
          },
          {
            "strike": 36.5,
            "net_gex": -3363367,
            "call_oi": 339,
            "put_oi": 30206
          },
          {
            "strike": 40.0,
            "net_gex": 2880393,
            "call_oi": 59132,
            "put_oi": 32041
          },
          {
            "strike": 37.0,
            "net_gex": -2286225,
            "call_oi": 4149,
            "put_oi": 16767
          },
          {
            "strike": 43.0,
            "net_gex": 1902158,
            "call_oi": 40650,
            "put_oi": 16065
          }
        ]
      },
      "flagged_count": 4,
      "flagged_call_premium": 4262257,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "xagusd",
      "name": "Silver ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-09-17",
          "type": "call",
          "strike": 35.0,
          "volume": 3340,
          "open_interest": 156,
          "ratio": 21.4,
          "price": 7.79,
          "premium": 2601860,
          "iv": 0.4592,
          "dte": 276
        },
        {
          "expiry": "2027-07-16",
          "type": "call",
          "strike": 41.0,
          "volume": 3166,
          "open_interest": 761,
          "ratio": 4.2,
          "price": 4.4,
          "premium": 1393040,
          "iv": 0.4659,
          "dte": 213
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 37.5,
          "volume": 825,
          "open_interest": 47,
          "ratio": 17.6,
          "price": 1.97,
          "premium": 162525,
          "iv": 0.5249,
          "dte": 16
        },
        {
          "expiry": "2026-12-23",
          "type": "call",
          "strike": 40.0,
          "volume": 2016,
          "open_interest": 402,
          "ratio": 5.0,
          "price": 0.52,
          "premium": 104832,
          "iv": 0.5444,
          "dte": 8
        }
      ]
    }
  }
};
