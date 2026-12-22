window.SIGNALS_DATA = {
  "updated": "2026-12-22 20:42",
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
      "confidence": 0.85,
      "rationale": "META has strong momentum (+30.5% 1M, +11.2% 1W, +11.2% YTD), a reasonable P/E of 24.7, and a strong_buy consensus with an analyst score of 1.4. Recent analyst reiterations (Rosenblatt Buy) and robust advertising revenue trends support the positive outlook.",
      "drivers": [
        "+30.5% 1M momentum",
        "P/E 24.7",
        "strong_buy consensus (score 1.4)",
        "advertising revenue growth"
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
      "confidence": 0.82,
      "rationale": "Palo Alto Networks up 167% YTD, with BofA and Wells Fargo raising targets to $560 and $540, citing AI-driven cybersecurity spending boom.",
      "drivers": [
        "analyst upgrades",
        "AI cybersecurity tailwind",
        "record high",
        "strong YTD return"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": "buy",
      "momentum_score": 0.667,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 2
    },
    {
      "rank": 3,
      "ticker": "CSCO",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Cisco +71.72% YTD, CFO highlighted AI networking demand and $100B+ equipment replacement cycle, with $9B AI revenue outlook for FY2027.",
      "drivers": [
        "AI networking demand",
        "equipment replacement cycle",
        "strong YTD",
        "low beta 1.014"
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
      "rank": 4,
      "ticker": "BKR",
      "signal": "strong_buy",
      "confidence": 0.78,
      "rationale": "YTD +6.70%, 1W +9.67%, strong_buy consensus (score 1.5), P/E 16.52 reasonable for oil services, beta 1.095.",
      "drivers": [
        "strong_buy consensus",
        "1W +9.67%",
        "P/E 16.52",
        "oil services demand"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "energy",
      "from_group_name": "Energy",
      "group_rank": 3
    },
    {
      "rank": 5,
      "ticker": "FTNT",
      "signal": "buy",
      "confidence": 0.78,
      "rationale": "Fortinet up 147% YTD with +57.78% 1M, benefiting from cybersecurity spending surge, though analyst consensus is hold (score 2.86).",
      "drivers": [
        "strong momentum",
        "cybersecurity demand",
        "record close",
        "high short interest 2.08%"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.589,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 3
    },
    {
      "rank": 6,
      "ticker": "APP",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "APP shows explosive 1M momentum (+42.3%) and a strong_buy consensus (score 1.5). Recent analyst upgrades (Needham raised target to $550) and strong advertising spend trends are key catalysts.",
      "drivers": [
        "+42.3% 1M momentum",
        "strong_buy consensus (score 1.5)",
        "analyst target raised to $550",
        "advertising spend tailwind"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "communication-services",
      "from_group_name": "Communication Services",
      "group_rank": 3
    },
    {
      "rank": 7,
      "ticker": "CEG",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "CEG surged +17.74% in 1 month and +15.37% in 1 week on AI/nuclear demand, with a buy rating (an_score 1.77) and 20-year nuclear contracts with Amazon/Google.",
      "drivers": [
        "+17.74% 1M momentum",
        "buy consensus (an_score 1.77)",
        "nuclear/AI demand catalyst"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "utilities",
      "from_group_name": "Utilities",
      "group_rank": 3
    },
    {
      "rank": 8,
      "ticker": "DASH",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "Strong_buy consensus (an_score 1.48), +14.66% 1M momentum, and a large addressable market in food delivery; P/E of 72.85 is elevated but justified by growth expectations.",
      "drivers": [
        "Strong_buy consensus",
        "+14.66% 1M momentum",
        "Large addressable market",
        "Analyst score 1.48"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-discretionary",
      "from_group_name": "Consumer Discretionary",
      "group_rank": 4
    },
    {
      "rank": 9,
      "ticker": "PLTR",
      "signal": "buy",
      "confidence": 0.72,
      "rationale": "Palantir +15.40% YTD with +42.96% 1M, strong AI-driven government and commercial demand, though P/E 136 is elevated.",
      "drivers": [
        "AI demand",
        "strong 1M momentum",
        "government contracts",
        "high beta 1.637"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 6
    },
    {
      "rank": 10,
      "ticker": "SHOP",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Shopify +8.42% YTD with +41.07% 1M, benefiting from e-commerce growth and AI tools, though P/E 106.53 is high.",
      "drivers": [
        "e-commerce growth",
        "AI tools",
        "strong 1M momentum",
        "low short interest 1.38%"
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
      "rank": 11,
      "ticker": "LITE",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Lumentum +70.27% YTD with +36.28% 1M, driven by optical components demand for AI data centers, though P/E is negative.",
      "drivers": [
        "optical components demand",
        "AI data centers",
        "strong 1M momentum",
        "high short interest 7.49%"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 9
    },
    {
      "rank": 12,
      "ticker": "TSLA",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Strong +13.29% 1M and +6.99% 1W momentum, but P/E of 435.04 is extremely high; a California driverless testing permit application adds a catalyst, though regulatory risk remains.",
      "drivers": [
        "+13.29% 1M momentum",
        "Driverless testing catalyst",
        "High P/E 435.04",
        "Regulatory risk"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-discretionary",
      "from_group_name": "Consumer Discretionary",
      "group_rank": 9
    }
  ],
  "momentum_picks": [],
  "previous_picks": [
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
  ]
};
