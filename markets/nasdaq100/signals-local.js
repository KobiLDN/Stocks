window.SIGNALS_DATA = {
  "updated": "2026-12-11 08:02",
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
      "rationale": "Cisco delivers +53.48% YTD and +18.27% 1M, with a buy rating (1.82), reasonable P/E of 29.17, and low beta of 1.014, benefiting from networking demand.",
      "drivers": [
        "+53.48% YTD",
        "+18.27% 1M",
        "P/E 29.17",
        "buy analyst"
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
      "rank": 2,
      "ticker": "REGN",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Solid +34.82% YTD and +13.16% 1M with a reasonable P/E of 22.35 and buy consensus (an_score 1.79).",
      "drivers": [
        "Strong YTD",
        "Reasonable P/E",
        "Positive 1M momentum",
        "Buy consensus"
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
      "rank": 3,
      "ticker": "XEL",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "+7.91% YTD, P/E 18.16, dividend 3.04%, analyst strong_buy (1.45). Low beta 0.34, stable regulated utility.",
      "drivers": [
        "Strong_buy rating 1.45",
        "Low beta 0.34",
        "Reasonable P/E 18.16",
        "Stable dividend"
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
      "rank": 4,
      "ticker": "PANW",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Palo Alto Networks surged +138.39% YTD and +34.55% 1M, with analyst buy (1.64) and catalysts from AI threat surge and post-quantum refresh cycle [ph.investing.com], though P/E is high at 770.",
      "drivers": [
        "+138.39% YTD",
        "+34.55% 1M",
        "AI threat catalyst",
        "buy analyst"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.553,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 3
    },
    {
      "rank": 5,
      "ticker": "PDD",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Strong 1M rebound (+10.15%), very low P/E of 9.6, and negative beta (-0.114) offers portfolio diversification; analyst consensus is Buy.",
      "drivers": [
        "+10.15% 1M rebound",
        "P/E 9.6 value",
        "Negative beta diversifier",
        "Buy consensus"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-discretionary",
      "from_group_name": "Consumer Discretionary",
      "group_rank": 3
    },
    {
      "rank": 6,
      "ticker": "ALNY",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Despite -56.36% YTD, a low P/E of 8.76 and +14.43% 1M recovery signal value; analyst consensus is buy (an_score 1.83).",
      "drivers": [
        "Low P/E",
        "Monthly recovery",
        "Buy consensus",
        "Potential value"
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
      "rank": 7,
      "ticker": "META",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "Strong buy signal (an_score 1.40) with stable 1y return and recent 1w +3.5% momentum; large cap with reasonable P/E 21.4.",
      "drivers": [
        "strong_buy analyst consensus",
        "stable performance",
        "1w +3.5% momentum",
        "large cap stability"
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
      "rank": 8,
      "ticker": "CMCSA",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Attractive value with low P/E 8.3 and high dividend 5.0%; recent 1m +6.2% and 1w +5.5% momentum despite flat YTD.",
      "drivers": [
        "low P/E 8.3",
        "high dividend 5.0%",
        "1m +6.2% momentum",
        "1w +5.5% momentum"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "communication-services",
      "from_group_name": "Communication Services",
      "group_rank": 9
    },
    {
      "rank": 9,
      "ticker": "FANG",
      "signal": "strong_buy",
      "confidence": 0.65,
      "rationale": "YTD +22.92%, strong_buy consensus (score 1.5), 1M +2.02% momentum, and div 2.61%.",
      "drivers": [
        "strong_buy consensus",
        "YTD +22.92%",
        "1M +2.02%",
        "div 2.61%"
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
      "ticker": "WDC",
      "signal": "strong_buy",
      "confidence": 0.65,
      "rationale": "Western Digital shows +72.53% YTD and +2.66% 1M, with a strong_buy rating (1.5) and low P/E of 10.5, though beta is high at 2.37.",
      "drivers": [
        "+72.53% YTD",
        "P/E 10.5",
        "strong_buy analyst",
        "+2.66% 1M"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 9
    },
    {
      "rank": 11,
      "ticker": "AXON",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Axon Enterprise has rebounded +27.36% 1M and +6.86% 1W despite a Q3 miss and Dedrone delays; revenue still grew 28% to $909M, software revenue +43%, and analyst consensus remains buy (score 1.71) with a price target of $527.21.",
      "drivers": [
        "Revenue +28% to $909M",
        "Software revenue +43%",
        "+27.36% 1M rebound",
        "Buy consensus"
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
      "rank": 12,
      "ticker": "STX",
      "signal": "strong_buy",
      "confidence": 0.6,
      "rationale": "Seagate has +83.82% YTD and +0.59% 1M, with a strong_buy rating (1.5) and P/E of 26.46, benefiting from storage demand.",
      "drivers": [
        "+83.82% YTD",
        "P/E 26.46",
        "strong_buy analyst",
        "storage demand"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 10
    },
    {
      "rank": 13,
      "ticker": "FTNT",
      "signal": "buy",
      "confidence": 0.5,
      "rationale": "Fortinet gained +115.83% YTD and +38.70% 1M, with catalysts from Truist price target [seekingalpha.com] despite analyst hold (2.86) and vulnerability news [helpnetsecurity.com]; P/E 56.01.",
      "drivers": [
        "+115.83% YTD",
        "+38.70% 1M",
        "Truist catalyst",
        "strong momentum"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 7
    }
  ],
  "momentum_picks": [],
  "previous_picks": [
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
  ]
};
