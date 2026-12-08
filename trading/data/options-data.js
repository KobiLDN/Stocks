window.OPTIONS_DATA = {
  "generated": "2026-12-08T20:05:46Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 724.4199,
      "price_change": 3.28,
      "price_change_pct": 0.45,
      "iv30": 17.65,
      "iv30_change": -1.13,
      "as_of": "2026-12-08 20:04:39",
      "contracts": 13846,
      "total_call_oi": 6637238,
      "total_put_oi": 10221779,
      "total_call_vol": 4919990,
      "total_put_vol": 5968917,
      "put_call_oi_ratio": 1.54,
      "put_call_vol_ratio": 1.21,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-14",
          "dte": 6,
          "atm_strike": 724.0,
          "straddle": 14.76,
          "expected_move": 12.54,
          "expected_move_pct": 1.73,
          "upper": 736.96,
          "lower": 711.88,
          "atm_iv": 19.7
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 31,
          "atm_strike": 724.0,
          "straddle": 30.11,
          "expected_move": 25.59,
          "expected_move_pct": 3.53,
          "upper": 750.01,
          "lower": 698.83,
          "atm_iv": 17.7
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 73,
          "atm_strike": 725.0,
          "straddle": 46.39,
          "expected_move": 39.43,
          "expected_move_pct": 5.44,
          "upper": 763.85,
          "lower": 684.99,
          "atm_iv": 17.7
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 775.0,
          "oi": 202897,
          "vol": 8857
        },
        "put_wall": {
          "strike": 700.0,
          "oi": 226041,
          "vol": 104952
        },
        "max_pain": 730.0,
        "top_call_oi": [
          {
            "strike": 775.0,
            "oi": 202897
          },
          {
            "strike": 750.0,
            "oi": 173433
          },
          {
            "strike": 800.0,
            "oi": 125670
          },
          {
            "strike": 760.0,
            "oi": 106005
          },
          {
            "strike": 770.0,
            "oi": 102703
          }
        ],
        "top_put_oi": [
          {
            "strike": 700.0,
            "oi": 226041
          },
          {
            "strike": 705.0,
            "oi": 169980
          },
          {
            "strike": 715.0,
            "oi": 166825
          },
          {
            "strike": 650.0,
            "oi": 158314
          },
          {
            "strike": 660.0,
            "oi": 157614
          }
        ],
        "gamma_walls": [
          {
            "strike": 715.0,
            "net_gex": -1570817261,
            "call_oi": 15041,
            "put_oi": 166825
          },
          {
            "strike": 700.0,
            "net_gex": -836656195,
            "call_oi": 26460,
            "put_oi": 226041
          },
          {
            "strike": 730.0,
            "net_gex": -785856350,
            "call_oi": 62377,
            "put_oi": 140858
          },
          {
            "strike": 705.0,
            "net_gex": -742576611,
            "call_oi": 17080,
            "put_oi": 169980
          },
          {
            "strike": 720.0,
            "net_gex": -696565579,
            "call_oi": 41716,
            "put_oi": 112324
          },
          {
            "strike": 710.0,
            "net_gex": -685215284,
            "call_oi": 19372,
            "put_oi": 133675
          }
        ]
      },
      "flagged_count": 15,
      "flagged_call_premium": 87775686,
      "flagged_put_premium": 9986460,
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
          "iv": 0.4151,
          "dte": 38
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
          "iv": 0.3796,
          "dte": 13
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
          "iv": 0.3817,
          "dte": 13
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
          "iv": 0.3884,
          "dte": 13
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
          "iv": 0.3744,
          "dte": 13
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
          "iv": 0.358,
          "dte": 13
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
          "iv": 0.1788,
          "dte": 465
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
          "iv": 0.3286,
          "dte": 13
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
          "iv": 0.2815,
          "dte": 14
        },
        {
          "expiry": "2026-12-22",
          "type": "call",
          "strike": 655.0,
          "volume": 704,
          "open_interest": 0,
          "ratio": null,
          "price": 67.61,
          "premium": 4759744,
          "iv": 0.2583,
          "dte": 14
        }
      ]
    },
    "QQQ": {
      "price": 649.405,
      "price_change": 5.25,
      "price_change_pct": 0.81,
      "iv30": 27.05,
      "iv30_change": -1.69,
      "as_of": "2026-12-08 20:04:39",
      "contracts": 12754,
      "total_call_oi": 6994054,
      "total_put_oi": 7887424,
      "total_call_vol": 3481653,
      "total_put_vol": 3752977,
      "put_call_oi_ratio": 1.13,
      "put_call_vol_ratio": 1.08,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-14",
          "dte": 6,
          "atm_strike": 649.0,
          "straddle": 20.66,
          "expected_move": 17.56,
          "expected_move_pct": 2.7,
          "upper": 666.96,
          "lower": 631.85,
          "atm_iv": 30.9
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 31,
          "atm_strike": 649.0,
          "straddle": 41.26,
          "expected_move": 35.07,
          "expected_move_pct": 5.4,
          "upper": 684.48,
          "lower": 614.33,
          "atm_iv": 27.2
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 73,
          "atm_strike": 650.0,
          "straddle": 61.2,
          "expected_move": 52.02,
          "expected_move_pct": 8.01,
          "upper": 701.43,
          "lower": 597.38,
          "atm_iv": 26.3
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 715.0,
          "oi": 214383,
          "vol": 4371
        },
        "put_wall": {
          "strike": 600.0,
          "oi": 182273,
          "vol": 26316
        },
        "max_pain": 665.0,
        "top_call_oi": [
          {
            "strike": 715.0,
            "oi": 214383
          },
          {
            "strike": 700.0,
            "oi": 212745
          },
          {
            "strike": 680.0,
            "oi": 194923
          },
          {
            "strike": 720.0,
            "oi": 139285
          },
          {
            "strike": 800.0,
            "oi": 135214
          }
        ],
        "top_put_oi": [
          {
            "strike": 600.0,
            "oi": 182273
          },
          {
            "strike": 650.0,
            "oi": 172579
          },
          {
            "strike": 550.0,
            "oi": 170423
          },
          {
            "strike": 620.0,
            "oi": 166860
          },
          {
            "strike": 630.0,
            "oi": 142393
          }
        ],
        "gamma_walls": [
          {
            "strike": 635.0,
            "net_gex": -456311956,
            "call_oi": 10977,
            "put_oi": 127193
          },
          {
            "strike": 620.0,
            "net_gex": -428781965,
            "call_oi": 15668,
            "put_oi": 166860
          },
          {
            "strike": 640.0,
            "net_gex": -422274298,
            "call_oi": 24864,
            "put_oi": 122505
          },
          {
            "strike": 630.0,
            "net_gex": -409304510,
            "call_oi": 19644,
            "put_oi": 142393
          },
          {
            "strike": 650.0,
            "net_gex": -398464443,
            "call_oi": 63633,
            "put_oi": 172579
          },
          {
            "strike": 651.0,
            "net_gex": 386772572,
            "call_oi": 12011,
            "put_oi": 2842
          }
        ]
      },
      "flagged_count": 20,
      "flagged_call_premium": 4466976,
      "flagged_put_premium": 285741509,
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
          "iv": 0.2346,
          "dte": 101
        },
        {
          "expiry": "2027-03-19",
          "type": "put",
          "strike": 830.0,
          "volume": 1491,
          "open_interest": 0,
          "ratio": null,
          "price": 181.58,
          "premium": 27073578,
          "iv": 0.3044,
          "dte": 101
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
          "iv": 0.3443,
          "dte": 101
        },
        {
          "expiry": "2027-03-19",
          "type": "put",
          "strike": 775.0,
          "volume": 1982,
          "open_interest": 117,
          "ratio": 16.9,
          "price": 127.04,
          "premium": 25179328,
          "iv": 0.2386,
          "dte": 101
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 570.0,
          "volume": 46376,
          "open_interest": 11687,
          "ratio": 4.0,
          "price": 4.76,
          "premium": 22074976,
          "iv": 0.3672,
          "dte": 38
        },
        {
          "expiry": "2027-03-31",
          "type": "put",
          "strike": 590.0,
          "volume": 11763,
          "open_interest": 2994,
          "ratio": 3.9,
          "price": 16.51,
          "premium": 19420713,
          "iv": 0.3027,
          "dte": 113
        },
        {
          "expiry": "2027-03-19",
          "type": "put",
          "strike": 825.0,
          "volume": 1100,
          "open_interest": 1,
          "ratio": 1100.0,
          "price": 176.28,
          "premium": 19390800,
          "iv": 0.29,
          "dte": 101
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
          "iv": 0.2839,
          "dte": 101
        },
        {
          "expiry": "2027-03-31",
          "type": "put",
          "strike": 585.0,
          "volume": 11699,
          "open_interest": 2655,
          "ratio": 4.4,
          "price": 15.48,
          "premium": 18110052,
          "iv": 0.3052,
          "dte": 113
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
          "iv": 0.2621,
          "dte": 101
        }
      ]
    },
    "IWM": {
      "price": 270.43,
      "price_change": -1.01,
      "price_change_pct": -0.37,
      "iv30": 20.56,
      "iv30_change": -0.45,
      "as_of": "2026-12-08 20:05:31",
      "contracts": 5184,
      "total_call_oi": 3174310,
      "total_put_oi": 7292010,
      "total_call_vol": 608434,
      "total_put_vol": 846896,
      "put_call_oi_ratio": 2.3,
      "put_call_vol_ratio": 1.39,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-14",
          "dte": 6,
          "atm_strike": 270.0,
          "straddle": 6.55,
          "expected_move": 5.57,
          "expected_move_pct": 2.06,
          "upper": 276.0,
          "lower": 264.86,
          "atm_iv": 23.5
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 31,
          "atm_strike": 270.0,
          "straddle": 13.04,
          "expected_move": 11.09,
          "expected_move_pct": 4.1,
          "upper": 281.52,
          "lower": 259.34,
          "atm_iv": 20.6
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 73,
          "atm_strike": 270.0,
          "straddle": 20.2,
          "expected_move": 17.17,
          "expected_move_pct": 6.35,
          "upper": 287.6,
          "lower": 253.26,
          "atm_iv": 20.8
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 300.0,
          "oi": 133935,
          "vol": 2273
        },
        "put_wall": {
          "strike": 260.0,
          "oi": 234533,
          "vol": 24825
        },
        "max_pain": 275.0,
        "top_call_oi": [
          {
            "strike": 300.0,
            "oi": 133935
          },
          {
            "strike": 290.0,
            "oi": 128566
          },
          {
            "strike": 295.0,
            "oi": 110877
          },
          {
            "strike": 285.0,
            "oi": 100964
          },
          {
            "strike": 280.0,
            "oi": 96953
          }
        ],
        "top_put_oi": [
          {
            "strike": 260.0,
            "oi": 234533
          },
          {
            "strike": 250.0,
            "oi": 221199
          },
          {
            "strike": 270.0,
            "oi": 210094
          },
          {
            "strike": 240.0,
            "oi": 207584
          },
          {
            "strike": 255.0,
            "oi": 175073
          }
        ],
        "gamma_walls": [
          {
            "strike": 270.0,
            "net_gex": -469472007,
            "call_oi": 43995,
            "put_oi": 210094
          },
          {
            "strike": 260.0,
            "net_gex": -320694540,
            "call_oi": 30788,
            "put_oi": 234533
          },
          {
            "strike": 265.0,
            "net_gex": -229787453,
            "call_oi": 39770,
            "put_oi": 156476
          },
          {
            "strike": 269.0,
            "net_gex": -222138917,
            "call_oi": 3511,
            "put_oi": 55858
          },
          {
            "strike": 255.0,
            "net_gex": -179937991,
            "call_oi": 7590,
            "put_oi": 175073
          },
          {
            "strike": 250.0,
            "net_gex": -155305278,
            "call_oi": 22150,
            "put_oi": 221199
          }
        ]
      },
      "flagged_count": 7,
      "flagged_call_premium": 126144195,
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
          "volume": 6090,
          "open_interest": 255,
          "ratio": 23.9,
          "price": 55.59,
          "premium": 33854310,
          "iv": 0.3611,
          "dte": 31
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
          "dte": 10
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
          "dte": 31
        },
        {
          "expiry": "2026-12-18",
          "type": "call",
          "strike": 198.0,
          "volume": 2823,
          "open_interest": 0,
          "ratio": null,
          "price": 72.48,
          "premium": 20461104,
          "iv": 0.0,
          "dte": 10
        },
        {
          "expiry": "2026-12-18",
          "type": "call",
          "strike": 205.0,
          "volume": 2639,
          "open_interest": 871,
          "ratio": 3.0,
          "price": 64.62,
          "premium": 17053218,
          "iv": 0.0,
          "dte": 10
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
          "dte": 31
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
          "iv": 0.2088,
          "dte": 31
        }
      ]
    },
    "GLD": {
      "price": 345.09,
      "price_change": -1.29,
      "price_change_pct": -0.37,
      "iv30": 26.64,
      "iv30_change": -0.39,
      "as_of": "2026-12-08 20:05:30",
      "contracts": 8222,
      "total_call_oi": 3568708,
      "total_put_oi": 1499444,
      "total_call_vol": 117756,
      "total_put_vol": 54610,
      "put_call_oi_ratio": 0.42,
      "put_call_vol_ratio": 0.46,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-14",
          "dte": 6,
          "atm_strike": 345.0,
          "straddle": 10.32,
          "expected_move": 8.78,
          "expected_move_pct": 2.54,
          "upper": 353.87,
          "lower": 336.31,
          "atm_iv": 29.0
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 31,
          "atm_strike": 345.0,
          "straddle": 21.48,
          "expected_move": 18.25,
          "expected_move_pct": 5.29,
          "upper": 363.34,
          "lower": 326.84,
          "atm_iv": 26.6
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 73,
          "atm_strike": 345.0,
          "straddle": 32.1,
          "expected_move": 27.28,
          "expected_move_pct": 7.91,
          "upper": 372.37,
          "lower": 317.81,
          "atm_iv": 25.9
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 450.0,
          "oi": 155017,
          "vol": 236
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 85115,
          "vol": 3407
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
            "oi": 79107
          }
        ],
        "top_put_oi": [
          {
            "strike": 330.0,
            "oi": 85115
          },
          {
            "strike": 335.0,
            "oi": 78738
          },
          {
            "strike": 350.0,
            "oi": 62952
          },
          {
            "strike": 355.0,
            "oi": 40705
          },
          {
            "strike": 280.0,
            "oi": 39518
          }
        ],
        "gamma_walls": [
          {
            "strike": 335.0,
            "net_gex": -104333990,
            "call_oi": 8673,
            "put_oi": 78738
          },
          {
            "strike": 330.0,
            "net_gex": -102662174,
            "call_oi": 9016,
            "put_oi": 85115
          },
          {
            "strike": 345.0,
            "net_gex": 46692174,
            "call_oi": 17868,
            "put_oi": 16919
          },
          {
            "strike": 353.0,
            "net_gex": 38421407,
            "call_oi": 22429,
            "put_oi": 992
          },
          {
            "strike": 355.0,
            "net_gex": -38013855,
            "call_oi": 16150,
            "put_oi": 40705
          },
          {
            "strike": 370.0,
            "net_gex": 32097763,
            "call_oi": 48164,
            "put_oi": 20158
          }
        ]
      },
      "flagged_count": 2,
      "flagged_call_premium": 2938680,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "xauusd",
      "name": "Gold ETF",
      "min_premium": 250000,
      "flagged": [
        {
          "expiry": "2027-09-17",
          "type": "call",
          "strike": 380.0,
          "volume": 1003,
          "open_interest": 312,
          "ratio": 3.2,
          "price": 21.96,
          "premium": 2202588,
          "iv": 0.2515,
          "dte": 283
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 357.0,
          "volume": 966,
          "open_interest": 275,
          "ratio": 3.5,
          "price": 7.62,
          "premium": 736092,
          "iv": 0.2651,
          "dte": 38
        }
      ]
    },
    "USO": {
      "price": 136.97,
      "price_change": 1.5,
      "price_change_pct": 1.11,
      "iv30": 35.02,
      "iv30_change": -1.35,
      "as_of": "2026-12-08 20:04:41",
      "contracts": 5652,
      "total_call_oi": 630629,
      "total_put_oi": 757069,
      "total_call_vol": 34280,
      "total_put_vol": 13871,
      "put_call_oi_ratio": 1.2,
      "put_call_vol_ratio": 0.4,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-11",
          "dte": 3,
          "atm_strike": 137.0,
          "straddle": 3.71,
          "expected_move": 3.15,
          "expected_move_pct": 2.3,
          "upper": 140.12,
          "lower": 133.82,
          "atm_iv": 36.9
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 31,
          "atm_strike": 137.0,
          "straddle": 11.25,
          "expected_move": 9.56,
          "expected_move_pct": 6.98,
          "upper": 146.53,
          "lower": 127.41,
          "atm_iv": 35.3
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 73,
          "atm_strike": 135.0,
          "straddle": 18.23,
          "expected_move": 15.49,
          "expected_move_pct": 11.31,
          "upper": 152.46,
          "lower": 121.48,
          "atm_iv": 37.4
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 145.0,
          "oi": 23419,
          "vol": 1742
        },
        "put_wall": {
          "strike": 100.0,
          "oi": 25613,
          "vol": 176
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
            "net_gex": 10355283,
            "call_oi": 23419,
            "put_oi": 3130
          },
          {
            "strike": 130.0,
            "net_gex": -10312571,
            "call_oi": 2635,
            "put_oi": 23232
          },
          {
            "strike": 140.0,
            "net_gex": 7173507,
            "call_oi": 12673,
            "put_oi": 7888
          },
          {
            "strike": 135.0,
            "net_gex": -5648111,
            "call_oi": 3889,
            "put_oi": 8649
          },
          {
            "strike": 152.0,
            "net_gex": 5215647,
            "call_oi": 20666,
            "put_oi": 556
          },
          {
            "strike": 150.0,
            "net_gex": 3319510,
            "call_oi": 13851,
            "put_oi": 3601
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 0,
      "flagged_put_premium": 1130115,
      "ok": true,
      "slug": "oil",
      "name": "WTI Crude Oil ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2028-01-21",
          "type": "put",
          "strike": 129.0,
          "volume": 687,
          "open_interest": 214,
          "ratio": 3.2,
          "price": 16.45,
          "premium": 1130115,
          "iv": 0.3954,
          "dte": 409
        }
      ]
    },
    "SLV": {
      "price": 40.8456,
      "price_change": -0.04,
      "price_change_pct": -0.11,
      "iv30": 49.12,
      "iv30_change": -0.17,
      "as_of": "2026-12-08 20:05:37",
      "contracts": 4936,
      "total_call_oi": 4271049,
      "total_put_oi": 1586970,
      "total_call_vol": 99832,
      "total_put_vol": 33213,
      "put_call_oi_ratio": 0.37,
      "put_call_vol_ratio": 0.33,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-14",
          "dte": 6,
          "atm_strike": 41.0,
          "straddle": 2.29,
          "expected_move": 1.95,
          "expected_move_pct": 4.77,
          "upper": 42.79,
          "lower": 38.9,
          "atm_iv": 54.3
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-08",
          "dte": 31,
          "atm_strike": 41.0,
          "straddle": 4.68,
          "expected_move": 3.98,
          "expected_move_pct": 9.75,
          "upper": 44.83,
          "lower": 36.86,
          "atm_iv": 49.2
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 73,
          "atm_strike": 41.0,
          "straddle": 6.95,
          "expected_move": 5.91,
          "expected_move_pct": 14.46,
          "upper": 46.75,
          "lower": 34.94,
          "atm_iv": 47.7
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 60.0,
          "oi": 122373,
          "vol": 407
        },
        "put_wall": {
          "strike": 35.0,
          "oi": 70278,
          "vol": 1667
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
            "net_gex": 3195000,
            "call_oi": 43650,
            "put_oi": 15873
          },
          {
            "strike": 41.0,
            "net_gex": 2418654,
            "call_oi": 22590,
            "put_oi": 11889
          },
          {
            "strike": 42.0,
            "net_gex": 2378674,
            "call_oi": 29630,
            "put_oi": 20322
          },
          {
            "strike": 44.0,
            "net_gex": 2314830,
            "call_oi": 26995,
            "put_oi": 6796
          },
          {
            "strike": 35.0,
            "net_gex": -2221598,
            "call_oi": 25580,
            "put_oi": 70278
          },
          {
            "strike": 46.0,
            "net_gex": 2121658,
            "call_oi": 47206,
            "put_oi": 20936
          }
        ]
      },
      "flagged_count": 2,
      "flagged_call_premium": 506239,
      "flagged_put_premium": 0,
      "ok": true,
      "slug": "xagusd",
      "name": "Silver ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-01-08",
          "type": "call",
          "strike": 47.0,
          "volume": 5227,
          "open_interest": 133,
          "ratio": 39.3,
          "price": 0.58,
          "premium": 303166,
          "iv": 0.5014,
          "dte": 31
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
          "iv": 0.5154,
          "dte": 31
        }
      ]
    }
  }
};
