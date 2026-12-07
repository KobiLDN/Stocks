window.SIGNALS_DATA = {
  "updated": "2026-12-07 08:02",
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
  ],
  "momentum_picks": [],
  "previous_picks": [
    {
      "rank": 1,
      "ticker": "ABNB",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Strong Q3 beat with revenue +19% YoY, EPS $3.16 vs $2.21, and a new $12B buyback; YTD +34.23%, 1M +9.12%, analyst consensus Buy with an_score 1.88.",
      "drivers": [
        "+34% YTD",
        "Q3 revenue +19% YoY",
        "$12B buyback",
        "analyst consensus Buy"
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
      "ticker": "FTNT",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Surged +11.3% on Dec 3 as TD Cowen highlighted strong product fit for post-quantum encryption; +107% YTD, P/E 54.3, with accelerating momentum (+28.5% 1M).",
      "drivers": [
        "encryption catalyst",
        "+107% YTD",
        "strong product fit",
        "+28.5% 1M"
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
      "rank": 3,
      "ticker": "TMUS",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "1M +10.04%, P/E 16.54, low beta 0.38, analyst buy, and a quarterly dividend of $1.17 per share was declared on Dec 3, 2026 [investor.t-mobile.com].",
      "drivers": [
        "1M +10.04%",
        "P/E 16.54",
        "low beta 0.38",
        "dividend declared"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "communication-services",
      "from_group_name": "Communication Services",
      "group_rank": 4
    },
    {
      "rank": 4,
      "ticker": "TTWO",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Strong_buy with best analyst score of 1.21, 1M +17.54%, low short 5.06%, and YTD -10.48% offers a recovery play.",
      "drivers": [
        "strong_buy",
        "analyst score 1.21",
        "1M +17.54%",
        "low short 5.06%"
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
      "rank": 5,
      "ticker": "HON",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Low P/E 11.51, YTD +17.93%, buy consensus, diversified industrial with margin expansion potential.",
      "drivers": [
        "P/E 11.51",
        "YTD +17.93%",
        "Buy consensus"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "industrials",
      "from_group_name": "Industrials",
      "group_rank": 10
    },
    {
      "rank": 6,
      "ticker": "ALNY",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Rebounding strongly with +10.66% 1M and +7.46% 1D after naming a Biogen executive as commercial chief; attractive P/E of 8.93 and buy consensus (an_score 1.83) [seekingalpha.com](https://seekingalpha.com/market-news/biotech-stocks).",
      "drivers": [
        "P/E 8.93",
        "+10.66% 1M",
        "new commercial chief",
        "buy consensus"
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
      "rank": 7,
      "ticker": "CCEP",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "+36.7% YTD, +9.97% 1M, P/E 22.69, analyst buy. Strong YTD and recent momentum with reasonable valuation.",
      "drivers": [
        "+36.7% YTD",
        "+9.97% 1M",
        "P/E 22.69",
        "analyst buy"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-staples",
      "from_group_name": "Consumer Staples",
      "group_rank": 4
    },
    {
      "rank": 8,
      "ticker": "GOOGL",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "Strong_buy, P/E 15.15, 1W +6.81%, YTD -6.62% but recovering, low beta 1.23.",
      "drivers": [
        "strong_buy",
        "P/E 15.15",
        "1W +6.81%",
        "low beta 1.23"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "communication-services",
      "from_group_name": "Communication Services",
      "group_rank": 7
    },
    {
      "rank": 9,
      "ticker": "PCAR",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "1M +11.23%, P/E 21.7, buy consensus, benefiting from strong truck demand and infrastructure spending.",
      "drivers": [
        "1M +11.23%",
        "P/E 21.7",
        "Buy consensus"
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
      "rank": 10,
      "ticker": "LIN",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "YTD +25.47%, P/E 35.11, buy (1.66) with low beta 0.68.",
      "drivers": [
        "YTD +25.47%",
        "P/E 35.11",
        "buy consensus",
        "low beta"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "materials",
      "from_group_name": "Materials",
      "group_rank": 9
    },
    {
      "rank": 11,
      "ticker": "PANW",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Hit 52-week high after earnings beat ($1.05 vs $0.97) and +39.2% revenue growth; +151% YTD, +31.9% 1M, but P/E 830 is extreme; analyst buy (score 1.64).",
      "drivers": [
        "earnings beat",
        "+151% YTD",
        "encryption beneficiary",
        "high P/E risk"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.602,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 4
    },
    {
      "rank": 12,
      "ticker": "META",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "Strong_buy, P/E 20.82, 1W +2.89%, YTD -4.69%, low short 2.71%.",
      "drivers": [
        "strong_buy",
        "P/E 20.82",
        "1W +2.89%",
        "low short 2.71%"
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
      "rank": 13,
      "ticker": "CEG",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "Constellation Energy has a strong buy rating (analyst score 1.72) and a 1W +11.99% surge, with P/E 21.38; YTD -24.97% offers a potential turnaround play on nuclear and data center growth.",
      "drivers": [
        "analyst score 1.72",
        "1W +11.99%",
        "P/E 21.38",
        "nuclear/data center"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "utilities",
      "from_group_name": "Utilities",
      "group_rank": 10
    }
  ]
};
