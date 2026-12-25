window.SIGNALS_DATA = {
  "updated": "2026-12-25 08:03",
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
  ],
  "momentum_picks": [],
  "previous_picks": [
    {
      "rank": 1,
      "ticker": "MU",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "Micron has +180.50% YTD, a P/E of just 6.98, and a strong_buy consensus (an_score 1.46), offering exceptional value and momentum in semiconductors.",
      "drivers": [
        "+180.50% YTD",
        "P/E 6.98",
        "strong_buy consensus",
        "low short interest 2.16%"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": "buy",
      "momentum_score": 0.721,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 1
    },
    {
      "rank": 2,
      "ticker": "SNDK",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "SanDisk leads with +209.55% YTD, a P/E of 5.52, and a strong_buy rating (an_score 1.48), combining explosive growth with deep value.",
      "drivers": [
        "+209.55% YTD",
        "P/E 5.52",
        "strong_buy consensus",
        "low short interest 5.12%"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": "buy",
      "momentum_score": 0.837,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 2
    },
    {
      "rank": 3,
      "ticker": "APP",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Strong momentum (+42.5% 1M, +14.9% 1W) driven by a binding offer for Criteo and multiple analyst upgrades; consensus Strong Buy with an average price target of $507.45, and P/E of 33.4 is reasonable given 55.5% revenue growth.",
      "drivers": [
        "+42.5% 1-month momentum",
        "Criteo acquisition catalyst",
        "Strong Buy consensus",
        "55.5% revenue growth"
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
      "rank": 4,
      "ticker": "WDC",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "Western Digital gained +113.06% YTD, has a P/E of 12.89, and a buy rating (an_score 1.54), driven by storage demand in AI data centers.",
      "drivers": [
        "+113.06% YTD",
        "P/E 12.89",
        "buy consensus",
        "low short interest 3.24%"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 5
    },
    {
      "rank": 5,
      "ticker": "RKLB",
      "signal": "strong_buy",
      "confidence": 0.82,
      "rationale": "Rocket Lab completed its transformative Iridium acquisition and launched its first mission under a $266M Space Force contract, with a 100% success rate on 23 launches in 2026; the stock gained +34.6% in the past month and analyst consensus is Buy (score 1.77).",
      "drivers": [
        "Iridium acquisition closed",
        "$266M Space Force contract",
        "+34.6% 1M momentum",
        "100% launch success rate"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "industrials",
      "from_group_name": "Industrials",
      "group_rank": 2
    },
    {
      "rank": 6,
      "ticker": "AMZN",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Amazon shows strong momentum with +16.81% YTD, +9.24% 1M, and a strong_buy analyst consensus (score 1.32), supported by a P/E of 22.06 and massive market cap of $2.95T.",
      "drivers": [
        "Strong YTD and 1M momentum",
        "Strong buy consensus",
        "Low P/E relative to growth",
        "Broadline retail leader"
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
      "rank": 7,
      "ticker": "META",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Strong momentum (+28.9% 1M, +9.6% 1W) with a strong_buy consensus and a reasonable P/E of 25.0; benefits from robust digital advertising spend and AI-driven engagement.",
      "drivers": [
        "+28.9% 1-month momentum",
        "Strong Buy consensus",
        "P/E 25.0",
        "Digital ad tailwinds"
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
      "rank": 8,
      "ticker": "STX",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Seagate Technology is up +122.84% YTD with a P/E of 30.88 and a buy rating (an_score 1.54), capitalizing on HDD demand for cloud and AI.",
      "drivers": [
        "+122.84% YTD",
        "P/E 30.88",
        "buy consensus",
        "low short interest 3.42%"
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
      "rank": 9,
      "ticker": "AXON",
      "signal": "buy",
      "confidence": 0.78,
      "rationale": "Axon Enterprise rebounded +53% in the past month and +13.7% in the past week, with a Buy consensus (score 1.73); the stock benefits from strong law-enforcement and defense demand for its TASER and cloud evidence platforms.",
      "drivers": [
        "+53% 1M rebound",
        "defense & public safety demand",
        "Buy analyst consensus",
        "strong weekly momentum"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "industrials",
      "from_group_name": "Industrials",
      "group_rank": 3
    },
    {
      "rank": 10,
      "ticker": "CEG",
      "signal": "buy",
      "confidence": 0.78,
      "rationale": "Explosive 1-week rally of +19.10% and +18.25% 1M on strong_buy consensus, with analysts seeing 26.6% upside to $338; nuclear fleet positioned for data centre contracts.",
      "drivers": [
        "+19.10% 1W",
        "consensus price target $338, 26.6% upside",
        "P/E 22.49",
        "nuclear & data centre catalyst"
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
      "rank": 11,
      "ticker": "ALNY",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Alnylam has attractive valuation with P/E of 8.75 and +20.48% 1M momentum, supported by positive interim Phase 1b data for brezosiran in Huntington's disease and a buy consensus (score 1.83).",
      "drivers": [
        "P/E 8.75",
        "+20.48% 1M",
        "positive HD trial data",
        "buy consensus"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 4
    },
    {
      "rank": 12,
      "ticker": "MRVL",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "Marvell Technology is up +106.16% YTD, P/E 101.59, with a strong_buy rating (an_score 1.40), benefiting from custom AI silicon and data center growth.",
      "drivers": [
        "+106.16% YTD",
        "strong_buy consensus (1.40)",
        "high 1M return +43.03%",
        "low short interest 4.79%"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 8
    },
    {
      "rank": 13,
      "ticker": "DASH",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "DoorDash has a strong_buy consensus (score 1.48) and strong 1M momentum (+15.05%), though P/E is elevated at 72.87; YTD is -22.48% offering a potential turnaround.",
      "drivers": [
        "Strong buy consensus",
        "Strong 1M momentum",
        "Potential turnaround play",
        "Food delivery demand"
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
      "rank": 14,
      "ticker": "BKR",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "BKR has a strong_buy consensus (an_score 1.50), +7% YTD, +8% 1W, and a P/E of 16.4, with a 2% dividend yield, offering a balanced risk/reward in equipment & services.",
      "drivers": [
        "strong_buy consensus",
        "P/E 16.4",
        "+8% 1W",
        "2% dividend yield"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "energy",
      "from_group_name": "Energy",
      "group_rank": 6
    },
    {
      "rank": 15,
      "ticker": "PANW",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Palo Alto Networks soared +167.79% YTD (P/E 864.7) and maintains a buy rating (an_score 1.65); recent earnings beat and raised guidance [investing.com](https://www.investing.com/news/stock-market-news/palo-altos-raised-sales-forecast-powers-cybersecurity-stock-rally-5038632) reinforce its AI security leadership.",
      "drivers": [
        "+167.79% YTD",
        "buy consensus (1.65)",
        "earnings beat & raised guidance",
        "low short interest 2.9%"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.67,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 9
    },
    {
      "rank": 16,
      "ticker": "MRNA",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Moderna has exceptional +733.03% YTD and +25.98% 1M returns, but a hold consensus (score 3.0) and high short interest of 9.01% indicate caution; Morgan Stanley rates it Equal-Weight.",
      "drivers": [
        "+733.03% YTD",
        "+25.98% 1M",
        "hold consensus",
        "high short interest 9.01%"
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
      "rank": 17,
      "ticker": "NBIS",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "Strong momentum (+22.2% 1M, +17.7% 1W) driven by AI infrastructure demand; high beta of 1.66 and no P/E reflect growth stage, but buy consensus supports the pick.",
      "drivers": [
        "+22.2% 1-month momentum",
        "AI infrastructure catalyst",
        "Buy consensus",
        "High beta 1.66"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "communication-services",
      "from_group_name": "Communication Services",
      "group_rank": 8
    },
    {
      "rank": 18,
      "ticker": "TSLA",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "Tesla has strong 1M momentum (+13.22%) and a buy analyst consensus (score 2.32), but P/E is extremely high at 435.73; YTD is -12.94% and benefits from EV and autonomy growth.",
      "drivers": [
        "Strong 1M momentum",
        "Buy analyst consensus",
        "EV and autonomy growth",
        "China car ban tailwind"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-discretionary",
      "from_group_name": "Consumer Discretionary",
      "group_rank": 9
    }
  ]
};
