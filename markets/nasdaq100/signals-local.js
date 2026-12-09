window.SIGNALS_DATA = {
  "updated": "2026-12-09 08:01",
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
      "ticker": "PANW",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "YTD +155.76%, 1M +50.11%, analyst buy consensus with an_score 1.64; NSA post-quantum push and Mizuho target raise to $510 (10% upside) drive strong momentum despite high P/E of 798.",
      "drivers": [
        "YTD +155.76%",
        "1M +50.11%",
        "NSA encryption catalyst",
        "Mizuho target $510"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.622,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 1
    },
    {
      "rank": 2,
      "ticker": "META",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Strong buy analyst (an_score 1.40), +8.27% 1-month move, and dominant position in digital advertising with $1.69T market cap.",
      "drivers": [
        "strong_buy analyst (1.40)",
        "+8.27% 1-month",
        "dominant ad platform",
        "low short interest 2.71%"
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
      "ticker": "CRWD",
      "signal": "buy",
      "confidence": 0.82,
      "rationale": "YTD +119.50%, 1M +18.59%, analyst buy (an_score 1.59); 28% organic revenue growth with 6th straight acceleration, Mizuho target raised to $300, and post-quantum tailwind.",
      "drivers": [
        "YTD +119.50%",
        "28% organic revenue growth",
        "Mizuho target $300",
        "post-quantum catalyst"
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
      "rank": 4,
      "ticker": "AMZN",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "+12.4% YTD, +14% 1Y, P/E 21, strong_buy consensus.",
      "drivers": [
        "+12.4% YTD",
        "+14% 1-year",
        "P/E 21",
        "strong_buy analyst"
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
      "rank": 5,
      "ticker": "CCEP",
      "signal": "buy",
      "confidence": 0.78,
      "rationale": "Strong +38.27% YTD and +6.85% 1M, P/E 23.63, with Barclays raising price target to $124; robust pricing power in non-alcoholic beverages.",
      "drivers": [
        "+38.27% YTD",
        "+6.85% 1M",
        "Barclays price target raise",
        "P/E 23.63"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-staples",
      "from_group_name": "Consumer Staples",
      "group_rank": 3
    },
    {
      "rank": 6,
      "ticker": "CSCO",
      "signal": "buy",
      "confidence": 0.78,
      "rationale": "YTD +54.71%, 1M +24.68%, no analyst rating; strong networking demand, P/E 31.12, 1.52% dividend yield, and post-quantum encryption upgrade cycle supports multiyear spending.",
      "drivers": [
        "YTD +54.71%",
        "1M +24.68%",
        "P/E 31.12",
        "post-quantum cycle"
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
      "rank": 7,
      "ticker": "REGN",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Dupixent sales +35% to $6.54B in Q3, Argus raises PT to $1,050; +38% YTD, +17% 1M, P/E 23.4x, pipeline cenvacibart with $2-4B peak potential [investing.com](https://uk.investing.com/news/stock-market-news/argus-raises-regeneron-stock-price-target-on-dupixent-strength-93CH-4995686).",
      "drivers": [
        "Dupixent sales +35%",
        "Argus PT $1,050",
        "+38% YTD, +17% 1M",
        "P/E 23.4x"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 3
    },
    {
      "rank": 8,
      "ticker": "CMCSA",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Upgraded to buy by Wolfe Research, +11.97% 1-month move, low P/E 7.96, high dividend 5.25%, and catalyst from AT&T's broadband stumble.",
      "drivers": [
        "Wolfe upgrade to buy",
        "+11.97% 1-month",
        "low P/E 7.96",
        "high dividend 5.25%"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "communication-services",
      "from_group_name": "Communication Services",
      "group_rank": 6
    },
    {
      "rank": 9,
      "ticker": "APP",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "Strong buy consensus per BTIG with $705 target, +11.40% 1-day move, but -37% 1-year return; advertising recovery play.",
      "drivers": [
        "strong_buy consensus",
        "+11.40% 1-day",
        "advertising recovery",
        "price target $705"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "communication-services",
      "from_group_name": "Communication Services",
      "group_rank": 8
    },
    {
      "rank": 10,
      "ticker": "FANG",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "YTD +23.32%, P/E 24.24, buy consensus 1.53; disciplined capital returns and production growth.",
      "drivers": [
        "+23.32% YTD",
        "buy consensus (1.53)",
        "capital discipline"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "energy",
      "from_group_name": "Energy",
      "group_rank": 8
    },
    {
      "rank": 11,
      "ticker": "FTNT",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "YTD +132.41%, 1M +55.30%, analyst hold (an_score 2.86); NSA tailwind and Mizuho target $140 but Underperform rating, stretched valuation at P/E 60.31 and 20% revenue growth.",
      "drivers": [
        "YTD +132.41%",
        "1M +55.30%",
        "NSA catalyst",
        "Mizuho target $140"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.529,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 4
    },
    {
      "rank": 12,
      "ticker": "AXON",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Axon Enterprise has -30.02% YTD but a strong 1M rebound of +26.97% and a buy analyst consensus (score 1.71). Software growth accelerated to 43% and future contracted bookings rose 39% to $15.8B, suggesting a bottom.",
      "drivers": [
        "+27% 1M rebound",
        "Buy consensus",
        "43% software growth",
        "$15.8B contracted bookings"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "industrials",
      "from_group_name": "Industrials",
      "group_rank": 6
    },
    {
      "rank": 13,
      "ticker": "MAR",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "+40.4% YTD, +51% 1Y, P/E 43.1, strong travel demand.",
      "drivers": [
        "+40.4% YTD",
        "+51% 1-year",
        "P/E 43.1",
        "travel demand"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-discretionary",
      "from_group_name": "Consumer Discretionary",
      "group_rank": 9
    },
    {
      "rank": 14,
      "ticker": "ALNY",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Deep value with P/E 9.0x, +14% 1M recovery from -55% YTD; analyst score 1.83 (buy) and RNAi platform catalysts could drive further upside.",
      "drivers": [
        "P/E 9.0x",
        "+14% 1M recovery",
        "RNAi platform",
        "Analyst consensus buy"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 7
    }
  ],
  "momentum_picks": [],
  "previous_picks": [
    {
      "rank": 1,
      "ticker": "CCEP",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Coca-Cola Europacific Partners has rallied +37% YTD and +37% over 1 year, with a 1-month gain of +5.9% and a low beta of 0.44. The EU antitrust probe is a near-term overhang, but strong momentum and a 2.1% yield support the buy case.",
      "drivers": [
        "+37% YTD",
        "low beta 0.44",
        "strong momentum",
        "2.1% dividend yield"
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
      "rank": 2,
      "ticker": "FTNT",
      "signal": "strong_buy",
      "confidence": 0.82,
      "rationale": "Fortinet surged +124.47% YTD and +37.76% 1M, driven by a Scotiabank upgrade citing post-quantum cryptography opportunity and a BTIG price target raise to $199; Q3 EPS beat of $0.91 vs $0.86 and 20.5% revenue growth reinforce the momentum.",
      "drivers": [
        "+124.47% YTD",
        "+37.76% 1M",
        "Scotiabank upgrade",
        "Q3 beat"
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
      "rank": 3,
      "ticker": "GOOGL",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Alphabet (GOOGL) trades at a cheap P/E of 14.9 with a strong_buy consensus (score 1.39). YTD is -8.6%, but the valuation and advertising recovery offer upside.",
      "drivers": [
        "P/E 14.9",
        "strong_buy analyst consensus",
        "advertising recovery",
        "low valuation"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "communication-services",
      "from_group_name": "Communication Services",
      "group_rank": 9
    },
    {
      "rank": 4,
      "ticker": "META",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Meta Platforms has a strong_buy consensus (score 1.40), P/E of 20.6, and a stable YTD of -5%. Its advertising platform and cost discipline support a favorable risk/reward.",
      "drivers": [
        "strong_buy analyst consensus",
        "P/E 20.6",
        "stable YTD",
        "advertising platform strength"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "communication-services",
      "from_group_name": "Communication Services",
      "group_rank": 10
    },
    {
      "rank": 5,
      "ticker": "XEL",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "'Strong Buy' consensus (1.45), very low beta (0.339), solid YTD (+13.26%), and stable fundamentals.",
      "drivers": [
        "Strong Buy consensus (an_score 1.45)",
        "Low beta 0.339",
        "YTD +13.26%"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "utilities",
      "from_group_name": "Utilities",
      "group_rank": 10
    },
    {
      "rank": 6,
      "ticker": "PANW",
      "signal": "buy",
      "confidence": 0.78,
      "rationale": "Palo Alto Networks has +153.32% YTD and +34.07% 1M, riding the cybersecurity wave with a buy consensus; its platformization strategy and post-quantum tailwinds support continued strength despite a high P/E.",
      "drivers": [
        "+153.32% YTD",
        "+34.07% 1M",
        "cybersecurity demand",
        "buy consensus"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.612,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 3
    },
    {
      "rank": 7,
      "ticker": "REGN",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "FDA approval for Livsayis (cemdisiran) in myasthenia gravis and strong ASH 2026 data; +32.64% YTD, P/E 22.52, analyst score 1.82 (buy). New hematology data supports pipeline breadth [seekingalpha.com](https://seekingalpha.com/news/4674628-regeneron-alnylam-myasthenia-gravis-drug-approved).",
      "drivers": [
        "FDA approval for MG therapy",
        "ASH 2026 data readouts",
        "P/E 22.5 attractive",
        "diversified pipeline"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 3
    },
    {
      "rank": 8,
      "ticker": "ALNY",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Partnered Livsayis (cemdisiran) approved for MG; +9.68% 1M, P/E 8.92, analyst score 1.83 (buy). RNAi platform validated with Regeneron deal, though YTD -55.57% reflects prior weakness.",
      "drivers": [
        "MG drug approval catalyst",
        "P/E 8.9 value entry",
        "RNAi platform validation",
        "1M momentum +9.7%"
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
      "rank": 9,
      "ticker": "COST",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Costco continues to deliver strong momentum with a +32.5% YTD return and +28% over 1 year, supported by a 1-month gain of +8.6%. Despite a high P/E of 53.2, its consistent traffic growth and membership model justify the premium.",
      "drivers": [
        "+32.5% YTD",
        "strong 1-month",
        "consistent growth",
        "low short interest"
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
      "ticker": "FANG",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Roth upgrade to Buy [tipranks.com](https://www.tipranks.com/news/cop-pr-and-fang-stocks-rise-as-roth-capital-upgrades-to-buy-after-recent-pullback), analyst score 1.53, YTD +24.19%.",
      "drivers": [
        "Roth upgrade",
        "analyst score 1.53",
        "YTD +24%",
        "dividend 2.6%"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "energy",
      "from_group_name": "Energy",
      "group_rank": 6
    },
    {
      "rank": 11,
      "ticker": "TTWO",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "Take-Two has the best analyst score (1.21 strong_buy) and gained +11.2% in the past month. Anticipation of major game releases (e.g., GTA6) supports the bullish outlook.",
      "drivers": [
        "strong_buy analyst score 1.21",
        "+11.2% 1M",
        "upcoming game releases",
        "low beta 0.82"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "communication-services",
      "from_group_name": "Communication Services",
      "group_rank": 6
    },
    {
      "rank": 12,
      "ticker": "APP",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "AppLovin led the communication services sector rebound with a +42.6% 1M surge, but YTD is -42.5% and beta is high at 2.2. Analyst consensus is buy, but risk is elevated.",
      "drivers": [
        "+42.6% 1M momentum",
        "buy analyst consensus",
        "sector rebound leader",
        "high beta 2.2"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "communication-services",
      "from_group_name": "Communication Services",
      "group_rank": 7
    },
    {
      "rank": 13,
      "ticker": "LIN",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "YTD +25.65%, P/E 35.12, analyst buy, large cap industrial gases.",
      "drivers": [
        "YTD +25.65%",
        "analyst buy",
        "P/E 35.12",
        "low beta 0.663"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "materials",
      "from_group_name": "Materials",
      "group_rank": 10
    },
    {
      "rank": 14,
      "ticker": "TSLA",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "Tesla has strong momentum (+6.61% 1M, +2.66% 1W) but a very high P/E of 451.26 and high beta of 1.713, making it a high-risk, high-reward pick driven by EV adoption and AI catalysts.",
      "drivers": [
        "Strong 1M momentum +6.61%",
        "High beta 1.713",
        "High P/E 451.26",
        "Buy analyst consensus"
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
