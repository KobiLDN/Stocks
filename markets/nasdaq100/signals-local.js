window.SIGNALS_DATA = {
  "updated": "2026-12-21 08:03",
  "derived": true,
  "derived_from": [
    "communication-services",
    "consumer-discretionary",
    "consumer-staples",
    "energy",
    "financials",
    "health-care",
    "industrials",
    "materials",
    "real-estate",
    "technology",
    "utilities"
  ],
  "model": "deepseek/deepseek-v4-flash",
  "group": "nasdaq100",
  "group_name": "Nasdaq-100",
  "group_kind": "market",
  "note": "Picks from the 11 sector runs that are members of the Nasdaq-100; no separate AI run (too many stocks for one prompt).",
  "picks": [
    {
      "rank": 1,
      "ticker": "META",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "RBC named META its best idea for 2027 citing Muse AI adoption and strong ad growth; stock up +8.29% YTD with +15.68% 1M momentum, P/E 24.31 and strong_buy consensus.",
      "drivers": [
        "+8% YTD",
        "+15.7% 1M",
        "strong_buy consensus",
        "RBC best idea 2027"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "communication-services",
      "from_group_name": "Communication Services",
      "group_rank": 1
    },
    {
      "rank": 2,
      "ticker": "PANW",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "PANW is up +164.6% YTD with a +43.4% 1-month surge, driven by BofA and Wells Fargo upgrades citing AI cybersecurity demand and a $560 target [schaeffersresearch.com](https://www.schaeffersresearch.com/content/news/2026/12/18/palo-alto-networks-stock-lifts-cybersecurity-sector-after-bull-notes).",
      "drivers": [
        "+164.6% YTD",
        "+43.4% 1M",
        "BofA/Wells Fargo upgrades",
        "AI cybersecurity catalyst"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": "buy",
      "momentum_score": 0.657,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 1
    },
    {
      "rank": 3,
      "ticker": "AMZN",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Strong buy consensus, YTD +14.54%, 1W +4.75%, PE 21.37, dominant broadline retailer with pricing power.",
      "drivers": [
        "Strong buy consensus",
        "YTD +14.54%",
        "1W +4.75%",
        "PE 21.37"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-discretionary",
      "from_group_name": "Consumer Discretionary",
      "group_rank": 2
    },
    {
      "rank": 4,
      "ticker": "APP",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "BTIG reiterated Buy with $705 PT, analyst consensus strong_buy; despite -27% YTD, recent momentum is explosive (+25.79% 1M, +9.63% 1W) with P/E 30.32.",
      "drivers": [
        "+25.8% 1M",
        "+9.6% 1W",
        "strong_buy consensus",
        "$705 PT"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "communication-services",
      "from_group_name": "Communication Services",
      "group_rank": 2
    },
    {
      "rank": 5,
      "ticker": "FTNT",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "FTNT gained +139% YTD and +44% in 1M, with a +5.8% day on sector-wide cybersecurity strength from BofA coverage [schaeffersresearch.com](https://www.schaeffersresearch.com/content/news/2026/12/18/palo-alto-networks-stock-lifts-cybersecurity-sector-after-bull-notes).",
      "drivers": [
        "+139% YTD",
        "+44% 1M",
        "cybersecurity sector rally",
        "BofA coverage"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.555,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 2
    },
    {
      "rank": 6,
      "ticker": "BKR",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Strong buy (score 1.50) with a catalyst from UBS upgrade and record IET backlog ($39.4B); 1D +3.19% and P/E 15.73, while 1Y return is modest +8% creating upside.",
      "drivers": [
        "Analyst score 1.50 (strong_buy)",
        "UBS upgrade catalyst",
        "Record IET backlog $39.4B",
        "1D +3.19%"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "energy",
      "from_group_name": "Energy",
      "group_rank": 4
    },
    {
      "rank": 7,
      "ticker": "CEG",
      "signal": "buy",
      "confidence": 0.76,
      "rationale": "Constellation Energy surged +21.13% in the past week on AI power demand hopes, has a buy consensus (an_score 1.77), and a P/E of 22.0 with 20-year nuclear contracts with Amazon and Google.",
      "drivers": [
        "1W +21.13% surge",
        "buy consensus",
        "P/E 22.0",
        "nuclear AI contracts"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "utilities",
      "from_group_name": "Utilities",
      "group_rank": 4
    },
    {
      "rank": 8,
      "ticker": "CSCO",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "CSCO is up +73% YTD with a +34.8% 1-month move, benefiting from networking demand and a +4.6% day as tech rotates into infrastructure plays [quantisnow.com](https://www.quantisnow.com/sector-performance/technology).",
      "drivers": [
        "+73% YTD",
        "+34.8% 1M",
        "networking demand",
        "low beta 1.01"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 3
    },
    {
      "rank": 9,
      "ticker": "PDD",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "PE 9.51, 1M +12.99%, upgraded to strong-buy by Arete Research, Goldman Sachs $134 target [marketbeat.com](https://www.marketbeat.com/instant-alerts/analyst-pdd-nasdaq-pdd-upgraded-to-strong-buy-at-arete-research-2026-12-16/).",
      "drivers": [
        "PE 9.51",
        "Upgraded strong-buy",
        "Goldman $134 target",
        "1M +12.99%"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-discretionary",
      "from_group_name": "Consumer Discretionary",
      "group_rank": 7
    },
    {
      "rank": 10,
      "ticker": "ALNY",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Despite YTD -56.65%, 1M +15.37% shows turnaround; P/E 8.65 is cheap, analyst buy (1.83).",
      "drivers": [
        "1M +15.37%",
        "P/E 8.65",
        "analyst buy 1.83",
        "value play"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 6
    },
    {
      "rank": 11,
      "ticker": "PLTR",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "PLTR gained +14.9% YTD and +30.4% in 1M, with a +4.9% day, as AI software demand and government contracts drive sentiment [quantisnow.com](https://www.quantisnow.com/sector-performance/technology).",
      "drivers": [
        "+30.4% 1M",
        "+4.9% day",
        "AI software demand",
        "government contracts"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 7
    },
    {
      "rank": 12,
      "ticker": "AXON",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Massive 1M +46.60% and 1W +11.86% rally despite Q3 miss; BofA maintains Buy with PT $630, P/E 133 high but software revenue grew 43% YoY. High risk/reward.",
      "drivers": [
        "1M rally +46.6%",
        "Software revenue growth 43%",
        "BofA Buy rating",
        "High P/E 133 risk"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "industrials",
      "from_group_name": "Industrials",
      "group_rank": 7
    },
    {
      "rank": 13,
      "ticker": "WDC",
      "signal": "buy",
      "confidence": 0.5,
      "rationale": "WDC is up +112.3% YTD and +26.8% in 1M, with a P/E of 13.4, riding the storage and HDD demand wave despite a -3.9% day pullback.",
      "drivers": [
        "+112.3% YTD",
        "P/E 13.4",
        "storage demand",
        "HDD cycle"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 10
    },
    {
      "rank": 14,
      "ticker": "MRNA",
      "signal": "buy",
      "confidence": 0.45,
      "rationale": "Extreme YTD +716%, 1M +22.34%, cancer vaccine and flu vaccine catalysts, but analyst hold (3.0) and negative P/E.",
      "drivers": [
        "YTD +716%",
        "1M +22.34%",
        "cancer vaccine catalyst",
        "high risk"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "strong_buy",
      "momentum_score": 1.0,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 10
    }
  ],
  "momentum_picks": [],
  "previous_picks": [
    {
      "rank": 1,
      "ticker": "META",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "RBC named Meta its top pick for 2027, citing Muse AI monetization ahead; +15.9% 1M, P/E 24, strong_buy consensus with 38 firms.",
      "drivers": [
        "RBC best idea 2027",
        "Muse AI monetization",
        "+15.9% 1M momentum",
        "strong_buy consensus"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "communication-services",
      "from_group_name": "Communication Services",
      "group_rank": 1
    },
    {
      "rank": 2,
      "ticker": "APP",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "AppLovin surged +10.2% 1W and +26.4% 1M, strong_buy consensus, P/E 30 with 3 analyst target raises in December.",
      "drivers": [
        "+26.4% 1M momentum",
        "strong_buy consensus",
        "3 target raises in Dec",
        "P/E 30"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "communication-services",
      "from_group_name": "Communication Services",
      "group_rank": 2
    },
    {
      "rank": 3,
      "ticker": "AMZN",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Mega-cap leader with +14.79% YTD, P/E 20.64, strong_buy consensus, and positive 1W +4.98% momentum.",
      "drivers": [
        "+14.79% YTD",
        "P/E 20.64",
        "strong_buy analyst",
        "mega-cap stability"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-discretionary",
      "from_group_name": "Consumer Discretionary",
      "group_rank": 5
    },
    {
      "rank": 4,
      "ticker": "WDC",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Strong buy, P/E 13.37, +110.21% YTD, recent -4.86% 1D pullback offers entry at low valuation.",
      "drivers": [
        "strong_buy consensus",
        "P/E 13.37",
        "+110.21% YTD",
        "pullback entry"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 2
    },
    {
      "rank": 5,
      "ticker": "MRNA",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Exceptional +717% YTD momentum driven by cancer vaccine progress and mFlusiva approval; earnings beat ($0.38 vs -$1.10 est) but high beta and 'hold' consensus temper conviction.",
      "drivers": [
        "YTD +717%",
        "earnings beat",
        "cancer vaccine catalyst",
        "an_score 3.0"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "strong_buy",
      "momentum_score": 1.0,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 2
    },
    {
      "rank": 6,
      "ticker": "CEG",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Buy consensus (an_score 1.72), +21.44% weekly surge on AI chip news, P/E 21.55, and long-term nuclear contracts with Amazon/Google underpin demand.",
      "drivers": [
        "+21.44% 1W momentum",
        "buy consensus",
        "nuclear PPA catalysts",
        "P/E 21.55"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "utilities",
      "from_group_name": "Utilities",
      "group_rank": 4
    },
    {
      "rank": 7,
      "ticker": "CSCO",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Buy consensus, P/E 33.3, +72.97% YTD, +34.61% 1M, networking demand catalyst.",
      "drivers": [
        "buy consensus",
        "P/E 33.3",
        "+72.97% YTD",
        "+34.61% 1M"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 4
    },
    {
      "rank": 8,
      "ticker": "AXON",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "1-month +45.64%, 1-week +11.12%, software revenue +43% YoY to $437M, analyst buy (score 1.73), federal deal delays temporary.",
      "drivers": [
        "1-month +45.64%",
        "Software revenue +43% YoY",
        "Analyst buy",
        "Federal deal delays temporary"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "industrials",
      "from_group_name": "Industrials",
      "group_rank": 2
    },
    {
      "rank": 9,
      "ticker": "BKR",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "Baker Hughes has a strong_buy consensus (an_score 1.50), P/E of 15.56, and positive 1-week (+1.98%) and 1-day (+3.43%) momentum, with a 2.01% dividend yield.",
      "drivers": [
        "strong_buy consensus",
        "P/E 15.56",
        "+3.43% 1-day gain",
        "2.01% dividend yield"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "energy",
      "from_group_name": "Energy",
      "group_rank": 7
    },
    {
      "rank": 10,
      "ticker": "XEL",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "Strong_buy consensus (an_score 1.43), P/E 18.08, 3.06% dividend yield, and +3.39% weekly recovery despite a -3.20% monthly dip, with regulated utility stability.",
      "drivers": [
        "strong_buy consensus",
        "P/E 18.08",
        "3.06% dividend yield",
        "+3.39% 1W"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "utilities",
      "from_group_name": "Utilities",
      "group_rank": 8
    },
    {
      "rank": 11,
      "ticker": "PANW",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Buy consensus, Wells Fargo raised target to $540 and BofA reinstated buy [schaeffersresearch.com](https://www.schaeffersresearch.com/content/news/2026/12/18/palo-alto-networks-stock-lifts-cybersecurity-sector-after-bull-notes); +164.39% YTD, P/E 817x high.",
      "drivers": [
        "buy consensus",
        "+164.39% YTD",
        "analyst upgrades",
        "P/E 817x high"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.656,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 6
    },
    {
      "rank": 12,
      "ticker": "ALNY",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Despite -56% YTD, +16.12% 1M rebound and low P/E of 8.65 with an_score 1.83; Amvuttra growth and pipeline offset reimbursement headwinds.",
      "drivers": [
        "1M +16.12%",
        "P/E 8.65",
        "an_score 1.83",
        "Amvuttra growth"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 7
    },
    {
      "rank": 13,
      "ticker": "FTNT",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Hold consensus but strong catalyst: Wells Fargo named cybersecurity a 2027 winner [tikr.com](https://www.tikr.com/blog/palo-alto-soars-5-zscaler-up-7-as-wells-fargo-tips-cybersecurity-as-a-2027-winner); +139% YTD, +43.99% 1M, P/E 58.65.",
      "drivers": [
        "hold consensus",
        "+139% YTD",
        "+43.99% 1M",
        "quantum encryption catalyst"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.555,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 7
    },
    {
      "rank": 14,
      "ticker": "PLTR",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Buy consensus, +14.52% YTD, +29.93% 1M, AI platform growth, P/E 130.74 high.",
      "drivers": [
        "buy consensus",
        "+29.93% 1M",
        "AI platform",
        "P/E 130.74"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 8
    }
  ]
};
