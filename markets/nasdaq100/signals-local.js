window.SIGNALS_DATA = {
  "updated": "2026-11-30 08:01",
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
      "ticker": "IDXX",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "IDEXX reported Q3 revenue growth of 10% and raised 2026 EPS guidance to $14.96-$15.16; stock rallied +27.77% in 1M and has strong recurring revenue momentum.",
      "drivers": [
        "+27.77% 1M momentum",
        "raised EPS guidance",
        "10% revenue growth",
        "strong commercial execution"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 2
    },
    {
      "rank": 2,
      "ticker": "WMT",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "Walmart reported Q3 FY27 revenue growth of 5.2% and raised its outlook, with a 12.09% 1M gain, P/E 50.43, and a strong buy consensus (an_score 1.55).",
      "drivers": [
        "Q3 revenue +5.2%",
        "raised FY27 outlook",
        "12.09% 1M gain",
        "strong buy consensus"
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
      "rank": 3,
      "ticker": "TTWO",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Strong buy consensus (an_score 1.21) with +17.89% 1M momentum and +10.34% weekly gain; average price target $285.48 implies 24% upside per [metacap.si](https://metacap.si/stocks/ttwo/forecast/).",
      "drivers": [
        "strong_buy consensus",
        "lowest an_score 1.21",
        "+17.89% 1M return",
        "24% upside to target"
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
      "ticker": "REGN",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "Regeneron presented positive Phase 1/2 CIDEB siRNA data at AASLD showing up to 80% liver fat reduction in MASLD patients; stock gained +22.12% in 1M and has a P/E of 21.71.",
      "drivers": [
        "+22.12% 1M momentum",
        "positive CIDEB siRNA data",
        "P/E 21.71",
        "buy analyst consensus"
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
      "rank": 5,
      "ticker": "APP",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Buy consensus (an_score 1.55) with explosive +53.56% 1M and +5.35% daily gain; high beta 2.5 but P/E 25.5 is reasonable for ad-tech growth.",
      "drivers": [
        "+53.56% 1M return",
        "buy consensus",
        "P/E 25.5",
        "high momentum"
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
      "rank": 6,
      "ticker": "CMCSA",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Hold consensus but compelling value with P/E 8.15, 5.06% dividend yield, and +20.91% 1M rebound; recent investor conference participation signals confidence per [cmcsa.com](https://www.cmcsa.com/investor-news).",
      "drivers": [
        "P/E 8.15",
        "5.06% dividend yield",
        "+20.91% 1M return",
        "low beta 0.707"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "communication-services",
      "from_group_name": "Communication Services",
      "group_rank": 5
    },
    {
      "rank": 7,
      "ticker": "COST",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Costco shows a +15.02% 1M gain and +32.86% YTD, with a P/E of 52.35 and a buy consensus, driven by strong membership growth and e-commerce.",
      "drivers": [
        "+15.02% 1M gain",
        "+32.86% YTD",
        "buy consensus",
        "strong membership growth"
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
      "rank": 8,
      "ticker": "ROP",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "ROP offers a +9.94% 1-month gain, a P/E of 19.12, low beta of 0.66, and a buy rating, with steady +12.33% YTD performance.",
      "drivers": [
        "+9.94% 1M",
        "P/E 19.12",
        "beta 0.66",
        "buy consensus"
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
      "rank": 9,
      "ticker": "TMUS",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Buy consensus (an_score 1.61) with +15.74% 1M and low beta 0.378; P/E 16.41 and 2.75% dividend yield balance growth and income.",
      "drivers": [
        "+15.74% 1M return",
        "low beta 0.378",
        "P/E 16.41",
        "buy consensus"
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
      "rank": 10,
      "ticker": "CPRT",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "1M +14.64%, 1W +7.58%, P/E 21.42 \u2014 strong short-term momentum in vehicle salvage auctions, with analyst 'buy' rating and solid fundamentals.",
      "drivers": [
        "1M +14.64%",
        "1W +7.58%",
        "P/E 21.42",
        "analyst buy"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "industrials",
      "from_group_name": "Industrials",
      "group_rank": 8
    },
    {
      "rank": 11,
      "ticker": "FER",
      "signal": "buy",
      "confidence": 0.45,
      "rationale": "1M +12.27%, 1W +2.07%, P/E 33.1 \u2014 strong monthly momentum in infrastructure and toll road operator, with high dividend yield of 3.66% and potential from European infrastructure spending.",
      "drivers": [
        "1M +12.27%",
        "dividend yield 3.66%",
        "infrastructure exposure",
        "momentum"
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
      "ticker": "REGN",
      "signal": "buy",
      "confidence": 0.9,
      "rationale": "Q3 revenues up 36% YoY to $5.1B, EPS up 35% to $18.45; YTD +27.10%, P/E 21.7, beta 0.095.",
      "drivers": [
        "+27% YTD",
        "P/E 21.7",
        "beta 0.095",
        "Q3 revenue +36%"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 1
    },
    {
      "rank": 2,
      "ticker": "XEL",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "+11.13% YTD, P/E 18.91, analyst strong_buy score 1.45.",
      "drivers": [
        "+11.13% YTD",
        "P/E 18.91",
        "analyst strong_buy",
        "low beta 0.345"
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
      "rank": 3,
      "ticker": "TMUS",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Q3 service revenue grew 6% YoY, raised guidance, P/E 16.03, YTD -14.76% but 1M +13.95%, analyst buy.",
      "drivers": [
        "Industry-leading service revenue growth",
        "ARPA +4% YoY",
        "Raised EBITDA guidance",
        "Low beta 0.378"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "communication-services",
      "from_group_name": "Communication Services",
      "group_rank": 2
    },
    {
      "rank": 4,
      "ticker": "IDXX",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Q3 revenue +10%, EPS +18%, raised 2026 guidance; 1M +24.42%, YTD +5.89%.",
      "drivers": [
        "+24.42% 1M",
        "Q3 EPS +18%",
        "raised guidance",
        "beta 1.536"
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
      "rank": 5,
      "ticker": "ROP",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Roper Technologies offers steady growth with +12% YTD, +9.4% 1M, a low P/E of 19.1, and analyst buy, supported by diversified software and services.",
      "drivers": [
        "P/E 19.1",
        "+9.4% 1M",
        "analyst buy",
        "low beta 0.66"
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
      "rank": 6,
      "ticker": "GEHC",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "FDA AI clearance catalyst; 1M +15.77%, P/E 17.62, beta 0.769.",
      "drivers": [
        "FDA AI clearance",
        "+15.77% 1M",
        "P/E 17.62",
        "beta 0.769"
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
      "rank": 7,
      "ticker": "AAPL",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Apple has +31.7% YTD, +3.5% 1M, and a P/E of 39.6 with analyst buy, benefiting from strong iPhone and services ecosystem despite high valuation.",
      "drivers": [
        "+31.7% YTD",
        "P/E 39.6",
        "analyst buy",
        "mega-cap stability"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 8
    },
    {
      "rank": 8,
      "ticker": "CMCSA",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "P/E 8.14, dividend 5.13%, 1M +16.69%, cheap valuation, but hold rating.",
      "drivers": [
        "Very low P/E 8.14",
        "High dividend 5.13%",
        "1M momentum +16.69%",
        "Value play"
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
      "ticker": "TTWO",
      "signal": "strong_buy",
      "confidence": 0.6,
      "rationale": "Strong_buy analyst score 1.21 (best), 1M +11.80%, 1W +4.95%, but no P/E due to negative earnings.",
      "drivers": [
        "Strongest analyst consensus",
        "1M momentum +11.80%",
        "Upcoming game releases?"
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
      "rank": 10,
      "ticker": "COST",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Consistent momentum with 1M +11.32% and YTD +31.53%, analyst buy, but high P/E 52.35.",
      "drivers": [
        "YTD +31.53%",
        "1M momentum +11.32%",
        "Analyst buy",
        "Market leader"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-staples",
      "from_group_name": "Consumer Staples",
      "group_rank": 8
    },
    {
      "rank": 11,
      "ticker": "APP",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "1M +45.34% momentum, analyst buy score 1.55, but high beta 2.498 and YTD -38.71%.",
      "drivers": [
        "Exceptional 1M momentum +45%",
        "Analyst buy",
        "High beta risk"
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
      "rank": 12,
      "ticker": "MPWR",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "Monolithic Power Systems has +28% YTD, +2.3% 1M, and a high P/E of 65.5, but no analyst rating; strong power management demand in AI and cloud supports growth.",
      "drivers": [
        "+28% YTD",
        "P/E 65.5",
        "strong YTD",
        "AI/cloud power demand"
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
