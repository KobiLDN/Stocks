window.SIGNALS_DATA = {
  "updated": "2026-12-30 08:03",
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
      "rationale": "Strong buy consensus with an analyst score of 1.32, +18.70% YTD, and a reasonable P/E of 22.13; recent news of a UK Autos launch and a raised Oppenheimer price target to $310 provide fresh catalysts.",
      "drivers": [
        "strong_buy consensus (an_score 1.32)",
        "+18.70% YTD",
        "P/E 22.13",
        "UK Autos expansion & Oppenheimer target raise"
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
      "ticker": "META",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "META has strong momentum with +14.89% in the past month and +9.76% YTD, supported by a strong_buy consensus (an_score 1.4) and a reasonable P/E of 24.64. The company continues to benefit from robust digital ad spending and AI-driven engagement.",
      "drivers": [
        "+14.89% 1M momentum",
        "strong_buy consensus",
        "P/E 24.64",
        "digital ad tailwinds"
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
      "ticker": "AVGO",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Broadcom is up 15.84% YTD and 27.65% in the last month, with a P/E of 42.75 and a strong_buy consensus (score 1.29), driven by AI chip demand and networking growth.",
      "drivers": [
        "+15.84% YTD",
        "+27.65% 1M",
        "strong_buy consensus",
        "AI chip demand"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 7
    },
    {
      "rank": 4,
      "ticker": "APP",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "APP surged +23.73% in the past month and +70.07% over 90 days, with a strong_buy consensus and a BTIG price target of $705 implying 43% upside. The pure-play AI ad platform story is gaining traction despite YTD weakness.",
      "drivers": [
        "+23.73% 1M momentum",
        "strong_buy consensus",
        "BTIG $705 PT",
        "AI ad platform pivot"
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
      "ticker": "CEG",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Constellation Energy has a buy consensus (1.77) and a 17.10% 1-month rebound after a 30% YTD decline, with long-term nuclear contracts extending into the 2040s and P/E of 22.41.",
      "drivers": [
        "17.10% 1M rebound",
        "buy consensus 1.77",
        "long-term nuclear PPAs",
        "P/E 22.41"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "utilities",
      "from_group_name": "Utilities",
      "group_rank": 2
    },
    {
      "rank": 6,
      "ticker": "CSCO",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Cisco is up 78.43% YTD and 39.07% in the last month, with a P/E of 35.89 and a 1.24% dividend yield, benefiting from the post-quantum compute security upgrade cycle and strong demand for networking equipment.",
      "drivers": [
        "+78.43% YTD",
        "+39.07% 1M",
        "P/E 35.89",
        "post-quantum security catalyst"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 2
    },
    {
      "rank": 7,
      "ticker": "MNST",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Upgraded to Overweight by Piper Sandler (PT $74) and to Buy by Deutsche Bank (PT $50); +4% in a month, +15.6% YTD, improving growth visibility.",
      "drivers": [
        "Analyst upgrades",
        "Monthly momentum",
        "Revenue growth beat",
        "Global shipment gains"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-staples",
      "from_group_name": "Consumer Staples",
      "group_rank": 2
    },
    {
      "rank": 8,
      "ticker": "PANW",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Palo Alto Networks is up 175.63% YTD and 38.43% in the last month, with a P/E of 890.72 reflecting extreme valuation, but the company's 39% revenue growth and 66% growth in next-gen security ARR, plus analyst upgrades (BofA $560 target) and strong demand for cybersecurity, make it a top momentum pick despite stretched multiples.",
      "drivers": [
        "+175.63% YTD",
        "+38.43% 1M",
        "39% revenue growth",
        "strong_buy analyst consensus"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.701,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 1
    },
    {
      "rank": 9,
      "ticker": "FTNT",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Fortinet is up 161.94% YTD and 49.13% in the last month, with a P/E of 67.98, but the analyst consensus is 'hold' (score 2.89), suggesting caution despite strong momentum in the cybersecurity sector.",
      "drivers": [
        "+161.94% YTD",
        "+49.13% 1M",
        "P/E 67.98",
        "hold analyst consensus"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.647,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 3
    },
    {
      "rank": 10,
      "ticker": "XEL",
      "signal": "strong_buy",
      "confidence": 0.6,
      "rationale": "Xcel Energy has a strong_buy consensus (1.43), 11.27% YTD, P/E of 18.59, and a 2.97% dividend yield, though short interest is elevated at 10.33%.",
      "drivers": [
        "strong_buy consensus",
        "P/E 18.59",
        "dividend yield 2.97%",
        "short interest 10.33%"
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
      "ticker": "AXON",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "1-month +18.20% despite YTD -24.35%; analyst consensus buy (score 1.73) but P/E of 138.14 is stretched; Q3 revenue grew 28% YoY and software revenue +43%.",
      "drivers": [
        "+18.20% 1M",
        "buy consensus 1.73",
        "Q3 revenue +28%",
        "software revenue +43%"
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
      "rank": 12,
      "ticker": "CRWV",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "CoreWeave is down 21.16% YTD but up 27.88% in the last month, with a P/E of null (negative earnings), but the buy consensus (score 1.82) and recent momentum in AI cloud services support a speculative pick.",
      "drivers": [
        "-21.16% YTD",
        "+27.88% 1M",
        "buy consensus",
        "AI cloud momentum"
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
      "rank": 13,
      "ticker": "MRNA",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "YTD +751.14%, 1M +9.78%, 1D +6.89%, extraordinary momentum driven by pandemic resurgence; P/E negative, high risk but strong short-term catalyst.",
      "drivers": [
        "+751% YTD",
        "1M +9.8%",
        "pandemic catalyst",
        "high momentum"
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
  ]
};
