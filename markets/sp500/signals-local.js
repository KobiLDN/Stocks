window.SIGNALS_DATA = {
  "updated": "2026-12-20 22:18",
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
      "ticker": "NUE",
      "signal": "strong_buy",
      "confidence": 0.92,
      "rationale": "YTD +63.46%, 1M +5.60%, 1W +5.18%, and P/E 16.18 with strong_buy consensus (an_score 1.47) signal powerful momentum at a reasonable valuation.",
      "drivers": [
        "YTD +63.46%",
        "P/E 16.18",
        "strong_buy consensus 1.47",
        "1W +5.18%"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "materials",
      "from_group_name": "Materials",
      "group_rank": 1
    },
    {
      "rank": 2,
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
      "rank": 3,
      "ticker": "TRGP",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "Targa Resources has a strong_buy consensus (an_score 1.26), +74% 1-year return, +4.99% 1-month momentum, and Raymond James raised its price target to $344 citing underappreciated Permian growth and double-digit volume growth through 2028.",
      "drivers": [
        "strong_buy consensus",
        "+74% 1-year return",
        "+4.99% 1-month momentum",
        "Permian growth catalyst"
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
      "rank": 4,
      "ticker": "VST",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "Strong buy consensus (an_score 1.36), +11.24% weekly gain, P/E 18.31, and nuclear deals with Amazon/Meta position it to benefit from data centre demand at a 15x forward multiple vs CEG's 22x.",
      "drivers": [
        "strong_buy consensus",
        "+11.24% 1W momentum",
        "P/E 18.31",
        "nuclear/data centre catalysts"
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
      "ticker": "HWM",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "Strong_buy consensus (score 1.27), YTD +17.29%, 1-month +8.50%, aerospace components supplier, P/E 47.24.",
      "drivers": [
        "Strong_buy consensus",
        "YTD +17.29%",
        "Aerospace components",
        "1-month +8.50%"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "industrials",
      "from_group_name": "Industrials",
      "group_rank": 3
    },
    {
      "rank": 6,
      "ticker": "AMT",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Strong buy consensus with +16.75% YTD, +7.61% 1M, P/E 27.6, and catalysts from SpaceX/5G/6G demand.",
      "drivers": [
        "+16.75% YTD",
        "strong_buy consensus",
        "SpaceX/5G catalyst",
        "low short interest 1.65%"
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
      "rank": 7,
      "ticker": "CCL",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "Record $7.7B customer deposits and 2/3 of 2027 booked at high prices drove +7.98% 1D and +9.35% 1M; P/E 12.93 with analyst buy consensus.",
      "drivers": [
        "+7.98% 1D surge",
        "record deposits $7.7B",
        "P/E 12.93",
        "analyst buy"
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
      "rank": 8,
      "ticker": "DG",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "Upgraded to Buy by Citigroup with $165 target; +5.82% 1M, P/E 18.24, 1.68% yield, strong YTD +8.74%.",
      "drivers": [
        "Citigroup upgrade",
        "5.82% 1M momentum",
        "P/E 18.24",
        "1.68% yield"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-staples",
      "from_group_name": "Consumer Staples",
      "group_rank": 1
    },
    {
      "rank": 9,
      "ticker": "JBL",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Strong buy consensus, P/E 25.06, +37.44% YTD, +34.35% 1W momentum despite insider sale.",
      "drivers": [
        "strong_buy consensus",
        "P/E 25.06",
        "+37.44% YTD",
        "+34.35% 1W"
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
      "rank": 10,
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
      "rank": 11,
      "ticker": "NRG",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Strong_buy consensus (an_score 1.47), +10.43% weekly gain, consensus target $153.06 implying 42.85% upside, and P/E 18.55 with improving momentum.",
      "drivers": [
        "strong_buy consensus",
        "+10.43% 1W",
        "42.85% upside to target",
        "P/E 18.55"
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
      "rank": 12,
      "ticker": "WMB",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Williams Companies shows strong_buy consensus (an_score 1.40), +7.98% 1-month momentum, +4.98% weekly gain, and benefits from the midstream rotation into fee-based natural gas pipelines as highlighted in recent analysis.",
      "drivers": [
        "strong_buy consensus",
        "+7.98% 1-month momentum",
        "midstream rotation catalyst",
        "low beta 0.66"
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
      "rank": 13,
      "ticker": "GE",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Strong_buy (score 1.5), YTD +10.61%, P/E 37.93, aerospace and defense leader, 1-month +3.40%.",
      "drivers": [
        "Strong_buy consensus",
        "YTD +10.61%",
        "Aerospace leader",
        "P/E 37.93"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "industrials",
      "from_group_name": "Industrials",
      "group_rank": 4
    },
    {
      "rank": 14,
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
      "rank": 15,
      "ticker": "VRT",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Strong_buy (score 1.44), 1-week +11.28%, YTD +18.49%, data center power infrastructure, P/E 35.58.",
      "drivers": [
        "Strong_buy consensus",
        "1-week +11.28%",
        "Data center demand",
        "YTD +18.49%"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "industrials",
      "from_group_name": "Industrials",
      "group_rank": 5
    },
    {
      "rank": 16,
      "ticker": "ECL",
      "signal": "strong_buy",
      "confidence": 0.84,
      "rationale": "YTD +16.56%, 1M +0.95%, strong_buy consensus (an_score 1.42), and beta 0.84 combine solid fundamentals with analyst conviction.",
      "drivers": [
        "strong_buy 1.42",
        "YTD +16.56%",
        "beta 0.84"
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
      "rank": 17,
      "ticker": "IBKR",
      "signal": "strong_buy",
      "confidence": 0.82,
      "rationale": "Interactive Brokers delivers strong momentum (+27.1% YTD, +6.6% 1M, +5.5% 1W) with a buy analyst score of 1.71, reflecting robust trading and fee income amid rising market volumes.",
      "drivers": [
        "+27.1% YTD",
        "+6.6% 1M",
        "+5.5% 1W",
        "analyst buy 1.71"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "financials",
      "from_group_name": "Financials",
      "group_rank": 2
    },
    {
      "rank": 18,
      "ticker": "SBAC",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Buy rating, +8.68% 1M, P/E 19.9 cheapest tower REIT, SpaceX deal potential.",
      "drivers": [
        "+8.68% 1M",
        "P/E 19.9",
        "SpaceX catalyst",
        "cheapest tower"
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
      "rank": 19,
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
      "rank": 20,
      "ticker": "CHTR",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "BofA raised target to $220 on Cox broadband improvements; +32.5% 1M, $2B cost savings plan, but 40.8% short interest adds risk.",
      "drivers": [
        "BofA target $220",
        "Cox broadband gains",
        "+32.5% 1M",
        "$2B cost savings"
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
      "rank": 21,
      "ticker": "COHR",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Strong buy, P/E 59.5, +59.4% YTD, +15% 1W, strong momentum in optical components.",
      "drivers": [
        "strong_buy consensus",
        "+59.4% YTD",
        "+15% 1W",
        "P/E 59.5"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 3
    },
    {
      "rank": 22,
      "ticker": "ILMN",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Strong +78% YTD and +17.72% 1W momentum with an_score 2.5; life sciences tools leader benefiting from genomic sequencing demand.",
      "drivers": [
        "YTD +78%",
        "1W +17.72%",
        "an_score 2.5"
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
      "rank": 23,
      "ticker": "KMI",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Kinder Morgan has strong 1-month (+3.75%) and 1-week (+4.85%) momentum, a buy consensus, and a 3.74% dividend yield, supported by the midstream sector's relative strength as capital rotates into pipelines.",
      "drivers": [
        "+4.85% 1-week gain",
        "3.74% dividend yield",
        "midstream momentum",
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
      "rank": 24,
      "ticker": "NDAQ",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Nasdaq shows solid momentum (+17.5% YTD, +6.9% 1M) with a buy analyst score of 1.78, benefiting from increased trading volumes and data demand in the exchange sector.",
      "drivers": [
        "+17.5% YTD",
        "+6.9% 1M",
        "analyst buy 1.78",
        "exchange volume growth"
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
      "rank": 25,
      "ticker": "HAS",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Impressive +42.28% YTD, P/E 17.16, dividend 2.43%, and strong_buy analyst rating\u2014best combination of value and momentum.",
      "drivers": [
        "+42.28% YTD",
        "P/E 17.16",
        "strong_buy analyst",
        "dividend 2.43%"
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
      "rank": 26,
      "ticker": "VZ",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Verizon +29.8% YTD, P/E 12.3, 5.8% dividend yield, buy consensus; strong telecom momentum with low beta 0.24.",
      "drivers": [
        "+29.8% YTD",
        "P/E 12.3",
        "5.8% dividend yield",
        "low beta 0.24"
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
      "rank": 27,
      "ticker": "LMT",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Buy (score 2.12), YTD +27.19%, P/E 20.69, dividend 2.47%, defense prime contractor, 1-month +4.50%.",
      "drivers": [
        "YTD +27.19%",
        "P/E 20.69",
        "Dividend 2.47%",
        "Defense prime"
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
      "rank": 28,
      "ticker": "STLD",
      "signal": "buy",
      "confidence": 0.78,
      "rationale": "YTD +26.62%, 1D +3.95%, P/E 15.19 with buy consensus (an_score 2.00) and strong 1-year return of +23% underscore cyclical momentum.",
      "drivers": [
        "YTD +26.62%",
        "P/E 15.19",
        "1D +3.95%",
        "1Y +23%"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "materials",
      "from_group_name": "Materials",
      "group_rank": 8
    },
    {
      "rank": 29,
      "ticker": "NEM",
      "signal": "buy",
      "confidence": 0.76,
      "rationale": "P/E 12.15, YTD +7.47%, 1M +2.00%, and buy consensus (an_score 1.60) offer attractive gold exposure at a low earnings multiple.",
      "drivers": [
        "P/E 12.15",
        "YTD +7.47%",
        "analyst buy 1.60",
        "1M +2.00%"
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
      "rank": 30,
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
      "rank": 31,
      "ticker": "DLR",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "Strong_buy, +15.2% YTD, +7.37% 1W, data center demand from AI.",
      "drivers": [
        "+15.2% YTD",
        "strong_buy",
        "AI data center demand",
        "low short interest"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "real-estate",
      "from_group_name": "Real Estate",
      "group_rank": 3
    },
    {
      "rank": 32,
      "ticker": "DRI",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Strong +38.99% YTD and +7.08% 1D, P/E 22.48, dividend 2.8%, with analyst buy consensus and positive short-term momentum.",
      "drivers": [
        "+38.99% YTD",
        "+7.08% 1D",
        "P/E 22.48",
        "dividend 2.8%"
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
      "rank": 33,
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
      "rank": 34,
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
      "rank": 35,
      "ticker": "EQIX",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "Strong_buy, +41.28% YTD, +7.61% 1W, leading data center REIT.",
      "drivers": [
        "+41.28% YTD",
        "strong_buy",
        "data center growth",
        "low short interest 2.28%"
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
      "rank": 36,
      "ticker": "OKE",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Oneok offers a 4.83% dividend yield, +2.59% 1-month momentum, and a P/E of 13.77, with recent analysis highlighting its +9.86% 1-month gain as part of the midstream pipeline rally.",
      "drivers": [
        "4.83% dividend yield",
        "+2.59% 1-month momentum",
        "midstream rally",
        "P/E 13.77"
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
      "rank": 37,
      "ticker": "RDDT",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Reddit rebounded +15.7% 1M and +14.8% 1W, P/E 20.5, buy consensus; Jefferies cut target but strong ad growth potential.",
      "drivers": [
        "+15.7% 1M rebound",
        "P/E 20.5",
        "buy consensus",
        "ad growth potential"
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
      "rank": 38,
      "ticker": "BIIB",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Strong +70.58% YTD and +19.41% 1M with an_score 1.78; Alzheimer's drug momentum and pipeline progress support growth.",
      "drivers": [
        "YTD +70.58%",
        "1M +19.41%",
        "an_score 1.78"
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
      "rank": 39,
      "ticker": "T",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "AT&T +6.9% 1M, P/E 12.2, 4.9% dividend yield, buy consensus; CEO noted cable retention improving, broadband tailwinds.",
      "drivers": [
        "+6.9% 1M",
        "P/E 12.2",
        "4.9% dividend yield",
        "broadband tailwinds"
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
      "rank": 40,
      "ticker": "PWR",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "Strong_buy (score 1.44), YTD +56.09%, 1-month +9.24%, infrastructure and energy transition, P/E 59.05.",
      "drivers": [
        "Strong_buy consensus",
        "YTD +56.09%",
        "Infrastructure spending",
        "1-month +9.24%"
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
      "rank": 41,
      "ticker": "SW",
      "signal": "strong_buy",
      "confidence": 0.74,
      "rationale": "Strong_buy consensus (an_score 1.29), YTD +3.81%, dividend 4.81%, and P/E 43.7 reflect analyst confidence in packaging turnaround.",
      "drivers": [
        "strong_buy 1.29",
        "div 4.81%",
        "YTD +3.81%"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "materials",
      "from_group_name": "Materials",
      "group_rank": 10
    },
    {
      "rank": 42,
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
      "rank": 43,
      "ticker": "AKAM",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Buy consensus, P/E 43.74, +36.38% YTD, +29.77% 1M, high short interest 21.23% but strong momentum.",
      "drivers": [
        "buy consensus",
        "+36.38% YTD",
        "+29.77% 1M",
        "short interest 21.23%"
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
      "rank": 44,
      "ticker": "DOC",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Buy rating, +33.54% YTD, +4.65% 1M, 6.12% dividend yield, healthcare REIT.",
      "drivers": [
        "+33.54% YTD",
        "6.12% dividend",
        "healthcare demand",
        "low beta 0.938"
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
      "rank": 45,
      "ticker": "VLO",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Valero Energy has a +124% 1-year return, P/E of 7.9, and strong 1-week (+7.08%) and 1-month (+3.96%) momentum, though JPMorgan recently cut its price target to $400; the stock beat Q3 earnings by $2.73 per share.",
      "drivers": [
        "+124% 1-year return",
        "P/E 7.9",
        "Q3 earnings beat",
        "strong 1-week momentum"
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
      "rank": 46,
      "ticker": "PLD",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Buy rating, +4.45% 1M, P/E 28.4, largest industrial REIT with e-commerce tailwinds.",
      "drivers": [
        "+4.45% 1M",
        "P/E 28.4",
        "industrial demand",
        "large cap stability"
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
      "rank": 47,
      "ticker": "RCL",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Cruise sector tailwind from CCL results, +19.67% YTD, +6.93% 1D, P/E 18.17, with analyst buy rating.",
      "drivers": [
        "+19.67% YTD",
        "+6.93% 1D",
        "P/E 18.17",
        "cruise sector catalyst"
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
      "rank": 48,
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
      "rank": 49,
      "ticker": "YUM",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Solid +12.51% YTD, attractive P/E 13.2, dividend 1.83%, and analyst buy consensus with reasonable valuation.",
      "drivers": [
        "+12.51% YTD",
        "P/E 13.2",
        "dividend 1.83%",
        "analyst buy"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-discretionary",
      "from_group_name": "Consumer Discretionary",
      "group_rank": 7
    },
    {
      "rank": 50,
      "ticker": "HOOD",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Robinhood shows strong short-term momentum (+6.4% 1M, +9.7% 1W) with a buy analyst score of 1.61, driven by rising crypto trading volumes and retail investor activity, though high beta (2.57) adds risk.",
      "drivers": [
        "+9.7% 1W",
        "+6.4% 1M",
        "analyst buy 1.61",
        "crypto trading volumes"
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
      "rank": 51,
      "ticker": "PG",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Strong +25.11% YTD, +2.32% 1M, P/E 25.89, 2.53% yield, consistent buy rating 2.0, brand strength.",
      "drivers": [
        "25.11% YTD",
        "2.32% 1M",
        "P/E 25.89",
        "buy consensus"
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
      "rank": 52,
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
      "rank": 53,
      "ticker": "KR",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "Attractive value: +12.34% YTD, P/E 13.67, 2.32% yield, strong analyst buy score 1.96.",
      "drivers": [
        "12.34% YTD",
        "P/E 13.67",
        "buy score 1.96",
        "2.32% yield"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-staples",
      "from_group_name": "Consumer Staples",
      "group_rank": 9
    },
    {
      "rank": 54,
      "ticker": "CASY",
      "signal": "strong_buy",
      "confidence": 0.65,
      "rationale": "Best momentum: +41.37% YTD, +11.47% 1M, strong analyst buy score 1.74, despite elevated P/E 35.55.",
      "drivers": [
        "41.37% YTD",
        "11.47% 1M",
        "buy score 1.74",
        "strong momentum"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-staples",
      "from_group_name": "Consumer Staples",
      "group_rank": 5
    },
    {
      "rank": 55,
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
      "rank": 56,
      "ticker": "PSX",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Phillips 66 has a +95% 1-year return, P/E of 7.74, and positive 1-week (+4.04%) and 1-month (+0.47%) momentum, with a buy consensus and a 2.2% dividend yield.",
      "drivers": [
        "+95% 1-year return",
        "P/E 7.74",
        "+4.04% 1-week gain",
        "buy consensus"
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
      "rank": 57,
      "ticker": "CBRE",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Buy rating, +4.11% 1M, real estate services poised to benefit from rate cuts.",
      "drivers": [
        "+4.11% 1M",
        "buy consensus",
        "rate cut beneficiary",
        "low short 2.03%"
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
      "rank": 58,
      "ticker": "GM",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Positive +6.18% YTD, P/E 18.24, analyst buy rating, and recent 1M +4.44% momentum in auto sector.",
      "drivers": [
        "+6.18% YTD",
        "P/E 18.24",
        "analyst buy",
        "+4.44% 1M"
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
      "rank": 59,
      "ticker": "GNRC",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "YTD +70.76%, 1-month +13.35%, analyst buy (score 1.64), P/E 44.89, backup power demand catalyst.",
      "drivers": [
        "YTD +70.76%",
        "1-month +13.35%",
        "Analyst buy",
        "Backup power demand"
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
      "rank": 60,
      "ticker": "PCG",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Buy consensus (an_score 2.06), P/E 10.92, +8.06% weekly and +7.11% monthly gains, low beta 0.147, and potential data centre demand in California.",
      "drivers": [
        "P/E 10.92",
        "+8.06% 1W",
        "+7.11% 1M",
        "low beta 0.147"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "utilities",
      "from_group_name": "Utilities",
      "group_rank": 9
    },
    {
      "rank": 61,
      "ticker": "TKO",
      "signal": "strong_buy",
      "confidence": 0.65,
      "rationale": "TKO +12.6% 1M, strong_buy consensus, P/E 56; Seaport downgrade to Neutral is a concern, but live events demand high.",
      "drivers": [
        "+12.6% 1M",
        "strong_buy consensus",
        "live events demand",
        "P/E 56"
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
      "rank": 62,
      "ticker": "SYY",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Steady growth: +9.68% YTD, +0.81% 1M, P/E 20.33, 2.90% yield, buy rating 2.29, resilient foodservice demand.",
      "drivers": [
        "9.68% YTD",
        "0.81% 1M",
        "P/E 20.33",
        "buy rating"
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
      "rank": 63,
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
      "rank": 64,
      "ticker": "MKC",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Deep value: P/E 8.5, 4.34% yield, Unilever foods deal catalyst, buy consensus; -28% YTD offers turnaround play.",
      "drivers": [
        "P/E 8.5",
        "4.34% yield",
        "Unilever deal catalyst",
        "buy rating"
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
      "rank": 65,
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
    },
    {
      "rank": 66,
      "ticker": "VMRK",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Buy rating, +9.71% YTD, +4.06% 1M, low beta 0.465, multi-family residential.",
      "drivers": [
        "+9.71% YTD",
        "low beta 0.465",
        "multi-family demand",
        "4.24% dividend"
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
      "rank": 67,
      "ticker": "IRM",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Buy rating, +40.05% YTD, +10.84% 1W, data storage and records management growth.",
      "drivers": [
        "+40.05% YTD",
        "+10.84% 1W",
        "buy consensus",
        "data storage demand"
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
      "rank": 68,
      "ticker": "DPZ",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Recent turnaround with +5.53% 1M, P/E 19.91, dividend 2.2%, and analyst buy rating despite negative YTD.",
      "drivers": [
        "+5.53% 1M",
        "P/E 19.91",
        "dividend 2.2%",
        "analyst buy"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-discretionary",
      "from_group_name": "Consumer Discretionary",
      "group_rank": 10
    },
    {
      "rank": 69,
      "ticker": "FFIV",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "Hold consensus but +78.11% YTD, +41.61% 1M, P/E 34.25, networking demand.",
      "drivers": [
        "hold consensus",
        "+78.11% YTD",
        "+41.61% 1M",
        "P/E 34.25"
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
      "rank": 70,
      "ticker": "EXR",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "Buy rating, +25.51% YTD, P/E 31.6, self-storage REIT with stable occupancy.",
      "drivers": [
        "+25.51% YTD",
        "P/E 31.6",
        "self-storage demand",
        "low short 2.49%"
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
      "rank": 71,
      "ticker": "P",
      "signal": "buy",
      "confidence": 0.5,
      "rationale": "No analyst rating, +99.76% YTD, +32.88% 1M, P/E 147.7 high, momentum play.",
      "drivers": [
        "no analyst rating",
        "+99.76% YTD",
        "+32.88% 1M",
        "P/E 147.7"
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
      "rank": 72,
      "ticker": "SKYD",
      "signal": "buy",
      "confidence": 0.5,
      "rationale": "Skydance +24.1% 1M, +16.5% 1W, but -37.7% YTD, P/E N/A, hold consensus; high beta 1.68, speculative content play.",
      "drivers": [
        "+24.1% 1M",
        "+16.5% 1W",
        "high beta 1.68",
        "hold consensus"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "communication-services",
      "from_group_name": "Communication Services",
      "group_rank": 10
    }
  ],
  "momentum_picks": [],
  "previous_picks": [
    {
      "rank": 1,
      "ticker": "AMT",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "YTD +15.14% with 1-month +7.07% momentum, strong_buy consensus (score 1.5), and catalysts from SpaceX/AI tower demand and 3.65% dividend yield [seekingalpha.com](https://seekingalpha.com/article/4978583-american-tower-diversified-spectrum-6g-satellite-and-ai-tailwinds-debt-risks-entering-2027).",
      "drivers": [
        "YTD +15.14%",
        "strong_buy consensus",
        "SpaceX/AI catalysts",
        "3.65% dividend yield"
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
      "ticker": "META",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "Strong momentum with +13.81% 1-month and +8.47% 1-week gains, P/E 24.01, and a strong_buy consensus (an_score 1.4). Recent analyst reiterations and a 21% upside target support the bullish view.",
      "drivers": [
        "+13.81% 1M momentum",
        "strong_buy consensus",
        "low P/E 24",
        "analyst upside +21%"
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
      "ticker": "CPAY",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "Corpay has surged +53.69% YTD and +50% over 1 year, with strong 1D (+2.78%) and 1W (+3.37%) momentum, a P/E of 25.43, and a strong buy consensus (an_score 1.63).",
      "drivers": [
        "+53.69% YTD",
        "strong 1W momentum",
        "low P/E 25.43",
        "strong analyst consensus"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "financials",
      "from_group_name": "Financials",
      "group_rank": 1
    },
    {
      "rank": 4,
      "ticker": "DG",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Upgraded to Buy at Citigroup with $165 PT, +5.2% 1M, P/E 18.2, low beta 0.17.",
      "drivers": [
        "Citigroup upgrade",
        "1M momentum +5.2%",
        "P/E 18.2 below 5-yr median",
        "low beta 0.17"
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
      "rank": 5,
      "ticker": "HWM",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Strong momentum (+11.9% 1M, +17.77% YTD) and a strong_buy analyst consensus (score 1.27) reflect robust aerospace demand and rising margins; P/E 47 is elevated but justified by sector-leading backlog and order books.",
      "drivers": [
        "+11.9% 1M momentum",
        "strong_buy consensus (score 1.27)",
        "low short interest 2.74%",
        "aerospace order book growth"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "industrials",
      "from_group_name": "Industrials",
      "group_rank": 1
    },
    {
      "rank": 6,
      "ticker": "NRG",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "NRG has a strong_buy consensus (an_score 1.47) with a +15.64% 1-month rebound, and recent index inclusion in the PHLX Utility Sector Index adds fresh demand catalysts despite a -32.38% YTD drawdown.",
      "drivers": [
        "strong_buy consensus",
        "+15.64% 1M momentum",
        "index inclusion catalyst",
        "P/E 18.55"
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
      "rank": 7,
      "ticker": "NUE",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "+56.84% YTD, PE 16.18, strong_buy consensus, strong momentum across timeframes.",
      "drivers": [
        "+56.84% YTD",
        "PE 16.18",
        "strong_buy consensus",
        "low short interest 2.64%"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "materials",
      "from_group_name": "Materials",
      "group_rank": 1
    },
    {
      "rank": 8,
      "ticker": "TRGP",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "TRGP has a strong_buy consensus (an_score 1.26), +65% YTD, and recent news highlights a 20% dividend hike to $6.00 for 2027 and record Permian volumes driving Q3 adjusted EBITDA up 18% YoY to $1.5B.",
      "drivers": [
        "+65% YTD",
        "strong_buy consensus",
        "20% dividend increase",
        "record Permian volumes"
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
      "rank": 9,
      "ticker": "WDC",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "YTD +120.95%, 1M +34.20%, P/E 13.37 \u2014 strong momentum with reasonable valuation; analyst consensus strong_buy.",
      "drivers": [
        "YTD +120.95%",
        "P/E 13.37",
        "1M +34.20%",
        "strong_buy consensus"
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
      "rank": 10,
      "ticker": "DIS",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "YTD +12.80%, 1-month +8.90%, P/E 22.45, and a buy consensus (an_score 1.58). Jefferies raised target to $155 on Dec 14, reflecting confidence in streaming and parks recovery.",
      "drivers": [
        "+12.80% YTD",
        "buy consensus",
        "P/E 22",
        "Jefferies target raise to $155"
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
      "ticker": "STX",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "YTD +129.80%, 1W +25.01%, P/E 33.08 \u2014 exceptional short-term momentum driven by HDD demand; strong_buy consensus.",
      "drivers": [
        "YTD +129.80%",
        "1W +25.01%",
        "strong_buy consensus",
        "HDD demand"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": "buy",
      "momentum_score": 0.518,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 2
    },
    {
      "rank": 12,
      "ticker": "WELL",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "YTD +39.04% with buy rating (score 1.55), healthcare REIT benefiting from demographic tailwinds and low beta 0.769.",
      "drivers": [
        "YTD +39.04%",
        "buy consensus",
        "healthcare REIT demand",
        "low beta 0.769"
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
      "rank": 13,
      "ticker": "YUM",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "YTD +14.87%, 1M +6.16%, P/E 13.56, Taco Bell recovery with 3% SSS in recent month per [cnbc.com](https://www.cnbc.com/2026/11/03/yum-brands-yum-q3-2026-earnings.html) \u2013 attractive valuation and catalyst.",
      "drivers": [
        "YTD +14.87%",
        "1M +6.16%",
        "P/E 13.56",
        "Taco Bell SSS recovery"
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
      "ticker": "IBKR",
      "signal": "buy",
      "confidence": 0.82,
      "rationale": "Interactive Brokers shows robust momentum with +25.43% YTD, +5.18% 1M, +3.80% 1W, and +5.41% 1D, supported by a buy consensus (an_score 1.71) and a P/E of 31.85.",
      "drivers": [
        "+25.43% YTD",
        "strong 1M/1W/1D momentum",
        "buy consensus",
        "P/E 31.85"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "financials",
      "from_group_name": "Financials",
      "group_rank": 2
    },
    {
      "rank": 15,
      "ticker": "BIIB",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "+68.49% YTD, +18.23% 1M, buy consensus (1.78), JPMorgan raised target to $375 on pipeline catalysts.",
      "drivers": [
        "YTD +68.49%",
        "1M +18.23%",
        "Multiple analyst upgrades",
        "Pipeline catalysts"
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
      "rank": 16,
      "ticker": "CASY",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Upgraded to Buy at Gordon Haskett, +36.7% YTD, +5.6% 1M, analyst score 1.74.",
      "drivers": [
        "Gordon Haskett upgrade",
        "strong YTD +36.7%",
        "analyst consensus buy",
        "1M momentum +5.6%"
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
      "rank": 17,
      "ticker": "WMB",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "WMB earns a strong_buy (an_score 1.4) with +20.5% YTD, a 2.98% dividend yield, and recent analyst upgrade citing AI-driven gas demand and a $5.5B Momentum Midstream acquisition boosting EBITDA guidance.",
      "drivers": [
        "strong_buy consensus",
        "+20.5% YTD",
        "2.98% dividend yield",
        "EBITDA guidance raised"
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
      "rank": 18,
      "ticker": "COHR",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "YTD +55.70%, 1M +36.28%, P/E 59.5 \u2014 strong AI/optical demand catalyst; strong_buy consensus.",
      "drivers": [
        "YTD +55.70%",
        "1M +36.28%",
        "strong_buy consensus",
        "AI/optical demand"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 3
    },
    {
      "rank": 19,
      "ticker": "DPZ",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "1M +7.13%, P/E 19.84, Baird upgrade to Outperform with $400 target per [investing.com](https://www.investing.com/news/stock-market-news/dominos-pizza-shares-rise-after-baird-upgrades-stock-on-improving-sales-outlook-5025934) \u2013 improving sales outlook.",
      "drivers": [
        "1M +7.13%",
        "Baird upgrade to $400",
        "P/E 19.84",
        "improving SSS trajectory"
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
      "rank": 20,
      "ticker": "EQIX",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Strong_buy consensus (score 1.45) with YTD +39.77% and 1-week +7.27%, driven by AI data center demand and 1.97% dividend.",
      "drivers": [
        "YTD +39.77%",
        "strong_buy consensus",
        "AI data center demand",
        "1-week +7.27%"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "real-estate",
      "from_group_name": "Real Estate",
      "group_rank": 3
    },
    {
      "rank": 21,
      "ticker": "LYV",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "1-year return +38%, YTD +32.01%, with a buy consensus (an_score 1.64). Strong live event demand and BTIG reiteration support the outlook despite high short interest.",
      "drivers": [
        "+38% 1Y return",
        "+32% YTD",
        "buy consensus",
        "live event demand"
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
      "rank": 22,
      "ticker": "NDAQ",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Nasdaq has gained +15.19% YTD and +19% over 1 year, with a +5.35% 1M move, a buy consensus (an_score 1.78), and recent analyst upgrades and tokenization catalysts.",
      "drivers": [
        "+15.19% YTD",
        "strong 1M momentum",
        "analyst upgrades",
        "tokenization catalyst"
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
      "rank": 23,
      "ticker": "VST",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Vistra has a strong_buy consensus (an_score 1.36) with +6.57% 1-month and +4.01% 1-day momentum, supported by data centre load growth and a reasonable P/E of 18.31.",
      "drivers": [
        "strong_buy consensus",
        "+6.57% 1M momentum",
        "data centre demand catalyst",
        "P/E 18.31"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "utilities",
      "from_group_name": "Utilities",
      "group_rank": 3
    },
    {
      "rank": 24,
      "ticker": "CSCO",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "YTD +65.57%, 1M +31.66%, P/E 33.3 \u2014 networking demand and AI infrastructure tailwinds; buy consensus.",
      "drivers": [
        "YTD +65.57%",
        "1M +31.66%",
        "buy consensus",
        "AI networking tailwinds"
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
      "rank": 25,
      "ticker": "DLR",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Strong_buy consensus (score 1.38) with YTD +14.41% and 1-week +7.20%, data center tailwinds from AI and cloud growth.",
      "drivers": [
        "YTD +14.41%",
        "strong_buy consensus",
        "data center tailwinds",
        "1-week +7.20%"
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
      "rank": 26,
      "ticker": "VZ",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "YTD +26.92%, 1-year +26%, P/E 12.3, dividend yield 5.84%, and a buy consensus (an_score 2.35). Low beta 0.238 and steady telecom cash flows provide defensive appeal.",
      "drivers": [
        "+26.92% YTD",
        "5.84% dividend yield",
        "low P/E 12.3",
        "low beta 0.238"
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
      "rank": 27,
      "ticker": "ECL",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "+15.06% YTD, PE 40.65, strong_buy consensus, stable short-term moves.",
      "drivers": [
        "strong_buy consensus",
        "+15.06% YTD",
        "low short interest 1.45%",
        "stable 1M -0.98%"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "materials",
      "from_group_name": "Materials",
      "group_rank": 5
    },
    {
      "rank": 28,
      "ticker": "JBL",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "YTD +35.22%, 1W +33.30%, P/E 25.06 \u2014 exceptional weekly momentum; strong_buy consensus.",
      "drivers": [
        "1W +33.30%",
        "P/E 25.06",
        "strong_buy consensus",
        "momentum"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 5
    },
    {
      "rank": 29,
      "ticker": "IQV",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "+19.29% YTD, +4.38% 1M, +5.45% 1W, strong_buy consensus (1.43), P/E 32.71.",
      "drivers": [
        "YTD +19.29%",
        "1M +4.38%",
        "Strong buy consensus 1.43",
        "P/E 32.71"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 10
    },
    {
      "rank": 30,
      "ticker": "OKE",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "OKE trades at a P/E of 13.77 with a 4.83% yield, +26.5% YTD, and recent analysis notes three 2026 guidance raises and 90% fee-based earnings, though the stock sold off with oil.",
      "drivers": [
        "4.83% dividend yield",
        "P/E 13.77",
        "three guidance raises",
        "fee-based earnings"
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
      "ticker": "PLD",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Buy rating (score 1.71) with 1-week +4.51% and reasonable P/E 28.43, logistics real estate demand supported by e-commerce.",
      "drivers": [
        "1-week +4.51%",
        "buy consensus",
        "P/E 28.43",
        "logistics demand"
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
      "rank": 32,
      "ticker": "FTNT",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "YTD +126.02%, 1M +44.16%, P/E 58.65 \u2014 cybersecurity demand surge; hold consensus but strong price momentum.",
      "drivers": [
        "YTD +126.02%",
        "1M +44.16%",
        "cybersecurity demand",
        "strong momentum"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.503,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 6
    },
    {
      "rank": 33,
      "ticker": "MCD",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "1M +6.46%, low beta 0.399, P/E 22.37, analyst buy \u2013 defensive strength with improving short-term momentum.",
      "drivers": [
        "1M +6.46%",
        "low beta 0.399",
        "P/E 22.37",
        "analyst buy"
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
      "rank": 34,
      "ticker": "AXON",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Down 39% from highs but +38.86% 1M bounce on TD Cowen's $650 target (66% upside); revenue grew 28% YoY, and analysts maintain buy (score 1.73) despite high trailing P/E 133, seeing the sell-off as overdone.",
      "drivers": [
        "+38.86% 1M bounce",
        "TD Cowen $650 target (66% upside)",
        "28% YoY revenue growth",
        "buy consensus an_score 1.73"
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
      "rank": 35,
      "ticker": "KMI",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "KMI offers a 3.74% dividend yield, +20% YTD, and a buy consensus (an_score 2.04) with stable midstream cash flows and a P/E of 19.62.",
      "drivers": [
        "3.74% dividend yield",
        "+20% YTD",
        "buy consensus",
        "stable midstream cash flows"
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
      "rank": 36,
      "ticker": "BKR",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "BKR has a strong_buy consensus (an_score 1.5), a P/E of 15.56, and a 2.01% yield, with +2% YTD and a recent +3% one-day bounce suggesting momentum.",
      "drivers": [
        "strong_buy consensus",
        "P/E 15.56",
        "2.01% dividend yield",
        "recent bounce"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "energy",
      "from_group_name": "Energy",
      "group_rank": 5
    },
    {
      "rank": 37,
      "ticker": "KO",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "+36% YTD, strong brand, analyst buy 1.77, P/E 27.2, safe dividend 2.3%.",
      "drivers": [
        "YTD +36%",
        "analyst consensus strong buy",
        "brand strength",
        "dividend safety"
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
      "rank": 38,
      "ticker": "APP",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "1-month +12.82%, strong_buy consensus (an_score 1.5), with recent analyst upgrades and target raises. High beta 2.212 reflects growth risk but momentum is positive.",
      "drivers": [
        "+12.82% 1M",
        "strong_buy consensus",
        "analyst upgrades",
        "high beta growth"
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
      "rank": 39,
      "ticker": "DOC",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Buy rating with YTD +31.43% and 6.12% dividend yield, healthcare REIT with stable occupancy trends.",
      "drivers": [
        "YTD +31.43%",
        "buy consensus",
        "6.12% dividend yield",
        "healthcare REIT"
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
      "rank": 40,
      "ticker": "MO",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "+37.8% YTD, P/E 15.6, dividend 5.9%, low beta 0.47, defensive.",
      "drivers": [
        "YTD +37.8%",
        "low P/E 15.6",
        "high dividend 5.9%",
        "defensive beta"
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
      "rank": 41,
      "ticker": "PCG",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "PG&E has a buy consensus (an_score 2.06) with +8.86% 1-month and +5.29% 1-week momentum, a low P/E of 10.92, and benefits from California regulatory tailwinds.",
      "drivers": [
        "buy consensus",
        "+8.86% 1M momentum",
        "low P/E 10.92",
        "regulatory tailwinds"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "utilities",
      "from_group_name": "Utilities",
      "group_rank": 6
    },
    {
      "rank": 42,
      "ticker": "CCI",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Buy rating with 1-month +6.01% and 4.82% dividend yield, tower REIT benefiting from 5G densification.",
      "drivers": [
        "1-month +6.01%",
        "buy consensus",
        "4.82% dividend yield",
        "5G densification"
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
      "rank": 43,
      "ticker": "ILMN",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "+76.36% YTD, +14.17% 1M, +14.74% 1W, buy consensus (2.5), P/E 39.81.",
      "drivers": [
        "YTD +76.36%",
        "1M +14.17%",
        "1W +14.74%",
        "P/E 39.81"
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
      "rank": 44,
      "ticker": "TJX",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "1D +2.40%, 1M +2.99%, low beta 0.588, analyst buy (1.70) \u2013 recent positive price action and solid fundamentals.",
      "drivers": [
        "1D +2.40%",
        "1M +2.99%",
        "low beta 0.588",
        "analyst buy 1.70"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-discretionary",
      "from_group_name": "Consumer Discretionary",
      "group_rank": 7
    },
    {
      "rank": 45,
      "ticker": "DRI",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "YTD +30.40%, 1M +1.67%, P/E 22.05, analyst buy \u2013 strong YTD return with consistent momentum.",
      "drivers": [
        "YTD +30.40%",
        "1M +1.67%",
        "P/E 22.05",
        "analyst buy"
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
      "rank": 46,
      "ticker": "FFIV",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "YTD +73.10%, 1M +44.80%, P/E 34.25 \u2014 strong momentum but hold consensus suggests caution on valuation.",
      "drivers": [
        "YTD +73.10%",
        "1M +44.80%",
        "hold consensus",
        "valuation caution"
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
      "rank": 47,
      "ticker": "PANW",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "YTD +152.98%, 1M +50.66%, P/E 817.53 \u2014 cybersecurity leader with post-quantum catalyst; buy consensus but high valuation.",
      "drivers": [
        "YTD +152.98%",
        "1M +50.66%",
        "buy consensus",
        "post-quantum catalyst"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.611,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 9
    },
    {
      "rank": 48,
      "ticker": "HOOD",
      "signal": "buy",
      "confidence": 0.68,
      "rationale": "Robinhood shows strong short-term momentum with +4.68% 1M, +4.67% 1W, and +12.12% 1D, a buy consensus (an_score 1.61), despite a -35.96% YTD decline.",
      "drivers": [
        "strong 1D/1W/1M momentum",
        "buy consensus",
        "low P/E 33.38",
        "reversal potential"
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
      "rank": 49,
      "ticker": "VLO",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "VLO is up +117% YTD with a P/E of 7.9 and a buy consensus (an_score 2.45), benefiting from strong refining margins and a +4.2% one-day gain.",
      "drivers": [
        "+117% YTD",
        "P/E 7.9",
        "buy consensus",
        "strong refining margins"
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
      "rank": 50,
      "ticker": "MLM",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Record Q3 revenue $2.37B, raised 2026 guidance, Lhoist acquisition; 1M +6.69%, analyst buy.",
      "drivers": [
        "record Q3 revenue",
        "raised 2026 guidance",
        "1M +6.69%",
        "buy consensus"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "materials",
      "from_group_name": "Materials",
      "group_rank": 7
    },
    {
      "rank": 51,
      "ticker": "TKO",
      "signal": "strong_buy",
      "confidence": 0.65,
      "rationale": "1-month +12.42%, strong_buy consensus (an_score 1.5), though a recent downgrade to Neutral by Seaport Global tempers confidence. P/E 56 is elevated.",
      "drivers": [
        "+12.42% 1M",
        "strong_buy consensus",
        "recent downgrade risk",
        "high P/E 56"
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
      "rank": 52,
      "ticker": "UDR",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Buy rating with low P/E 17.55 and 4.68% dividend, multi-family residential with 1-month +3.54% momentum.",
      "drivers": [
        "P/E 17.55",
        "buy consensus",
        "4.68% dividend yield",
        "1-month +3.54%"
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
      "rank": 53,
      "ticker": "HAS",
      "signal": "strong_buy",
      "confidence": 0.65,
      "rationale": "YTD +47.71%, P/E 17.31, strong_buy analyst consensus (1.50) \u2013 exceptional YTD performance with strong analyst support.",
      "drivers": [
        "YTD +47.71%",
        "P/E 17.31",
        "strong_buy consensus",
        "low beta 0.38"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-discretionary",
      "from_group_name": "Consumer Discretionary",
      "group_rank": 9
    },
    {
      "rank": 54,
      "ticker": "AKAM",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "YTD +28.85%, 1M +32.82%, P/E 43.74 \u2014 strong monthly momentum; buy consensus.",
      "drivers": [
        "1M +32.82%",
        "YTD +28.85%",
        "buy consensus",
        "momentum"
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
      "rank": 55,
      "ticker": "PPG",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "+14% YTD, PE 15.88, low PE, analyst buy, stable dividend 2.6%.",
      "drivers": [
        "PE 15.88",
        "+14% YTD",
        "buy consensus",
        "dividend 2.6%"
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
      "rank": 56,
      "ticker": "WTW",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Willis Towers Watson is up +5.22% YTD and +5% over 1 year, with a +3.40% 1M gain, a low beta of 0.397, and a buy consensus (an_score 1.76).",
      "drivers": [
        "+5.22% YTD",
        "low beta 0.397",
        "buy consensus",
        "strong 1M momentum"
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
      "rank": 57,
      "ticker": "GNRC",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Exceptional YTD return of +66.88% and +21.7% 1M drive strong momentum; buy rating (score 1.64) but P/E 44.9 and beta 1.78 indicate elevated risk\u2014catalysed by power reliability demand trends.",
      "drivers": [
        "+66.88% YTD",
        "+21.7% 1M",
        "buy consensus an_score 1.64",
        "power reliability demand"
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
      "rank": 58,
      "ticker": "CHTR",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "1-month +25.01%, P/E 16.27, but YTD -17.06% and high short interest 40.76%. TD Cowen maintains Buy with $345 target despite new operating model risks.",
      "drivers": [
        "+25.01% 1M",
        "P/E 16.27",
        "high short interest 40.76%",
        "TD Cowen Buy $345 target"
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
      "rank": 59,
      "ticker": "VMC",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "-2.02% YTD, PE 32.82, 1M +0.81%, analyst buy, stable aggregates demand.",
      "drivers": [
        "1M +0.81%",
        "PE 32.82",
        "buy consensus",
        "low beta 0.973"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "materials",
      "from_group_name": "Materials",
      "group_rank": 8
    },
    {
      "rank": 60,
      "ticker": "CRH",
      "signal": "strong_buy",
      "confidence": 0.6,
      "rationale": "Strong_buy consensus, PE 16.06, -30.63% YTD offers value, recent 1D +1.13%.",
      "drivers": [
        "strong_buy consensus",
        "PE 16.06",
        "low valuation",
        "1D +1.13%"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "materials",
      "from_group_name": "Materials",
      "group_rank": 9
    },
    {
      "rank": 61,
      "ticker": "VMRK",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Buy rating with YTD +9.97% and 1-month +3.50%, large-cap multi-family REIT with low beta 0.465.",
      "drivers": [
        "YTD +9.97%",
        "buy consensus",
        "low beta 0.465",
        "1-month +3.50%"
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
      "rank": 62,
      "ticker": "SBAC",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Buy rating with attractive P/E 19.87 and 1-month +5.41%, tower REIT with potential upside from spectrum auctions.",
      "drivers": [
        "P/E 19.87",
        "buy consensus",
        "1-month +5.41%",
        "spectrum auction catalysts"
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
      "rank": 63,
      "ticker": "SRE",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Sempra has a buy consensus (an_score 1.67) with a P/E of 17.01 and a 3.34% dividend yield, showing +2.41% 1-month momentum and benefiting from LNG export and data centre demand.",
      "drivers": [
        "buy consensus",
        "P/E 17.01",
        "3.34% dividend yield",
        "LNG & data centre catalyst"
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
      "rank": 64,
      "ticker": "AWK",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "American Water Works has +20.85% YTD and +3.67% 1-month momentum, with a P/E of 26.57 and a 2.33% dividend yield, supported by regulated water utility stability.",
      "drivers": [
        "+20.85% YTD",
        "+3.67% 1M momentum",
        "regulated utility stability",
        "2.33% dividend yield"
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
      "rank": 65,
      "ticker": "EXE",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "EXE trades at a low P/E of 7.02 with a 2.83% yield and a buy consensus (an_score 1.67), though YTD is -24.5%; recent +1.4% one-day move suggests stabilization.",
      "drivers": [
        "P/E 7.02",
        "2.83% dividend yield",
        "buy consensus",
        "low valuation"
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
      "rank": 66,
      "ticker": "RDDT",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "1-week +7.50%, 1-month +6.40%, P/E 20.52, but YTD -56.27%. Jefferies cut target to $125, yet consensus remains buy (an_score 2.18) with potential ad growth.",
      "drivers": [
        "+7.50% 1W",
        "P/E 20.52",
        "buy consensus",
        "Jefferies target cut to $125"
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
      "ticker": "CLX",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "Upgraded to Neutral at Goldman Sachs, P/E 19.6, dividend 4.6%, YTD +13.3%.",
      "drivers": [
        "Goldman Sachs upgrade",
        "dividend 4.6%",
        "P/E 19.6 reasonable",
        "YTD +13.3%"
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
      "rank": 68,
      "ticker": "TPL",
      "signal": "buy",
      "confidence": 0.5,
      "rationale": "TPL has a hold consensus (an_score 3.0) with -3.8% YTD, but a P/E of 32.27 and a +5.4% one-day gain; high short interest of 9.08% adds risk.",
      "drivers": [
        "hold consensus",
        "P/E 32.27",
        "high short interest",
        "recent bounce"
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
      "rank": 69,
      "ticker": "SKYD",
      "signal": "buy",
      "confidence": 0.5,
      "rationale": "1-month +22.11%, 1-week +21.93%, 1-day +10.60%, but YTD -36.02% and hold consensus (an_score 3.08). UFC start time shift catalyst, but high debt and integration risks persist.",
      "drivers": [
        "+22.11% 1M",
        "UFC start time catalyst",
        "hold consensus",
        "high debt risk"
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
      "rank": 70,
      "ticker": "BE",
      "signal": "buy",
      "confidence": 0.4,
      "rationale": "Extreme momentum (+144.23% YTD, +22.34% 1M) with buy rating (score 2.1) but very high trailing P/E 128.6 and beta 3.61 make it highly speculative\u2014fuel cell catalysts could drive further upside but risk is elevated.",
      "drivers": [
        "+144.23% YTD",
        "+22.34% 1M",
        "buy rating",
        "fuel cell technology catalyst"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.576,
      "from_group": "industrials",
      "from_group_name": "Industrials",
      "group_rank": 10
    }
  ]
};
