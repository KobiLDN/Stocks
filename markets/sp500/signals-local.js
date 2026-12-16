window.SIGNALS_DATA = {
  "updated": "2026-12-16 08:03",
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
      "ticker": "REGN",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "REGN has strong momentum (+34.68% YTD, +8.38% 1M), a reasonable P/E of 21.81, and recent positive catalysts: Ordspono showed a 73% response rate in a pivotal lymphoma trial and Pasatru received EU approval recommendation, with analysts raising price targets (Wells Fargo to $1,140, HSBC to $1,100).",
      "drivers": [
        "+34.68% YTD",
        "P/E 21.81",
        "Ordspono 73% ORR",
        "EU approval recommendation for Pasatru"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 1
    },
    {
      "rank": 2,
      "ticker": "CSCO",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "YTD +57.36%, 1M +24.44%, PE 31.5, strong networking demand tailwind from AI and cloud buildouts.",
      "drivers": [
        "YTD +57%",
        "1M +24%",
        "PE 31.5",
        "buy consensus"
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
      "rank": 3,
      "ticker": "DIS",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "YTD +17.1%, P/E 23.04, BofA raised PT to $195 and added to US 1 List [tipranks.com](https://www.tipranks.com/news/the-fly/disney-price-target-raised-to-195-from-135-at-bofa-thefly-news).",
      "drivers": [
        "BofA upgrade & US 1 List",
        "+17% YTD",
        "P/E 23",
        "1M +11%"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "communication-services",
      "from_group_name": "Communication Services",
      "group_rank": 1
    },
    {
      "rank": 4,
      "ticker": "WMB",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "WMB shows strong momentum with a +1.49% 1M return and +1.40% 1D gain, a strong_buy consensus (an_score 1.4), and Barclays raised its price target to $86, citing a 20.9% upside. [americanbankingnews.com](https://www.americanbankingnews.com/2026/12/11/williams-companies-nysewmb-stock-price-expected-to-rise-barclays-analyst-says.html)",
      "drivers": [
        "+1.49% 1M return",
        "strong_buy consensus (1.4)",
        "Barclays PT $86 (+20.9%)",
        "low short interest 2.39%"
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
      "ticker": "BIIB",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "BIIB has exceptional YTD performance (+70.65%) and strong 1M momentum (+18.52%), with JPMorgan raising its price target to $375 and placing it on Positive Catalyst Watch ahead of key clinical readouts.",
      "drivers": [
        "+70.65% YTD",
        "+18.52% 1M",
        "JPMorgan price target $375",
        "Positive Catalyst Watch"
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
      "rank": 6,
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
      "rank": 7,
      "ticker": "V",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Visa has a strong_buy consensus (an_score 1.48) with a +24% 1-year return and +23.2% YTD, a +0.69% 1M gain, and a P/E of 33.85x, underpinned by resilient payment volumes.",
      "drivers": [
        "strong_buy consensus (1.48)",
        "+24% 1-year return",
        "+0.69% 1M gain",
        "P/E 33.85x"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "financials",
      "from_group_name": "Financials",
      "group_rank": 8
    },
    {
      "rank": 8,
      "ticker": "WDC",
      "signal": "strong_buy",
      "confidence": 0.83,
      "rationale": "YTD +83.35%, PE 11.02, strong_buy, 1W +5.53% \u2013 attractive valuation in storage with HDD/SSD tailwinds.",
      "drivers": [
        "YTD +83%",
        "PE 11",
        "1W +6%",
        "strong_buy"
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
      "rank": 9,
      "ticker": "MU",
      "signal": "strong_buy",
      "confidence": 0.82,
      "rationale": "YTD +159.34%, PE 10.0, strong_buy consensus, 1W +9.07% as AI memory demand accelerates.",
      "drivers": [
        "YTD +159%",
        "PE 10.0",
        "1W +9%",
        "strong_buy"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": "buy",
      "momentum_score": 0.636,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 2
    },
    {
      "rank": 10,
      "ticker": "WELL",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "YTD +38.70%, 1M +3.83%, analyst consensus buy with score 1.55; strong senior-housing growth (FFO +24.6% YoY) and raised 2026 FFO guidance to ~$6.50, though new $7.5B ATM program and P/E 106.5 temper upside.",
      "drivers": [
        "+38.7% YTD",
        "1M +3.83% momentum",
        "analyst score 1.55 (buy)",
        "FFO +24.6% YoY"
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
      "rank": 11,
      "ticker": "TKO",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Strong buy consensus (score 1.41), early talks to acquire Formula One [tipranks.com](https://www.tipranks.com/news/the-fly/tko-held-early-talks-to-acquire-formula-one-semafor-reports-thefly-news), 1M +12.06%.",
      "drivers": [
        "M&A catalyst (F1 talks)",
        "strong_buy consensus",
        "1M +12%",
        "low beta 0.62"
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
      "rank": 12,
      "ticker": "TRGP",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "TRGP has a strong_buy consensus (an_score 1.26), a resilient +1.43% 1D gain, and a +62.89% YTD return, supported by midstream tailwinds and high-single-digit growth outlook. [watchlistnews.com](https://www.watchlistnews.com/oneok-sees-2027-growth-tailwinds-from-new-projects-and-higher-hedge-prices/11340840.html)",
      "drivers": [
        "strong_buy consensus (1.26)",
        "+62.89% YTD",
        "+1.43% 1D gain",
        "midstream growth tailwinds"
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
      "ticker": "CMCSA",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "P/E 8.16, dividend 5.06%, Wolfe upgrade to Outperform, mid-2027 separation on track [tipranks.com](https://www.tipranks.com/news/the-fly/now-streaming-comcasts-mid-2027-separation-remains-on-track-thefly-news).",
      "drivers": [
        "P/E 8.16",
        "5% dividend yield",
        "Wolfe upgrade",
        "separation catalyst"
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
      "rank": 14,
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
      "rank": 15,
      "ticker": "COHR",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "YTD +36.60%, 1M +15.57%, strong_buy consensus, PE 52 \u2013 positioned in AI optical components and datacom.",
      "drivers": [
        "YTD +37%",
        "1M +16%",
        "strong_buy",
        "AI optical demand"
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
      "rank": 16,
      "ticker": "WTW",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Willis Towers Watson has a buy consensus (an_score 1.76) and a +1.26% 1M return, with UBS recently raising its price target to $415 (18% upside) and a low beta of 0.397 providing stability.",
      "drivers": [
        "buy consensus (1.76)",
        "UBS target $415",
        "low beta 0.397",
        "+1.26% 1M"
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
      "rank": 17,
      "ticker": "HWM",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Strong_buy consensus, YTD +16.15%, 1M +7.60%, P/E 45.3, aerospace growth.",
      "drivers": [
        "strong_buy consensus",
        "YTD +16.15%",
        "1M +7.60%",
        "aerospace"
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
      "rank": 18,
      "ticker": "PANW",
      "signal": "buy",
      "confidence": 0.78,
      "rationale": "YTD +133.51%, 1M +33.48%, Q1 FY27 earnings beat and raised guidance, NGS ARR surged 66% YoY [finance.yahoo.com](https://finance.yahoo.com/markets/stocks/articles/michael-burry-takes-aim-palo-215526767.html).",
      "drivers": [
        "YTD +134%",
        "1M +33%",
        "Q1 beat & raise",
        "NGS ARR +66%"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.533,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 3
    },
    {
      "rank": 19,
      "ticker": "OKE",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "OKE offers a 4.87% dividend yield, a low P/E of 13.42, and management sees 2027 tailwinds from new projects and higher hedge prices, despite a 4.9% drop on oil price weakness. [watchlistnews.com](https://www.watchlistnews.com/oneok-sees-2027-growth-tailwinds-from-new-projects-and-higher-hedge-prices/11340840.html)",
      "drivers": [
        "4.87% dividend yield",
        "P/E 13.42",
        "2027 growth tailwinds",
        "+0.68% 1D gain"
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
      "rank": 20,
      "ticker": "VZ",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "YTD +27.11%, P/E 12.13, dividend 5.83%, low beta 0.24, buy consensus (score 2.38).",
      "drivers": [
        "YTD +27%",
        "5.8% dividend",
        "P/E 12",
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
      "rank": 21,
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
      "rank": 22,
      "ticker": "MLM",
      "signal": "buy",
      "confidence": 0.72,
      "rationale": "Martin Marietta has +9.2% 1-month momentum and a buy rating (an_score 1.75); UBS cut its target to $640 but maintained Buy, citing flat volumes but strong pricing.",
      "drivers": [
        "+9.2% 1-month momentum",
        "buy analyst consensus",
        "UBS target $640, Buy maintained"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "materials",
      "from_group_name": "Materials",
      "group_rank": 5
    },
    {
      "rank": 23,
      "ticker": "OKTA",
      "signal": "buy",
      "confidence": 0.72,
      "rationale": "YTD +127.05%, 1M +7.36%, buy consensus \u2013 cybersecurity identity leader with strong subscription growth.",
      "drivers": [
        "YTD +127%",
        "1M +7%",
        "buy",
        "identity security"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.507,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 7
    },
    {
      "rank": 24,
      "ticker": "VMRK",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "1M +3.30%, YTD +10.11%, analyst score 2.20 (buy); Wells Fargo raised target to $72, multiple analyst target hikes, but P/E is null (trailing loss) and revenue missed estimates by 10%.",
      "drivers": [
        "1M +3.30% momentum",
        "Wells Fargo target $72",
        "multiple analyst upgrades",
        "YTD +10.11%"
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
      "rank": 25,
      "ticker": "CASY",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Casey's has strong momentum with +37.49% YTD, +6.36% 1M, and +5.41% 1W, backed by a 'buy' analyst consensus; P/E of 36.12 is elevated but justified by consistent growth in convenience retail.",
      "drivers": [
        "+37.49% YTD",
        "+6.36% 1M",
        "analyst buy consensus",
        "strong momentum"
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
      "rank": 26,
      "ticker": "EIX",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Edison International has a very low P/E of 6.74, a high dividend yield of 5.92%, and a 1M gain of +4.49%. The stock benefits from California's regulatory environment and data centre power demand, though analyst consensus is hold (3.19).",
      "drivers": [
        "P/E 6.74",
        "div yield 5.92%",
        "1M +4.49%",
        "YTD +10.66%"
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
      "rank": 27,
      "ticker": "KMI",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "KMI has a stable 3.84% dividend yield, a P/E of 19.04, and a +17.13% YTD return, with a flat 1D performance and low beta of 0.589, making it a defensive midstream pick.",
      "drivers": [
        "3.84% dividend yield",
        "+17.13% YTD",
        "low beta 0.589",
        "flat 1D performance"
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
      "rank": 28,
      "ticker": "TSN",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Bernstein upgraded Tyson Foods to Outperform, citing supply chain cost savings in beef and a turning beef cycle; +7.33% 1M, +10.51% YTD, P/E 49.55 is high but sum-of-parts valuation suggests hidden value.",
      "drivers": [
        "Bernstein upgrade",
        "+7.33% 1M",
        "beef cycle turnaround",
        "sum-of-parts value"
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
      "rank": 29,
      "ticker": "LYV",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "YTD +35.87%, 1M +8.5%, buy consensus (score 1.64), strong live-event demand.",
      "drivers": [
        "YTD +36%",
        "1M +8.5%",
        "buy consensus",
        "live-event tailwind"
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
      "rank": 30,
      "ticker": "NDAQ",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Nasdaq has gained +18% over 1 year and +14.1% YTD, with a +1.11% 1M return and a buy consensus (an_score 1.83), benefiting from exchange and data services demand.",
      "drivers": [
        "+18% 1-year return",
        "+1.11% 1M gain",
        "buy consensus (1.83)",
        "P/E 29.69x"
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
      "rank": 31,
      "ticker": "VMC",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Vulcan Materials has +1.4% 1-month gain and a buy rating (an_score 1.75); the aggregates pricing environment remains supportive despite flat volumes.",
      "drivers": [
        "+1.4% 1-month gain",
        "buy analyst consensus",
        "supportive aggregates pricing"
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
      "rank": 32,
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
      "rank": 33,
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
      "rank": 34,
      "ticker": "MRSH",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Marsh McLennan has a +14% 1-year return and +14.6% YTD, with a +0.14% 1M gain and a buy consensus (an_score 2.39), supported by a P/E of 24.62x and low beta of 0.492.",
      "drivers": [
        "+14% 1-year return",
        "+0.14% 1M gain",
        "buy consensus (2.39)",
        "low beta 0.492"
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
      "rank": 35,
      "ticker": "IFF",
      "signal": "buy",
      "confidence": 0.68,
      "rationale": "IFF has +22% YTD and a buy rating (an_score 1.89), though a high P/E of 227 and elevated short interest of 7% temper conviction.",
      "drivers": [
        "+22% YTD return",
        "buy analyst consensus",
        "high short interest 7%"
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
      "rank": 36,
      "ticker": "AKAM",
      "signal": "buy",
      "confidence": 0.68,
      "rationale": "YTD +24.61%, 1M +27.31%, buy consensus \u2013 cloud infrastructure expansion to $1.1-1.3B revenue guided for FY27 [finance.yahoo.com](https://finance.yahoo.com/quote/AKAM/news/).",
      "drivers": [
        "YTD +25%",
        "1M +27%",
        "cloud infra guide",
        "buy consensus"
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
      "rank": 37,
      "ticker": "IBM",
      "signal": "buy",
      "confidence": 0.67,
      "rationale": "YTD -6.09%, but 1M +9.56%, PE 22.67, div 2.5%, buy consensus \u2013 value play with AI and hybrid cloud exposure.",
      "drivers": [
        "1M +10%",
        "PE 22.7",
        "div 2.5%",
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
      "rank": 38,
      "ticker": "UDR",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "1M +2.19%, YTD +5.66%, P/E 17.41, dividend yield 4.69%; multi-family residential benefits from stable rents, though short interest 5.56% and analyst score 2.32 (buy) moderate conviction.",
      "drivers": [
        "1M +2.19%",
        "P/E 17.41 reasonable",
        "div yield 4.69%",
        "multi-family stability"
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
      "rank": 39,
      "ticker": "DG",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Dollar General offers a defensive retail play with +6.83% YTD, +3.75% 1M, a low P/E of 17.82, and a 'buy' analyst consensus; low beta of 0.173 provides stability in uncertain markets.",
      "drivers": [
        "low P/E 17.82",
        "+3.75% 1M",
        "analyst buy consensus",
        "low beta 0.173"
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
      "rank": 40,
      "ticker": "INVH",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "1M +2.01%, YTD +1.92%, P/E 23.9, dividend yield 4.53%; single-family rental demand steady, though short interest 4.23% and analyst score 2.16 (buy) suggest caution.",
      "drivers": [
        "1M +2.01%",
        "P/E 23.9",
        "div yield 4.53%",
        "SFR demand"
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
      "rank": 41,
      "ticker": "PCG",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "PG&E has a low P/E of 10.94, a 1D surge of +6.18% on news of a 50% dividend increase and strategic review, and a 1M gain of +8.91%. The stock trades below its GF Value and the gas business separation could reduce wildfire risk.",
      "drivers": [
        "P/E 10.94",
        "1D +6.18%",
        "1M +8.91%",
        "div increase 50%"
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
      "ticker": "BRO",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Brown & Brown shows a +0.71% 1M gain despite a -10% 1-year return, with a buy consensus (an_score 2.48) and a P/E of 22.92x, offering a contrarian opportunity in insurance broking.",
      "drivers": [
        "+0.71% 1M gain",
        "buy consensus (2.48)",
        "P/E 22.92x",
        "contrarian entry"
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
      "rank": 43,
      "ticker": "CHTR",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "1M +26.13%, CEO $2B turnaround plan, P/E 16.3, but high short interest 40.76% [barchart.com](https://finance.yahoo.com/markets/stocks/articles/charter-stock-rallies-ceo-unveils-163003411.html).",
      "drivers": [
        "1M +26%",
        "turnaround plan",
        "P/E 16.3",
        "high short interest"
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
      "rank": 44,
      "ticker": "BALL",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Ball Corp has +23% YTD and a buy rating (an_score 1.71), but a P/E of 32 and short interest of 4.3% suggest caution.",
      "drivers": [
        "+23% YTD return",
        "buy analyst consensus",
        "short interest 4.3%"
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
      "rank": 45,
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
      "rank": 46,
      "ticker": "DLTR",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Dollar Tree shows +18.63% YTD and +5.69% 1M momentum, with a P/E of 17.24; 'hold' consensus is neutral but recent price action and discount retail resilience support a buy.",
      "drivers": [
        "+18.63% YTD",
        "+5.69% 1M",
        "P/E 17.24",
        "discount retail resilience"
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
      "rank": 47,
      "ticker": "NRG",
      "signal": "strong_buy",
      "confidence": 0.6,
      "rationale": "NRG Energy has a strong_buy analyst consensus (score 1.47) and a 1M gain of +2.83%, despite a -37% 1Y return. The low P/E of 17.65 and beta of 1.19 suggest a potential turnaround in the IPP sector.",
      "drivers": [
        "analyst score 1.47",
        "1M +2.83%",
        "P/E 17.65",
        "beta 1.19"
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
      "rank": 48,
      "ticker": "APP",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "1W +11.02%, 1M +5.58%, buy consensus (score 1.51), P/E 29.13, recovery from -36% YTD.",
      "drivers": [
        "1W +11%",
        "buy consensus",
        "recovery momentum",
        "P/E 29"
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
      "rank": 49,
      "ticker": "AWK",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "American Water Works has a strong YTD return of +24.49% and a 1M gain of +5.76%, with a P/E of 26.85. The water utility sector benefits from infrastructure spending, though short interest is high at 10.59%.",
      "drivers": [
        "YTD +24.49%",
        "1M +5.76%",
        "P/E 26.85",
        "short interest 10.59%"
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
      "rank": 50,
      "ticker": "HSY",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "Hershey has modest +1% YTD but +3.17% 1M, a reasonable P/E of 19.62, and a 3.26% dividend yield; stable demand for confectionery and low beta of 0.042 offer defensive appeal.",
      "drivers": [
        "P/E 19.62",
        "3.26% dividend yield",
        "low beta 0.042",
        "defensive demand"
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
      "rank": 51,
      "ticker": "O",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "1M +1.00%, YTD +10.16%, dividend yield 5.57%; net-lease REIT with stable income, but P/E 40.06 and analyst score 2.52 (hold) limit upside.",
      "drivers": [
        "div yield 5.57%",
        "YTD +10.16%",
        "P/E 40.06 high",
        "analyst hold"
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
      "rank": 52,
      "ticker": "AES",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "AES Corporation has a low P/E of 6.04, a YTD return of +10.01%, and a 1M gain of +1.42%. The IPP sector is supported by data centre demand, but the analyst consensus is hold (3.0), limiting upside conviction.",
      "drivers": [
        "P/E 6.04",
        "YTD +10.01%",
        "1M +1.42%",
        "analyst hold"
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
      "rank": 53,
      "ticker": "EXE",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "EXE has a low P/E of 6.96, a 2.82% dividend yield, and a slight +0.10% 1D gain, with a -24.18% YTD that offers a contrarian value play if natural gas prices recover.",
      "drivers": [
        "P/E 6.96",
        "2.82% dividend yield",
        "+0.10% 1D gain",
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
      "rank": 54,
      "ticker": "SKYD",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "1W +20.19%, 1D +9.63%, plans to shift UFC start times to boost viewership [tipranks.com](https://www.tipranks.com/news/skydance-stock-nyseskyd-surges-over-10-amid-plans-to-shift-ufc-start-times).",
      "drivers": [
        "1W +20%",
        "UFC start time catalyst",
        "short-term momentum",
        "high beta 1.68"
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
      "rank": 55,
      "ticker": "MKC",
      "signal": "buy",
      "confidence": 0.5,
      "rationale": "McCormick is down -26.42% YTD but has a compelling P/E of 8.68 and 4.19% dividend yield; recent Bernstein downgrade to Market-Perform is a headwind, but value-oriented investors may find a turnaround opportunity.",
      "drivers": [
        "low P/E 8.68",
        "4.19% dividend yield",
        "value opportunity",
        "recent weakness"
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
      "ticker": "VTR",
      "signal": "buy",
      "confidence": 0.5,
      "rationale": "YTD +17.94%, 1M +0.78%, analyst score 1.57 (buy); healthcare REIT with senior housing exposure, but P/E 168.92 is extremely high and dividend yield 2.32% is low.",
      "drivers": [
        "YTD +17.94%",
        "analyst score 1.57 (buy)",
        "healthcare REIT demand",
        "P/E 168.92 high"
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
      "ticker": "ABNB",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "Upgraded by JPMorgan and Piper Sandler with price targets of $225 and $215 respectively; +39.71% YTD, strong momentum (+5.07% 1W, +4.68% 1M), and a buy consensus (an_score 1.84).",
      "drivers": [
        "+39.71% YTD",
        "JPMorgan upgrade to Overweight",
        "Piper Sandler upgrade to Overweight",
        "buy consensus (1.84)"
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
      "ticker": "REGN",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "+35.54% YTD, P/E 22.47, and positive EU opinion for Pasatru (FOP) from CHMP [investing.com](https://www.investing.com/news/company-news/regenerons-pasatru-gets-positive-eu-opinion-for-rare-bone-disorder-93CH-5081571)",
      "drivers": [
        "+35.54% YTD",
        "P/E 22.47",
        "EU approval recommendation",
        "analyst buy"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 1
    },
    {
      "rank": 3,
      "ticker": "APP",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "APP surged +15.75% in the past week and +10.81% in the past month, driven by a JPMorgan upgrade to Overweight with a $525 price target, citing a P/E of 30.2x that is well below its 5-year median of 56.6x and a GF Value suggesting 33% upside.",
      "drivers": [
        "+15.75% 1W momentum",
        "JPMorgan upgrade to Overweight",
        "P/E 30.2x vs 5-yr median 56.6x",
        "GF Value implies 33% upside"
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
      "ticker": "MLM",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Recent +7.2% 1M and +3.3% 1D momentum, crossed above 200-day MA; Stifel raised PT to $653; P/E 41.9 but buy rating (1.75).",
      "drivers": [
        "+7.2% 1M momentum",
        "Stifel PT raise to $653",
        "crossed above 200-day MA",
        "buy rating 1.75"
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
      "rank": 5,
      "ticker": "TRGP",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "YTD +60.6%, 1M -0.33% resilient amid sector sell-off, analyst strong_buy with score 1.26, benefiting from gas infrastructure demand.",
      "drivers": [
        "strong buy consensus",
        "resilient 1M performance",
        "gas infrastructure growth"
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
      "ticker": "VMRK",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Deutsche upgraded to Buy and named top pick, Wells raised target to $72; YTD +9.82%, 1M +2.38% with forward P/E ~13x on strong multifamily exposure.",
      "drivers": [
        "Deutsche upgrade to Buy",
        "Wells Fargo PT raised to $72",
        "1M momentum +2.38%",
        "Forward P/E 12.98x"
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
      "ticker": "WTW",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "WTW shows strong momentum (+4.81% 1M, +7.69% YTD), a low beta of 0.40, and a P/E of 21.51, with recent analyst upgrades (UBS raised PT to $415) and rising demand for risk advisory and technology investments.",
      "drivers": [
        "+4.81% 1M momentum",
        "low beta 0.40",
        "analyst PT raised to $415",
        "risk advisory demand"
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
      "rank": 8,
      "ticker": "BIIB",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "+71.51% YTD, P/E 130.67, with analyst upgrades on Leqembi uptake and pipeline catalysts [investing.com](https://www.investing.com/news/analyst-ratings/biogen-stock-price-target-raised-to-328-by-hc-wainwright-on-cle-drug-outlook-93CH-5078986)",
      "drivers": [
        "+71.51% YTD",
        "analyst upgrades",
        "Leqembi pipeline",
        "strong momentum"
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
      "rank": 9,
      "ticker": "META",
      "signal": "strong_buy",
      "confidence": 0.82,
      "rationale": "META shows strong momentum with +9.85% weekly and +9.32% monthly gains, a strong_buy consensus (an_score 1.40), and a reasonable P/E of 23.45x, supported by robust advertising spend and AI-driven growth.",
      "drivers": [
        "+9.85% 1W momentum",
        "strong_buy analyst consensus",
        "P/E 23.45x",
        "AI & ad revenue growth"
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
      "ticker": "WELL",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Exceptional YTD +37.33% and analyst score 1.52 (strong_buy); healthcare REITs benefit from aging demographics despite high trailing P/E of 106x.",
      "drivers": [
        "YTD +37.33%",
        "Analyst score 1.52",
        "Healthcare demographic tailwind",
        "1M +1.61%"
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
      "rank": 11,
      "ticker": "WMB",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "YTD +17.57%, 1M +0.33% positive, strong_buy rating, Project Argo catalyst from Wells Fargo symposium [Investing.com](https://www.investing.com/news/transcripts/williams-at-wells-fargo-symposium-argo-lifts-power-ambitions-93CH-5074727).",
      "drivers": [
        "positive 1M return",
        "strong buy rating",
        "Project Argo power catalyst"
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
      "rank": 12,
      "ticker": "DPZ",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Upgraded by Baird to Outperform with a $400 target; strong 1M momentum (+12.20%), improving sales outlook, and a buy consensus (an_score 2.23).",
      "drivers": [
        "Baird upgrade to Outperform",
        "+12.20% 1M",
        "improving sales outlook",
        "buy consensus (2.23)"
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
      "rank": 13,
      "ticker": "FFIV",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "F5 is up +56.29% YTD and +24.67% in the past month, and its acquisition of AI agent security leader Zenity for $700M is a strong catalyst, though a hold consensus (an_score 2.77) and P/E of 30.93 keep it balanced.",
      "drivers": [
        "+56.29% YTD",
        "+24.67% 1M gain",
        "Zenity AI security acquisition",
        "raised FY2027 revenue guidance"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 3
    },
    {
      "rank": 14,
      "ticker": "YUM",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Recovering from food-illness crisis, hitting new highs; +13.94% YTD, +6.04% 1M, low P/E of 13.62, and a buy consensus (an_score 2.19).",
      "drivers": [
        "+13.94% YTD",
        "new highs",
        "P/E 13.62",
        "buy consensus (2.19)"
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
      "rank": 15,
      "ticker": "ECL",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "+16.4% YTD, low beta 0.841; P/E 41.2; analyst strong_buy (1.42).",
      "drivers": [
        "+16.4% YTD",
        "strong_buy rating 1.42",
        "low beta 0.841",
        "P/E 41.2"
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
      "rank": 16,
      "ticker": "CMCSA",
      "signal": "buy",
      "confidence": 0.78,
      "rationale": "CMCSA gained +7.89% in the past week after Wolfe Research upgraded to Outperform, citing the planned NBCUniversal/Sky separation for mid-2027, record wireless subscriber additions, and a low P/E of 8.35x with a 5.0% dividend yield.",
      "drivers": [
        "+7.89% 1W gain",
        "Wolfe upgrade to Outperform",
        "P/E 8.35x",
        "5.0% dividend yield"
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
      "rank": 17,
      "ticker": "DIS",
      "signal": "buy",
      "confidence": 0.76,
      "rationale": "DIS is up +10.07% in the past month and +16.65% YTD, with a buy consensus (an_score 1.58) and a P/E of 23.39x, supported by Tigress Financial raising its price target to $170 on a new phase of profitable growth and strong IP portfolio.",
      "drivers": [
        "+10.07% 1M gain",
        "+16.65% YTD",
        "Tigress target $170",
        "Strong IP & streaming growth"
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
      "rank": 18,
      "ticker": "FTNT",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Fortinet has surged +118% YTD and +35.14% in the past month, driven by post-quantum cryptography tailwinds and a Truist price target upgrade, though its P/E of 56.57 and hold consensus (an_score 2.86) temper conviction.",
      "drivers": [
        "+118% YTD momentum",
        "+35.14% 1M gain",
        "post-quantum catalyst",
        "Truist PT upgrade"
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
      "rank": 19,
      "ticker": "CHTR",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "CHTR rebounded +28.94% in the past month and +16.95% in the past week, with a low P/E of 14.82x, though short interest is high at 40.76% and TD Cowen cut its price target to $345 but maintained a Buy rating.",
      "drivers": [
        "+28.94% 1M rebound",
        "P/E 14.82x",
        "TD Cowen Buy rating",
        "New operating model catalyst"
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
      "rank": 20,
      "ticker": "DVN",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "YTD +13.8%, P/E 9.6, strong_buy rating with score 1.31, attractive valuation in E&P.",
      "drivers": [
        "low P/E",
        "strong buy",
        "value opportunity"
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
      "rank": 21,
      "ticker": "AKAM",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Akamai has gained +25.31% YTD and +26.13% in the past month, with a low beta of 0.65 and a buy consensus (an_score 2.0), though a P/E of 42.54 and high short interest of 21.23% warrant caution.",
      "drivers": [
        "+26.13% 1M gain",
        "low beta 0.65",
        "buy consensus",
        "cloud security demand"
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
      "rank": 22,
      "ticker": "CMG",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Strong 1M momentum (+9.20%), +8.14% YTD, low beta of 0.918, and a buy consensus (an_score 1.83); benefits from consumer spending on dining.",
      "drivers": [
        "+9.20% 1M",
        "+8.14% YTD",
        "beta 0.918",
        "buy consensus (1.83)"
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
      "rank": 23,
      "ticker": "KO",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "YTD +38.10%, P/E 27.62, buy consensus 1.77, brand strength.",
      "drivers": [
        "+38.10% YTD",
        "P/E 27.62",
        "buy consensus",
        "strong brand"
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
      "rank": 24,
      "ticker": "KMI",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "YTD +17.13%, record $14.4B project backlog, gas boom outlook from Wells Fargo symposium [Investing.com](https://www.investing.com/news/transcripts/kinder-morgan-at-wells-fargo-energy-symposium-gas-boom-lifts-outlook-93CH-5076567).",
      "drivers": [
        "record backlog",
        "gas demand",
        "stable dividend"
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
      "rank": 25,
      "ticker": "AMT",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "Strong_buy analyst score 1.5, YTD +11.07%, P/E 26.65 and 3.78% dividend; telecom tower demand provides stable cash flows.",
      "drivers": [
        "Analyst score 1.5",
        "YTD +11.07%",
        "P/E 26.65",
        "Telecom tower demand"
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
      "rank": 26,
      "ticker": "LYV",
      "signal": "buy",
      "confidence": 0.74,
      "rationale": "LYV has strong momentum with +37.49% YTD and +8.75% in the past month, a buy consensus (an_score 1.64), and benefits from robust live event demand, though it carries a high short interest of 17.23% and no P/E due to negative earnings.",
      "drivers": [
        "+37.49% YTD",
        "+8.75% 1M",
        "buy consensus",
        "Live event demand"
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
      "rank": 27,
      "ticker": "TKO",
      "signal": "strong_buy",
      "confidence": 0.73,
      "rationale": "TKO has a strong_buy consensus (an_score 1.41), +7.54% monthly gain, and +2.97% weekly gain, driven by WWE and UFC content strength, though its P/E of 57.37x is elevated and short interest is 10.71%.",
      "drivers": [
        "strong_buy consensus",
        "+7.54% 1M",
        "WWE/UFC content",
        "Low beta 0.62"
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
      "rank": 28,
      "ticker": "PANW",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Palo Alto Networks is up +138.77% YTD and +31.50% in the past month, with CEO citing unprecedented AI-driven threat demand and Truist raising its price target, but a P/E of 771.61 and Michael Burry's short position signal valuation risk.",
      "drivers": [
        "+138.77% YTD",
        "+31.50% 1M gain",
        "AI threat demand",
        "Truist PT upgrade"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.554,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 2
    },
    {
      "rank": 29,
      "ticker": "AXON",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "AXON rebounded +24.94% in 1M and +7.34% in 1W, with Bank of America maintaining a Buy rating and a $630 target (60% upside) despite recent headwinds; software & services revenue grew 43% in Q3, and the stock trades at 46x forward P/E vs. a 5-year average of 75x. [tikr.com](https://www.tikr.com/blog/axon-has-disappointed-for-a-year-why-bank-of-america-still-sees-64-upside?.tsrc=rss&tlnk=yf-261212-37cwv6m5)",
      "drivers": [
        "+24.94% 1M return",
        "BofA Buy rating, $630 target",
        "43% software revenue growth",
        "Forward P/E 46x vs 5-yr avg 75x"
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
      "rank": 30,
      "ticker": "CBRE",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "Analyst score 1.54 (strong_buy) with 1M +0.33% and recent 3-month rally outpacing Nasdaq; real estate services leader trading at P/E 28.91 after -16% YTD.",
      "drivers": [
        "Analyst score 1.54",
        "3-month rally +9.1%",
        "Real estate services leader",
        "Forward potential"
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
      "rank": 31,
      "ticker": "CSCO",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Cisco is up +55.47% YTD and +16.69% in the past month, with a P/E of 31.27 and a 1.43% dividend yield, benefiting from networking demand and AI infrastructure spending, though the buy consensus (an_score 1.82) is moderate.",
      "drivers": [
        "+55.47% YTD",
        "+16.69% 1M gain",
        "AI networking demand",
        "1.43% dividend yield"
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
      "ticker": "MCD",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Stable performance with +3.99% 1M, low beta of 0.399, P/E 22.45, and a buy consensus (an_score 2.15); defensive qualities in consumer discretionary.",
      "drivers": [
        "+3.99% 1M",
        "beta 0.399",
        "P/E 22.45",
        "buy consensus (2.15)"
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
      "rank": 33,
      "ticker": "MDLZ",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "YTD +23.12%, P/E 20.38, strong buy consensus 1.83, dividend 3.22%.",
      "drivers": [
        "+23.12% YTD",
        "P/E 20.38",
        "analyst score 1.83",
        "dividend 3.22%"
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
      "rank": 34,
      "ticker": "NDAQ",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Nasdaq has a +1.79% 1M gain and +16.11% YTD, with a buy consensus and a beta of 0.94, benefiting from exchange data demand and market volatility.",
      "drivers": [
        "+1.79% 1M",
        "+16.11% YTD",
        "buy consensus",
        "exchange data demand"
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
      "rank": 35,
      "ticker": "OKE",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "YTD +24.57%, P/E 13.57, dividend yield 4.91%, stable midstream with strong income profile.",
      "drivers": [
        "high dividend yield",
        "low P/E",
        "stable midstream"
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
      "rank": 36,
      "ticker": "COHR",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Coherent is up +38.61% YTD and +9.09% in the past month, with a strong +4.72% 1W gain and +6.96% 1D gain, driven by optical and AI connectivity demand, though a P/E of 52.97 and no analyst rating add uncertainty.",
      "drivers": [
        "+38.61% YTD",
        "+9.09% 1M gain",
        "AI optical demand",
        "strong short-term momentum"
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
      "rank": 37,
      "ticker": "LH",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "+52.06% YTD, P/E 30.98, 1Y +44% return, analyst buy (an_score 1.56)",
      "drivers": [
        "+52.06% YTD",
        "P/E 30.98",
        "1Y +44%",
        "analyst buy"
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
      "rank": 38,
      "ticker": "NEM",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "+9.3% YTD, P/E 12.55; low beta 0.575; analyst buy (1.67).",
      "drivers": [
        "+9.3% YTD",
        "low P/E 12.55",
        "low beta 0.575",
        "buy rating 1.67"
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
      "rank": 39,
      "ticker": "PG",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "YTD +24.26%, 1M +3.21%, P/E 26.06, buy consensus 2.04.",
      "drivers": [
        "+24.26% YTD",
        "1M +3.21%",
        "P/E 26.06",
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
      "rank": 40,
      "ticker": "DGX",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "+54.95% YTD, P/E 26.34, 1Y +48% return, analyst buy",
      "drivers": [
        "+54.95% YTD",
        "P/E 26.34",
        "1Y +48%",
        "analyst buy"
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
      "rank": 41,
      "ticker": "AES",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "AES has a low P/E of 6.04, positive YTD return of +10.01%, and recent 1-month momentum of +1.42%, but analyst consensus is hold (score 3.0).",
      "drivers": [
        "P/E 6.04",
        "+10.01% YTD",
        "low valuation",
        "hold consensus"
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
      "ticker": "BRO",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Brown & Brown shows a +2.40% 1M gain and a P/E of 23.13, with a buy analyst rating and a beta of 0.48, indicating stability in the insurance brokerage sector.",
      "drivers": [
        "+2.40% 1M",
        "low beta 0.48",
        "buy rating",
        "insurance brokerage"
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
      "rank": 43,
      "ticker": "IBM",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "IBM is up +10.91% in the past month despite a -4.51% YTD, with a P/E of 23.49, a 2.46% dividend yield, and a buy consensus (an_score 2.23), supported by AI and hybrid cloud momentum.",
      "drivers": [
        "+10.91% 1M gain",
        "2.46% dividend yield",
        "AI and cloud demand",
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
      "rank": 44,
      "ticker": "CBOE",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Cboe has exceptional YTD performance (+50.66%) and a +1.68% 1M gain, with a low beta of 0.34 and a P/E of 26.65, driven by options and volatility trading.",
      "drivers": [
        "+50.66% YTD",
        "+1.68% 1M",
        "low beta 0.34",
        "options trading"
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
      "rank": 45,
      "ticker": "CVNA",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Strong 1W (+6.55%) and 1D (+4.98%) momentum, +5.55% 1M, and a buy consensus (an_score 1.96); high beta (3.607) but short interest (13.38%) could fuel a squeeze.",
      "drivers": [
        "+6.55% 1W",
        "+4.98% 1D",
        "buy consensus (1.96)",
        "high short interest 13.38%"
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
      "ticker": "CASY",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "YTD +34.32%, 1M +3.62%, strong buy consensus 1.74, but P/E 34.94.",
      "drivers": [
        "+34.32% YTD",
        "1M +3.62%",
        "analyst score 1.74",
        "high P/E 34.94"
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
      "rank": 47,
      "ticker": "COP",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "YTD +41.08%, P/E 13.46, strong production growth and capital discipline, attractive after pullback.",
      "drivers": [
        "strong YTD",
        "low P/E",
        "capital discipline"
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
      "rank": 48,
      "ticker": "EXR",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "YTD +25.24%, P/E 32.04 with 4.11% dividend; self-storage benefits from housing mobility, analyst buy (2.19) despite slight 1M dip -0.99%.",
      "drivers": [
        "YTD +25.24%",
        "Dividend 4.11%",
        "Self-storage demand",
        "Buy analyst consensus"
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
      "ticker": "FOX",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "FOX gained +4.22% in the past month and +3.07% in the past week, with a low P/E of 13.44x and a focus on connected TV and streaming after the Roku acquisition, though it has no analyst consensus and a 4.29% short interest.",
      "drivers": [
        "+4.22% 1M",
        "P/E 13.44x",
        "Roku acquisition",
        "CTV/streaming push"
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
      "rank": 50,
      "ticker": "MRSH",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Marsh McLennan has a +1.51% 1M gain and +16.03% YTD, with a P/E of 25.20 and a buy rating, supported by strong risk advisory and insurance brokerage demand.",
      "drivers": [
        "+1.51% 1M",
        "+16.03% YTD",
        "buy rating",
        "risk advisory demand"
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
      "rank": 51,
      "ticker": "VMC",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "+1.8% YTD, +1.3% 1M, +2.5% 1D; P/E 34.1; analyst buy (1.75).",
      "drivers": [
        "+1.3% 1M momentum",
        "+2.5% 1D",
        "P/E 34.1",
        "buy rating 1.75"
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
      "rank": 52,
      "ticker": "CVX",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "YTD +34.97%, P/E 14.57, dividend yield 3.59%, analyst score 1.62 near strong_buy, quality integrated.",
      "drivers": [
        "solid yield",
        "near strong buy",
        "integrated quality"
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
      "rank": 53,
      "ticker": "INVH",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Steady single-family rental exposure, YTD +1.36% but 1M +1.34% and P/E 23.89 with 4.55% yield; analyst buy (2.16) with stable fundamentals.",
      "drivers": [
        "1M +1.34%",
        "Dividend 4.55%",
        "P/E 23.89",
        "Buy analyst consensus"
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
      "rank": 54,
      "ticker": "SHW",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "+9.6% YTD, +2.1% 1D; P/E 32.4; analyst buy (2.07).",
      "drivers": [
        "+9.6% YTD",
        "+2.1% 1D",
        "P/E 32.4",
        "buy rating 2.07"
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
      "rank": 55,
      "ticker": "WST",
      "signal": "strong_buy",
      "confidence": 0.65,
      "rationale": "+33.61% YTD, P/E 42.72, strong_buy consensus (an_score 1.29), but 1M -11.22% pullback offers entry",
      "drivers": [
        "strong_buy consensus",
        "+33.61% YTD",
        "P/E 42.72",
        "1M pullback"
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
      "rank": 56,
      "ticker": "PCG",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "PCG has a low P/E of 10.07 and a buy consensus (score 2.06), but YTD is -14.59% and recent news about Diablo Canyon funding approval may provide regulatory support.",
      "drivers": [
        "P/E 10.07",
        "buy consensus",
        "Diablo Canyon funding approval",
        "low valuation"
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
      "rank": 57,
      "ticker": "CHRW",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "C.H. Robinson (CHRW) has a +7.33% 1M return and a 'buy' analyst consensus with a score of 1.61, the most bullish among the requested tickers; the stock trades at a P/E of 25.66 with a 1.79% dividend yield, offering a balanced risk/reward in logistics.",
      "drivers": [
        "Analyst score 1.61 (strong buy)",
        "+7.33% 1M return",
        "P/E 25.66",
        "Dividend yield 1.79%"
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
      "rank": 58,
      "ticker": "MKC",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "YTD -26.79% but P/E 8.76 cheap, dividend 4.21%, buy consensus 2.27, potential value rebound.",
      "drivers": [
        "P/E 8.76 value",
        "dividend 4.21%",
        "buy consensus",
        "negative YTD contrarian"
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
      "rank": 59,
      "ticker": "AWK",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "AWK has strong YTD return of +24.24% and a 1-month gain of +6.13%, but a high P/E of 27.32, high short interest of 10.59%, and hold consensus (score 2.83); recent earnings missed estimates.",
      "drivers": [
        "+24.24% YTD",
        "P/E 27.32",
        "high short interest 10.59%",
        "hold consensus"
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
      "rank": 60,
      "ticker": "OKTA",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "Okta is up +126.09% YTD and +7.27% in the past month, benefiting from cybersecurity tailwinds and post-quantum demand, but a P/E of 106.25 and a -14.41% 1W pullback suggest caution; buy consensus (an_score 1.67) remains positive.",
      "drivers": [
        "+126.09% YTD",
        "cybersecurity tailwind",
        "buy consensus",
        "post-quantum catalyst"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.503,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 10
    }
  ]
};
