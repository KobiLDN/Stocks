window.SIGNALS_DATA = {
  "updated": "2026-12-28 08:02",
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
      "ticker": "CSCO",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "CSCO is up 76% YTD, P/E 35, and raised its hyperscaler AI revenue forecast to $9B, with firewall orders rising 30%+ for a third straight quarter, signalling strong demand [investing.com]. Low short interest (1.7%) and a buy consensus support further upside.",
      "drivers": [
        "+76% YTD momentum",
        "P/E 35 (reasonable)",
        "AI revenue forecast $9B",
        "Firewall orders +30%"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 1
    },
    {
      "rank": 2,
      "ticker": "META",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "META has strong momentum (+25% 1M, +12% YTD) with a P/E of 25.14 and a strong_buy consensus (an_score 1.4). KeyBanc lowered its target to $880 but maintained Overweight, citing AI cost headwinds offset by future monetization potential.",
      "drivers": [
        "+25% 1M momentum",
        "strong_buy consensus",
        "P/E 25.14",
        "AI monetization upside"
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
      "rank": 3,
      "ticker": "XEL",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Xcel Energy has a strong_buy rating (score 1.43), low beta 0.34, P/E 18.7, and steady YTD +11.13%.",
      "drivers": [
        "strong_buy consensus",
        "beta 0.34",
        "P/E 18.7",
        "YTD +11.13%"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "utilities",
      "from_group_name": "Utilities",
      "group_rank": 7
    },
    {
      "rank": 4,
      "ticker": "AMZN",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Strong momentum with +8.69% in 1M and +5.70% in 1W, backed by a strong_buy consensus (score 1.32) and solid P/E of 22.17, making it a top pick in broadline retail.",
      "drivers": [
        "+8.69% 1M return",
        "strong_buy consensus",
        "P/E 22.17"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-discretionary",
      "from_group_name": "Consumer Discretionary",
      "group_rank": 1
    },
    {
      "rank": 5,
      "ticker": "APP",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "APP surged +32.68% in 1M and +12.35% in 1W, backed by a strong_buy rating (an_score 1.5) and a cheap Criteo bid ($1.5B) adding 17K advertisers. Evercore raised target to $600.",
      "drivers": [
        "+32.68% 1M momentum",
        "strong_buy consensus",
        "Criteo acquisition catalyst",
        "P/E 34.05"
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
      "rank": 6,
      "ticker": "CEG",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Constellation Energy rose +14.63% in 1M and +4.71% in 1W, with buy rating (score 1.77) and nuclear deals with Amazon/Google.",
      "drivers": [
        "nuclear PPA catalysts",
        "1M +14.63%",
        "buy consensus",
        "P/E 22.56"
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
      "ticker": "ADI",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "ADI has a strong_buy consensus (1.37), +34% YTD, P/E 35, and a 1.2% dividend yield. Its analog and mixed-signal chips are essential for AI infrastructure, with solid fundamentals and low beta of 1.3.",
      "drivers": [
        "Strong_buy consensus",
        "+34% YTD",
        "P/E 35",
        "AI infrastructure exposure"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 6
    },
    {
      "rank": 8,
      "ticker": "AEP",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "American Electric Power trades at P/E 20.71, YTD +13.28%, with buy rating (score 1.87) and low beta 0.45.",
      "drivers": [
        "YTD +13.28%",
        "buy consensus",
        "P/E 20.71",
        "low beta 0.45"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "utilities",
      "from_group_name": "Utilities",
      "group_rank": 8
    },
    {
      "rank": 9,
      "ticker": "MU",
      "signal": "strong_buy",
      "confidence": 0.79,
      "rationale": "MU is up 167% YTD with a P/E of just 7 (very low) and a strong_buy consensus (1.43). Memory demand from AI and data centers is strong, and the low valuation offers upside despite high beta (2.5).",
      "drivers": [
        "+167% YTD",
        "P/E 7 (undervalued)",
        "Strong_buy consensus",
        "AI memory demand"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": "buy",
      "momentum_score": 0.665,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 8
    },
    {
      "rank": 10,
      "ticker": "PANW",
      "signal": "buy",
      "confidence": 0.78,
      "rationale": "PANW has surged 172% YTD and closed above $500 for the first time after raising its fiscal 2027 revenue guidance to $14.5B+, with 20+ brokerages raising price targets [investing.com]. Although P/E is 879, strong demand for AI-driven cybersecurity and a buy consensus support the rally.",
      "drivers": [
        "+172% YTD",
        "Raised revenue guidance",
        "20+ analyst PT hikes",
        "AI cybersecurity demand"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.687,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 2
    },
    {
      "rank": 11,
      "ticker": "DASH",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "Strong_buy consensus (score 1.48) with +10.75% 1M and +4.35% 1W momentum, though P/E is elevated at 73.59 the analyst outlook is bullish on delivery demand.",
      "drivers": [
        "+10.75% 1M return",
        "strong_buy consensus",
        "delivery demand catalyst"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-discretionary",
      "from_group_name": "Consumer Discretionary",
      "group_rank": 3
    },
    {
      "rank": 12,
      "ticker": "AXON",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Strong +37.96% 1M recovery on public safety tech demand and TASER adoption; analyst consensus is buy with a score of 1.73, though P/E of 141.65 is elevated.",
      "drivers": [
        "+37.96% 1M recovery",
        "buy analyst consensus",
        "public safety tech demand",
        "P/E 141.65 high but justified"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "industrials",
      "from_group_name": "Industrials",
      "group_rank": 4
    },
    {
      "rank": 13,
      "ticker": "MNST",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Good +16% YTD, +5.6% 1M, buy consensus, though P/E 40.5.",
      "drivers": [
        "+16% YTD",
        "+5.6% 1-month",
        "Buy consensus",
        "Momentum"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-staples",
      "from_group_name": "Consumer Staples",
      "group_rank": 5
    },
    {
      "rank": 14,
      "ticker": "SPCX",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Gained +23.32% in 1M on Starship progress and Starlink revenue growth; analyst consensus is buy with a score of 1.72, but P/E of 674.57 is extremely high and market cap is $2.1T.",
      "drivers": [
        "+23.32% 1M",
        "buy analyst score 1.72",
        "Starship & Starlink catalyst",
        "P/E 674.57 extreme"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "industrials",
      "from_group_name": "Industrials",
      "group_rank": 9
    },
    {
      "rank": 15,
      "ticker": "RKLB",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Recovered +22.75% in 1M on launch contract wins and space systems growth; analyst consensus is buy with a score of 1.77, but beta of 3.157 and negative earnings add risk.",
      "drivers": [
        "+22.75% 1M",
        "buy analyst score 1.77",
        "launch contract wins",
        "beta 3.157 high risk"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "industrials",
      "from_group_name": "Industrials",
      "group_rank": 10
    }
  ],
  "momentum_picks": [],
  "previous_picks": [
    {
      "rank": 1,
      "ticker": "AMZN",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "+18.80% YTD, +8.69% 1M, P/E 22.17, strong_buy consensus (an_score 1.32).",
      "drivers": [
        "Strong YTD and 1M momentum",
        "Strong buy analyst consensus",
        "Reasonable P/E 22.17",
        "Large-cap stability"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-discretionary",
      "from_group_name": "Consumer Discretionary",
      "group_rank": 1
    },
    {
      "rank": 2,
      "ticker": "APP",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "AppLovin surged +32.68% in the past month and +12.35% in the past week, with a strong_buy consensus (an_score 1.5) and a pending Criteo acquisition that could boost its consumer advertising business.",
      "drivers": [
        "+32.68% 1M momentum",
        "strong_buy consensus",
        "Criteo acquisition catalyst",
        "low short interest 4.27%"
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
      "rank": 3,
      "ticker": "PANW",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Palo Alto Networks is up +168% YTD and +41.92% in the last month, with a raised sales forecast and a $4.5B AI acquisition driving momentum. Analyst consensus is buy with a median PT of $425, and the stock closed at a record $493.26 on Dec 21.",
      "drivers": [
        "+168% YTD",
        "+41.92% 1M",
        "raised sales forecast",
        "AI acquisition"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": "buy",
      "momentum_score": 0.687,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 1
    },
    {
      "rank": 4,
      "ticker": "META",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Meta Platforms gained +25.03% in the past month and +4.70% in the past week, with a strong_buy consensus (an_score 1.4) and a reasonable P/E of 25.14, driven by strong advertising demand.",
      "drivers": [
        "+25.03% 1M momentum",
        "strong_buy consensus",
        "low P/E 25.14",
        "advertising growth"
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
      "rank": 5,
      "ticker": "FTNT",
      "signal": "buy",
      "confidence": 0.78,
      "rationale": "Fortinet is up +149% YTD and +52.56% in the last month, with TD Cowen raising its PT to $225 on Dec 21. The stock is on pace for its best year ever, supported by AI-driven cybersecurity spending, though the P/E of 66 is elevated.",
      "drivers": [
        "+149% YTD",
        "+52.56% 1M",
        "PT raised to $225",
        "AI cybersecurity tailwind"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.617,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 3
    },
    {
      "rank": 6,
      "ticker": "CSCO",
      "signal": "buy",
      "confidence": 0.76,
      "rationale": "Cisco is up +74% YTD and +41.75% in the last month, with a reasonable P/E of 35.43 and a 1.26% dividend yield. The stock benefits from networking demand tied to AI and cloud infrastructure.",
      "drivers": [
        "+74% YTD",
        "+41.75% 1M",
        "P/E 35.43",
        "dividend yield 1.26%"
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
      "rank": 7,
      "ticker": "DASH",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "+10.75% 1M, +4.35% 1W, strong_buy consensus (an_score 1.48). Food delivery demand resilient.",
      "drivers": [
        "Strong short-term momentum",
        "Strong buy analyst consensus",
        "Food delivery demand",
        "High growth potential"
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
      "rank": 8,
      "ticker": "CEG",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "CEG has a buy consensus (an_score 1.77), +14.6% in 1M, +4.7% in 1W, and 20-year nuclear PPAs with Amazon and Google, though YTD is -20.1% and P/E is 22.6.",
      "drivers": [
        "buy consensus (1.77)",
        "+14.6% 1M momentum",
        "20-year nuclear PPAs with Amazon/Google",
        "P/E 22.6 reasonable"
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
      "rank": 9,
      "ticker": "MNST",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Energy drink leader with +16.1% YTD, +5.6% 1M, P/E 40.5 premium but growth profile supports; analyst buy (score 1.89).",
      "drivers": [
        "+16.1% YTD",
        "+5.6% 1-month",
        "Analyst score 1.89",
        "Category growth"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-staples",
      "from_group_name": "Consumer Staples",
      "group_rank": 6
    },
    {
      "rank": 10,
      "ticker": "SHOP",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Shopify is up +11.82% YTD and +36.04% in the last month, with a buy analyst consensus and low short interest of 1.38%. The stock is benefiting from e-commerce growth and AI integration.",
      "drivers": [
        "+36.04% 1M",
        "low short interest 1.38%",
        "buy consensus",
        "e-commerce AI"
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
      "ticker": "MRNA",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Moderna's extraordinary +750.66% YTD and +10.33% 1M reflect pandemic-related demand, but a hold consensus (score 3.0), no P/E, and high short interest of 9.01% signal extreme risk.",
      "drivers": [
        "+750.66% YTD",
        "+10.33% 1M",
        "hold consensus",
        "short interest 9.01%"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "strong_buy",
      "momentum_score": 1.0,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 9
    },
    {
      "rank": 12,
      "ticker": "CRWV",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "CoreWeave is up +33.90% in the last month and +10.54% in the last week, with a buy analyst consensus. The stock is a pure-play AI cloud provider, but has no P/E and high short interest of 30.63%, adding risk.",
      "drivers": [
        "+33.90% 1M",
        "buy consensus",
        "AI cloud pure-play",
        "high short interest"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 10
    }
  ]
};
