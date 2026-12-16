window.OPTIONS_DATA = {
  "generated": "2026-12-16T09:35:52Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 693.92,
      "price_change": 5.45,
      "price_change_pct": 0.79,
      "iv30": 21.57,
      "iv30_change": 0.06,
      "as_of": "2026-12-16 09:35:12",
      "contracts": 14328,
      "total_call_oi": 7308263,
      "total_put_oi": 10325037,
      "total_call_vol": 1938593,
      "total_put_vol": 2287305,
      "put_call_oi_ratio": 1.41,
      "put_call_vol_ratio": 1.18,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-21",
          "dte": 5,
          "atm_strike": 694.0,
          "straddle": 16.62,
          "expected_move": 14.13,
          "expected_move_pct": 2.04,
          "upper": 708.05,
          "lower": 679.79,
          "atm_iv": 22.2
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 30,
          "atm_strike": 694.0,
          "straddle": 34.35,
          "expected_move": 29.2,
          "expected_move_pct": 4.21,
          "upper": 723.12,
          "lower": 664.72,
          "atm_iv": 21.1
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 72,
          "atm_strike": 694.0,
          "straddle": 51.35,
          "expected_move": 43.65,
          "expected_move_pct": 6.29,
          "upper": 737.57,
          "lower": 650.27,
          "atm_iv": 20.7
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 750.0,
          "oi": 188033,
          "vol": 23761
        },
        "put_wall": {
          "strike": 700.0,
          "oi": 193972,
          "vol": 131291
        },
        "max_pain": 718.0,
        "top_call_oi": [
          {
            "strike": 750.0,
            "oi": 188033
          },
          {
            "strike": 775.0,
            "oi": 184476
          },
          {
            "strike": 800.0,
            "oi": 140840
          },
          {
            "strike": 780.0,
            "oi": 92564
          },
          {
            "strike": 730.0,
            "oi": 91708
          }
        ],
        "top_put_oi": [
          {
            "strike": 700.0,
            "oi": 193972
          },
          {
            "strike": 650.0,
            "oi": 166648
          },
          {
            "strike": 660.0,
            "oi": 159820
          },
          {
            "strike": 680.0,
            "oi": 154091
          },
          {
            "strike": 600.0,
            "oi": 139296
          }
        ],
        "gamma_walls": [
          {
            "strike": 680.0,
            "net_gex": -1069468876,
            "call_oi": 17332,
            "put_oi": 154091
          },
          {
            "strike": 685.0,
            "net_gex": -901432842,
            "call_oi": 9228,
            "put_oi": 119014
          },
          {
            "strike": 700.0,
            "net_gex": -810874320,
            "call_oi": 66493,
            "put_oi": 193972
          },
          {
            "strike": 690.0,
            "net_gex": -713026858,
            "call_oi": 26455,
            "put_oi": 113470
          },
          {
            "strike": 695.0,
            "net_gex": -674704308,
            "call_oi": 25841,
            "put_oi": 122818
          },
          {
            "strike": 670.0,
            "net_gex": -642970127,
            "call_oi": 9689,
            "put_oi": 138786
          }
        ]
      },
      "flagged_count": 9,
      "flagged_call_premium": 2566381,
      "flagged_put_premium": 39232295,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-04-16",
          "type": "put",
          "strike": 630.0,
          "volume": 9115,
          "open_interest": 1248,
          "ratio": 7.3,
          "price": 13.3,
          "premium": 12122950,
          "iv": 0.255,
          "dte": 121
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 662.0,
          "volume": 13451,
          "open_interest": 3258,
          "ratio": 4.1,
          "price": 8.55,
          "premium": 11500605,
          "iv": 0.2491,
          "dte": 30
        },
        {
          "expiry": "2027-04-16",
          "type": "put",
          "strike": 565.0,
          "volume": 9109,
          "open_interest": 1144,
          "ratio": 8.0,
          "price": 6.67,
          "premium": 6075703,
          "iv": 0.309,
          "dte": 121
        },
        {
          "expiry": "2027-05-28",
          "type": "put",
          "strike": 665.0,
          "volume": 1228,
          "open_interest": 306,
          "ratio": 4.0,
          "price": 25.11,
          "premium": 3083508,
          "iv": 0.2272,
          "dte": 163
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 695.0,
          "volume": 1592,
          "open_interest": 484,
          "ratio": 3.3,
          "price": 18.03,
          "premium": 2870376,
          "iv": 0.2091,
          "dte": 23
        },
        {
          "expiry": "2026-12-24",
          "type": "put",
          "strike": 683.0,
          "volume": 2343,
          "open_interest": 718,
          "ratio": 3.3,
          "price": 7.83,
          "premium": 1834569,
          "iv": 0.2436,
          "dte": 8
        },
        {
          "expiry": "2027-01-22",
          "type": "put",
          "strike": 630.0,
          "volume": 3768,
          "open_interest": 1034,
          "ratio": 3.6,
          "price": 4.63,
          "premium": 1744584,
          "iv": 0.2812,
          "dte": 37
        },
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 690.0,
          "volume": 657,
          "open_interest": 191,
          "ratio": 3.4,
          "price": 21.38,
          "premium": 1404666,
          "iv": 0.2121,
          "dte": 44
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 698.0,
          "volume": 1415,
          "open_interest": 404,
          "ratio": 3.5,
          "price": 8.21,
          "premium": 1161715,
          "iv": 0.2093,
          "dte": 15
        }
      ]
    },
    "QQQ": {
      "price": 633.99,
      "price_change": 7.47,
      "price_change_pct": 1.19,
      "iv30": 28.55,
      "iv30_change": 0.04,
      "as_of": "2026-12-16 09:35:15",
      "contracts": 12448,
      "total_call_oi": 7231000,
      "total_put_oi": 7770766,
      "total_call_vol": 989422,
      "total_put_vol": 1257940,
      "put_call_oi_ratio": 1.07,
      "put_call_vol_ratio": 1.27,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-21",
          "dte": 5,
          "atm_strike": 634.0,
          "straddle": 20.19,
          "expected_move": 17.16,
          "expected_move_pct": 2.71,
          "upper": 651.15,
          "lower": 616.83,
          "atm_iv": 29.4
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 30,
          "atm_strike": 635.0,
          "straddle": 41.34,
          "expected_move": 35.14,
          "expected_move_pct": 5.54,
          "upper": 669.13,
          "lower": 598.85,
          "atm_iv": 27.8
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 72,
          "atm_strike": 634.0,
          "straddle": 62.22,
          "expected_move": 52.88,
          "expected_move_pct": 8.34,
          "upper": 686.87,
          "lower": 581.11,
          "atm_iv": 27.5
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 680.0,
          "oi": 209447,
          "vol": 23181
        },
        "put_wall": {
          "strike": 550.0,
          "oi": 204186,
          "vol": 15315
        },
        "max_pain": 650.0,
        "top_call_oi": [
          {
            "strike": 680.0,
            "oi": 209447
          },
          {
            "strike": 700.0,
            "oi": 207877
          },
          {
            "strike": 715.0,
            "oi": 140713
          },
          {
            "strike": 800.0,
            "oi": 138611
          },
          {
            "strike": 720.0,
            "oi": 134096
          }
        ],
        "top_put_oi": [
          {
            "strike": 550.0,
            "oi": 204186
          },
          {
            "strike": 600.0,
            "oi": 174914
          },
          {
            "strike": 630.0,
            "oi": 153615
          },
          {
            "strike": 610.0,
            "oi": 147710
          },
          {
            "strike": 620.0,
            "oi": 147693
          }
        ],
        "gamma_walls": [
          {
            "strike": 630.0,
            "net_gex": -692444921,
            "call_oi": 27346,
            "put_oi": 153615
          },
          {
            "strike": 620.0,
            "net_gex": -660440023,
            "call_oi": 17571,
            "put_oi": 147693
          },
          {
            "strike": 625.0,
            "net_gex": -544840039,
            "call_oi": 8824,
            "put_oi": 109482
          },
          {
            "strike": 610.0,
            "net_gex": -529441912,
            "call_oi": 17629,
            "put_oi": 147710
          },
          {
            "strike": 600.0,
            "net_gex": -437114566,
            "call_oi": 19341,
            "put_oi": 174914
          },
          {
            "strike": 635.0,
            "net_gex": -370419589,
            "call_oi": 22029,
            "put_oi": 87877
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
      "price": 257.78,
      "price_change": 1.27,
      "price_change_pct": 0.49,
      "iv30": 22.6,
      "iv30_change": -0.06,
      "as_of": "2026-12-16 09:35:16",
      "contracts": 6292,
      "total_call_oi": 3256371,
      "total_put_oi": 7120970,
      "total_call_vol": 273852,
      "total_put_vol": 1063464,
      "put_call_oi_ratio": 2.19,
      "put_call_vol_ratio": 3.88,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-21",
          "dte": 5,
          "atm_strike": 258.0,
          "straddle": 6.12,
          "expected_move": 5.2,
          "expected_move_pct": 2.02,
          "upper": 262.98,
          "lower": 252.58,
          "atm_iv": 23.4
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 30,
          "atm_strike": 258.0,
          "straddle": 13.67,
          "expected_move": 11.62,
          "expected_move_pct": 4.51,
          "upper": 269.4,
          "lower": 246.16,
          "atm_iv": 22.7
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 65,
          "atm_strike": 258.0,
          "straddle": 19.68,
          "expected_move": 16.72,
          "expected_move_pct": 6.49,
          "upper": 274.5,
          "lower": 241.06,
          "atm_iv": 22.4
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 300.0,
          "oi": 132668,
          "vol": 134
        },
        "put_wall": {
          "strike": 250.0,
          "oi": 267707,
          "vol": 51516
        },
        "max_pain": 270.0,
        "top_call_oi": [
          {
            "strike": 300.0,
            "oi": 132668
          },
          {
            "strike": 290.0,
            "oi": 127241
          },
          {
            "strike": 295.0,
            "oi": 116525
          },
          {
            "strike": 280.0,
            "oi": 110634
          },
          {
            "strike": 275.0,
            "oi": 97808
          }
        ],
        "top_put_oi": [
          {
            "strike": 250.0,
            "oi": 267707
          },
          {
            "strike": 260.0,
            "oi": 256301
          },
          {
            "strike": 255.0,
            "oi": 231867
          },
          {
            "strike": 240.0,
            "oi": 218265
          },
          {
            "strike": 265.0,
            "oi": 132068
          }
        ],
        "gamma_walls": [
          {
            "strike": 260.0,
            "net_gex": -608263570,
            "call_oi": 36439,
            "put_oi": 256301
          },
          {
            "strike": 255.0,
            "net_gex": -555562699,
            "call_oi": 9226,
            "put_oi": 231867
          },
          {
            "strike": 250.0,
            "net_gex": -430006652,
            "call_oi": 7420,
            "put_oi": 267707
          },
          {
            "strike": 256.0,
            "net_gex": -289755968,
            "call_oi": 2413,
            "put_oi": 76676
          },
          {
            "strike": 257.0,
            "net_gex": -249846950,
            "call_oi": 4166,
            "put_oi": 73030
          },
          {
            "strike": 258.0,
            "net_gex": -214630549,
            "call_oi": 4594,
            "put_oi": 60275
          }
        ]
      },
      "flagged_count": 4,
      "flagged_call_premium": 942096,
      "flagged_put_premium": 14387178,
      "ok": true,
      "slug": "russell",
      "name": "Russell 2000 ETF",
      "min_premium": 500000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 247.0,
          "volume": 32007,
          "open_interest": 4632,
          "ratio": 6.9,
          "price": 3.37,
          "premium": 10786359,
          "iv": 0.2584,
          "dte": 30
        },
        {
          "expiry": "2026-12-24",
          "type": "put",
          "strike": 263.0,
          "volume": 3603,
          "open_interest": 1006,
          "ratio": 3.6,
          "price": 7.54,
          "premium": 2716662,
          "iv": 0.2237,
          "dte": 8
        },
        {
          "expiry": "2026-12-24",
          "type": "call",
          "strike": 264.0,
          "volume": 8264,
          "open_interest": 1659,
          "ratio": 5.0,
          "price": 1.14,
          "premium": 942096,
          "iv": 0.2198,
          "dte": 8
        },
        {
          "expiry": "2026-12-24",
          "type": "put",
          "strike": 251.0,
          "volume": 4443,
          "open_interest": 1424,
          "ratio": 3.1,
          "price": 1.99,
          "premium": 884157,
          "iv": 0.2692,
          "dte": 8
        }
      ]
    },
    "GLD": {
      "price": 335.29,
      "price_change": -3.88,
      "price_change_pct": -1.14,
      "iv30": 26.44,
      "iv30_change": 0.07,
      "as_of": "2026-12-16 09:35:19",
      "contracts": 8074,
      "total_call_oi": 3677618,
      "total_put_oi": 1511079,
      "total_call_vol": 123245,
      "total_put_vol": 102217,
      "put_call_oi_ratio": 0.41,
      "put_call_vol_ratio": 0.83,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-21",
          "dte": 5,
          "atm_strike": 335.0,
          "straddle": 9.83,
          "expected_move": 8.35,
          "expected_move_pct": 2.49,
          "upper": 343.64,
          "lower": 326.94,
          "atm_iv": 26.3
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 30,
          "atm_strike": 335.0,
          "straddle": 21.65,
          "expected_move": 18.4,
          "expected_move_pct": 5.49,
          "upper": 353.69,
          "lower": 316.89,
          "atm_iv": 26.9
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 65,
          "atm_strike": 335.0,
          "straddle": 30.62,
          "expected_move": 26.03,
          "expected_move_pct": 7.76,
          "upper": 361.32,
          "lower": 309.26,
          "atm_iv": 26.2
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 450.0,
          "oi": 154040,
          "vol": 346
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 84606,
          "vol": 2849
        },
        "max_pain": 350.0,
        "top_call_oi": [
          {
            "strike": 450.0,
            "oi": 154040
          },
          {
            "strike": 490.0,
            "oi": 139087
          },
          {
            "strike": 485.0,
            "oi": 115667
          },
          {
            "strike": 495.0,
            "oi": 83478
          },
          {
            "strike": 400.0,
            "oi": 80708
          }
        ],
        "top_put_oi": [
          {
            "strike": 330.0,
            "oi": 84606
          },
          {
            "strike": 335.0,
            "oi": 83032
          },
          {
            "strike": 350.0,
            "oi": 61309
          },
          {
            "strike": 320.0,
            "oi": 44687
          },
          {
            "strike": 355.0,
            "oi": 40428
          }
        ],
        "gamma_walls": [
          {
            "strike": 335.0,
            "net_gex": -145815529,
            "call_oi": 4451,
            "put_oi": 83032
          },
          {
            "strike": 330.0,
            "net_gex": -123257849,
            "call_oi": 7894,
            "put_oi": 84606
          },
          {
            "strike": 320.0,
            "net_gex": -42837035,
            "call_oi": 6353,
            "put_oi": 44687
          },
          {
            "strike": 355.0,
            "net_gex": -39960066,
            "call_oi": 17550,
            "put_oi": 40428
          },
          {
            "strike": 353.0,
            "net_gex": 35366048,
            "call_oi": 23932,
            "put_oi": 961
          },
          {
            "strike": 370.0,
            "net_gex": 26005504,
            "call_oi": 57279,
            "put_oi": 11425
          }
        ]
      },
      "flagged_count": 4,
      "flagged_call_premium": 0,
      "flagged_put_premium": 163250596,
      "ok": true,
      "slug": "xauusd",
      "name": "Gold ETF",
      "min_premium": 250000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 425.0,
          "volume": 13379,
          "open_interest": 3686,
          "ratio": 3.6,
          "price": 84.65,
          "premium": 113253235,
          "iv": 0.4548,
          "dte": 30
        },
        {
          "expiry": "2026-12-31",
          "type": "put",
          "strike": 400.0,
          "volume": 5334,
          "open_interest": 1521,
          "ratio": 3.5,
          "price": 59.45,
          "premium": 31710630,
          "iv": 0.0,
          "dte": 15
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 475.0,
          "volume": 951,
          "open_interest": 250,
          "ratio": 3.8,
          "price": 134.81,
          "premium": 12820431,
          "iv": 0.0,
          "dte": 30
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 420.0,
          "volume": 685,
          "open_interest": 190,
          "ratio": 3.6,
          "price": 79.8,
          "premium": 5466300,
          "iv": 0.395,
          "dte": 30
        }
      ]
    },
    "USO": {
      "price": 128.28,
      "price_change": 0.81,
      "price_change_pct": 0.64,
      "iv30": 36.21,
      "iv30_change": 0.05,
      "as_of": "2026-12-16 09:35:10",
      "contracts": 5552,
      "total_call_oi": 661569,
      "total_put_oi": 787352,
      "total_call_vol": 42755,
      "total_put_vol": 56251,
      "put_call_oi_ratio": 1.19,
      "put_call_vol_ratio": 1.32,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-23",
          "dte": 7,
          "atm_strike": 128.0,
          "straddle": 5.43,
          "expected_move": 4.62,
          "expected_move_pct": 3.6,
          "upper": 132.9,
          "lower": 123.66,
          "atm_iv": 35.8
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 30,
          "atm_strike": 128.0,
          "straddle": 10.8,
          "expected_move": 9.18,
          "expected_move_pct": 7.16,
          "upper": 137.46,
          "lower": 119.1,
          "atm_iv": 36.4
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 65,
          "atm_strike": 130.0,
          "straddle": 16.35,
          "expected_move": 13.9,
          "expected_move_pct": 10.83,
          "upper": 142.18,
          "lower": 114.38,
          "atm_iv": 37.4
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 145.0,
          "oi": 23639,
          "vol": 4675
        },
        "put_wall": {
          "strike": 120.0,
          "oi": 37380,
          "vol": 8540
        },
        "max_pain": 130.0,
        "top_call_oi": [
          {
            "strike": 145.0,
            "oi": 23639
          },
          {
            "strike": 144.0,
            "oi": 21644
          },
          {
            "strike": 200.0,
            "oi": 19986
          },
          {
            "strike": 170.0,
            "oi": 17220
          },
          {
            "strike": 160.0,
            "oi": 16183
          }
        ],
        "top_put_oi": [
          {
            "strike": 120.0,
            "oi": 37380
          },
          {
            "strike": 100.0,
            "oi": 25372
          },
          {
            "strike": 80.0,
            "oi": 23727
          },
          {
            "strike": 115.0,
            "oi": 18384
          },
          {
            "strike": 110.0,
            "oi": 14811
          }
        ],
        "gamma_walls": [
          {
            "strike": 120.0,
            "net_gex": -14771047,
            "call_oi": 4507,
            "put_oi": 37380
          },
          {
            "strike": 126.0,
            "net_gex": -11573368,
            "call_oi": 596,
            "put_oi": 7284
          },
          {
            "strike": 128.0,
            "net_gex": -6828990,
            "call_oi": 1513,
            "put_oi": 9624
          },
          {
            "strike": 124.0,
            "net_gex": -6271709,
            "call_oi": 572,
            "put_oi": 7296
          },
          {
            "strike": 125.0,
            "net_gex": -5858762,
            "call_oi": 5586,
            "put_oi": 11105
          },
          {
            "strike": 130.0,
            "net_gex": -5799001,
            "call_oi": 6401,
            "put_oi": 12367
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
      "price": 37.93,
      "price_change": -0.65,
      "price_change_pct": -1.69,
      "iv30": 50.46,
      "iv30_change": 0.24,
      "as_of": "2026-12-16 09:35:07",
      "contracts": 4900,
      "total_call_oi": 4414545,
      "total_put_oi": 1568320,
      "total_call_vol": 145061,
      "total_put_vol": 55473,
      "put_call_oi_ratio": 0.36,
      "put_call_vol_ratio": 0.38,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-21",
          "dte": 5,
          "atm_strike": 38.0,
          "straddle": 2.1,
          "expected_move": 1.79,
          "expected_move_pct": 4.72,
          "upper": 39.72,
          "lower": 36.14,
          "atm_iv": 52.0
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 30,
          "atm_strike": 38.0,
          "straddle": 4.57,
          "expected_move": 3.88,
          "expected_move_pct": 10.24,
          "upper": 41.81,
          "lower": 34.05,
          "atm_iv": 50.9
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 65,
          "atm_strike": 38.0,
          "straddle": 6.41,
          "expected_move": 5.45,
          "expected_move_pct": 14.36,
          "upper": 43.38,
          "lower": 32.48,
          "atm_iv": 49.2
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 60.0,
          "oi": 122766,
          "vol": 291
        },
        "put_wall": {
          "strike": 35.0,
          "oi": 66003,
          "vol": 6322
        },
        "max_pain": 42.0,
        "top_call_oi": [
          {
            "strike": 60.0,
            "oi": 122766
          },
          {
            "strike": 100.0,
            "oi": 116185
          },
          {
            "strike": 50.0,
            "oi": 107142
          },
          {
            "strike": 210.0,
            "oi": 105772
          },
          {
            "strike": 55.0,
            "oi": 102394
          }
        ],
        "top_put_oi": [
          {
            "strike": 35.0,
            "oi": 66003
          },
          {
            "strike": 30.0,
            "oi": 52985
          },
          {
            "strike": 45.0,
            "oi": 52894
          },
          {
            "strike": 50.0,
            "oi": 41893
          },
          {
            "strike": 28.0,
            "oi": 33287
          }
        ],
        "gamma_walls": [
          {
            "strike": 40.0,
            "net_gex": 6087999,
            "call_oi": 72972,
            "put_oi": 31794
          },
          {
            "strike": 43.5,
            "net_gex": 4834082,
            "call_oi": 64589,
            "put_oi": 2296
          },
          {
            "strike": 36.5,
            "net_gex": -3200175,
            "call_oi": 1026,
            "put_oi": 32275
          },
          {
            "strike": 37.0,
            "net_gex": -3070931,
            "call_oi": 4419,
            "put_oi": 23692
          },
          {
            "strike": 35.0,
            "net_gex": -3035318,
            "call_oi": 25653,
            "put_oi": 66003
          },
          {
            "strike": 43.0,
            "net_gex": 2160927,
            "call_oi": 41723,
            "put_oi": 16041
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
