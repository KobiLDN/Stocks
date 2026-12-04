window.SIGNALS_DATA = {
  "updated": "2026-12-04 08:06",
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
  "group": "sp500",
  "group_name": "S&P 500",
  "group_kind": "market",
  "note": "Picks from the 11 sector runs that are members of the S&P 500; no separate AI run (too many stocks for one prompt).",
  "picks": [
    {
      "rank": 1,
      "ticker": "EQIX",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "42% 1Y return, +35.42% YTD, strong_buy consensus (score 1.47) and data-center tailwinds from AI demand.",
      "drivers": [
        "+42% 1Y return",
        "+35.42% YTD",
        "strong_buy analyst consensus",
        "data-center demand catalyst"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "real-estate",
      "from_group_name": "Real Estate",
      "group_rank": 1
    },
    {
      "rank": 2,
      "ticker": "UPS",
      "signal": "buy",
      "confidence": 0.9,
      "rationale": "YTD +27.67%, P/E 21.83, dividend 5.57%, and positive holiday volume outlook from CEO with raised full-year guidance.",
      "drivers": [
        "YTD +27.67%",
        "P/E 21.83",
        "Dividend 5.57%",
        "Holiday volume catalyst"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "industrials",
      "from_group_name": "Industrials",
      "group_rank": 1
    },
    {
      "rank": 3,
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
      "rank": 4,
      "ticker": "ANET",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Strong_buy consensus (score 1.30), +53.5% YTD, +22.7% 1W, P/E 53.4, benefiting from AI networking demand and a multi-year encryption upgrade cycle.",
      "drivers": [
        "strong_buy consensus",
        "+53.5% YTD",
        "AI networking catalyst",
        "encryption upgrade cycle"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 1
    },
    {
      "rank": 5,
      "ticker": "CPAY",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "CPAY has strong momentum (+55% 1Y, +54% YTD, +14% 1M), P/E 25.34, analyst buy (1.69), and recent catalysts: UBS reiterated $465 PT, acquisition of BILL with TPG, Q3 beat with 11% organic growth and raised guidance [investing.com](https://www.investing.com/news/analyst-ratings/corpay-stock-gets-465-price-target-reiterated-by-ubs-on-growth-outlook-93CH-5060970).",
      "drivers": [
        "+55% 1Y return",
        "+14% 1M momentum",
        "BILL acquisition catalyst",
        "analyst buy consensus"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "financials",
      "from_group_name": "Financials",
      "group_rank": 1
    },
    {
      "rank": 6,
      "ticker": "TGT",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "+86% YTD, +14.76% 1M, P/E 16.04, analyst buy. Exceptional momentum with reasonable valuation and listed among past-month gainers.",
      "drivers": [
        "+86% YTD",
        "+14.76% 1M",
        "P/E 16.04",
        "analyst buy"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-staples",
      "from_group_name": "Consumer Staples",
      "group_rank": 1
    },
    {
      "rank": 7,
      "ticker": "WMB",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "WMB shows strong momentum (+25.53% YTD, +11.11% 1W) and a strong_buy consensus (an_score 1.40). Stifel named it a top pick citing its AI-linked power platform and durable cash flows.",
      "drivers": [
        "strong_buy consensus",
        "strong 1W momentum",
        "AI/data center catalyst",
        "top pick at Stifel"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "energy",
      "from_group_name": "Energy",
      "group_rank": 1
    },
    {
      "rank": 8,
      "ticker": "NRG",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "NRG announced a $4B asset sale to LS Power, boosting share repurchases to $3B and debt reduction, while Q3 2026 adjusted EPS was $4.68; YTD -34.43% but 1W +11.92%, strong_buy consensus with analyst score 1.41.",
      "drivers": [
        "$4B asset sale",
        "Q3 adj. EPS $4.68",
        "1W +11.92%",
        "strong_buy consensus"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "utilities",
      "from_group_name": "Utilities",
      "group_rank": 2
    },
    {
      "rank": 9,
      "ticker": "NUE",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "YTD +62.51%, P/E 16.58, strong_buy (1.47) with robust steel demand.",
      "drivers": [
        "YTD +62.51%",
        "P/E 16.58",
        "strong_buy consensus",
        "low P/E"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "materials",
      "from_group_name": "Materials",
      "group_rank": 2
    },
    {
      "rank": 10,
      "ticker": "VZ",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "YTD +24.20%, P/E 12.14, dividend yield 5.92%, low beta 0.26, and analyst buy rating.",
      "drivers": [
        "YTD +24.20%",
        "P/E 12.14",
        "dividend yield 5.92%",
        "analyst buy"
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
      "rank": 11,
      "ticker": "WELL",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "37.02% YTD, +4.33% 1M, buy rating (score 1.55) with healthcare REIT exposure benefiting from aging demographics.",
      "drivers": [
        "+37.02% YTD",
        "+4.33% 1M",
        "buy analyst consensus",
        "healthcare REIT tailwinds"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "real-estate",
      "from_group_name": "Real Estate",
      "group_rank": 2
    },
    {
      "rank": 12,
      "ticker": "SPG",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "28.73% YTD, P/E 16.75, buy rating (score 2.48) with strong retail fundamentals and low valuation.",
      "drivers": [
        "+28.73% YTD",
        "P/E 16.75",
        "buy analyst consensus",
        "low valuation"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "real-estate",
      "from_group_name": "Real Estate",
      "group_rank": 3
    },
    {
      "rank": 13,
      "ticker": "DAL",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Strong_buy consensus, P/E 16.58, YTD +22.33%, robust air travel demand and cost discipline.",
      "drivers": [
        "Strong_buy consensus",
        "P/E 16.58",
        "YTD +22.33%"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "industrials",
      "from_group_name": "Industrials",
      "group_rank": 8
    },
    {
      "rank": 14,
      "ticker": "BIIB",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Soared +75.15% YTD and +18.71% 1D on mixed lupus drug data from Phase 3 litifilimab program, with analyst buy rating (an_score 1.81) and low beta 0.086 [seekingalpha.com](https://seekingalpha.com/market-news/biotech-stocks).",
      "drivers": [
        "+75.15% YTD",
        "+18.71% 1D",
        "Phase 3 lupus data",
        "low beta 0.086"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 2
    },
    {
      "rank": 15,
      "ticker": "CMG",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "1M +16.06% momentum, YTD +4.32%, P/E 35.2 reasonable for growth, analyst consensus Buy (an_score 1.83), benefiting from resilient fast-casual demand.",
      "drivers": [
        "+16% 1M",
        "P/E 35.2",
        "analyst consensus Buy",
        "resilient consumer demand"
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
      "rank": 16,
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
      "rank": 17,
      "ticker": "TRGP",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "TRGP has outstanding momentum (+67.38% YTD, +6.15% 1W) and was named a top pick by Stifel for its Permian presence and integrated operations. P/E of 27.14 is elevated but justified by growth.",
      "drivers": [
        "strong YTD return",
        "Stifel top pick",
        "Permian exposure",
        "strong 1W momentum"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "energy",
      "from_group_name": "Energy",
      "group_rank": 2
    },
    {
      "rank": 18,
      "ticker": "DIS",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "YTD +15.10%, 1M +13.81%, P/E 23.1, analyst buy rating with strong momentum.",
      "drivers": [
        "YTD +15.10%",
        "1M +13.81%",
        "P/E 23.1",
        "analyst buy"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "communication-services",
      "from_group_name": "Communication Services",
      "group_rank": 3
    },
    {
      "rank": 19,
      "ticker": "GNRC",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Exceptional YTD +72.16%, 1W +15.09%, and buy consensus (score 1.64) reflecting strong demand for backup power.",
      "drivers": [
        "YTD +72.16%",
        "1W +15.09%",
        "Buy consensus 1.64"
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
      "rank": 20,
      "ticker": "DOC",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "35.59% YTD, +5.60% 1M, buy rating (score 2.41) and 5.95% dividend yield in healthcare REITs.",
      "drivers": [
        "+35.59% YTD",
        "+5.60% 1M",
        "buy analyst consensus",
        "5.95% dividend yield"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "real-estate",
      "from_group_name": "Real Estate",
      "group_rank": 4
    },
    {
      "rank": 21,
      "ticker": "ECL",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "YTD +19.92%, P/E 42.39, strong_buy (1.42) with consistent growth.",
      "drivers": [
        "YTD +19.92%",
        "P/E 42.39",
        "strong_buy consensus"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "materials",
      "from_group_name": "Materials",
      "group_rank": 4
    },
    {
      "rank": 22,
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
      "rank": 23,
      "ticker": "DLR",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "12.96% YTD, strong_buy consensus (score 1.41) and data-center REIT benefiting from cloud/AI growth.",
      "drivers": [
        "+12.96% YTD",
        "strong_buy analyst consensus",
        "data-center demand catalyst"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "real-estate",
      "from_group_name": "Real Estate",
      "group_rank": 5
    },
    {
      "rank": 24,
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
      "rank": 25,
      "ticker": "CDW",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Solid value play with +35.7% YTD, P/E 20.5, dividend yield 1.57%, and buy consensus (score 1.80); steady IT spending tailwind.",
      "drivers": [
        "P/E 20.5",
        "+35.7% YTD",
        "dividend 1.57%",
        "buy consensus"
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
      "rank": 26,
      "ticker": "GEV",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Strong_buy consensus, YTD +29.05%, P/E 22.36, energy transition and electrification tailwinds.",
      "drivers": [
        "Strong_buy consensus",
        "YTD +29.05%",
        "P/E 22.36"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "industrials",
      "from_group_name": "Industrials",
      "group_rank": 9
    },
    {
      "rank": 27,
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
      "rank": 28,
      "ticker": "CBOE",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "CBOE has exceptional momentum (+47% 1Y, +48.75% YTD, +7.66% 1M), P/E 26.36, and catalysts: Q3 record EPS of $4.08 (+43%), raised 2026 organic revenue growth target to 'high teens', and extended S&P license through 2051 [cboe.com](https://ir.cboe.com/news/news-details/2026/Cboe-Global-Markets-Reports-Results-for-Third-Quarter-2026/default.aspx).",
      "drivers": [
        "+48.75% YTD return",
        "record Q3 EPS",
        "raised revenue guidance",
        "S&P license extension"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "financials",
      "from_group_name": "Financials",
      "group_rank": 3
    },
    {
      "rank": 29,
      "ticker": "DRI",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "YTD +36.79%, 1Y +42%, 1M +11.21%, low beta 0.634, P/E 23.5, analyst consensus Buy (an_score 1.86), supported by strong casual dining traffic.",
      "drivers": [
        "+37% YTD",
        "low beta 0.634",
        "P/E 23.5",
        "analyst consensus Buy"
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
      "rank": 30,
      "ticker": "KMI",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "KMI offers steady momentum (+24.98% YTD, +4.48% 1W) with a solid 3.55% dividend yield and a buy consensus. Its midstream assets provide stable cash flows in a tight supply environment.",
      "drivers": [
        "stable YTD return",
        "attractive dividend yield",
        "midstream stability",
        "buy consensus"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "energy",
      "from_group_name": "Energy",
      "group_rank": 3
    },
    {
      "rank": 31,
      "ticker": "COHR",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Strong momentum with +46.3% YTD, +30.2% 1M, +37.6% 1W; P/E 55.9, analyst buy (score 1.52); optical/datacom demand supports growth.",
      "drivers": [
        "+46.3% YTD",
        "+30.2% 1M",
        "optical demand",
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
      "rank": 32,
      "ticker": "TKO",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "Strong_buy analyst consensus, 1M +8.95%, 1W +6.54%, short interest 10.61%, and a $0.80 quarterly dividend was declared on Dec 3, 2026 [investor.tkogrp.com].",
      "drivers": [
        "strong_buy",
        "1M +8.95%",
        "dividend declared",
        "short 10.61%"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "communication-services",
      "from_group_name": "Communication Services",
      "group_rank": 5
    },
    {
      "rank": 33,
      "ticker": "EXR",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "27.63% YTD, +2.82% 1M, buy rating (score 2.19) with self-storage demand and 4.07% dividend.",
      "drivers": [
        "+27.63% YTD",
        "+2.82% 1M",
        "buy analyst consensus",
        "self-storage demand"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "real-estate",
      "from_group_name": "Real Estate",
      "group_rank": 6
    },
    {
      "rank": 34,
      "ticker": "PG",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "+25.76% YTD, +8.08% 1M, P/E 26.22, analyst buy. Consistent performer with good momentum and low short interest.",
      "drivers": [
        "+25.76% YTD",
        "+8.08% 1M",
        "P/E 26.22",
        "analyst buy"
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
      "rank": 35,
      "ticker": "SW",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "YTD +13.42%, P/E 48.19, strong_buy (1.31) with high dividend yield 4.39%.",
      "drivers": [
        "YTD +13.42%",
        "strong_buy consensus",
        "dividend yield 4.39%"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "materials",
      "from_group_name": "Materials",
      "group_rank": 6
    },
    {
      "rank": 36,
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
      "rank": 37,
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
      "rank": 38,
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
      "rank": 39,
      "ticker": "BBY",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "YTD +62.20%, 1Y +48%, 1M +11.25%, P/E 14.96, dividend yield 3.7%, analyst consensus Hold (an_score 2.81) but momentum and value are compelling.",
      "drivers": [
        "+62% YTD",
        "P/E 14.96",
        "dividend 3.7%",
        "strong momentum"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-discretionary",
      "from_group_name": "Consumer Discretionary",
      "group_rank": 4
    },
    {
      "rank": 40,
      "ticker": "OKE",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "OKE has strong YTD performance (+29.43% YTD, +4.84% 1W) and a compelling 4.69% dividend yield. Its P/E of 14.11 is reasonable for the midstream sector.",
      "drivers": [
        "strong YTD return",
        "high dividend yield",
        "reasonable P/E",
        "positive 1W momentum"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "energy",
      "from_group_name": "Energy",
      "group_rank": 4
    },
    {
      "rank": 41,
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
      "rank": 42,
      "ticker": "CRH",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "YTD -21.53% but P/E 17.75, strong_buy (1.35) offers value; 1M +3.54%.",
      "drivers": [
        "P/E 17.75",
        "strong_buy consensus",
        "value play",
        "1M +3.54%"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "materials",
      "from_group_name": "Materials",
      "group_rank": 7
    },
    {
      "rank": 43,
      "ticker": "KMB",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "+12.78% YTD, +4.88% 1M, P/E 20.46, div 4.69%, analyst buy. Defensive with high yield and reasonable valuation.",
      "drivers": [
        "+12.78% YTD",
        "+4.88% 1M",
        "P/E 20.46",
        "div 4.69%"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-staples",
      "from_group_name": "Consumer Staples",
      "group_rank": 7
    },
    {
      "rank": 44,
      "ticker": "UDR",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "5.60% YTD, +3.59% 1M, P/E 17.35, buy rating (score 2.36) with multi-family residential exposure.",
      "drivers": [
        "+3.59% 1M",
        "P/E 17.35",
        "buy analyst consensus",
        "multi-family residential"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "real-estate",
      "from_group_name": "Real Estate",
      "group_rank": 7
    },
    {
      "rank": 45,
      "ticker": "FRT",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "16.26% YTD, P/E 22.33, buy rating (score 1.89) and near-zero short interest (0.05%) in retail REITs.",
      "drivers": [
        "+16.26% YTD",
        "P/E 22.33",
        "buy analyst consensus",
        "0.05% short interest"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "real-estate",
      "from_group_name": "Real Estate",
      "group_rank": 8
    },
    {
      "rank": 46,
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
      "rank": 47,
      "ticker": "STZ",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "+7.9% YTD, +4.69% 1M, P/E 13.15, analyst buy. Low valuation with positive momentum.",
      "drivers": [
        "+7.9% YTD",
        "+4.69% 1M",
        "P/E 13.15",
        "analyst buy"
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
      "rank": 48,
      "ticker": "MSI",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Steady performer with +48.8% YTD, +15.2% 1M, P/E 45.3, buy consensus (score 1.64); mission-critical communications demand remains strong.",
      "drivers": [
        "+48.8% YTD",
        "buy consensus",
        "mission-critical demand",
        "steady momentum"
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
      "rank": 49,
      "ticker": "AMT",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "6.71% YTD, P/E 25.64, strong_buy consensus (score 1.5) with tower REIT stability and 3.91% dividend.",
      "drivers": [
        "+6.71% YTD",
        "P/E 25.64",
        "strong_buy analyst consensus",
        "tower REIT stability"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "real-estate",
      "from_group_name": "Real Estate",
      "group_rank": 10
    },
    {
      "rank": 50,
      "ticker": "DPZ",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "1M +10.33%, P/E 19.4, dividend yield 2.27%, analyst consensus Buy (an_score 2.23), benefiting from value positioning and delivery demand.",
      "drivers": [
        "+10% 1M",
        "P/E 19.4",
        "dividend 2.27%",
        "value positioning"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-discretionary",
      "from_group_name": "Consumer Discretionary",
      "group_rank": 5
    },
    {
      "rank": 51,
      "ticker": "OKTA",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Soared +15% on quantum encryption news, but DA Davidson cut PT to $230 citing light Q4 guide; +169% YTD, P/E 146, analyst buy (score 1.67).",
      "drivers": [
        "quantum encryption catalyst",
        "+169% YTD",
        "light Q4 guide",
        "buy consensus"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.673,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 6
    },
    {
      "rank": 52,
      "ticker": "EIX",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Edison International offers deep value with a P/E of 6.83 and a high dividend yield of 5.52%, while YTD +12.98% and 1M +7.68% show positive momentum despite a hold rating (3.19).",
      "drivers": [
        "P/E 6.83",
        "div yield 5.52%",
        "YTD +12.98%",
        "1M +7.68%"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "utilities",
      "from_group_name": "Utilities",
      "group_rank": 7
    },
    {
      "rank": 53,
      "ticker": "EOG",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "EOG has strong YTD performance (+47.14% YTD) and a low P/E of 9.77 with a 2.87% dividend yield. Its low beta of 0.269 provides stability.",
      "drivers": [
        "strong YTD return",
        "low P/E",
        "low beta",
        "solid dividend yield"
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
      "rank": 54,
      "ticker": "VMRK",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "8.61% YTD, +5.48% 1M, merger synergies raised to $135M and core FFO per share up 5.1% YoY [businesswire.com](https://investors.vivmarkresidential.com/news-events/press-releases/detail/119/vivmark-residential-reports-third-quarter-2026-results-and-provides-fourth-quarter-and-full-year-2026-guidance).",
      "drivers": [
        "+5.48% 1M",
        "merger synergies $135M",
        "core FFO +5.1% YoY",
        "multi-family residential"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "real-estate",
      "from_group_name": "Real Estate",
      "group_rank": 9
    },
    {
      "rank": 55,
      "ticker": "CLX",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "+16.71% YTD, +19.39% 1M, P/E 20.75, div 4.54%. Strong recent momentum and Q1 FY2027 earnings beat with sales up 33%.",
      "drivers": [
        "+19.39% 1M",
        "P/E 20.75",
        "div 4.54%",
        "Q1 earnings beat"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-staples",
      "from_group_name": "Consumer Staples",
      "group_rank": 10
    },
    {
      "rank": 56,
      "ticker": "T",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "P/E 12.39, dividend yield 4.82%, 1M +7.01%, analyst buy, despite YTD -3.45%.",
      "drivers": [
        "P/E 12.39",
        "dividend yield 4.82%",
        "1M +7.01%",
        "analyst buy"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "communication-services",
      "from_group_name": "Communication Services",
      "group_rank": 10
    },
    {
      "rank": 57,
      "ticker": "LOW",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "1M +11.58%, YTD +0.89%, P/E 20.03, dividend yield 2.11%, low beta 0.811, analyst consensus Buy (an_score 1.91), supported by housing repair/remodel demand.",
      "drivers": [
        "+12% 1M",
        "P/E 20.03",
        "low beta 0.811",
        "housing demand"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-discretionary",
      "from_group_name": "Consumer Discretionary",
      "group_rank": 6
    },
    {
      "rank": 58,
      "ticker": "AKAM",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Up +6.8% on cybersecurity rally, +16.3% YTD, P/E 40.4, buy consensus (score 2.08); high short interest (18%) could fuel further upside.",
      "drivers": [
        "cybersecurity rally",
        "short interest 18%",
        "buy consensus",
        "+16.3% YTD"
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
      "rank": 59,
      "ticker": "PCG",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "PG&E has a low P/E of 10.78 and low beta of 0.177, with recent 1M +10.16% recovery; analyst rating is buy (2.06) and YTD -7.99% suggests potential upside.",
      "drivers": [
        "P/E 10.78",
        "low beta 0.177",
        "1M +10.16%",
        "analyst buy"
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
      "rank": 60,
      "ticker": "STE",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Gaining +10.94% 1M with P/E 30.02 and 1.07% dividend yield; steady demand for sterilization and infection prevention services supports +2.11% YTD.",
      "drivers": [
        "+10.94% 1M",
        "P/E 30.02",
        "1.07% dividend yield",
        "infection prevention demand"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 8
    },
    {
      "rank": 61,
      "ticker": "WTW",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "WTW has good momentum (+13% 1Y, +8.61% YTD, +7.81% 1M), P/E 21.39, and analyst buy (1.76). Insurance broker with steady growth and margin expansion potential.",
      "drivers": [
        "+7.81% 1M momentum",
        "analyst buy consensus",
        "steady growth",
        "insurance broker"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "financials",
      "from_group_name": "Financials",
      "group_rank": 8
    },
    {
      "rank": 62,
      "ticker": "EXE",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "EXE has a low P/E of 7.41 and a 2.62% dividend yield. Despite negative YTD (-20.10%), its low valuation and buy consensus (an_score 1.62) offer a contrarian opportunity.",
      "drivers": [
        "low P/E",
        "buy consensus",
        "dividend yield",
        "contrarian value"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "energy",
      "from_group_name": "Energy",
      "group_rank": 9
    },
    {
      "rank": 63,
      "ticker": "VST",
      "signal": "strong_buy",
      "confidence": 0.6,
      "rationale": "Vistra has a strong_buy consensus (analyst score 1.36) and a 1W +10.22% bounce, with P/E 18.32; YTD -16.75% reflects prior weakness but catalysts from data center demand may drive recovery.",
      "drivers": [
        "strong_buy consensus",
        "1W +10.22%",
        "P/E 18.32",
        "data center demand"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "utilities",
      "from_group_name": "Utilities",
      "group_rank": 9
    },
    {
      "rank": 64,
      "ticker": "APO",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "APO has a recent bounce (+9.97% 1M, +3.15% 1W) despite negative YTD (-12.65%), analyst buy (1.74). Asset manager with strong fee income and capital deployment potential.",
      "drivers": [
        "+9.97% 1M bounce",
        "analyst buy consensus",
        "asset management",
        "turnaround potential"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "financials",
      "from_group_name": "Financials",
      "group_rank": 9
    },
    {
      "rank": 65,
      "ticker": "EW",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "Up +10.26% 1M and +23.12% YTD with buy consensus (an_score 1.53); structural heart market leader with P/E 60.47 reflecting premium for TAVR growth.",
      "drivers": [
        "+23.12% YTD",
        "+10.26% 1M",
        "buy consensus",
        "TAVR market leader"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 9
    },
    {
      "rank": 66,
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
    },
    {
      "rank": 67,
      "ticker": "NCLH",
      "signal": "buy",
      "confidence": 0.5,
      "rationale": "1W +12.59%, 1M +9.87%, P/E 9.62, analyst consensus Buy (an_score 2.31), benefiting from strong cruise demand and travel recovery.",
      "drivers": [
        "+13% 1W",
        "P/E 9.62",
        "cruise demand",
        "analyst consensus Buy"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-discretionary",
      "from_group_name": "Consumer Discretionary",
      "group_rank": 8
    },
    {
      "rank": 68,
      "ticker": "ARES",
      "signal": "buy",
      "confidence": 0.5,
      "rationale": "ARES shows recent momentum (+8.69% 1M, +4.63% 1W) despite -10% 1Y, analyst buy (1.9). High P/E (111.26) and short interest (14.08%) add risk, but strong fee income and alternative asset growth.",
      "drivers": [
        "+8.69% 1M momentum",
        "analyst buy consensus",
        "alternative assets",
        "high short interest risk"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "financials",
      "from_group_name": "Financials",
      "group_rank": 10
    },
    {
      "rank": 69,
      "ticker": "TPR",
      "signal": "buy",
      "confidence": 0.45,
      "rationale": "1M +9.02%, YTD +4.23%, P/E 16.88, dividend yield 1.41%, analyst consensus Buy (an_score 1.77), supported by luxury accessories demand.",
      "drivers": [
        "+9% 1M",
        "P/E 16.88",
        "analyst consensus Buy",
        "luxury demand"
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
      "rank": 70,
      "ticker": "FFIV",
      "signal": "buy",
      "confidence": 0.4,
      "rationale": "Spiked +18.1% on Dec 3 amid cybersecurity surge, +53.5% YTD, P/E 30.6, but hold consensus (score 2.69) limits conviction; momentum may be short-lived.",
      "drivers": [
        "+18.1% 1D",
        "+53.5% YTD",
        "hold consensus",
        "short-term momentum"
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
      "ticker": "COHR",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "Q1 revenue surged 50% Y/Y to $2.37B, FY27 growth guidance >60%, and AI datacenter optical transition drives momentum (+36.81% YTD, +32.96% 1M).",
      "drivers": [
        "AI optical connectivity demand",
        "Q1 revenue +50% Y/Y",
        "raised FY27 guidance >60% growth",
        "1M +32.96%"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 1
    },
    {
      "rank": 2,
      "ticker": "CPAY",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "Corpay delivered 18% revenue growth and 32% adjusted EPS growth in Q3 2026, with organic revenue up 11% for the fifth time in six quarters; YTD +49.4%, P/E 24.7, analyst consensus buy (score 1.69).",
      "drivers": [
        "+49% YTD",
        "18% revenue growth",
        "32% adj. EPS growth",
        "strong buy consensus"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "financials",
      "from_group_name": "Financials",
      "group_rank": 1
    },
    {
      "rank": 3,
      "ticker": "EQIX",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "Equinix has delivered exceptional momentum with +42% 1-year and +34.86% YTD returns, supported by a strong_buy consensus (an_score 1.47) and robust demand for data centers driven by AI and cloud adoption.",
      "drivers": [
        "+42% 1-year return",
        "+34.86% YTD",
        "strong_buy consensus",
        "data center tailwinds"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "real-estate",
      "from_group_name": "Real Estate",
      "group_rank": 1
    },
    {
      "rank": 4,
      "ticker": "NRG",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "NRG reported Q3 adjusted EPS of $4.68, beating estimates by $1.52, and announced a $4B asset sale, with 1M +7.30% and 1D +5.65% momentum despite -37.99% YTD.",
      "drivers": [
        "strong_buy analyst",
        "earnings beat $1.52",
        "asset sale $4B",
        "1M +7.30%"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "utilities",
      "from_group_name": "Utilities",
      "group_rank": 1
    },
    {
      "rank": 5,
      "ticker": "FTNT",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "Q3 revenue grew 20% Y/Y to $2.08B with product revenue up 37%, raised billings guidance, and AI security convergence drives +86.83% YTD.",
      "drivers": [
        "AI security convergence",
        "Q3 product revenue +37%",
        "raised billings guidance",
        "YTD +86.83%"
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
      "rank": 6,
      "ticker": "CMG",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "Chipotle has strong momentum with +16.50% 1M and +5.77% 1W, a P/E of 35.83, and a 'buy' analyst consensus (score 1.83), supported by resilient consumer demand for fast-casual dining.",
      "drivers": [
        "+16.50% 1M momentum",
        "P/E 35.83",
        "buy consensus 1.83",
        "resilient consumer spending"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-discretionary",
      "from_group_name": "Consumer Discretionary",
      "group_rank": 1
    },
    {
      "rank": 7,
      "ticker": "GOOGL",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Strong buy consensus (an_score 1.39), P/E 15.56, and +7.52% 1M momentum; Google Search queries growing at fastest pace in 5 years and AI Mode ads scaling internationally [fool.com](https://www.fool.com/investing/2026/12/01/google-searches-are-growing-at-their-fastest-pace-in-5-years-so-what-s-going-on-with-alphabet-stock/).",
      "drivers": [
        "strong_buy consensus",
        "low P/E 15.56",
        "record search query growth",
        "AI Mode ad expansion"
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
      "rank": 8,
      "ticker": "TGT",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Target has surged +96% over 1 year and +76% YTD, with a P/E of 15.9 and a buy consensus, reflecting strong momentum and reasonable valuation.",
      "drivers": [
        "+96% 1-year return",
        "+76% YTD",
        "P/E 15.9",
        "buy consensus"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-staples",
      "from_group_name": "Consumer Staples",
      "group_rank": 1
    },
    {
      "rank": 9,
      "ticker": "TRGP",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "TRGP has the best analyst consensus (strong_buy, an_score 1.27), strong YTD return of +63.96%, and positive 1M momentum of +1.98%.",
      "drivers": [
        "strong_buy consensus",
        "+63.96% YTD",
        "positive 1M momentum",
        "low short interest 3.25%"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "energy",
      "from_group_name": "Energy",
      "group_rank": 1
    },
    {
      "rank": 10,
      "ticker": "WELL",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "Welltower shows strong momentum with +21% 1-year and +31.29% YTD returns, a buy consensus (an_score 1.55), and recent revenue growth of +38.4% year-over-year, benefiting from aging demographics and healthcare real estate demand.",
      "drivers": [
        "+31.29% YTD",
        "buy consensus",
        "+38.4% revenue growth",
        "healthcare REIT demand"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "real-estate",
      "from_group_name": "Real Estate",
      "group_rank": 2
    },
    {
      "rank": 11,
      "ticker": "ANET",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Strong_buy analyst consensus, +46.49% YTD, +19.23% 1M, and P/E 49.3 reflects AI networking demand leadership.",
      "drivers": [
        "AI networking demand",
        "strong_buy consensus",
        "1M +19.23%",
        "YTD +46.49%"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 4
    },
    {
      "rank": 12,
      "ticker": "DLR",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Digital Realty has a strong_buy consensus (an_score 1.41), +12% 1-year return, and benefits from data center demand for AI and cloud, with a recent +3.57% 1-day gain.",
      "drivers": [
        "strong_buy consensus",
        "+12% 1-year return",
        "data center demand",
        "+3.57% 1-day"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "real-estate",
      "from_group_name": "Real Estate",
      "group_rank": 4
    },
    {
      "rank": 13,
      "ticker": "DRI",
      "signal": "buy",
      "confidence": 0.82,
      "rationale": "Darden Restaurants shows strong momentum with +34.07% YTD and +9.17% 1M, a reasonable P/E of 23.62, and a 'buy' rating (score 1.86), benefiting from steady dining demand.",
      "drivers": [
        "+34.07% YTD",
        "+9.17% 1M",
        "P/E 23.62",
        "buy consensus 1.86"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-discretionary",
      "from_group_name": "Consumer Discretionary",
      "group_rank": 2
    },
    {
      "rank": 14,
      "ticker": "WMB",
      "signal": "strong_buy",
      "confidence": 0.82,
      "rationale": "WMB has a strong_buy analyst consensus (an_score 1.40), solid YTD return of +18.31%, and a very low P/E of 27.41 for a midstream company.",
      "drivers": [
        "strong_buy consensus",
        "low P/E 27.41",
        "positive 1W momentum +7.66%",
        "dividend yield 2.98%"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "energy",
      "from_group_name": "Energy",
      "group_rank": 2
    },
    {
      "rank": 15,
      "ticker": "TTWO",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Strongest analyst score in the sector (an_score 1.21), +25.34% 1M momentum, and no P/E overhang; upcoming GTA VI catalyst drives expectations.",
      "drivers": [
        "best analyst score 1.21",
        "strong 1M momentum +25%",
        "GTA VI release catalyst",
        "no P/E drag"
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
      "rank": 16,
      "ticker": "EOG",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "EOG has a low P/E of 9.85, strong YTD return of +46.83%, and recent news of a dividend increase and capacity expansion in the Delaware basin.",
      "drivers": [
        "low P/E 9.85",
        "+46.83% YTD",
        "dividend increase announced",
        "Delaware basin expansion"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "energy",
      "from_group_name": "Energy",
      "group_rank": 3
    },
    {
      "rank": 17,
      "ticker": "SPG",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Simon Property Group offers strong value with a P/E of 16.84, +34% 1-year return, and +30.6% YTD, supported by a buy consensus and resilient retail foot traffic.",
      "drivers": [
        "P/E 16.84",
        "+34% 1-year return",
        "buy consensus",
        "retail resilience"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "real-estate",
      "from_group_name": "Real Estate",
      "group_rank": 3
    },
    {
      "rank": 18,
      "ticker": "WTW",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "WTW reported Q3 adjusted EPS up 18% and adjusted operating margin up 150 bps to 21.9%; Wells Fargo raised PT to $390 (Overweight); YTD +8.2%, 1M +7.3%, analyst buy (score 1.76).",
      "drivers": [
        "+18% adj. EPS growth",
        "margin expansion 150bps",
        "PT raised to $390",
        "AI Acceleration Plan"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "financials",
      "from_group_name": "Financials",
      "group_rank": 3
    },
    {
      "rank": 19,
      "ticker": "XEL",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Xcel Energy has strong_buy rating, YTD +11.14%, low beta 0.345, and P/E 18.91, with steady recent momentum.",
      "drivers": [
        "strong_buy analyst",
        "YTD +11.14%",
        "beta 0.345",
        "P/E 18.91"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "utilities",
      "from_group_name": "Utilities",
      "group_rank": 4
    },
    {
      "rank": 20,
      "ticker": "A",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Fiscal Q4 2026 revenue grew 9.6% Y/Y to $2.04B with core growth of 8.3%, and FY27 guidance implies 6-8% revenue growth, while Baird raised its price target to $208 [investor.agilent.com](https://www.investor.agilent.com/news-and-events/news/news-details/2026/Agilent-Reports-Fourth-Quarter-Fiscal-Year-2026-Financial-Results/default.aspx).",
      "drivers": [
        "Q4 revenue +9.6% Y/Y to $2.04B",
        "FY27 revenue guidance $8.00-8.15B",
        "Baird PT raised to $208",
        "+31.32% YTD"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 5
    },
    {
      "rank": 21,
      "ticker": "DOC",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Healthpeak Properties has impressive momentum with +20% 1-year and +33.01% YTD returns, a buy consensus, and a 6.01% dividend yield, supported by healthcare REIT fundamentals.",
      "drivers": [
        "+33.01% YTD",
        "buy consensus",
        "6.01% dividend yield",
        "healthcare REIT"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "real-estate",
      "from_group_name": "Real Estate",
      "group_rank": 5
    },
    {
      "rank": 22,
      "ticker": "CDW",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Q3 net sales up 17.7% Y/Y driven by data storage and server demand, P/E 19.71, +32.41% YTD.",
      "drivers": [
        "Q3 sales +17.7%",
        "data storage/server demand",
        "P/E 19.71",
        "YTD +32.41%"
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
      "rank": 23,
      "ticker": "EVRG",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Evergy has YTD +23.62%, 1M +1.80%, P/E 19.37, and buy analyst with an_score 1.81.",
      "drivers": [
        "YTD +23.62%",
        "1M +1.80%",
        "P/E 19.37",
        "an_score 1.81"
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
      "rank": 24,
      "ticker": "DPZ",
      "signal": "buy",
      "confidence": 0.78,
      "rationale": "Domino's has a +9.10% 1M gain, a P/E of 19.55, and a 2.26% dividend yield, with a 'buy' rating (score 2.23), supported by strong delivery demand and value pricing.",
      "drivers": [
        "+9.10% 1M",
        "P/E 19.55",
        "dividend 2.26%",
        "delivery demand"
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
      "rank": 25,
      "ticker": "TPR",
      "signal": "buy",
      "confidence": 0.76,
      "rationale": "Tapestry has strong momentum with +10.02% 1M and +4.92% 1W, a P/E of 16.73, and a 'buy' rating (score 1.77), benefiting from luxury accessories demand and pricing power.",
      "drivers": [
        "+10.02% 1M",
        "P/E 16.73",
        "buy consensus 1.77",
        "luxury pricing power"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-discretionary",
      "from_group_name": "Consumer Discretionary",
      "group_rank": 4
    },
    {
      "rank": 26,
      "ticker": "KMI",
      "signal": "buy",
      "confidence": 0.76,
      "rationale": "KMI has a solid YTD return of +22.91%, a reasonable P/E of 19.77, and a dividend yield of 3.63% with positive 1M momentum.",
      "drivers": [
        "+22.91% YTD",
        "P/E 19.77",
        "dividend yield 3.63%",
        "positive 1M momentum +0.34%"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "energy",
      "from_group_name": "Energy",
      "group_rank": 5
    },
    {
      "rank": 27,
      "ticker": "CLX",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Clorox beat Q1 estimates with adjusted EPS of $1.55 vs $1.07 consensus, and shares have risen +21% in the past month; the P/E of 19.6 and 4.6% dividend yield offer a balanced risk/reward.",
      "drivers": [
        "Q1 EPS beat $0.48",
        "+21% 1-month return",
        "P/E 19.6",
        "dividend 4.6%"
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
      "rank": 28,
      "ticker": "GNRC",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Strong YTD return of +63% and 1M gain of +14% as backup power demand rises with AI infrastructure buildout; P/E of 45x is elevated but supported by earnings momentum.",
      "drivers": [
        "YTD +63%, 1M +14%",
        "Backup power demand catalyst",
        "P/E 45x"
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
      "rank": 29,
      "ticker": "TKO",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "Strong buy consensus (an_score 1.41), +9.50% 1M and 1W momentum, low beta 0.65; live events and WWE/UFC content demand support growth.",
      "drivers": [
        "strong_buy consensus",
        "strong 1M/1W momentum",
        "low beta 0.65",
        "live events catalyst"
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
      "rank": 30,
      "ticker": "BEN",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Franklin Resources has surged +64% over 1Y and +52.3% YTD, with strong 1M momentum of +9.5%; P/E 17.8, dividend yield 3.8%, and beta 1.6 reflects asset management recovery.",
      "drivers": [
        "+52% YTD",
        "+64% 1-year",
        "9.5% 1M momentum",
        "3.8% dividend yield"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "financials",
      "from_group_name": "Financials",
      "group_rank": 4
    },
    {
      "rank": 31,
      "ticker": "AMT",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "American Tower is a strong_buy with a $525M DISH settlement expected by year-end, Deutsche Bank top pick with $222 target, and data center outperformance driving raised 2026 outlook.",
      "drivers": [
        "strong_buy consensus",
        "$525M settlement catalyst",
        "Deutsche Bank top pick",
        "raised 2026 outlook"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "real-estate",
      "from_group_name": "Real Estate",
      "group_rank": 6
    },
    {
      "rank": 32,
      "ticker": "EXR",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Extra Space Storage has strong momentum with +24% 1-year and +24.36% YTD returns, a buy consensus, and a P/E of 32.46, benefiting from self-storage demand.",
      "drivers": [
        "+24% 1-year return",
        "buy consensus",
        "self-storage demand",
        "+24.36% YTD"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "real-estate",
      "from_group_name": "Real Estate",
      "group_rank": 7
    },
    {
      "rank": 33,
      "ticker": "TSCO",
      "signal": "buy",
      "confidence": 0.74,
      "rationale": "Tractor Supply has a +10.03% 1M gain, a P/E of 20.98, and a 2.49% dividend yield, with a 'buy' rating (score 2.23), supported by steady rural and home improvement demand.",
      "drivers": [
        "+10.03% 1M",
        "P/E 20.98",
        "dividend 2.49%",
        "rural demand"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-discretionary",
      "from_group_name": "Consumer Discretionary",
      "group_rank": 5
    },
    {
      "rank": 34,
      "ticker": "OKE",
      "signal": "buy",
      "confidence": 0.74,
      "rationale": "OKE has a low P/E of 13.96, a high dividend yield of 4.76%, and a strong YTD return of +26.96% with positive 1W momentum.",
      "drivers": [
        "low P/E 13.96",
        "high dividend yield 4.76%",
        "+26.96% YTD",
        "positive 1W momentum +7.51%"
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
      "rank": 35,
      "ticker": "LOW",
      "signal": "buy",
      "confidence": 0.72,
      "rationale": "Lowe's has a +8.50% 1M gain and a P/E of 19.86, with a 'buy' rating (score 1.91), benefiting from home improvement spending and a 2.11% dividend yield.",
      "drivers": [
        "+8.50% 1M",
        "P/E 19.86",
        "buy consensus 1.91",
        "home improvement demand"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-discretionary",
      "from_group_name": "Consumer Discretionary",
      "group_rank": 6
    },
    {
      "rank": 36,
      "ticker": "EQT",
      "signal": "strong_buy",
      "confidence": 0.72,
      "rationale": "EQT has a strong_buy consensus (an_score 1.50), a low P/E of 12.32, and positive 1W momentum of +8.38% despite a flat YTD.",
      "drivers": [
        "strong_buy consensus",
        "low P/E 12.32",
        "positive 1W momentum +8.38%",
        "low valuation"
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
      "rank": 37,
      "ticker": "MRNA",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Shares have surged +672.94% YTD and +891% over 1 year, driven by a Q3 earnings beat (EPS $0.38 vs -$1.25 expected) and a raised 2026 revenue growth outlook to 15-25% [cnbc.com](https://www.cnbc.com/2026/11/06/moderna-mrna-earnings-q3-2026.html).",
      "drivers": [
        "+672.94% YTD",
        "Q3 EPS beat $0.38 vs -$1.25",
        "raised 2026 revenue outlook to 15-25%",
        "new flu shot and geographic expansion"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "strong_buy",
      "momentum_score": 1.0,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 1
    },
    {
      "rank": 38,
      "ticker": "BE",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Massive YTD return of +130% and 1W surge of +35% driven by AI data center power demand and a Texas AI campus catalyst; however, P/E of 129x and beta of 3.6 signal extreme valuation risk.",
      "drivers": [
        "YTD +130%, 1W +35%",
        "AI data center power catalyst",
        "P/E 129x, beta 3.6"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.52,
      "from_group": "industrials",
      "from_group_name": "Industrials",
      "group_rank": 2
    },
    {
      "rank": 39,
      "ticker": "CHRW",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "1M return of +13% and analyst consensus 'buy' with score 1.61; P/E of 25.8x is reasonable for a logistics firm benefiting from peak shipping season.",
      "drivers": [
        "1M +13%, analyst score 1.61",
        "P/E 25.8x",
        "Logistics demand catalyst"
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
      "rank": 40,
      "ticker": "DIS",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Buy consensus (an_score 1.56), +15.80% 1M and +18% YTD, P/E 22.86; streaming profitability and theme park demand remain key catalysts.",
      "drivers": [
        "buy consensus",
        "strong 1M momentum +15.8%",
        "positive YTD +18%",
        "streaming profitability"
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
      "rank": 41,
      "ticker": "DD",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "YTD return of +30.5% and 1M gain of +11.9% with a 'buy' analyst score of 1.61; P/E of 53.5x is high but reflects specialty chemicals exposure to electronics and water.",
      "drivers": [
        "YTD +30.5%, 1M +11.9%",
        "Analyst score 1.61",
        "P/E 53.5x"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "industrials",
      "from_group_name": "Industrials",
      "group_rank": 5
    },
    {
      "rank": 42,
      "ticker": "IVZ",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Invesco gained +26% over 1Y and +13.3% YTD, with 1M momentum of +7.5% and 1W +4.6%; dividend yield 2.9%, beta 1.65, and no analyst rating yet but strong price action.",
      "drivers": [
        "+13.3% YTD",
        "+7.5% 1M",
        "2.9% dividend yield",
        "asset management recovery"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "financials",
      "from_group_name": "Financials",
      "group_rank": 5
    },
    {
      "rank": 43,
      "ticker": "EW",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Solid momentum with +11.63% 1-month and +22.01% YTD, backed by a buy analyst consensus and a beta of 0.832, though P/E of 60.53 is elevated.",
      "drivers": [
        "+11.63% 1-month return",
        "+22.01% YTD",
        "analyst consensus buy",
        "beta 0.832"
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
      "rank": 44,
      "ticker": "SHW",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Sherwin-Williams has modest +9.56% YTD, positive 1M momentum (+1.21%), and a buy consensus with P/E 33.07.",
      "drivers": [
        "+9.56% YTD",
        "+1.21% 1M",
        "buy consensus",
        "P/E 33.07"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "materials",
      "from_group_name": "Materials",
      "group_rank": 6
    },
    {
      "rank": 45,
      "ticker": "ESS",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Essex Property Trust shows solid performance with +9% 1-year and +9.67% YTD returns, a low beta of 0.706, and a 3.79% dividend yield, supported by multifamily rental demand.",
      "drivers": [
        "+9.67% YTD",
        "beta 0.706",
        "3.79% dividend yield",
        "multifamily demand"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "real-estate",
      "from_group_name": "Real Estate",
      "group_rank": 8
    },
    {
      "rank": 46,
      "ticker": "EXE",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "EXE has a very low P/E of 7.52, a buy consensus (an_score 1.57), and strong 1W momentum of +8.65% despite a negative YTD.",
      "drivers": [
        "very low P/E 7.52",
        "buy consensus",
        "strong 1W momentum +8.65%",
        "dividend yield 2.62%"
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
      "rank": 47,
      "ticker": "MPWR",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Power management for AI drives +53.04% YTD and +14.62% 1M, though P/E 77.87 is elevated.",
      "drivers": [
        "power management for AI",
        "YTD +53.04%",
        "1M +14.62%",
        "strong momentum"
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
      "rank": 48,
      "ticker": "INVH",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Invitation Homes has a buy consensus, +4% 1-year return, and a P/E of 24.23, with recent +3.64% 1-week gain, benefiting from single-family rental demand.",
      "drivers": [
        "buy consensus",
        "P/E 24.23",
        "+3.64% 1-week",
        "single-family rental"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "real-estate",
      "from_group_name": "Real Estate",
      "group_rank": 9
    },
    {
      "rank": 49,
      "ticker": "ZBH",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Positive momentum with +8.24% 1-month and +17.99% YTD, supported by a P/E of 26.61 and a buy analyst consensus, though short interest is 5.14%.",
      "drivers": [
        "+8.24% 1-month return",
        "+17.99% YTD",
        "P/E 26.61",
        "analyst consensus buy"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 9
    },
    {
      "rank": 50,
      "ticker": "VST",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "Vistra Corp has the best analyst score (1.32) with strong_buy, recent 1W +5.76% and 1D +3.26% recovery, though YTD -20.36%.",
      "drivers": [
        "strong_buy an_score 1.32",
        "1W +5.76%",
        "1D +3.26%",
        "P/E 17.15"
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
      "rank": 51,
      "ticker": "APP",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Buy consensus (an_score 1.55), explosive +86.94% 1M and +14.41% 1W momentum, P/E 27.53; ad-tech growth and AI-driven advertising demand are catalysts.",
      "drivers": [
        "buy consensus",
        "explosive 1M momentum +87%",
        "ad-tech growth",
        "AI advertising demand"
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
      "rank": 52,
      "ticker": "JKHY",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Jack Henry & Associates shows improving momentum with 1M +7.7% and 1W +2.5%, despite flat YTD; P/E 24.2, analyst buy (score 1.76), and low beta 0.54 provides stability.",
      "drivers": [
        "+7.7% 1M momentum",
        "buy analyst consensus",
        "low beta 0.54",
        "stable fintech"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "financials",
      "from_group_name": "Financials",
      "group_rank": 6
    },
    {
      "rank": 53,
      "ticker": "COST",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Costco has gained +30.4% YTD and +6.4% in the past month, with a high P/E of 51.4 but strong membership-driven revenue growth and low short interest of 2.1%.",
      "drivers": [
        "+30.4% YTD",
        "+6.4% 1-month return",
        "short interest 2.1%",
        "strong brand"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-staples",
      "from_group_name": "Consumer Staples",
      "group_rank": 7
    },
    {
      "rank": 54,
      "ticker": "STE",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Strong 1-month momentum of +9.64% and YTD +3.20%, with a reasonable P/E of 30.6 and a 1.08% dividend yield, though no current analyst rating is available.",
      "drivers": [
        "+9.64% 1-month return",
        "P/E 30.6",
        "1.08% dividend yield",
        "beta 0.856"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 8
    },
    {
      "rank": 55,
      "ticker": "APA",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "APA has a very low P/E of 7.64, strong YTD return of +93.07%, and positive 1W momentum of +8.03%, but high short interest of 8.78%.",
      "drivers": [
        "very low P/E 7.64",
        "+93.07% YTD",
        "positive 1W momentum +8.03%",
        "high short interest 8.78%"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "energy",
      "from_group_name": "Energy",
      "group_rank": 9
    },
    {
      "rank": 56,
      "ticker": "MGM",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "MGM Resorts has a +12.37% 1M gain and a P/E of 13.36, with a 'buy' rating (score 2.30), supported by a $200M special dividend from MGM China and a rebound in Las Vegas in October per recent news.",
      "drivers": [
        "+12.37% 1M",
        "P/E 13.36",
        "special dividend $200M",
        "Las Vegas rebound"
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
      "rank": 57,
      "ticker": "O",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Realty Income offers a high 5.59% dividend yield with +8% 1-year return and a low beta of 0.649, supported by a buy consensus and net-lease retail stability.",
      "drivers": [
        "5.59% dividend yield",
        "beta 0.649",
        "buy consensus",
        "net-lease stability"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "real-estate",
      "from_group_name": "Real Estate",
      "group_rank": 10
    },
    {
      "rank": 58,
      "ticker": "FOXA",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Buy consensus (an_score 1.81), +8.43% 1M and +6.31% 1W momentum, P/E 14.48; Fox completed Roku acquisition, creating a leading streaming platform with $400M cost synergies [foxcorporation.com](https://investor.foxcorporation.com/news/business/2026/fox-corporation-completes-acquisition-of-roku/).",
      "drivers": [
        "buy consensus",
        "Roku acquisition catalyst",
        "cost synergies $400M",
        "low P/E 14.48"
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
      "rank": 59,
      "ticker": "AIZ",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Assurant has rallied +46% over 1Y and +35.8% YTD, with 1M momentum of +7.5%; P/E 15.3, dividend yield 1.2%, and short interest 4.3% suggests potential squeeze.",
      "drivers": [
        "+35.8% YTD",
        "+46% 1-year",
        "+7.5% 1M",
        "P/E 15.3"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "financials",
      "from_group_name": "Financials",
      "group_rank": 7
    },
    {
      "rank": 60,
      "ticker": "EL",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Est\u00e9e Lauder has surged +12.6% in the past week and +11.5% in the past month, with a YTD return of +10.6%, though a high P/E of 115.3 warrants caution.",
      "drivers": [
        "+12.6% 1-week return",
        "+11.5% 1-month return",
        "YTD +10.6%",
        "short interest 2.8%"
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
      "rank": 61,
      "ticker": "CHTR",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "Hold consensus but +27.11% 1M and +14.81% 1W momentum, low P/E 13.47; broadband subscriber stabilization and cost discipline are positive drivers.",
      "drivers": [
        "strong 1M momentum +27%",
        "low P/E 13.47",
        "broadband stabilization",
        "cost discipline"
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
      "rank": 62,
      "ticker": "HONA",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "1W return of +10.4% and 1M gain of +8.3% on aerospace recovery; P/E of 46.6x is high and analyst consensus is 'hold' (score 2.56), limiting upside conviction.",
      "drivers": [
        "1W +10.4%, 1M +8.3%",
        "P/E 46.6x",
        "Analyst score 2.56"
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
      "rank": 63,
      "ticker": "MOS",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "Mosaic has strong 1M rebound (+12.87%) and a buy consensus, but Q3 loss missed estimates and P/E is negative.",
      "drivers": [
        "+12.87% 1M",
        "buy consensus",
        "short interest 14.89%",
        "Q3 loss"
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
      "rank": 64,
      "ticker": "TSN",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "Tyson Foods has rallied +8.9% in the past month and is up +11% over 1 year, with a P/E of 48.9 and a 3.4% dividend yield, benefiting from protein demand.",
      "drivers": [
        "+8.9% 1-month return",
        "+11% 1-year return",
        "dividend 3.4%",
        "protein demand"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-staples",
      "from_group_name": "Consumer Staples",
      "group_rank": 9
    },
    {
      "rank": 65,
      "ticker": "OMC",
      "signal": "buy",
      "confidence": 0.5,
      "rationale": "Buy consensus (an_score 2.08), +9.04% 1M and +16.14% YTD, dividend yield 3.49%; advertising spend recovery and digital transformation support the stock.",
      "drivers": [
        "buy consensus",
        "positive YTD +16%",
        "dividend yield 3.49%",
        "advertising recovery"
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
      "rank": 66,
      "ticker": "RDDT",
      "signal": "buy",
      "confidence": 0.45,
      "rationale": "Buy consensus (an_score 2.22), +11.31% 1W and +8.61% 1M momentum, P/E 20.16; user growth and AI-powered ad targeting are catalysts despite high short interest.",
      "drivers": [
        "buy consensus",
        "strong 1W momentum +11%",
        "user growth",
        "AI ad targeting"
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
      "rank": 67,
      "ticker": "FISV",
      "signal": "buy",
      "confidence": 0.45,
      "rationale": "Fiserv has rebounded with 1M +10.8% despite -12.3% YTD; Guggenheim initiated with neutral but consensus hold (score 2.77) and the recent momentum suggests a turnaround.",
      "drivers": [
        "+10.8% 1M rebound",
        "turnaround potential",
        "hold consensus",
        "payment processing"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "financials",
      "from_group_name": "Financials",
      "group_rank": 10
    },
    {
      "rank": 68,
      "ticker": "FOX",
      "signal": "buy",
      "confidence": 0.4,
      "rationale": "No analyst rating but +9.04% 1M and +6.44% 1W momentum, low P/E 12.98; Roku acquisition completion positions Fox for streaming growth and cost synergies [foxcorporation.com](https://investor.foxcorporation.com/news/business/2026/fox-corporation-completes-acquisition-of-roku/).",
      "drivers": [
        "Roku acquisition catalyst",
        "low P/E 12.98",
        "strong 1M momentum +9%",
        "streaming growth"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "communication-services",
      "from_group_name": "Communication Services",
      "group_rank": 10
    }
  ]
};
