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
  "group": "sp500",
  "group_name": "S&P 500",
  "group_kind": "market",
  "note": "Picks from the 11 sector runs that are members of the S&P 500; no separate AI run (too many stocks for one prompt).",
  "picks": [
    {
      "rank": 1,
      "ticker": "HAS",
      "signal": "strong_buy",
      "confidence": 0.95,
      "rationale": "+46.9% YTD, +48% 1Y, P/E 17.5, beta 0.38, strong_buy analyst consensus.",
      "drivers": [
        "+46.9% YTD return",
        "+48% 1-year return",
        "P/E 17.5",
        "beta 0.38"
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
      "ticker": "CBOE",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "YTD +56.40%, 1M +10.31%, record Q3 EPS $4.08 and raised revenue guidance to 'high teens' [finance.yahoo.com](https://finance.yahoo.com/quote/CBOE/news/). P/E 27.67, beta 0.34.",
      "drivers": [
        "YTD +56%",
        "record EPS & raised guidance",
        "low beta 0.34",
        "strong trading volumes"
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
      "ticker": "NUE",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "Nucor has strong momentum (+68% 1Y, +63% YTD), a consensus strong_buy rating (score 1.47), and a reasonable P/E of 16.8. Recent analyst upgrades and a positive Q4 outlook support continued gains.",
      "drivers": [
        "+68% 1-year return",
        "strong_buy consensus",
        "P/E 16.8",
        "positive Q4 outlook"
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
      "rank": 4,
      "ticker": "TKO",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "Strong buy analyst (an_score 1.41), +10.50% 1-month move, and catalysts from Florida deal and UBS conference highlighting 20% revenue growth and $0.80 dividend.",
      "drivers": [
        "strong_buy analyst (1.41)",
        "+10.50% 1-month",
        "Florida/UBS catalysts",
        "$0.80 dividend"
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
      "rank": 5,
      "ticker": "TRGP",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "YTD +73.74%, 1M +18.91%, P/E 27.84; pending Kinetik acquisition and multiple price target raises to $372 signal strong upside.",
      "drivers": [
        "+73.74% YTD",
        "+18.91% 1M",
        "Kinetik acquisition catalyst",
        "Strong Buy analyst consensus"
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
      "rank": 6,
      "ticker": "DRI",
      "signal": "buy",
      "confidence": 0.9,
      "rationale": "+34.3% YTD, +37% 1Y, P/E 23.3, beta 0.59, buy analyst.",
      "drivers": [
        "+34.3% YTD",
        "+37% 1-year",
        "P/E 23.3",
        "beta 0.59"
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
      "rank": 7,
      "ticker": "HST",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "YTD +55.51%, P/E 19.29, analyst buy (1.90) \u2014 strong momentum with reasonable valuation and travel demand tailwinds.",
      "drivers": [
        "+55.5% YTD",
        "P/E 19.3",
        "analyst buy 1.90",
        "1M +5.8%"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "real-estate",
      "from_group_name": "Real Estate",
      "group_rank": 1
    },
    {
      "rank": 8,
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
      "rank": 9,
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
      "rank": 10,
      "ticker": "WMB",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "YTD +25.02%, 1M +14.75%, P/E 28.39; strong_buy analyst score of 1.4 reflects solid midstream outlook.",
      "drivers": [
        "+14.75% 1M",
        "strong_buy consensus (1.4)",
        "midstream growth"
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
      "rank": 11,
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
      "rank": 12,
      "ticker": "PG",
      "signal": "strong_buy",
      "confidence": 0.82,
      "rationale": "TD Cowen upgraded to Buy citing operational turnaround; +7.06% 1M, +27.15% YTD, P/E 26.67, and only 47% analyst Buys leave room for upgrades.",
      "drivers": [
        "+7.06% 1M",
        "analyst upgrade to Buy",
        "P/E 26.67",
        "turnaround momentum"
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
      "rank": 13,
      "ticker": "BIIB",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Q3 beat ($2.62 vs $1.99) and Argus upgrade to Buy with $280 PT citing rare disease strength; +71% YTD, +21% 1M, pipeline catalysts litifilimab and felzartamab due 2026-2027 [investing.com](https://uk.investing.com/news/stock-market-news/argus-upgrades-biogen-stock-rating-on-rare-disease-strength-93CH-4942137).",
      "drivers": [
        "Q3 earnings beat",
        "Argus upgrade to Buy",
        "+71% YTD, +21% 1M",
        "Rare disease pipeline catalysts"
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
      "rank": 14,
      "ticker": "WELL",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "YTD +39.02%, 1W +5.13%, analyst buy (1.55) \u2014 healthcare REIT benefiting from aging demographics and strong occupancy trends.",
      "drivers": [
        "+39.0% YTD",
        "1W +5.1%",
        "analyst buy 1.55",
        "healthcare demand"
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
      "rank": 15,
      "ticker": "CME",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "YTD +22.15%, 1M +5.46%, RBC and UBS raised PT to $330, launched tungsten futures [app.ultralayer.ai](https://app.ultralayer.ai/wire/CME). P/E 26.44, beta 0.168.",
      "drivers": [
        "YTD +22%",
        "PT raises to $330",
        "new product launch",
        "low beta 0.17"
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
      "rank": 16,
      "ticker": "DIS",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Buy analyst (an_score 1.56), +25% 1-year return, +17.86% YTD, and strong content portfolio driving subscriber growth.",
      "drivers": [
        "buy analyst (1.56)",
        "+25% 1-year",
        "+17.86% YTD",
        "content strength"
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
      "rank": 17,
      "ticker": "OKE",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "YTD +33.65%, 1M +9.86%, P/E 14.53, dividend yield 4.65%; attractive valuation and income.",
      "drivers": [
        "+33.65% YTD",
        "low P/E 14.53",
        "high dividend 4.65%"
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
      "rank": 18,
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
      "rank": 19,
      "ticker": "LYV",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Buy analyst (an_score 1.64), +39% 1-year return, +34.98% YTD, and leadership in live events with strong demand.",
      "drivers": [
        "buy analyst (1.64)",
        "+39% 1-year",
        "+34.98% YTD",
        "live events demand"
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
      "rank": 20,
      "ticker": "YUM",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "+13.6% YTD, +21% 1Y, P/E 13.6, beta 0.5, price target raised by Citigroup.",
      "drivers": [
        "+13.6% YTD",
        "+21% 1-year",
        "P/E 13.6",
        "price target increase"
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
      "rank": 21,
      "ticker": "DVN",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "YTD +20.67%, P/E 10.18, strong_buy analyst score 1.32; compelling value with strong consensus.",
      "drivers": [
        "low P/E 10.18",
        "strong_buy consensus (1.32)",
        "value play"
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
      "rank": 22,
      "ticker": "PCG",
      "signal": "buy",
      "confidence": 0.78,
      "rationale": "P/E 10.59, 1M +10.25%, low beta 0.147, analyst buy (score 2.06); web search shows options surge, short interest down 20%, and JP Morgan raised target to $19 (38% upside).",
      "drivers": [
        "P/E 10.59",
        "+10.25% 1M",
        "beta 0.147",
        "JP Morgan target $19"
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
      "rank": 23,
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
      "rank": 24,
      "ticker": "TGT",
      "signal": "buy",
      "confidence": 0.76,
      "rationale": "Exceptional +83.86% YTD and +10.41% 1M, P/E 16.14 remains reasonable; retail momentum and margin recovery drive continued upside.",
      "drivers": [
        "+83.86% YTD",
        "+10.41% 1M",
        "P/E 16.14",
        "retail momentum"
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
      "rank": 25,
      "ticker": "PWR",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "Quanta Services has +47.26% YTD and a strong_buy analyst consensus (score 1.44). The company benefits from infrastructure and energy transition spending, with strong momentum (+14.82% 1M).",
      "drivers": [
        "+47% YTD",
        "Strong_buy consensus",
        "+14.8% 1M",
        "Infrastructure spending tailwind"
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
      "rank": 26,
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
      "rank": 27,
      "ticker": "EXR",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "YTD +27.91%, 1W +2.27%, analyst buy (2.19) \u2014 self-storage demand remains resilient with solid price power.",
      "drivers": [
        "+27.9% YTD",
        "1W +2.3%",
        "analyst buy 2.19",
        "P/E 32.7"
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
      "rank": 28,
      "ticker": "NDAQ",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "YTD +21.00%, 1M +8.61%, analyst buy (score 1.83), strong fee income momentum. P/E 31.7, beta 0.938.",
      "drivers": [
        "YTD +21%",
        "1M +8.6%",
        "buy consensus",
        "exchange volume growth"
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
      "rank": 29,
      "ticker": "NRG",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "Strong buy consensus (score 1.41), P/E 16.97, 1M rebound +9.94%, despite -38.14% YTD; turnaround potential with data center demand.",
      "drivers": [
        "strong_buy 1.41",
        "P/E 16.97",
        "+9.94% 1M",
        "data center catalyst"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "utilities",
      "from_group_name": "Utilities",
      "group_rank": 5
    },
    {
      "rank": 30,
      "ticker": "VZ",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Buy analyst (an_score 2.25), +27% 1-year return, +28.39% YTD, low beta 0.238, and high dividend yield 5.81%.",
      "drivers": [
        "buy analyst (2.25)",
        "+27% 1-year",
        "+28.39% YTD",
        "low beta 0.238",
        "high dividend 5.81%"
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
      "rank": 31,
      "ticker": "DLTR",
      "signal": "buy",
      "confidence": 0.74,
      "rationale": "Strong +21.86% YTD and +14.31% 1M, P/E 18.17; discount retail tailwinds and value positioning support further gains.",
      "drivers": [
        "+14.31% 1M",
        "+21.86% YTD",
        "P/E 18.17",
        "discount retail tailwinds"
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
      "rank": 32,
      "ticker": "VST",
      "signal": "strong_buy",
      "confidence": 0.74,
      "rationale": "Strong buy consensus (score 1.36), P/E 17.45, 1M +5.01%, low short interest 3.16%; benefiting from data center power demand.",
      "drivers": [
        "strong_buy 1.36",
        "P/E 17.45",
        "+5.01% 1M",
        "data center demand"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "utilities",
      "from_group_name": "Utilities",
      "group_rank": 6
    },
    {
      "rank": 33,
      "ticker": "OKTA",
      "signal": "buy",
      "confidence": 0.72,
      "rationale": "YTD +158.44%, 1M +32.47%, analyst buy (an_score 1.67); identity security demand from post-quantum push, but P/E 99.76 and high short interest 4.51% warrant caution.",
      "drivers": [
        "YTD +158.44%",
        "1M +32.47%",
        "identity security catalyst",
        "P/E 99.76"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.633,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 7
    },
    {
      "rank": 34,
      "ticker": "GNRC",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Generac has +55.96% YTD, a P/E of 41.95, and a buy analyst consensus (score 1.64). The stock has strong momentum (+20.31% 1M) driven by demand for backup power and grid resilience.",
      "drivers": [
        "+56% YTD",
        "+20.3% 1M",
        "Buy consensus",
        "Backup power demand"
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
      "ticker": "SPG",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "YTD +28.99%, P/E 16.65, analyst buy (2.48) \u2014 low valuation for a top mall REIT with strong leasing momentum.",
      "drivers": [
        "+29.0% YTD",
        "P/E 16.7",
        "analyst buy 2.48",
        "retail strength"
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
      "rank": 36,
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
      "rank": 37,
      "ticker": "KIM",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "YTD +30.49%, P/E 23.64, analyst buy (2.42) \u2014 grocery-anchored retail REIT with stable cash flows and dividend growth.",
      "drivers": [
        "+30.5% YTD",
        "P/E 23.6",
        "analyst buy 2.42",
        "div 4.44%"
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
      "rank": 38,
      "ticker": "WTW",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "YTD +10.71%, 1M +9.49%, analyst buy (score 1.76), P/E 21.9, beta 0.397.",
      "drivers": [
        "1M +9.5%",
        "buy consensus",
        "low beta 0.40",
        "insurance brokerage strength"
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
      "rank": 39,
      "ticker": "CLX",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Strong +18.17% YTD and +13.44% 1M, P/E 20.39 with a 4.4% dividend yield; household products demand and cost efficiencies drive recovery.",
      "drivers": [
        "+13.44% 1M",
        "+18.17% YTD",
        "P/E 20.39",
        "dividend 4.4%"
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
      "rank": 40,
      "ticker": "EQT",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "YTD -4.73% but 1M +2.15%, P/E 11.9, strong_buy 1.48; permitting reforms could spark pipeline demand.",
      "drivers": [
        "strong_buy consensus (1.48)",
        "low P/E 11.9",
        "permitting reform catalyst"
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
      "rank": 41,
      "ticker": "AKAM",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "YTD +30.22%, 1M +36.74%, analyst buy (an_score 2.0); edge security and CDN demand from encryption upgrades, P/E 41.77, but high short interest 18.0% signals risk.",
      "drivers": [
        "YTD +30.22%",
        "1M +36.74%",
        "edge security catalyst",
        "short interest 18.0%"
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
      "rank": 42,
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
      "rank": 43,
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
      "rank": 44,
      "ticker": "RCL",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "+20.2% YTD, +33% 1Y, P/E 19.5, an_score 1.52, buy analyst.",
      "drivers": [
        "+20.2% YTD",
        "+33% 1-year",
        "P/E 19.5",
        "strong analyst score"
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
      "rank": 45,
      "ticker": "EIX",
      "signal": "buy",
      "confidence": 0.68,
      "rationale": "Very low P/E 6.74, high dividend yield 5.49%, 1M +6.87%, YTD +11.66%; analyst hold (score 3.19) but valuation attractive.",
      "drivers": [
        "P/E 6.74",
        "div 5.49%",
        "+6.87% 1M",
        "low valuation"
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
      "rank": 46,
      "ticker": "TSN",
      "signal": "buy",
      "confidence": 0.68,
      "rationale": "Solid +12.96% YTD and +8.13% 1M, P/E 50.0 but improving protein margins and volume recovery support the buy thesis.",
      "drivers": [
        "+8.13% 1M",
        "+12.96% YTD",
        "improving protein margins",
        "volume recovery"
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
      "rank": 47,
      "ticker": "COHR",
      "signal": "buy",
      "confidence": 0.68,
      "rationale": "YTD +24.88%, 1M +19.55%, analyst buy (an_score 1.52); photonics and datacom demand from AI/cloud, P/E 49.46, but beta 2.164 and recent 1W -13.30% pullback add risk.",
      "drivers": [
        "YTD +24.88%",
        "1M +19.55%",
        "AI/photonics demand",
        "beta 2.164"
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
      "rank": 48,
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
      "rank": 49,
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
      "rank": 50,
      "ticker": "DOC",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "YTD +32.82%, div 6.0%, analyst buy (2.41) \u2014 healthcare REIT with high yield and strong total return.",
      "drivers": [
        "+32.8% YTD",
        "div 6.0%",
        "analyst buy 2.41",
        "P/E 37.3"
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
      "rank": 51,
      "ticker": "MLM",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Martin Marietta Materials has a buy consensus (score 1.75) and recent positive momentum (+3.4% 1M). The P/E of 40.2 is high but reflects strong pricing in construction materials.",
      "drivers": [
        "buy consensus",
        "+3.4% 1-month",
        "construction materials pricing",
        "infrastructure demand"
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
      "rank": 52,
      "ticker": "TRV",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "YTD +42.42%, 1M +3.37%, P/E 10.74, beta 0.392, strong underwriting results.",
      "drivers": [
        "YTD +42%",
        "P/E 10.7",
        "low beta 0.39",
        "P&C insurance momentum"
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
      "rank": 53,
      "ticker": "KMI",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "YTD +25.59%, 1M +11.05%, dividend 3.6%, buy consensus 2.04; dividend increase supports income.",
      "drivers": [
        "+11.05% 1M",
        "dividend 3.6%",
        "dividend increase catalyst"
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
      "rank": 54,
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
      "rank": 55,
      "ticker": "SYY",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Steady +15.30% YTD and +7.43% 1M, P/E 21.96; foodservice demand recovery and operational leverage drive consistent performance.",
      "drivers": [
        "+7.43% 1M",
        "+15.30% YTD",
        "P/E 21.96",
        "foodservice demand recovery"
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
      "rank": 56,
      "ticker": "FFIV",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "YTD +61.61%, 1M +32.71%, analyst hold (an_score 2.77); strong short-term momentum from post-quantum demand, but P/E 32.95 and no dividend yield limit upside.",
      "drivers": [
        "YTD +61.61%",
        "1M +32.71%",
        "post-quantum tailwind",
        "P/E 32.95"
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
      "rank": 57,
      "ticker": "CHTR",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Catalyst from AT&T stumble driving +51.09% 1-month and +11.48% 1-day moves, but hold analyst consensus and high short interest 39.79%.",
      "drivers": [
        "AT&T catalyst",
        "+51.09% 1-month",
        "+11.48% 1-day",
        "high short interest 39.79%"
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
      "rank": 58,
      "ticker": "CHRW",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "C.H. Robinson has -8.40% YTD, a P/E of 26.41, and a strong buy analyst consensus (score 1.61). The stock has strong momentum (+16.20% 1M) driven by improving freight market conditions and cost-cutting initiatives.",
      "drivers": [
        "+16.2% 1M",
        "Strong buy consensus",
        "Improving freight market",
        "Cost-cutting initiatives"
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
      "rank": 59,
      "ticker": "RL",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "+11.8% YTD, +11% 1Y, +4.1% 1M, P/E 22.5, an_score 1.58.",
      "drivers": [
        "+11.8% YTD",
        "+11% 1-year",
        "+4.1% 1-month",
        "P/E 22.5"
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
      "rank": 60,
      "ticker": "COR",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "Pharma distributor with +8% YTD, +9% 1M, P/E 19.9x, 0.7% yield; analyst score 1.79 (buy) and stable cash flows from drug distribution.",
      "drivers": [
        "+8% YTD, +9% 1M",
        "P/E 19.9x",
        "Stable distribution cash flows",
        "Analyst consensus buy"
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
      "rank": 61,
      "ticker": "CSGP",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "1M +13.22%, 1W +7.72%, forward P/E 19.6, analyst buy (2.18) \u2014 recent rebound after Vexcel acquisition and raised EBITDA guidance.",
      "drivers": [
        "1M +13.2%",
        "forward P/E 19.6",
        "acquisition catalyst",
        "insider buying"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "real-estate",
      "from_group_name": "Real Estate",
      "group_rank": 10
    }
  ],
  "momentum_picks": [],
  "previous_picks": [
    {
      "rank": 1,
      "ticker": "NUE",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "YTD +69.47%, P/E 17.47, strong_buy analyst consensus, strong momentum in steel.",
      "drivers": [
        "YTD +69.47%",
        "P/E 17.47",
        "strong_buy analyst",
        "steel demand"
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
      "ticker": "PWR",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "Quanta Services has surged +55.28% YTD and +12.82% in the last month, with a strong_buy consensus (an_score 1.44) and a P/E of 51.97 reflecting high growth expectations tied to infrastructure and grid modernization spending.",
      "drivers": [
        "+55% YTD",
        "strong_buy consensus",
        "infrastructure catalyst",
        "low dividend yield 0.08%"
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
      "rank": 3,
      "ticker": "TGT",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "Target has surged +100% over the past year and +87% YTD, yet trades at a reasonable P/E of 16.4 with a 2.6% dividend yield. Guggenheim raised its price target to $180, citing 10x S&P 500 outperformance and strong Q3 earnings beat ($2.65 vs $2.07 consensus).",
      "drivers": [
        "+100% 1-year return",
        "P/E 16.4",
        "analyst upgrades",
        "earnings beat"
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
      "rank": 4,
      "ticker": "TRGP",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "YTD +72.34%, 1W +11.24%, analyst Strong Buy per Raymond James [investing.com](https://uk.investing.com/news/stock-market-news/targa-resources-stock-price-target-raised-to-372-by-raymond-james-on-kinetik-deal-93CH-5019043), P/E 27.62.",
      "drivers": [
        "+72% YTD",
        "+11% 1W",
        "Strong Buy consensus",
        "Kinetik deal catalyst"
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
      "rank": 5,
      "ticker": "VST",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "Strongest analyst consensus (an_score 1.36) with a 'Strong Buy' rating, massive upside catalysts from web search (nuclear, buyback), and strong 1M momentum (+7.28%).",
      "drivers": [
        "Strong Buy consensus (an_score 1.36)",
        "1M momentum +7.28%",
        "Nuclear upside catalyst",
        "$2.5B buyback catalyst"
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
      "rank": 6,
      "ticker": "EQIX",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "YTD +35.11% and 1Y +43% with strong_buy analyst (an_score 1.47) and data center demand catalyst.",
      "drivers": [
        "YTD +35.11%",
        "1Y +43%",
        "strong_buy analyst",
        "data center demand"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "real-estate",
      "from_group_name": "Real Estate",
      "group_rank": 2
    },
    {
      "rank": 7,
      "ticker": "CBOE",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "CBOE has surged +49.36% YTD with a +7.81% 1-month gain, driven by record index-options volume and raised 2026 organic revenue guidance to 'high teens' [ir.cboe.com](https://ir.cboe.com/news/news-details/2026/Cboe-Global-Markets-Reports-Results-for-Third-Quarter-2026/default.aspx).",
      "drivers": [
        "+49% YTD momentum",
        "record index-options volume",
        "raised revenue guidance",
        "low beta 0.34"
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
      "rank": 8,
      "ticker": "TKO",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "TKO has strong momentum (+7.7% 1M, +7.6% 1W) and analyst consensus strong_buy (score 1.41). Recent catalysts include a FIFA Women's World Cup hospitality deal and a $0.80 quarterly dividend, reinforcing its premium sports-entertainment growth story.",
      "drivers": [
        "+7.7% 1M momentum",
        "strong_buy analyst consensus",
        "FIFA hospitality deal",
        "new dividend"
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
      "rank": 9,
      "ticker": "WELL",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "YTD +38.86% and 1Y +26% with very bullish analyst consensus (an_score 1.55) and low beta 0.769, supported by healthcare REIT demand tailwinds.",
      "drivers": [
        "YTD +38.86%",
        "1Y +26%",
        "analyst an_score 1.55",
        "low beta 0.769"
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
      "rank": 10,
      "ticker": "GNRC",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "Generac is up +66.87% YTD and +20.20% in the last month, with a buy consensus (an_score 1.64) and a P/E of 44.88; recent news highlights a $4.5B backlog and data-center growth with a TD Cowen price target raise to $295.",
      "drivers": [
        "+66.87% YTD",
        "$4.5B backlog",
        "data center catalyst",
        "buy consensus"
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
      "rank": 11,
      "ticker": "NRG",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Deeply discounted (-40% 1Y, -36.66% YTD) with a 'Strong Buy' consensus (1.41) and explosive 1M reversal (+19.39%), powered by data centre demand catalysts.",
      "drivers": [
        "Strong Buy consensus (an_score 1.41)",
        "1M momentum +19.39%",
        "Data centre demand catalyst",
        "Deeply discounted YTD"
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
      "rationale": "Analyst strong_buy (score 1.4), 1W +8.89%, YTD +24.29%, dividend 2.87%.",
      "drivers": [
        "strong_buy analyst",
        "+8.9% 1W",
        "YTD +24%",
        "dividend 2.9%"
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
      "rank": 14,
      "ticker": "BIIB",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "BMO Capital upgraded to Outperform on Leqembi uptake and pipeline; +71.34% YTD, +18.50% 1M, analyst score 1.78 (buy). Litifilimab CLE success and felzartamab AMR catalyst ahead [investing.com](https://www.investing.com/news/analyst-ratings/biogen-stock-rating-upgraded-by-bmo-capital-on-leqembi-uptake-pipeline-outlook-93CH-5066632).",
      "drivers": [
        "+71% YTD momentum",
        "BMO upgrade to Outperform",
        "Leqembi uptake accelerating",
        "pipeline catalysts (CLE, AMR)"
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
      "rank": 15,
      "ticker": "CF",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "YTD +58.60%, P/E 8.48, Mosaic ammonia deal and strong Q3 earnings growth.",
      "drivers": [
        "YTD +58.60%",
        "P/E 8.48",
        "Mosaic ammonia deal",
        "Q3 earnings +31%"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "materials",
      "from_group_name": "Materials",
      "group_rank": 2
    },
    {
      "rank": 16,
      "ticker": "CMG",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Chipotle shows accelerating momentum (+9.8% 1M, +3.56% 1W) with positive transaction growth and a 3.8% September comp, while analysts expect a 21% EPS rebound in 2027 [yahoo.com](https://finance.yahoo.com/markets/stocks/articles/chipotle-just-gained-20-month-062705080.html).",
      "drivers": [
        "Strong 1M momentum +9.8%",
        "Positive transaction growth",
        "Expected 21% EPS rebound in 2027",
        "Analyst consensus buy"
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
      "rank": 17,
      "ticker": "CPAY",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Corpay has rallied +54.73% YTD and +11.24% in the past month, with a P/E of 25.6 reflecting strong payment processing growth.",
      "drivers": [
        "+55% YTD",
        "strong 1-month momentum",
        "payment processing growth",
        "no dividend yield"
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
      "ticker": "DIS",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Disney is up +15% YTD and +9.3% in the past month, with a reasonable P/E of 23.1 and a buy rating. Streaming subscriber growth and content cost discipline are key catalysts.",
      "drivers": [
        "+15% YTD return",
        "P/E 23.1",
        "buy analyst consensus",
        "streaming momentum"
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
      "rank": 19,
      "ticker": "DVN",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Analyst strong_buy (score 1.32, best in sector), P/E 10.23, YTD +21.25%.",
      "drivers": [
        "strong_buy analyst",
        "P/E 10.2",
        "YTD +21%",
        "dividend 2.9%"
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
      "rank": 20,
      "ticker": "VMRK",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "1M +4.19% and YTD +10.19% with strong earnings call catalyst raising synergy targets to $185M and occupancy near 96% [tipranks.com](https://www.tipranks.com/news/company-announcements/vivmark-residential-earnings-call-signals-stronger-growth).",
      "drivers": [
        "1M +4.19%",
        "occupancy ~96%",
        "merger synergies $185M",
        "low beta 0.465"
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
      "ticker": "VZ",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Verizon leads the telecom sector with +26.9% YTD, a low P/E of 12.4, and a 5.8% dividend yield. Wells Fargo ranks it #1 in telecom, citing self-help and go-to-market strength.",
      "drivers": [
        "+26.9% YTD",
        "P/E 12.4",
        "5.8% dividend yield",
        "Wells Fargo top pick"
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
      "ticker": "COP",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Roth Capital upgraded to Buy [tipranks.com](https://www.tipranks.com/news/cop-pr-and-fang-stocks-rise-as-roth-capital-upgrades-to-buy-after-recent-pullback), YTD +50.92%, P/E 14.47.",
      "drivers": [
        "Roth upgrade to Buy",
        "YTD +51%",
        "P/E 14.5",
        "low beta 0.2"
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
      "rank": 23,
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
      "rank": 24,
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
      "rank": 25,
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
      "rank": 26,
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
      "rank": 27,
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
      "rank": 28,
      "ticker": "CLX",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Clorox beat Q1 earnings ($1.55 vs $1.07 consensus) and raised its price target to $88 on productivity gains. The stock is up +17.5% YTD and +13.7% in the past month, with a 4.4% dividend yield and P/E of 20.8.",
      "drivers": [
        "earnings beat",
        "+13.7% 1-month",
        "4.4% dividend yield",
        "P/E 20.8"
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
      "rank": 29,
      "ticker": "DOC",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "YTD +36.58% and 1Y +29% with Barclays raising price target to $23 (11.7% upside) [tickerreport.com](https://www.tickerreport.com/banking-finance/13684074/healthpeak-properties-nysedoc-price-target-raised-to-23-00.html) and dividend yield 5.89%.",
      "drivers": [
        "YTD +36.58%",
        "Barclays PT $23",
        "div yield 5.89%",
        "healthcare REIT"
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
      "rank": 30,
      "ticker": "DRI",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Darden Restaurants has strong momentum (+36.32% YTD, +42% 1Y, +5.43% 1M) with a low beta of 0.592 and a P/E of 23.6, supported by resilient consumer spending on dining.",
      "drivers": [
        "Strong YTD return +36.32%",
        "Low beta 0.592",
        "Solid 1M momentum +5.43%",
        "Buy analyst consensus"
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
      "rank": 31,
      "ticker": "OKTA",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Okta hit a 52-week high on the NSA post-quantum advisory, with +164.15% YTD and +19.56% 1M; Q3 revenue grew 12% to $834M and RPO rose 17% to $5.02B, though Q4 guidance is cautious\u2014the identity upgrade cycle is a multi-year catalyst.",
      "drivers": [
        "+164.15% YTD",
        "+19.56% 1M",
        "post-quantum identity play",
        "$5.02B RPO"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.655,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 4
    },
    {
      "rank": 32,
      "ticker": "T",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "AT&T is up +4.9% in the past month, with a P/E of 12.3 and a 4.9% dividend. Wells Fargo upgraded it to Equal Weight, citing fiber and convergence prospects as less risky than peers.",
      "drivers": [
        "+4.9% 1M",
        "P/E 12.3",
        "4.9% dividend yield",
        "Wells Fargo upgrade"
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
      "rank": 33,
      "ticker": "APA",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Roth upgrade to Buy [tipranks.com](https://www.tipranks.com/news/cop-pr-and-fang-stocks-rise-as-roth-capital-upgrades-to-buy-after-recent-pullback), YTD +90.75%, P/E 7.38 (lowest in E&P).",
      "drivers": [
        "YTD +91%",
        "P/E 7.4",
        "Roth upgrade",
        "market cap $15B"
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
      "rank": 34,
      "ticker": "HST",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "YTD +54.08% and 1Y +62% with analyst buy (an_score 1.9) and low P/E 19.11, benefiting from hotel recovery.",
      "drivers": [
        "YTD +54.08%",
        "1Y +62%",
        "P/E 19.11",
        "analyst an_score 1.9"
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
      "rank": 35,
      "ticker": "PCG",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Attractive fundamentals (low beta 0.147, cheap P/E 10.79), recovering momentum (1M +8.73%), and a web search catalyst (+33% scenario value).",
      "drivers": [
        "Low beta 0.147",
        "P/E 10.79",
        "1M momentum +8.73%",
        "Scenario value +33%"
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
      "rank": 36,
      "ticker": "AKAM",
      "signal": "buy",
      "confidence": 0.72,
      "rationale": "Akamai jumped +26.64% in the last month and +24.72% YTD, with a buy consensus and low beta of 0.65; its edge security and content delivery network positions it well for the post-quantum encryption upgrade cycle.",
      "drivers": [
        "+26.64% 1M",
        "+24.72% YTD",
        "edge security catalyst",
        "low beta 0.65"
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
      "rank": 37,
      "ticker": "CME",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "CME Group has gained +20.96% YTD and +3.62% in the past month, with a low beta of 0.168 and a P/E of 26.18 reflecting stable exchange revenue.",
      "drivers": [
        "+21% YTD",
        "low beta 0.168",
        "stable exchange revenue",
        "positive 1-month momentum"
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
      "rank": 38,
      "ticker": "LYV",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Live Nation has surged +34.5% YTD and +4.6% in the past month, driven by strong live-event demand. Analyst consensus is buy, though P/E is negative due to pandemic-era costs.",
      "drivers": [
        "+34.5% YTD",
        "+4.6% 1M",
        "buy analyst consensus",
        "live events demand"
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
      "rank": 39,
      "ticker": "SPG",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "YTD +29.87% and 1Y +33% with attractive P/E 16.79 and dividend yield 3.96%, retail REIT with strong momentum.",
      "drivers": [
        "YTD +29.87%",
        "1Y +33%",
        "P/E 16.79",
        "div yield 3.96%"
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
      "rank": 40,
      "ticker": "BBY",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Best Buy has outstanding momentum (+64.03% YTD, +50% 1Y, +4.19% 1M) with a low P/E of 15.07 and a 3.64% dividend yield, though high short interest of 9.32% warrants caution.",
      "drivers": [
        "Exceptional YTD return +64.03%",
        "Low P/E 15.07",
        "High dividend yield 3.64%",
        "Strong 1M momentum +4.19%"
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
      "rank": 41,
      "ticker": "COHR",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Coherent Corp gained +32.36% YTD and +25.22% 1M, driven by strong demand for optical components in AI data centers; the buy consensus and 50.58 P/E reflect growth expectations from photonics and networking upgrades.",
      "drivers": [
        "+25.22% 1M",
        "+32.36% YTD",
        "AI optical demand",
        "buy consensus"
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
      "rank": 42,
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
      "rank": 43,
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
      "rank": 44,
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
      "rank": 45,
      "ticker": "ECL",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "YTD +20.32%, strong_buy analyst, P/E 42.63, stable growth.",
      "drivers": [
        "strong_buy analyst",
        "YTD +20.32%",
        "P/E 42.63",
        "low beta 0.841"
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
      "rank": 46,
      "ticker": "OKE",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "1W +5.04%, YTD +31.61%, dividend 4.64%, P/E 14.31.",
      "drivers": [
        "+5% 1W",
        "YTD +32%",
        "dividend 4.6%",
        "P/E 14.3"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "energy",
      "from_group_name": "Energy",
      "group_rank": 7
    },
    {
      "rank": 47,
      "ticker": "NOC",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Northrop Grumman has gained +12.19% in the last month and +4.97% in the last week, with a buy consensus (an_score 1.89) and a P/E of 18.52, supported by a large defence backlog and missile/space programs.",
      "drivers": [
        "+12.19% monthly gain",
        "low P/E 18.52",
        "defence backlog catalyst",
        "buy consensus"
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
      "rank": 48,
      "ticker": "VTR",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "YTD +19.42% and 1Y +16% with very bullish analyst (an_score 1.57) and low beta 0.75, healthcare REIT.",
      "drivers": [
        "YTD +19.42%",
        "analyst an_score 1.57",
        "low beta 0.75",
        "healthcare REIT"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "real-estate",
      "from_group_name": "Real Estate",
      "group_rank": 8
    },
    {
      "rank": 49,
      "ticker": "FFIV",
      "signal": "buy",
      "confidence": 0.68,
      "rationale": "F5 Networks rallied +55.10% YTD and +20.07% 1M, with a hold consensus but strong momentum from application delivery and security upgrades; the post-quantum push could drive further demand for its traffic management solutions.",
      "drivers": [
        "+55.10% YTD",
        "+20.07% 1M",
        "application security demand",
        "momentum"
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
      "rank": 50,
      "ticker": "EXR",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "YTD +28.42% and 1Y +29% with dividend yield 4.01% and self-storage demand, analyst buy.",
      "drivers": [
        "YTD +28.42%",
        "1Y +29%",
        "div yield 4.01%",
        "self-storage"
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
      "rank": 51,
      "ticker": "LOW",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Lowe's shows improving momentum (+4.42% 1M, +1.51% YTD) with a low beta of 0.756, a P/E of 20.09, and a 2.09% dividend yield, benefiting from steady housing demand.",
      "drivers": [
        "Positive 1M momentum +4.42%",
        "Low beta 0.756",
        "Reasonable P/E 20.09",
        "Buy analyst consensus"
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
      "rank": 52,
      "ticker": "SYY",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Sysco has gained +16.4% YTD and +8.4% in the past month, with a P/E of 22.2 and a 2.6% dividend yield. The foodservice distributor benefits from steady demand and a low beta of 0.65.",
      "drivers": [
        "+8.4% 1-month",
        "P/E 22.2",
        "2.6% dividend yield",
        "steady demand"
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
      "rank": 53,
      "ticker": "WTW",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Willis Towers Watson has gained +5.41% in the past month and +9.34% YTD, with a 'buy' consensus and management targeting ~30% adjusted operating margins by 2028 [finance.yahoo.com](https://finance.yahoo.com/quote/WTW/latest-news/).",
      "drivers": [
        "+5.4% 1-month",
        "buy consensus",
        "margin expansion target",
        "automation-led growth"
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
      "rank": 54,
      "ticker": "KMI",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "YTD +25.44%, 1M +5.43%, dividend 3.58%, analyst buy.",
      "drivers": [
        "YTD +25%",
        "1M +5.4%",
        "dividend 3.6%",
        "analyst buy"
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
      "rank": 55,
      "ticker": "OMC",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Omnicom is up +19.4% YTD and +6.8% in the past month, with a 3.4% dividend yield. However, the P/E of 94.4 is very high, reflecting advertising sector optimism.",
      "drivers": [
        "+19.4% YTD",
        "+6.8% 1M",
        "3.4% dividend yield",
        "advertising sector strength"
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
      "rank": 56,
      "ticker": "EOG",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "YTD +47.30%, P/E 9.68, dividend 2.94%, analyst buy.",
      "drivers": [
        "YTD +47%",
        "P/E 9.7",
        "dividend 2.9%",
        "analyst buy"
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
      "rank": 57,
      "ticker": "FRT",
      "signal": "strong_buy",
      "confidence": 0.65,
      "rationale": "YTD +17.09% and 1Y +22% with strong analyst (an_score 1.89) and low short interest 0.05%, retail REIT.",
      "drivers": [
        "YTD +17.09%",
        "1Y +22%",
        "analyst an_score 1.89",
        "low short interest 0.05%"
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
      "rank": 58,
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
      "rank": 59,
      "ticker": "CRL",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Exceptional +82.22% YTD and +98% 1-year return; +11.40% 1M, analyst score 1.65 (buy). High P/E 395 reflects growth premium but momentum is powerful.",
      "drivers": [
        "+82% YTD momentum",
        "1-year +98%",
        "analyst buy consensus",
        "life sciences tailwind"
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
      "rank": 60,
      "ticker": "DPZ",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Domino's has positive momentum (+4.99% 1M) with a P/E of 19.88 and a 2.23% dividend yield, supported by value-focused menu offerings and delivery demand.",
      "drivers": [
        "Positive 1M momentum +4.99%",
        "Reasonable P/E 19.88",
        "Attractive dividend yield 2.23%",
        "Buy analyst consensus"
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
      "rank": 61,
      "ticker": "CASY",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Casey's is up +31.2% YTD and +29% over 1 year, with a 1-month gain of +7.1%. The convenience store operator trades at a P/E of 34.2, but its consistent growth and low beta of 0.59 make it a solid pick.",
      "drivers": [
        "+31.2% YTD",
        "+7.1% 1-month",
        "low beta 0.59",
        "consistent growth"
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
      "rank": 62,
      "ticker": "CVX",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "YTD +44.38%, analyst buy (score 1.62), dividend 3.35%, beta 0.486.",
      "drivers": [
        "YTD +44%",
        "analyst score 1.62",
        "dividend 3.4%",
        "beta 0.49"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "energy",
      "from_group_name": "Energy",
      "group_rank": 10
    },
    {
      "rank": 63,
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
      "rank": 64,
      "ticker": "MSI",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Motorola Solutions gained +49.13% YTD and +14.08% 1M, with a buy consensus and low beta of 0.825; its critical communications and public safety focus provides defensive growth, though the P/E of 45.61 is elevated.",
      "drivers": [
        "+49.13% YTD",
        "+14.08% 1M",
        "defensive growth",
        "buy consensus"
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
      "rank": 65,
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
    },
    {
      "rank": 66,
      "ticker": "TSN",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "Tyson Foods has gained +12.1% YTD and +6.7% in the past month, with a 3.3% dividend yield. The P/E of 49.6 is elevated, but the company benefits from improving protein demand and cost management.",
      "drivers": [
        "+6.7% 1-month",
        "3.3% dividend yield",
        "improving demand",
        "cost management"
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
      "rank": 67,
      "ticker": "EW",
      "signal": "buy",
      "confidence": 0.5,
      "rationale": "YTD +26.30%, 1M +8.35%, analyst score 1.53 (buy). P/E 62.6 elevated but structural heart market leader with strong pipeline.",
      "drivers": [
        "YTD +26.3%",
        "1M +8.4% momentum",
        "analyst buy consensus",
        "structural heart leader"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 10
    }
  ]
};
