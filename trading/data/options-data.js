window.OPTIONS_DATA = {
  "generated": "2026-12-09T00:13:54Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 721.6314,
      "price_change": 3.22,
      "price_change_pct": 0.45,
      "iv30": 17.68,
      "iv30_change": 0.0,
      "as_of": "2026-12-09 00:13:03",
      "contracts": 13846,
      "total_call_oi": 6461679,
      "total_put_oi": 10021225,
      "total_call_vol": 1450438,
      "total_put_vol": 1729706,
      "put_call_oi_ratio": 1.55,
      "put_call_vol_ratio": 1.19,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-14",
          "dte": 5,
          "atm_strike": 722.0,
          "straddle": 14.82,
          "expected_move": 12.59,
          "expected_move_pct": 1.75,
          "upper": 734.22,
          "lower": 709.04,
          "atm_iv": 19.9
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 30,
          "atm_strike": 722.0,
          "straddle": 30.39,
          "expected_move": 25.84,
          "expected_move_pct": 3.58,
          "upper": 747.47,
          "lower": 695.8,
          "atm_iv": 17.9
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 72,
          "atm_strike": 720.0,
          "straddle": 47.75,
          "expected_move": 40.59,
          "expected_move_pct": 5.62,
          "upper": 762.22,
          "lower": 681.04,
          "atm_iv": 18.2
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 775.0,
          "oi": 202400,
          "vol": 11015
        },
        "put_wall": {
          "strike": 700.0,
          "oi": 213783,
          "vol": 108193
        },
        "max_pain": 730.0,
        "top_call_oi": [
          {
            "strike": 775.0,
            "oi": 202400
          },
          {
            "strike": 750.0,
            "oi": 170388
          },
          {
            "strike": 800.0,
            "oi": 124747
          },
          {
            "strike": 760.0,
            "oi": 103570
          },
          {
            "strike": 770.0,
            "oi": 102099
          }
        ],
        "top_put_oi": [
          {
            "strike": 700.0,
            "oi": 213783
          },
          {
            "strike": 705.0,
            "oi": 165581
          },
          {
            "strike": 715.0,
            "oi": 157382
          },
          {
            "strike": 660.0,
            "oi": 157000
          },
          {
            "strike": 650.0,
            "oi": 156802
          }
        ],
        "gamma_walls": [
          {
            "strike": 715.0,
            "net_gex": -1631181361,
            "call_oi": 14699,
            "put_oi": 157382
          },
          {
            "strike": 700.0,
            "net_gex": -843341574,
            "call_oi": 26099,
            "put_oi": 213783
          },
          {
            "strike": 730.0,
            "net_gex": -819789685,
            "call_oi": 54491,
            "put_oi": 139013
          },
          {
            "strike": 705.0,
            "net_gex": -732841046,
            "call_oi": 16914,
            "put_oi": 165581
          },
          {
            "strike": 710.0,
            "net_gex": -687713418,
            "call_oi": 18999,
            "put_oi": 125577
          },
          {
            "strike": 720.0,
            "net_gex": -580239187,
            "call_oi": 37785,
            "put_oi": 102170
          }
        ]
      },
      "flagged_count": 15,
      "flagged_call_premium": 84873206,
      "flagged_put_premium": 21955890,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 555.0,
          "volume": 1001,
          "open_interest": 196,
          "ratio": 5.1,
          "price": 169.73,
          "premium": 16989973,
          "iv": 0.4546,
          "dte": 37
        },
        {
          "expiry": "2026-12-18",
          "type": "put",
          "strike": 717.0,
          "volume": 15770,
          "open_interest": 2676,
          "ratio": 5.9,
          "price": 7.59,
          "premium": 11969430,
          "iv": 0.2123,
          "dte": 9
        },
        {
          "expiry": "2026-12-21",
          "type": "call",
          "strike": 605.0,
          "volume": 915,
          "open_interest": 0,
          "ratio": null,
          "price": 116.33,
          "premium": 10644195,
          "iv": 0.4315,
          "dte": 12
        },
        {
          "expiry": "2026-12-21",
          "type": "call",
          "strike": 600.0,
          "volume": 721,
          "open_interest": 0,
          "ratio": null,
          "price": 121.75,
          "premium": 8778175,
          "iv": 0.499,
          "dte": 12
        },
        {
          "expiry": "2026-12-21",
          "type": "call",
          "strike": 610.0,
          "volume": 717,
          "open_interest": 0,
          "ratio": null,
          "price": 111.45,
          "premium": 7990965,
          "iv": 0.4188,
          "dte": 12
        },
        {
          "expiry": "2026-12-21",
          "type": "call",
          "strike": 615.0,
          "volume": 613,
          "open_interest": 0,
          "ratio": null,
          "price": 108.21,
          "premium": 6633273,
          "iv": 0.4088,
          "dte": 12
        },
        {
          "expiry": "2026-12-21",
          "type": "call",
          "strike": 625.0,
          "volume": 608,
          "open_interest": 0,
          "ratio": null,
          "price": 100.21,
          "premium": 6092768,
          "iv": 0.3801,
          "dte": 12
        },
        {
          "expiry": "2028-03-17",
          "type": "put",
          "strike": 770.0,
          "volume": 828,
          "open_interest": 3,
          "ratio": 276.0,
          "price": 69.9,
          "premium": 5787720,
          "iv": 0.1793,
          "dte": 464
        },
        {
          "expiry": "2026-12-21",
          "type": "call",
          "strike": 645.0,
          "volume": 710,
          "open_interest": 0,
          "ratio": null,
          "price": 76.79,
          "premium": 5452090,
          "iv": 0.3741,
          "dte": 12
        },
        {
          "expiry": "2026-12-22",
          "type": "call",
          "strike": 665.0,
          "volume": 830,
          "open_interest": 0,
          "ratio": null,
          "price": 60.47,
          "premium": 5019010,
          "iv": 0.3142,
          "dte": 13
        }
      ]
    },
    "QQQ": {
      "price": 646.29,
      "price_change": 5.57,
      "price_change_pct": 0.86,
      "iv30": 26.92,
      "iv30_change": 0.0,
      "as_of": "2026-12-09 00:13:03",
      "contracts": 12754,
      "total_call_oi": 6877014,
      "total_put_oi": 7707680,
      "total_call_vol": 837059,
      "total_put_vol": 1229398,
      "put_call_oi_ratio": 1.12,
      "put_call_vol_ratio": 1.47,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-14",
          "dte": 5,
          "atm_strike": 646.0,
          "straddle": 20.7,
          "expected_move": 17.59,
          "expected_move_pct": 2.72,
          "upper": 663.88,
          "lower": 628.69,
          "atm_iv": 30.9
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 30,
          "atm_strike": 646.0,
          "straddle": 41.52,
          "expected_move": 35.29,
          "expected_move_pct": 5.46,
          "upper": 681.58,
          "lower": 611.0,
          "atm_iv": 27.4
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 72,
          "atm_strike": 645.0,
          "straddle": 62.11,
          "expected_move": 52.79,
          "expected_move_pct": 8.17,
          "upper": 699.08,
          "lower": 593.5,
          "atm_iv": 26.7
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 715.0,
          "oi": 213960,
          "vol": 16869
        },
        "put_wall": {
          "strike": 600.0,
          "oi": 180318,
          "vol": 30194
        },
        "max_pain": 670.0,
        "top_call_oi": [
          {
            "strike": 715.0,
            "oi": 213960
          },
          {
            "strike": 700.0,
            "oi": 211183
          },
          {
            "strike": 680.0,
            "oi": 193511
          },
          {
            "strike": 720.0,
            "oi": 139167
          },
          {
            "strike": 800.0,
            "oi": 135214
          }
        ],
        "top_put_oi": [
          {
            "strike": 600.0,
            "oi": 180318
          },
          {
            "strike": 650.0,
            "oi": 169443
          },
          {
            "strike": 550.0,
            "oi": 169055
          },
          {
            "strike": 620.0,
            "oi": 164828
          },
          {
            "strike": 630.0,
            "oi": 139263
          }
        ],
        "gamma_walls": [
          {
            "strike": 635.0,
            "net_gex": -459719185,
            "call_oi": 10732,
            "put_oi": 123576
          },
          {
            "strike": 650.0,
            "net_gex": -437270603,
            "call_oi": 59953,
            "put_oi": 169443
          },
          {
            "strike": 620.0,
            "net_gex": -427305212,
            "call_oi": 15525,
            "put_oi": 164828
          },
          {
            "strike": 640.0,
            "net_gex": -419594515,
            "call_oi": 24147,
            "put_oi": 119545
          },
          {
            "strike": 630.0,
            "net_gex": -412144081,
            "call_oi": 19399,
            "put_oi": 139263
          },
          {
            "strike": 625.0,
            "net_gex": -315476905,
            "call_oi": 8729,
            "put_oi": 113120
          }
        ]
      },
      "flagged_count": 22,
      "flagged_call_premium": 4466976,
      "flagged_put_premium": 299629728,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-03-19",
          "type": "put",
          "strike": 780.0,
          "volume": 2294,
          "open_interest": 2,
          "ratio": 1147.0,
          "price": 131.25,
          "premium": 30108750,
          "iv": 0.2136,
          "dte": 100
        },
        {
          "expiry": "2027-03-19",
          "type": "put",
          "strike": 830.0,
          "volume": 1568,
          "open_interest": 0,
          "ratio": null,
          "price": 179.78,
          "premium": 28189504,
          "iv": 0.0,
          "dte": 100
        },
        {
          "expiry": "2027-03-19",
          "type": "put",
          "strike": 775.0,
          "volume": 2062,
          "open_interest": 117,
          "ratio": 17.6,
          "price": 124.95,
          "premium": 25764690,
          "iv": 0.0,
          "dte": 100
        },
        {
          "expiry": "2027-03-19",
          "type": "put",
          "strike": 870.0,
          "volume": 1168,
          "open_interest": 0,
          "ratio": null,
          "price": 219.52,
          "premium": 25639936,
          "iv": 0.0,
          "dte": 100
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 570.0,
          "volume": 46434,
          "open_interest": 11687,
          "ratio": 4.0,
          "price": 4.58,
          "premium": 21266772,
          "iv": 0.3642,
          "dte": 37
        },
        {
          "expiry": "2027-03-31",
          "type": "put",
          "strike": 590.0,
          "volume": 12380,
          "open_interest": 2994,
          "ratio": 4.1,
          "price": 16.5,
          "premium": 20427000,
          "iv": 0.3019,
          "dte": 112
        },
        {
          "expiry": "2027-03-19",
          "type": "put",
          "strike": 825.0,
          "volume": 1102,
          "open_interest": 1,
          "ratio": 1102.0,
          "price": 176.02,
          "premium": 19397404,
          "iv": 0.0,
          "dte": 100
        },
        {
          "expiry": "2027-03-19",
          "type": "put",
          "strike": 820.0,
          "volume": 1130,
          "open_interest": 0,
          "ratio": null,
          "price": 171.13,
          "premium": 19337690,
          "iv": 0.0,
          "dte": 100
        },
        {
          "expiry": "2027-03-31",
          "type": "put",
          "strike": 585.0,
          "volume": 12308,
          "open_interest": 2655,
          "ratio": 4.6,
          "price": 15.47,
          "premium": 19040476,
          "iv": 0.3054,
          "dte": 112
        },
        {
          "expiry": "2027-03-19",
          "type": "put",
          "strike": 810.0,
          "volume": 938,
          "open_interest": 0,
          "ratio": null,
          "price": 161.16,
          "premium": 15116808,
          "iv": 0.0,
          "dte": 100
        }
      ]
    },
    "IWM": {
      "price": 269.75,
      "price_change": -0.95,
      "price_change_pct": -0.35,
      "iv30": 20.7,
      "iv30_change": 0.0,
      "as_of": "2026-12-09 00:12:54",
      "contracts": 5184,
      "total_call_oi": 3145627,
      "total_put_oi": 7254704,
      "total_call_vol": 270305,
      "total_put_vol": 514622,
      "put_call_oi_ratio": 2.31,
      "put_call_vol_ratio": 1.9,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-14",
          "dte": 5,
          "atm_strike": 270.0,
          "straddle": 6.46,
          "expected_move": 5.49,
          "expected_move_pct": 2.04,
          "upper": 275.24,
          "lower": 264.26,
          "atm_iv": 23.3
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 30,
          "atm_strike": 270.0,
          "straddle": 13.13,
          "expected_move": 11.16,
          "expected_move_pct": 4.14,
          "upper": 280.91,
          "lower": 258.59,
          "atm_iv": 20.8
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 72,
          "atm_strike": 270.0,
          "straddle": 20.24,
          "expected_move": 17.21,
          "expected_move_pct": 6.38,
          "upper": 286.96,
          "lower": 252.54,
          "atm_iv": 20.9
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 300.0,
          "oi": 133332,
          "vol": 2344
        },
        "put_wall": {
          "strike": 260.0,
          "oi": 234182,
          "vol": 32376
        },
        "max_pain": 275.0,
        "top_call_oi": [
          {
            "strike": 300.0,
            "oi": 133332
          },
          {
            "strike": 290.0,
            "oi": 128558
          },
          {
            "strike": 295.0,
            "oi": 110877
          },
          {
            "strike": 285.0,
            "oi": 98983
          },
          {
            "strike": 280.0,
            "oi": 95071
          }
        ],
        "top_put_oi": [
          {
            "strike": 260.0,
            "oi": 234182
          },
          {
            "strike": 250.0,
            "oi": 220211
          },
          {
            "strike": 270.0,
            "oi": 208390
          },
          {
            "strike": 240.0,
            "oi": 207550
          },
          {
            "strike": 255.0,
            "oi": 175028
          }
        ],
        "gamma_walls": [
          {
            "strike": 270.0,
            "net_gex": -426518512,
            "call_oi": 43629,
            "put_oi": 208390
          },
          {
            "strike": 260.0,
            "net_gex": -318316318,
            "call_oi": 30784,
            "put_oi": 234182
          },
          {
            "strike": 265.0,
            "net_gex": -227603949,
            "call_oi": 39583,
            "put_oi": 155362
          },
          {
            "strike": 255.0,
            "net_gex": -178902809,
            "call_oi": 7587,
            "put_oi": 175028
          },
          {
            "strike": 269.0,
            "net_gex": -169926359,
            "call_oi": 3452,
            "put_oi": 50609
          },
          {
            "strike": 275.0,
            "net_gex": -154197244,
            "call_oi": 75670,
            "put_oi": 141422
          }
        ]
      },
      "flagged_count": 7,
      "flagged_call_premium": 126417263,
      "flagged_put_premium": 551994,
      "ok": true,
      "slug": "russell",
      "name": "Russell 2000 ETF",
      "min_premium": 500000,
      "flagged": [
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 215.0,
          "volume": 6091,
          "open_interest": 255,
          "ratio": 23.9,
          "price": 55.68,
          "premium": 33914688,
          "iv": 0.0,
          "dte": 30
        },
        {
          "expiry": "2026-12-18",
          "type": "call",
          "strike": 199.0,
          "volume": 4040,
          "open_interest": 0,
          "ratio": null,
          "price": 70.34,
          "premium": 28417360,
          "iv": 0.0,
          "dte": 9
        },
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 220.0,
          "volume": 4252,
          "open_interest": 484,
          "ratio": 8.8,
          "price": 50.46,
          "premium": 21455592,
          "iv": 0.0,
          "dte": 30
        },
        {
          "expiry": "2026-12-18",
          "type": "call",
          "strike": 198.0,
          "volume": 2824,
          "open_interest": 0,
          "ratio": null,
          "price": 72.63,
          "premium": 20510712,
          "iv": 0.0,
          "dte": 9
        },
        {
          "expiry": "2026-12-18",
          "type": "call",
          "strike": 205.0,
          "volume": 2675,
          "open_interest": 871,
          "ratio": 3.1,
          "price": 64.36,
          "premium": 17216300,
          "iv": 0.0,
          "dte": 9
        },
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 210.0,
          "volume": 823,
          "open_interest": 5,
          "ratio": 164.6,
          "price": 59.57,
          "premium": 4902611,
          "iv": 0.0,
          "dte": 30
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 269.0,
          "volume": 934,
          "open_interest": 82,
          "ratio": 11.4,
          "price": 5.91,
          "premium": 551994,
          "iv": 0.2106,
          "dte": 30
        }
      ]
    },
    "GLD": {
      "price": 343.8,
      "price_change": -1.77,
      "price_change_pct": -0.51,
      "iv30": 26.59,
      "iv30_change": 0.0,
      "as_of": "2026-12-09 00:12:53",
      "contracts": 8222,
      "total_call_oi": 3547138,
      "total_put_oi": 1490794,
      "total_call_vol": 92168,
      "total_put_vol": 46414,
      "put_call_oi_ratio": 0.42,
      "put_call_vol_ratio": 0.5,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-14",
          "dte": 5,
          "atm_strike": 344.0,
          "straddle": 10.4,
          "expected_move": 8.84,
          "expected_move_pct": 2.57,
          "upper": 352.64,
          "lower": 334.96,
          "atm_iv": 29.5
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 30,
          "atm_strike": 344.0,
          "straddle": 21.43,
          "expected_move": 18.21,
          "expected_move_pct": 5.3,
          "upper": 362.01,
          "lower": 325.59,
          "atm_iv": 26.6
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 72,
          "atm_strike": 345.0,
          "straddle": 32.12,
          "expected_move": 27.31,
          "expected_move_pct": 7.94,
          "upper": 371.11,
          "lower": 316.49,
          "atm_iv": 26.0
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 450.0,
          "oi": 155017,
          "vol": 269
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 84693,
          "vol": 3806
        },
        "max_pain": 350.0,
        "top_call_oi": [
          {
            "strike": 450.0,
            "oi": 155017
          },
          {
            "strike": 490.0,
            "oi": 139068
          },
          {
            "strike": 485.0,
            "oi": 115560
          },
          {
            "strike": 495.0,
            "oi": 83691
          },
          {
            "strike": 400.0,
            "oi": 78862
          }
        ],
        "top_put_oi": [
          {
            "strike": 330.0,
            "oi": 84693
          },
          {
            "strike": 335.0,
            "oi": 78120
          },
          {
            "strike": 350.0,
            "oi": 62918
          },
          {
            "strike": 355.0,
            "oi": 40680
          },
          {
            "strike": 280.0,
            "oi": 39513
          }
        ],
        "gamma_walls": [
          {
            "strike": 335.0,
            "net_gex": -105657314,
            "call_oi": 6681,
            "put_oi": 78120
          },
          {
            "strike": 330.0,
            "net_gex": -104278753,
            "call_oi": 8883,
            "put_oi": 84693
          },
          {
            "strike": 355.0,
            "net_gex": -38626257,
            "call_oi": 14537,
            "put_oi": 40680
          },
          {
            "strike": 353.0,
            "net_gex": 36612369,
            "call_oi": 20062,
            "put_oi": 989
          },
          {
            "strike": 320.0,
            "net_gex": -31909135,
            "call_oi": 6430,
            "put_oi": 38687
          },
          {
            "strike": 370.0,
            "net_gex": 30658040,
            "call_oi": 48049,
            "put_oi": 20158
          }
        ]
      },
      "flagged_count": 4,
      "flagged_call_premium": 2916741,
      "flagged_put_premium": 18121174,
      "ok": true,
      "slug": "xauusd",
      "name": "Gold ETF",
      "min_premium": 250000,
      "flagged": [
        {
          "expiry": "2026-12-18",
          "type": "put",
          "strike": 430.0,
          "volume": 2050,
          "open_interest": 500,
          "ratio": 4.1,
          "price": 85.75,
          "premium": 17578750,
          "iv": 0.0,
          "dte": 9
        },
        {
          "expiry": "2027-09-17",
          "type": "call",
          "strike": 380.0,
          "volume": 1003,
          "open_interest": 312,
          "ratio": 3.2,
          "price": 21.96,
          "premium": 2202588,
          "iv": 0.2519,
          "dte": 282
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 357.0,
          "volume": 969,
          "open_interest": 275,
          "ratio": 3.5,
          "price": 7.37,
          "premium": 714153,
          "iv": 0.2648,
          "dte": 37
        },
        {
          "expiry": "2026-12-24",
          "type": "put",
          "strike": 330.0,
          "volume": 1864,
          "open_interest": 621,
          "ratio": 3.0,
          "price": 2.91,
          "premium": 542424,
          "iv": 0.3029,
          "dte": 15
        }
      ]
    },
    "USO": {
      "price": 137.17,
      "price_change": 1.7,
      "price_change_pct": 1.25,
      "iv30": 35.05,
      "iv30_change": -1.32,
      "as_of": "2026-12-09 00:13:05",
      "contracts": 5652,
      "total_call_oi": 630629,
      "total_put_oi": 757069,
      "total_call_vol": 52508,
      "total_put_vol": 16027,
      "put_call_oi_ratio": 1.2,
      "put_call_vol_ratio": 0.31,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-16",
          "dte": 7,
          "atm_strike": 137.0,
          "straddle": 5.72,
          "expected_move": 4.86,
          "expected_move_pct": 3.54,
          "upper": 142.03,
          "lower": 132.31,
          "atm_iv": 35.2
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 30,
          "atm_strike": 137.0,
          "straddle": 11.25,
          "expected_move": 9.56,
          "expected_move_pct": 6.97,
          "upper": 146.73,
          "lower": 127.61,
          "atm_iv": 35.3
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 72,
          "atm_strike": 135.0,
          "straddle": 18.1,
          "expected_move": 15.39,
          "expected_move_pct": 11.22,
          "upper": 152.55,
          "lower": 121.78,
          "atm_iv": 37.1
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 145.0,
          "oi": 23419,
          "vol": 2151
        },
        "put_wall": {
          "strike": 100.0,
          "oi": 25613,
          "vol": 191
        },
        "max_pain": 135.0,
        "top_call_oi": [
          {
            "strike": 145.0,
            "oi": 23419
          },
          {
            "strike": 170.0,
            "oi": 20887
          },
          {
            "strike": 152.0,
            "oi": 20666
          },
          {
            "strike": 200.0,
            "oi": 19037
          },
          {
            "strike": 155.0,
            "oi": 17560
          }
        ],
        "top_put_oi": [
          {
            "strike": 100.0,
            "oi": 25613
          },
          {
            "strike": 80.0,
            "oi": 24029
          },
          {
            "strike": 130.0,
            "oi": 23232
          },
          {
            "strike": 120.0,
            "oi": 16252
          },
          {
            "strike": 125.0,
            "oi": 13243
          }
        ],
        "gamma_walls": [
          {
            "strike": 145.0,
            "net_gex": 10650459,
            "call_oi": 23419,
            "put_oi": 3130
          },
          {
            "strike": 130.0,
            "net_gex": -9902457,
            "call_oi": 2635,
            "put_oi": 23232
          },
          {
            "strike": 140.0,
            "net_gex": 7746699,
            "call_oi": 12673,
            "put_oi": 7888
          },
          {
            "strike": 135.0,
            "net_gex": -5423846,
            "call_oi": 3889,
            "put_oi": 8649
          },
          {
            "strike": 152.0,
            "net_gex": 5405117,
            "call_oi": 20666,
            "put_oi": 556
          },
          {
            "strike": 148.0,
            "net_gex": 3398379,
            "call_oi": 11440,
            "put_oi": 824
          }
        ]
      },
      "flagged_count": 2,
      "flagged_call_premium": 1397760,
      "flagged_put_premium": 1130115,
      "ok": true,
      "slug": "oil",
      "name": "WTI Crude Oil ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 144.0,
          "volume": 3840,
          "open_interest": 296,
          "ratio": 13.0,
          "price": 3.64,
          "premium": 1397760,
          "iv": 0.3541,
          "dte": 37
        },
        {
          "expiry": "2028-01-21",
          "type": "put",
          "strike": 129.0,
          "volume": 687,
          "open_interest": 214,
          "ratio": 3.2,
          "price": 16.45,
          "premium": 1130115,
          "iv": 0.398,
          "dte": 408
        }
      ]
    },
    "SLV": {
      "price": 40.44,
      "price_change": -0.17,
      "price_change_pct": -0.42,
      "iv30": 49.12,
      "iv30_change": -0.18,
      "as_of": "2026-12-09 00:13:00",
      "contracts": 4936,
      "total_call_oi": 4271049,
      "total_put_oi": 1586970,
      "total_call_vol": 139361,
      "total_put_vol": 39148,
      "put_call_oi_ratio": 0.37,
      "put_call_vol_ratio": 0.28,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-14",
          "dte": 5,
          "atm_strike": 40.5,
          "straddle": 2.32,
          "expected_move": 1.97,
          "expected_move_pct": 4.88,
          "upper": 42.41,
          "lower": 38.47,
          "atm_iv": 55.7
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 30,
          "atm_strike": 40.5,
          "straddle": 4.65,
          "expected_move": 3.96,
          "expected_move_pct": 9.78,
          "upper": 44.4,
          "lower": 36.48,
          "atm_iv": 49.3
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 72,
          "atm_strike": 40.0,
          "straddle": 6.92,
          "expected_move": 5.89,
          "expected_move_pct": 14.56,
          "upper": 46.33,
          "lower": 34.55,
          "atm_iv": 48.0
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 60.0,
          "oi": 122373,
          "vol": 423
        },
        "put_wall": {
          "strike": 35.0,
          "oi": 70278,
          "vol": 1814
        },
        "max_pain": 43.5,
        "top_call_oi": [
          {
            "strike": 60.0,
            "oi": 122373
          },
          {
            "strike": 100.0,
            "oi": 110577
          },
          {
            "strike": 210.0,
            "oi": 106271
          },
          {
            "strike": 55.0,
            "oi": 98333
          },
          {
            "strike": 50.0,
            "oi": 94225
          }
        ],
        "top_put_oi": [
          {
            "strike": 35.0,
            "oi": 70278
          },
          {
            "strike": 50.0,
            "oi": 57656
          },
          {
            "strike": 45.0,
            "oi": 54789
          },
          {
            "strike": 30.0,
            "oi": 50912
          },
          {
            "strike": 40.0,
            "oi": 44374
          }
        ],
        "gamma_walls": [
          {
            "strike": 43.0,
            "net_gex": 3004799,
            "call_oi": 43650,
            "put_oi": 15873
          },
          {
            "strike": 41.0,
            "net_gex": 2351017,
            "call_oi": 22590,
            "put_oi": 11889
          },
          {
            "strike": 35.0,
            "net_gex": -2282302,
            "call_oi": 25580,
            "put_oi": 70278
          },
          {
            "strike": 42.0,
            "net_gex": 2201905,
            "call_oi": 29630,
            "put_oi": 20322
          },
          {
            "strike": 44.0,
            "net_gex": 2129372,
            "call_oi": 26995,
            "put_oi": 6796
          },
          {
            "strike": 36.5,
            "net_gex": -2107487,
            "call_oi": 523,
            "put_oi": 28956
          }
        ]
      },
      "flagged_count": 3,
      "flagged_call_premium": 2425021,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "xagusd",
      "name": "Silver ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 43.5,
          "volume": 12266,
          "open_interest": 1940,
          "ratio": 6.3,
          "price": 1.56,
          "premium": 1913496,
          "iv": 0.4887,
          "dte": 37
        },
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 47.0,
          "volume": 5228,
          "open_interest": 133,
          "ratio": 39.3,
          "price": 0.59,
          "premium": 308452,
          "iv": 0.5052,
          "dte": 30
        },
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 49.0,
          "volume": 5207,
          "open_interest": 17,
          "ratio": 306.3,
          "price": 0.39,
          "premium": 203073,
          "iv": 0.5216,
          "dte": 30
        }
      ]
    }
  }
};
