window.OPTIONS_DATA = {
  "generated": "2026-12-19T00:50:03Z",
  "source": "CBOE delayed quotes (previous session totals)",
  "rule": {
    "vol_oi_ratio": 3,
    "min_volume": 500,
    "expiry_skip_days": 7
  },
  "tickers": {
    "SPY": {
      "price": 728.5,
      "price_change": 8.25,
      "price_change_pct": 1.15,
      "iv30": 13.74,
      "iv30_change": 0.0,
      "as_of": "2026-12-19 00:49:50",
      "contracts": 13726,
      "total_call_oi": 5733830,
      "total_put_oi": 8473375,
      "total_call_vol": 2282328,
      "total_put_vol": 2096147,
      "put_call_oi_ratio": 1.48,
      "put_call_vol_ratio": 0.92,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-24",
          "dte": 5,
          "atm_strike": 728.0,
          "straddle": 8.6,
          "expected_move": 7.31,
          "expected_move_pct": 1.0,
          "upper": 735.81,
          "lower": 721.19,
          "atm_iv": 11.5
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 27,
          "atm_strike": 728.0,
          "straddle": 22.88,
          "expected_move": 19.44,
          "expected_move_pct": 2.67,
          "upper": 747.94,
          "lower": 709.06,
          "atm_iv": 14.0
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 69,
          "atm_strike": 728.0,
          "straddle": 40.23,
          "expected_move": 34.2,
          "expected_move_pct": 4.69,
          "upper": 762.7,
          "lower": 694.3,
          "atm_iv": 15.5
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 750.0,
          "oi": 184723,
          "vol": 86706
        },
        "put_wall": {
          "strike": 650.0,
          "oi": 149738,
          "vol": 100484
        },
        "max_pain": 720.0,
        "top_call_oi": [
          {
            "strike": 750.0,
            "oi": 184723
          },
          {
            "strike": 775.0,
            "oi": 151175
          },
          {
            "strike": 755.0,
            "oi": 90598
          },
          {
            "strike": 800.0,
            "oi": 84658
          },
          {
            "strike": 725.0,
            "oi": 73132
          }
        ],
        "top_put_oi": [
          {
            "strike": 650.0,
            "oi": 149738
          },
          {
            "strike": 700.0,
            "oi": 133969
          },
          {
            "strike": 660.0,
            "oi": 127512
          },
          {
            "strike": 550.0,
            "oi": 108884
          },
          {
            "strike": 605.0,
            "oi": 104760
          }
        ],
        "gamma_walls": [
          {
            "strike": 750.0,
            "net_gex": 883191584,
            "call_oi": 184723,
            "put_oi": 32111
          },
          {
            "strike": 725.0,
            "net_gex": 615711230,
            "call_oi": 73132,
            "put_oi": 32963
          },
          {
            "strike": 700.0,
            "net_gex": -414622607,
            "call_oi": 28170,
            "put_oi": 133969
          },
          {
            "strike": 755.0,
            "net_gex": 398636652,
            "call_oi": 90598,
            "put_oi": 12003
          },
          {
            "strike": 734.0,
            "net_gex": 348707084,
            "call_oi": 23217,
            "put_oi": 2038
          },
          {
            "strike": 740.0,
            "net_gex": 322975076,
            "call_oi": 63351,
            "put_oi": 25108
          }
        ]
      },
      "flagged_count": 48,
      "flagged_call_premium": 91369511,
      "flagged_put_premium": 101110425,
      "ok": true,
      "slug": "spx",
      "name": "S&P 500 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2027-06-30",
          "type": "put",
          "strike": 768.0,
          "volume": 4075,
          "open_interest": 852,
          "ratio": 4.8,
          "price": 50.36,
          "premium": 20521700,
          "iv": 0.1502,
          "dte": 193
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 450.0,
          "volume": 700,
          "open_interest": 18,
          "ratio": 38.9,
          "price": 278.5,
          "premium": 19495000,
          "iv": 0.5789,
          "dte": 27
        },
        {
          "expiry": "2028-12-15",
          "type": "put",
          "strike": 865.0,
          "volume": 898,
          "open_interest": 20,
          "ratio": 44.9,
          "price": 136.88,
          "premium": 12291824,
          "iv": 0.0,
          "dte": 727
        },
        {
          "expiry": "2027-05-28",
          "type": "put",
          "strike": 780.0,
          "volume": 2151,
          "open_interest": 1,
          "ratio": 2151.0,
          "price": 56.97,
          "premium": 12254247,
          "iv": 0.1372,
          "dte": 160
        },
        {
          "expiry": "2027-04-30",
          "type": "call",
          "strike": 775.0,
          "volume": 9081,
          "open_interest": 272,
          "ratio": 33.4,
          "price": 10.62,
          "premium": 9644022,
          "iv": 0.1365,
          "dte": 132
        },
        {
          "expiry": "2027-03-31",
          "type": "call",
          "strike": 765.0,
          "volume": 9177,
          "open_interest": 2259,
          "ratio": 4.1,
          "price": 9.21,
          "premium": 8452017,
          "iv": 0.1333,
          "dte": 102
        },
        {
          "expiry": "2028-12-15",
          "type": "put",
          "strike": 870.0,
          "volume": 570,
          "open_interest": 63,
          "ratio": 9.0,
          "price": 142.63,
          "premium": 8129910,
          "iv": 0.0,
          "dte": 727
        },
        {
          "expiry": "2027-05-21",
          "type": "put",
          "strike": 780.0,
          "volume": 1128,
          "open_interest": 4,
          "ratio": 282.0,
          "price": 55.53,
          "premium": 6263784,
          "iv": 0.1355,
          "dte": 153
        },
        {
          "expiry": "2027-05-21",
          "type": "call",
          "strike": 780.0,
          "volume": 4723,
          "open_interest": 153,
          "ratio": 30.9,
          "price": 11.64,
          "premium": 5497572,
          "iv": 0.1391,
          "dte": 153
        },
        {
          "expiry": "2027-02-26",
          "type": "put",
          "strike": 774.0,
          "volume": 1088,
          "open_interest": 62,
          "ratio": 17.5,
          "price": 46.8,
          "premium": 5091840,
          "iv": 0.1161,
          "dte": 69
        }
      ]
    },
    "QQQ": {
      "price": 679.6,
      "price_change": 10.51,
      "price_change_pct": 1.57,
      "iv30": 19.91,
      "iv30_change": 0.0,
      "as_of": "2026-12-19 00:49:48",
      "contracts": 11734,
      "total_call_oi": 5322221,
      "total_put_oi": 6394164,
      "total_call_vol": 1470526,
      "total_put_vol": 1525891,
      "put_call_oi_ratio": 1.2,
      "put_call_vol_ratio": 1.04,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-24",
          "dte": 5,
          "atm_strike": 680.0,
          "straddle": 11.6,
          "expected_move": 9.86,
          "expected_move_pct": 1.45,
          "upper": 689.46,
          "lower": 669.74,
          "atm_iv": 16.4
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 27,
          "atm_strike": 680.0,
          "straddle": 30.05,
          "expected_move": 25.54,
          "expected_move_pct": 3.76,
          "upper": 705.14,
          "lower": 654.06,
          "atm_iv": 19.8
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-26",
          "dte": 69,
          "atm_strike": 680.0,
          "straddle": 52.04,
          "expected_move": 44.24,
          "expected_move_pct": 6.51,
          "upper": 723.84,
          "lower": 635.36,
          "atm_iv": 21.8
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 680.0,
          "oi": 118714,
          "vol": 87252
        },
        "put_wall": {
          "strike": 600.0,
          "oi": 150700,
          "vol": 34857
        },
        "max_pain": 660.0,
        "top_call_oi": [
          {
            "strike": 680.0,
            "oi": 118714
          },
          {
            "strike": 700.0,
            "oi": 104558
          },
          {
            "strike": 715.0,
            "oi": 99649
          },
          {
            "strike": 670.0,
            "oi": 76750
          },
          {
            "strike": 650.0,
            "oi": 66703
          }
        ],
        "top_put_oi": [
          {
            "strike": 600.0,
            "oi": 150700
          },
          {
            "strike": 620.0,
            "oi": 110984
          },
          {
            "strike": 550.0,
            "oi": 102564
          },
          {
            "strike": 630.0,
            "oi": 93750
          },
          {
            "strike": 650.0,
            "oi": 90777
          }
        ],
        "gamma_walls": [
          {
            "strike": 680.0,
            "net_gex": 524107119,
            "call_oi": 118714,
            "put_oi": 48612
          },
          {
            "strike": 670.0,
            "net_gex": 416226850,
            "call_oi": 76750,
            "put_oi": 27106
          },
          {
            "strike": 685.0,
            "net_gex": 349655688,
            "call_oi": 57822,
            "put_oi": 8491
          },
          {
            "strike": 675.0,
            "net_gex": 305877682,
            "call_oi": 57195,
            "put_oi": 24866
          },
          {
            "strike": 700.0,
            "net_gex": 254806090,
            "call_oi": 104558,
            "put_oi": 44430
          },
          {
            "strike": 690.0,
            "net_gex": 224364596,
            "call_oi": 56967,
            "put_oi": 18801
          }
        ]
      },
      "flagged_count": 26,
      "flagged_call_premium": 54929550,
      "flagged_put_premium": 44316044,
      "ok": true,
      "slug": "nasdaq",
      "name": "Nasdaq-100 ETF",
      "min_premium": 1000000,
      "flagged": [
        {
          "expiry": "2026-12-29",
          "type": "call",
          "strike": 670.0,
          "volume": 17145,
          "open_interest": 201,
          "ratio": 85.3,
          "price": 12.1,
          "premium": 20745450,
          "iv": 0.1741,
          "dte": 10
        },
        {
          "expiry": "2027-09-17",
          "type": "put",
          "strike": 780.0,
          "volume": 889,
          "open_interest": 159,
          "ratio": 5.6,
          "price": 108.39,
          "premium": 9635871,
          "iv": 0.2116,
          "dte": 272
        },
        {
          "expiry": "2026-12-29",
          "type": "put",
          "strike": 665.0,
          "volume": 17484,
          "open_interest": 28,
          "ratio": 624.4,
          "price": 3.64,
          "premium": 6364176,
          "iv": 0.1833,
          "dte": 10
        },
        {
          "expiry": "2027-01-22",
          "type": "call",
          "strike": 660.0,
          "volume": 1688,
          "open_interest": 390,
          "ratio": 4.3,
          "price": 29.44,
          "premium": 4969472,
          "iv": 0.2211,
          "dte": 34
        },
        {
          "expiry": "2027-06-30",
          "type": "put",
          "strike": 765.0,
          "volume": 530,
          "open_interest": 73,
          "ratio": 7.3,
          "price": 93.53,
          "premium": 4957090,
          "iv": 0.2049,
          "dte": 193
        },
        {
          "expiry": "2028-03-17",
          "type": "call",
          "strike": 775.0,
          "volume": 1002,
          "open_interest": 175,
          "ratio": 5.7,
          "price": 44.83,
          "premium": 4491966,
          "iv": 0.2203,
          "dte": 454
        },
        {
          "expiry": "2027-01-22",
          "type": "call",
          "strike": 661.0,
          "volume": 1535,
          "open_interest": 113,
          "ratio": 13.6,
          "price": 28.16,
          "premium": 4322560,
          "iv": 0.2198,
          "dte": 34
        },
        {
          "expiry": "2027-06-17",
          "type": "put",
          "strike": 515.0,
          "volume": 5082,
          "open_interest": 1604,
          "ratio": 3.2,
          "price": 7.48,
          "premium": 3801336,
          "iv": 0.3415,
          "dte": 180
        },
        {
          "expiry": "2027-02-26",
          "type": "put",
          "strike": 670.0,
          "volume": 1640,
          "open_interest": 71,
          "ratio": 23.1,
          "price": 21.01,
          "premium": 3445640,
          "iv": 0.2262,
          "dte": 69
        },
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 660.0,
          "volume": 5125,
          "open_interest": 420,
          "ratio": 12.2,
          "price": 6.63,
          "premium": 3397875,
          "iv": 0.2169,
          "dte": 20
        }
      ]
    },
    "IWM": {
      "price": 267.4,
      "price_change": 1.89,
      "price_change_pct": 0.71,
      "iv30": 15.9,
      "iv30_change": 0.0,
      "as_of": "2026-12-19 00:49:45",
      "contracts": 6142,
      "total_call_oi": 2303652,
      "total_put_oi": 4963149,
      "total_call_vol": 229573,
      "total_put_vol": 575453,
      "put_call_oi_ratio": 2.15,
      "put_call_vol_ratio": 2.51,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-24",
          "dte": 5,
          "atm_strike": 267.0,
          "straddle": 3.48,
          "expected_move": 2.95,
          "expected_move_pct": 1.1,
          "upper": 270.35,
          "lower": 264.45,
          "atm_iv": 12.6
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 27,
          "atm_strike": 267.0,
          "straddle": 9.56,
          "expected_move": 8.13,
          "expected_move_pct": 3.04,
          "upper": 275.53,
          "lower": 259.27,
          "atm_iv": 16.0
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 62,
          "atm_strike": 267.0,
          "straddle": 15.8,
          "expected_move": 13.43,
          "expected_move_pct": 5.02,
          "upper": 280.83,
          "lower": 253.97,
          "atm_iv": 17.5
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 290.0,
          "oi": 70340,
          "vol": 6416
        },
        "put_wall": {
          "strike": 250.0,
          "oi": 195058,
          "vol": 10459
        },
        "max_pain": 266.0,
        "top_call_oi": [
          {
            "strike": 290.0,
            "oi": 70340
          },
          {
            "strike": 280.0,
            "oi": 68652
          },
          {
            "strike": 295.0,
            "oi": 67703
          },
          {
            "strike": 300.0,
            "oi": 53627
          },
          {
            "strike": 285.0,
            "oi": 51578
          }
        ],
        "top_put_oi": [
          {
            "strike": 250.0,
            "oi": 195058
          },
          {
            "strike": 255.0,
            "oi": 139323
          },
          {
            "strike": 260.0,
            "oi": 122768
          },
          {
            "strike": 240.0,
            "oi": 108872
          },
          {
            "strike": 245.0,
            "oi": 68314
          }
        ],
        "gamma_walls": [
          {
            "strike": 260.0,
            "net_gex": -205533168,
            "call_oi": 19287,
            "put_oi": 122768
          },
          {
            "strike": 255.0,
            "net_gex": -170125880,
            "call_oi": 7546,
            "put_oi": 139323
          },
          {
            "strike": 250.0,
            "net_gex": -149015470,
            "call_oi": 7128,
            "put_oi": 195058
          },
          {
            "strike": 270.0,
            "net_gex": -62563957,
            "call_oi": 26945,
            "put_oi": 55091
          },
          {
            "strike": 280.0,
            "net_gex": 52650128,
            "call_oi": 68652,
            "put_oi": 22397
          },
          {
            "strike": 265.0,
            "net_gex": -47556779,
            "call_oi": 42573,
            "put_oi": 65287
          }
        ]
      },
      "flagged_count": 13,
      "flagged_call_premium": 912575,
      "flagged_put_premium": 25306728,
      "ok": true,
      "slug": "russell",
      "name": "Russell 2000 ETF",
      "min_premium": 500000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 254.0,
          "volume": 56252,
          "open_interest": 512,
          "ratio": 109.9,
          "price": 1.35,
          "premium": 7594020,
          "iv": 0.2018,
          "dte": 27
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 305.0,
          "volume": 788,
          "open_interest": 261,
          "ratio": 3.0,
          "price": 38.54,
          "premium": 3036952,
          "iv": 0.0,
          "dte": 27
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 253.0,
          "volume": 24107,
          "open_interest": 622,
          "ratio": 38.8,
          "price": 1.23,
          "premium": 2965161,
          "iv": 0.2055,
          "dte": 27
        },
        {
          "expiry": "2027-10-15",
          "type": "put",
          "strike": 200.0,
          "volume": 7431,
          "open_interest": 2165,
          "ratio": 3.4,
          "price": 3.4,
          "premium": 2526540,
          "iv": 0.2916,
          "dte": 300
        },
        {
          "expiry": "2027-09-30",
          "type": "put",
          "strike": 200.0,
          "volume": 7313,
          "open_interest": 1806,
          "ratio": 4.0,
          "price": 3.19,
          "premium": 2332847,
          "iv": 0.2902,
          "dte": 285
        },
        {
          "expiry": "2027-02-19",
          "type": "put",
          "strike": 267.0,
          "volume": 1740,
          "open_interest": 126,
          "ratio": 13.8,
          "price": 7.23,
          "premium": 1258020,
          "iv": 0.1756,
          "dte": 62
        },
        {
          "expiry": "2028-12-15",
          "type": "put",
          "strike": 245.0,
          "volume": 657,
          "open_interest": 28,
          "ratio": 23.5,
          "price": 16.99,
          "premium": 1116243,
          "iv": 0.2341,
          "dte": 727
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 268.0,
          "volume": 2086,
          "open_interest": 85,
          "ratio": 24.5,
          "price": 4.99,
          "premium": 1040914,
          "iv": 0.1574,
          "dte": 27
        },
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 260.0,
          "volume": 3029,
          "open_interest": 162,
          "ratio": 18.7,
          "price": 3.43,
          "premium": 1038947,
          "iv": 0.1866,
          "dte": 41
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 267.0,
          "volume": 2119,
          "open_interest": 237,
          "ratio": 8.9,
          "price": 4.6,
          "premium": 974740,
          "iv": 0.1604,
          "dte": 27
        }
      ]
    },
    "GLD": {
      "price": 335.09,
      "price_change": -5.2,
      "price_change_pct": -1.53,
      "iv30": 24.61,
      "iv30_change": 0.0,
      "as_of": "2026-12-19 00:49:49",
      "contracts": 7616,
      "total_call_oi": 2898042,
      "total_put_oi": 1350782,
      "total_call_vol": 105813,
      "total_put_vol": 93068,
      "put_call_oi_ratio": 0.47,
      "put_call_vol_ratio": 0.88,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-24",
          "dte": 5,
          "atm_strike": 335.0,
          "straddle": 7.35,
          "expected_move": 6.25,
          "expected_move_pct": 1.86,
          "upper": 341.34,
          "lower": 328.84,
          "atm_iv": 21.5
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 27,
          "atm_strike": 335.0,
          "straddle": 18.35,
          "expected_move": 15.6,
          "expected_move_pct": 4.65,
          "upper": 350.69,
          "lower": 319.49,
          "atm_iv": 24.7
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 62,
          "atm_strike": 335.0,
          "straddle": 27.65,
          "expected_move": 23.5,
          "expected_move_pct": 7.01,
          "upper": 358.59,
          "lower": 311.59,
          "atm_iv": 24.8
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 490.0,
          "oi": 81321,
          "vol": 21
        },
        "put_wall": {
          "strike": 330.0,
          "oi": 79418,
          "vol": 3425
        },
        "max_pain": 350.0,
        "top_call_oi": [
          {
            "strike": 490.0,
            "oi": 81321
          },
          {
            "strike": 450.0,
            "oi": 80482
          },
          {
            "strike": 495.0,
            "oi": 79055
          },
          {
            "strike": 485.0,
            "oi": 52667
          },
          {
            "strike": 350.0,
            "oi": 45011
          }
        ],
        "top_put_oi": [
          {
            "strike": 330.0,
            "oi": 79418
          },
          {
            "strike": 335.0,
            "oi": 76059
          },
          {
            "strike": 350.0,
            "oi": 51712
          },
          {
            "strike": 320.0,
            "oi": 37470
          },
          {
            "strike": 355.0,
            "oi": 37449
          }
        ],
        "gamma_walls": [
          {
            "strike": 330.0,
            "net_gex": -151188316,
            "call_oi": 4367,
            "put_oi": 79418
          },
          {
            "strike": 335.0,
            "net_gex": -148338650,
            "call_oi": 3109,
            "put_oi": 76059
          },
          {
            "strike": 320.0,
            "net_gex": -47562990,
            "call_oi": 5991,
            "put_oi": 37470
          },
          {
            "strike": 355.0,
            "net_gex": -45904210,
            "call_oi": 8847,
            "put_oi": 37449
          },
          {
            "strike": 353.0,
            "net_gex": 24597613,
            "call_oi": 17489,
            "put_oi": 730
          },
          {
            "strike": 350.0,
            "net_gex": -16816566,
            "call_oi": 45011,
            "put_oi": 51712
          }
        ]
      },
      "flagged_count": 4,
      "flagged_call_premium": 6306125,
      "flagged_put_premium": 138806936,
      "ok": true,
      "slug": "xauusd",
      "name": "Gold ETF",
      "min_premium": 250000,
      "flagged": [
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 425.0,
          "volume": 12058,
          "open_interest": 3686,
          "ratio": 3.3,
          "price": 89.9,
          "premium": 108401420,
          "iv": 0.4978,
          "dte": 27
        },
        {
          "expiry": "2026-12-31",
          "type": "put",
          "strike": 400.0,
          "volume": 4564,
          "open_interest": 1521,
          "ratio": 3.0,
          "price": 65.85,
          "premium": 30053940,
          "iv": 0.5172,
          "dte": 12
        },
        {
          "expiry": "2027-09-17",
          "type": "call",
          "strike": 420.0,
          "volume": 7207,
          "open_interest": 1853,
          "ratio": 3.9,
          "price": 8.75,
          "premium": 6306125,
          "iv": 0.2556,
          "dte": 272
        },
        {
          "expiry": "2027-03-31",
          "type": "put",
          "strike": 290.0,
          "volume": 1028,
          "open_interest": 175,
          "ratio": 5.9,
          "price": 3.42,
          "premium": 351576,
          "iv": 0.2772,
          "dte": 102
        }
      ]
    },
    "USO": {
      "price": 136.68,
      "price_change": 0.6,
      "price_change_pct": 0.44,
      "iv30": 33.87,
      "iv30_change": -2.23,
      "as_of": "2026-12-19 00:49:46",
      "contracts": 5534,
      "total_call_oi": 524108,
      "total_put_oi": 670412,
      "total_call_vol": 41610,
      "total_put_vol": 27023,
      "put_call_oi_ratio": 1.28,
      "put_call_vol_ratio": 0.65,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-24",
          "dte": 5,
          "atm_strike": 137.0,
          "straddle": 4.17,
          "expected_move": 3.54,
          "expected_move_pct": 2.59,
          "upper": 140.22,
          "lower": 133.14,
          "atm_iv": 30.0
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 27,
          "atm_strike": 137.0,
          "straddle": 10.18,
          "expected_move": 8.65,
          "expected_move_pct": 6.33,
          "upper": 145.33,
          "lower": 128.03,
          "atm_iv": 33.7
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 62,
          "atm_strike": 137.0,
          "straddle": 16.73,
          "expected_move": 14.22,
          "expected_move_pct": 10.4,
          "upper": 150.9,
          "lower": 122.46,
          "atm_iv": 37.0
        }
      ],
      "walls": {
        "window_dte": 45,
        "call_wall": {
          "strike": 144.0,
          "oi": 19580,
          "vol": 217
        },
        "put_wall": {
          "strike": 120.0,
          "oi": 21774,
          "vol": 716
        },
        "max_pain": 130.0,
        "top_call_oi": [
          {
            "strike": 144.0,
            "oi": 19580
          },
          {
            "strike": 200.0,
            "oi": 16195
          },
          {
            "strike": 150.0,
            "oi": 13437
          },
          {
            "strike": 145.0,
            "oi": 12279
          },
          {
            "strike": 160.0,
            "oi": 11068
          }
        ],
        "top_put_oi": [
          {
            "strike": 120.0,
            "oi": 21774
          },
          {
            "strike": 100.0,
            "oi": 16734
          },
          {
            "strike": 80.0,
            "oi": 15395
          },
          {
            "strike": 125.0,
            "oi": 13171
          },
          {
            "strike": 115.0,
            "oi": 12725
          }
        ],
        "gamma_walls": [
          {
            "strike": 144.0,
            "net_gex": 9787391,
            "call_oi": 19580,
            "put_oi": 301
          },
          {
            "strike": 138.0,
            "net_gex": 7721346,
            "call_oi": 5903,
            "put_oi": 652
          },
          {
            "strike": 145.0,
            "net_gex": 4786014,
            "call_oi": 12279,
            "put_oi": 1948
          },
          {
            "strike": 150.0,
            "net_gex": 4242820,
            "call_oi": 13437,
            "put_oi": 1742
          },
          {
            "strike": 120.0,
            "net_gex": -3159714,
            "call_oi": 3530,
            "put_oi": 21774
          },
          {
            "strike": 125.0,
            "net_gex": -2980563,
            "call_oi": 4258,
            "put_oi": 13171
          }
        ]
      },
      "flagged_count": 7,
      "flagged_call_premium": 816823,
      "flagged_put_premium": 820918,
      "ok": true,
      "slug": "oil",
      "name": "WTI Crude Oil ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-01-29",
          "type": "put",
          "strike": 122.0,
          "volume": 2661,
          "open_interest": 9,
          "ratio": 295.7,
          "price": 1.6,
          "premium": 425760,
          "iv": 0.3709,
          "dte": 41
        },
        {
          "expiry": "2027-01-29",
          "type": "call",
          "strike": 160.0,
          "volume": 2692,
          "open_interest": 308,
          "ratio": 8.7,
          "price": 1.33,
          "premium": 358036,
          "iv": 0.4082,
          "dte": 41
        },
        {
          "expiry": "2027-01-15",
          "type": "put",
          "strike": 124.0,
          "volume": 2636,
          "open_interest": 615,
          "ratio": 4.3,
          "price": 1.07,
          "premium": 282052,
          "iv": 0.357,
          "dte": 27
        },
        {
          "expiry": "2027-01-15",
          "type": "call",
          "strike": 156.0,
          "volume": 2629,
          "open_interest": 263,
          "ratio": 10.0,
          "price": 0.84,
          "premium": 220836,
          "iv": 0.3916,
          "dte": 27
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 141.0,
          "volume": 718,
          "open_interest": 228,
          "ratio": 3.1,
          "price": 1.79,
          "premium": 128522,
          "iv": 0.3174,
          "dte": 12
        },
        {
          "expiry": "2026-12-31",
          "type": "put",
          "strike": 126.0,
          "volume": 2693,
          "open_interest": 153,
          "ratio": 17.6,
          "price": 0.42,
          "premium": 113106,
          "iv": 0.3461,
          "dte": 12
        },
        {
          "expiry": "2026-12-31",
          "type": "call",
          "strike": 150.0,
          "volume": 2669,
          "open_interest": 760,
          "ratio": 3.5,
          "price": 0.41,
          "premium": 109429,
          "iv": 0.3695,
          "dte": 12
        }
      ]
    },
    "SLV": {
      "price": 38.72,
      "price_change": -0.78,
      "price_change_pct": -1.99,
      "iv30": 44.16,
      "iv30_change": -2.71,
      "as_of": "2026-12-19 00:49:43",
      "contracts": 4796,
      "total_call_oi": 3894773,
      "total_put_oi": 1391796,
      "total_call_vol": 194527,
      "total_put_vol": 110634,
      "put_call_oi_ratio": 0.36,
      "put_call_vol_ratio": 0.57,
      "expected_moves": [
        {
          "label": "Weekly / Nearest",
          "expiry": "2026-12-24",
          "dte": 5,
          "atm_strike": 38.5,
          "straddle": 1.65,
          "expected_move": 1.4,
          "expected_move_pct": 3.61,
          "upper": 40.12,
          "lower": 37.32,
          "atm_iv": 41.9
        },
        {
          "label": "Monthly (~30 DTE)",
          "expiry": "2027-01-15",
          "dte": 27,
          "atm_strike": 38.5,
          "straddle": 3.82,
          "expected_move": 3.25,
          "expected_move_pct": 8.39,
          "upper": 41.97,
          "lower": 35.47,
          "atm_iv": 44.8
        },
        {
          "label": "Quarterly (~75 DTE)",
          "expiry": "2027-02-19",
          "dte": 62,
          "atm_strike": 39.0,
          "straddle": 5.7,
          "expected_move": 4.84,
          "expected_move_pct": 12.5,
          "upper": 43.56,
          "lower": 33.88,
          "atm_iv": 44.3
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
          "oi": 47165,
          "vol": 13083
        },
        "max_pain": 42.5,
        "top_call_oi": [
          {
            "strike": 210.0,
            "oi": 105772
          },
          {
            "strike": 100.0,
            "oi": 87480
          },
          {
            "strike": 50.0,
            "oi": 83682
          },
          {
            "strike": 55.0,
            "oi": 76082
          },
          {
            "strike": 60.0,
            "oi": 69996
          }
        ],
        "top_put_oi": [
          {
            "strike": 35.0,
            "oi": 47165
          },
          {
            "strike": 50.0,
            "oi": 37245
          },
          {
            "strike": 45.0,
            "oi": 37123
          },
          {
            "strike": 30.0,
            "oi": 30208
          },
          {
            "strike": 36.5,
            "oi": 26778
          }
        ],
        "gamma_walls": [
          {
            "strike": 40.0,
            "net_gex": 5931670,
            "call_oi": 59599,
            "put_oi": 22394
          },
          {
            "strike": 43.5,
            "net_gex": 5190424,
            "call_oi": 64463,
            "put_oi": 2145
          },
          {
            "strike": 36.5,
            "net_gex": -2979274,
            "call_oi": 374,
            "put_oi": 26778
          },
          {
            "strike": 43.0,
            "net_gex": 2606718,
            "call_oi": 34103,
            "put_oi": 3438
          },
          {
            "strike": 35.0,
            "net_gex": -1702881,
            "call_oi": 25208,
            "put_oi": 47165
          },
          {
            "strike": 50.0,
            "net_gex": 1189163,
            "call_oi": 83682,
            "put_oi": 37245
          }
        ]
      },
      "flagged_count": 1,
      "flagged_call_premium": 0,
      "flagged_put_premium": 198120,
      "ok": true,
      "slug": "xagusd",
      "name": "Silver ETF",
      "min_premium": 100000,
      "flagged": [
        {
          "expiry": "2027-01-08",
          "type": "put",
          "strike": 38.5,
          "volume": 1270,
          "open_interest": 329,
          "ratio": 3.9,
          "price": 1.56,
          "premium": 198120,
          "iv": 0.4422,
          "dte": 20
        }
      ]
    }
  }
};
