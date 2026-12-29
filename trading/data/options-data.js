window.OPTIONS_DATA = {
  "generated": "2026-12-29T03:54:19Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 738.28,
      "price_change": -1.65,
      "price_change_pct": -0.22,
      "iv30": 12.06,
      "iv30_change": 0.0,
      "as_of": "2026-12-29 01:04:50",
      "contracts": 14160,
      "total_call_oi": 6540597,
      "total_put_oi": 8955361,
      "total_call_vol": 1837370,
      "total_put_vol": 1423838,
      "put_call_oi_ratio": 1.37,
      "put_call_vol_ratio": 0.77,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-04",
          "dte": 6,
          "atm_strike": 738.0,
          "straddle": 8.04,
          "expected_move": 6.84,
          "expected_move_pct": 0.93,
          "upper": 745.12,
          "lower": 731.44,
          "atm_iv": 9.7
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 31,
          "atm_strike": 738.0,
          "straddle": 22.71,
          "expected_move": 19.31,
          "expected_move_pct": 2.62,
          "upper": 757.59,
          "lower": 718.97,
          "atm_iv": 12.7
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 80,
          "atm_strike": 740.0,
          "straddle": 40.56,
          "expected_move": 34.48,
          "expected_move_pct": 4.67,
          "upper": 772.76,
          "lower": 703.8,
          "atm_iv": 14.2
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 750.0,
          "oi": 333768,
          "vol": 65653
        },
        "put_wall": {
          "strike": 700.0,
          "oi": 125029,
          "vol": 38490
        },
        "max_pain": 727.0,
        "top_call_oi": [
          {
            "strike": 750.0,
            "oi": 333768
          },
          {
            "strike": 755.0,
            "oi": 214753
          },
          {
            "strike": 775.0,
            "oi": 196743
          },
          {
            "strike": 765.0,
            "oi": 172380
          },
          {
            "strike": 745.0,
            "oi": 114755
          }
        ],
        "top_put_oi": [
          {
            "strike": 700.0,
            "oi": 125029
          },
          {
            "strike": 650.0,
            "oi": 123951
          },
          {
            "strike": 660.0,
            "oi": 109846
          },
          {
            "strike": 550.0,
            "oi": 108278
          },
          {
            "strike": 605.0,
            "oi": 108201
          }
        ],
        "gamma_walls": [
          {
            "strike": 750.0,
            "net_gex": 3518966178,
            "call_oi": 333768,
            "put_oi": 26567
          },
          {
            "strike": 745.0,
            "net_gex": 1594636596,
            "call_oi": 114755,
            "put_oi": 32840
          },
          {
            "strike": 755.0,
            "net_gex": 1487261059,
            "call_oi": 214753,
            "put_oi": 8300
          },
          {
            "strike": 740.0,
            "net_gex": 1078544675,
            "call_oi": 81213,
            "put_oi": 35560
          },
          {
            "strike": 741.0,
            "net_gex": 668787286,
            "call_oi": 22404,
            "put_oi": 4007
          },
          {
            "strike": 735.0,
            "net_gex": 524233933,
            "call_oi": 80792,
            "put_oi": 49201
          }
        ]
      },
      "flagged_count": 24,
      "flagged_call_premium": 28116184,
      "flagged_put_premium": 72754747,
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
          "dte": 38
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
          "dte": 31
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
          "dte": 183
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
          "dte": 24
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
          "dte": 38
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
          "dte": 38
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
          "dte": 38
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
          "dte": 31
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
          "dte": 38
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
          "dte": 31
        }
      ]
    },
    "QQQ": {
      "price": 678.99,
      "price_change": -2.17,
      "price_change_pct": -0.32,
      "iv30": 17.61,
      "iv30_change": 0.0,
      "as_of": "2026-12-29 01:04:48",
      "contracts": 11532,
      "total_call_oi": 5437924,
      "total_put_oi": 6604047,
      "total_call_vol": 913204,
      "total_put_vol": 1001829,
      "put_call_oi_ratio": 1.21,
      "put_call_vol_ratio": 1.1,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-04",
          "dte": 6,
          "atm_strike": 679.0,
          "straddle": 10.43,
          "expected_move": 8.86,
          "expected_move_pct": 1.31,
          "upper": 687.85,
          "lower": 670.13,
          "atm_iv": 13.8
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 31,
          "atm_strike": 679.0,
          "straddle": 29.4,
          "expected_move": 24.99,
          "expected_move_pct": 3.68,
          "upper": 703.98,
          "lower": 654.0,
          "atm_iv": 18.2
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 80,
          "atm_strike": 680.0,
          "straddle": 53.2,
          "expected_move": 45.22,
          "expected_move_pct": 6.66,
          "upper": 724.21,
          "lower": 633.77,
          "atm_iv": 20.6
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 700.0,
          "oi": 125385,
          "vol": 39538
        },
        "put_wall": {
          "strike": 600.0,
          "oi": 140555,
          "vol": 11037
        },
        "max_pain": 666.0,
        "top_call_oi": [
          {
            "strike": 700.0,
            "oi": 125385
          },
          {
            "strike": 680.0,
            "oi": 108948
          },
          {
            "strike": 690.0,
            "oi": 72824
          },
          {
            "strike": 695.0,
            "oi": 72487
          },
          {
            "strike": 670.0,
            "oi": 70145
          }
        ],
        "top_put_oi": [
          {
            "strike": 600.0,
            "oi": 140555
          },
          {
            "strike": 630.0,
            "oi": 132432
          },
          {
            "strike": 625.0,
            "oi": 114633
          },
          {
            "strike": 620.0,
            "oi": 106899
          },
          {
            "strike": 650.0,
            "oi": 91963
          }
        ],
        "gamma_walls": [
          {
            "strike": 680.0,
            "net_gex": 437554762,
            "call_oi": 108948,
            "put_oi": 60585
          },
          {
            "strike": 690.0,
            "net_gex": 423564286,
            "call_oi": 72824,
            "put_oi": 19385
          },
          {
            "strike": 685.0,
            "net_gex": 413811205,
            "call_oi": 57287,
            "put_oi": 13820
          },
          {
            "strike": 700.0,
            "net_gex": 363632427,
            "call_oi": 125385,
            "put_oi": 38283
          },
          {
            "strike": 695.0,
            "net_gex": 359371012,
            "call_oi": 72487,
            "put_oi": 12575
          },
          {
            "strike": 660.0,
            "net_gex": -234785037,
            "call_oi": 40108,
            "put_oi": 91811
          }
        ]
      },
      "flagged_count": 14,
      "flagged_call_premium": 27728950,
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
          "dte": 17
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
          "dte": 899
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
          "dte": 17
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
          "dte": 17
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
          "dte": 17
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
          "dte": 17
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
          "dte": 10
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
          "dte": 17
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
          "dte": 10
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
          "dte": 8
        }
      ]
    },
    "IWM": {
      "price": 267.26,
      "price_change": -0.86,
      "price_change_pct": -0.32,
      "iv30": 14.87,
      "iv30_change": 0.0,
      "as_of": "2026-12-29 01:04:41",
      "contracts": 6130,
      "total_call_oi": 2440180,
      "total_put_oi": 5326549,
      "total_call_vol": 173770,
      "total_put_vol": 311673,
      "put_call_oi_ratio": 2.18,
      "put_call_vol_ratio": 1.79,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-04",
          "dte": 6,
          "atm_strike": 267.0,
          "straddle": 3.55,
          "expected_move": 3.01,
          "expected_move_pct": 1.13,
          "upper": 270.27,
          "lower": 264.25,
          "atm_iv": 11.8
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 31,
          "atm_strike": 267.0,
          "straddle": 9.94,
          "expected_move": 8.44,
          "expected_move_pct": 3.16,
          "upper": 275.7,
          "lower": 258.82,
          "atm_iv": 15.5
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 80,
          "atm_strike": 265.0,
          "straddle": 18.22,
          "expected_move": 15.49,
          "expected_move_pct": 5.79,
          "upper": 282.75,
          "lower": 251.77,
          "atm_iv": 17.7
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 280.0,
          "oi": 75814,
          "vol": 2600
        },
        "put_wall": {
          "strike": 250.0,
          "oi": 178954,
          "vol": 3327
        },
        "max_pain": 267.0,
        "top_call_oi": [
          {
            "strike": 280.0,
            "oi": 75814
          },
          {
            "strike": 290.0,
            "oi": 68526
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
            "oi": 51327
          }
        ],
        "top_put_oi": [
          {
            "strike": 250.0,
            "oi": 178954
          },
          {
            "strike": 255.0,
            "oi": 155679
          },
          {
            "strike": 260.0,
            "oi": 119758
          },
          {
            "strike": 240.0,
            "oi": 102466
          },
          {
            "strike": 245.0,
            "oi": 79974
          }
        ],
        "gamma_walls": [
          {
            "strike": 260.0,
            "net_gex": -187440394,
            "call_oi": 17806,
            "put_oi": 119758
          },
          {
            "strike": 255.0,
            "net_gex": -163869791,
            "call_oi": 6317,
            "put_oi": 155679
          },
          {
            "strike": 262.0,
            "net_gex": -125021160,
            "call_oi": 2820,
            "put_oi": 54010
          },
          {
            "strike": 265.0,
            "net_gex": -122020523,
            "call_oi": 37495,
            "put_oi": 73190
          },
          {
            "strike": 250.0,
            "net_gex": -109895050,
            "call_oi": 6983,
            "put_oi": 178954
          },
          {
            "strike": 256.0,
            "net_gex": -102847073,
            "call_oi": 1650,
            "put_oi": 77599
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
          "dte": 17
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
          "dte": 80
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
          "dte": 17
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
          "dte": 52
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
          "dte": 17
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
          "dte": 24
        }
      ]
    },
    "GLD": {
      "price": 330.0,
      "price_change": -3.42,
      "price_change_pct": -1.03,
      "iv30": 24.59,
      "iv30_change": 0.0,
      "as_of": "2026-12-29 01:04:46",
      "contracts": 7330,
      "total_call_oi": 2989125,
      "total_put_oi": 1333200,
      "total_call_vol": 117698,
      "total_put_vol": 96651,
      "put_call_oi_ratio": 0.45,
      "put_call_vol_ratio": 0.82,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-04",
          "dte": 6,
          "atm_strike": 330.0,
          "straddle": 7.33,
          "expected_move": 6.23,
          "expected_move_pct": 1.89,
          "upper": 336.23,
          "lower": 323.77,
          "atm_iv": 20.0
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 31,
          "atm_strike": 330.0,
          "straddle": 19.25,
          "expected_move": 16.36,
          "expected_move_pct": 4.96,
          "upper": 346.36,
          "lower": 313.64,
          "atm_iv": 24.6
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 80,
          "atm_strike": 330.0,
          "straddle": 30.35,
          "expected_move": 25.8,
          "expected_move_pct": 7.82,
          "upper": 355.8,
          "lower": 304.2,
          "atm_iv": 24.4
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 490.0,
          "oi": 81322,
          "vol": 103
        },
        "put_wall": {
          "strike": 335.0,
          "oi": 77461,
          "vol": 4530
        },
        "max_pain": 347.0,
        "top_call_oi": [
          {
            "strike": 490.0,
            "oi": 81322
          },
          {
            "strike": 450.0,
            "oi": 80265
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
            "oi": 50198
          }
        ],
        "top_put_oi": [
          {
            "strike": 335.0,
            "oi": 77461
          },
          {
            "strike": 330.0,
            "oi": 76386
          },
          {
            "strike": 350.0,
            "oi": 50145
          },
          {
            "strike": 280.0,
            "oi": 38045
          },
          {
            "strike": 320.0,
            "oi": 36786
          }
        ],
        "gamma_walls": [
          {
            "strike": 335.0,
            "net_gex": -168503464,
            "call_oi": 6629,
            "put_oi": 77461
          },
          {
            "strike": 330.0,
            "net_gex": -166503080,
            "call_oi": 7347,
            "put_oi": 76386
          },
          {
            "strike": 320.0,
            "net_gex": -64861385,
            "call_oi": 6141,
            "put_oi": 36786
          },
          {
            "strike": 355.0,
            "net_gex": -23696858,
            "call_oi": 20331,
            "put_oi": 36548
          },
          {
            "strike": 353.0,
            "net_gex": 17467680,
            "call_oi": 15820,
            "put_oi": 626
          },
          {
            "strike": 315.0,
            "net_gex": -14188940,
            "call_oi": 508,
            "put_oi": 10014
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
          "dte": 17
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
          "dte": 108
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
          "dte": 9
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
          "dte": 9
        }
      ]
    },
    "USO": {
      "price": 135.3499,
      "price_change": -0.52,
      "price_change_pct": -0.38,
      "iv30": 32.77,
      "iv30_change": 0.55,
      "as_of": "2026-12-29 01:04:48",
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
          "dte": 2,
          "atm_strike": 135.0,
          "straddle": 3.66,
          "expected_move": 3.11,
          "expected_move_pct": 2.3,
          "upper": 138.46,
          "lower": 132.24,
          "atm_iv": 37.0
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 31,
          "atm_strike": 135.5,
          "straddle": 10.55,
          "expected_move": 8.97,
          "expected_move_pct": 6.63,
          "upper": 144.32,
          "lower": 126.38,
          "atm_iv": 32.9
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 80,
          "atm_strike": 135.0,
          "straddle": 18.45,
          "expected_move": 15.68,
          "expected_move_pct": 11.59,
          "upper": 151.03,
          "lower": 119.67,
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
            "net_gex": 10618025,
            "call_oi": 19877,
            "put_oi": 314
          },
          {
            "strike": 138.0,
            "net_gex": 7639469,
            "call_oi": 6519,
            "put_oi": 927
          },
          {
            "strike": 145.0,
            "net_gex": 4697426,
            "call_oi": 12561,
            "put_oi": 1863
          },
          {
            "strike": 142.0,
            "net_gex": 3816822,
            "call_oi": 6167,
            "put_oi": 486
          },
          {
            "strike": 150.0,
            "net_gex": 3780291,
            "call_oi": 16723,
            "put_oi": 1712
          },
          {
            "strike": 125.0,
            "net_gex": -3297743,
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
          "dte": 10
        }
      ]
    },
    "SLV": {
      "price": 38.01,
      "price_change": -0.58,
      "price_change_pct": -1.51,
      "iv30": 42.2,
      "iv30_change": 1.13,
      "as_of": "2026-12-29 01:04:47",
      "contracts": 4712,
      "total_call_oi": 4013607,
      "total_put_oi": 1362216,
      "total_call_vol": 111541,
      "total_put_vol": 51488,
      "put_call_oi_ratio": 0.34,
      "put_call_vol_ratio": 0.46,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2027-01-04",
          "dte": 6,
          "atm_strike": 38.0,
          "straddle": 1.51,
          "expected_move": 1.28,
          "expected_move_pct": 3.38,
          "upper": 39.29,
          "lower": 36.73,
          "atm_iv": 35.8
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-29",
          "dte": 31,
          "atm_strike": 38.0,
          "straddle": 3.81,
          "expected_move": 3.23,
          "expected_move_pct": 8.51,
          "upper": 41.24,
          "lower": 34.78,
          "atm_iv": 42.5
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-03-19",
          "dte": 80,
          "atm_strike": 38.0,
          "straddle": 6.08,
          "expected_move": 5.17,
          "expected_move_pct": 13.6,
          "upper": 43.18,
          "lower": 32.84,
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
          "oi": 38062,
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
            "oi": 81418
          },
          {
            "strike": 40.0,
            "oi": 73174
          },
          {
            "strike": 55.0,
            "oi": 72143
          }
        ],
        "top_put_oi": [
          {
            "strike": 30.0,
            "oi": 38062
          },
          {
            "strike": 45.0,
            "oi": 37513
          },
          {
            "strike": 40.0,
            "oi": 36344
          },
          {
            "strike": 35.0,
            "oi": 34515
          },
          {
            "strike": 50.0,
            "oi": 28232
          }
        ],
        "gamma_walls": [
          {
            "strike": 40.0,
            "net_gex": 5138312,
            "call_oi": 73174,
            "put_oi": 36344
          },
          {
            "strike": 43.5,
            "net_gex": 3856340,
            "call_oi": 63178,
            "put_oi": 2050
          },
          {
            "strike": 36.5,
            "net_gex": -3794779,
            "call_oi": 542,
            "put_oi": 25594
          },
          {
            "strike": 43.0,
            "net_gex": 2066166,
            "call_oi": 40652,
            "put_oi": 2974
          },
          {
            "strike": 39.0,
            "net_gex": 1711963,
            "call_oi": 14925,
            "put_oi": 9228
          },
          {
            "strike": 36.0,
            "net_gex": -1631561,
            "call_oi": 3193,
            "put_oi": 14063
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
