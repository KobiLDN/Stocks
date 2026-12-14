window.SIGNALS_DATA = {
  "updated": "2026-12-14 08:02",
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
  ],
  "momentum_picks": [],
  "previous_picks": [
    {
      "rank": 1,
      "ticker": "TRGP",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "YTD +69.86%, strong_buy consensus (score 1.26), 1M +9.34% momentum, and recent price target raises to $363 with 20% dividend increase for 2027 [targaresources.gcs-web.com](https://targaresources.gcs-web.com/static-files/b58093e0-22cd-4344-aed9-1eedb4425dca).",
      "drivers": [
        "YTD +69.86%",
        "strong_buy consensus",
        "1M +9.34% momentum",
        "20% dividend increase"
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
      "rank": 2,
      "ticker": "WELL",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "YTD +37.03%, 1M +1.25%, analyst consensus buy (score 1.55), and healthcare REIT demand remains robust.",
      "drivers": [
        "YTD +37%",
        "analyst buy 1.55",
        "healthcare tailwind",
        "positive 1M momentum"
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
      "rank": 3,
      "ticker": "TKO",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Strong buy signal (an_score 1.41) and positive catalysts from Florida partnership [investor.tkogrp.com] and F1 takeover talks [semafor.com]; YTD +0.9% with 1m +4.6% momentum.",
      "drivers": [
        "strong_buy analyst consensus",
        "Florida partnership & F1 talks",
        "1m +4.6% momentum",
        "low beta 0.62"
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
      "ticker": "BIIB",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "JPMorgan placed on Positive Catalyst Watch and H.C. Wainwright raised target to $328 on litifilimab; +71.27% YTD and +19.02% 1M with buy consensus (an_score 1.78).",
      "drivers": [
        "Analyst catalyst watch",
        "Litifilimab CLE prospects",
        "Strong YTD return",
        "Buy consensus"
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
      "rank": 5,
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
      "rank": 6,
      "ticker": "NUE",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "YTD +56.35%, strong_buy, P/E 16.13 attractive, steel demand supports.",
      "drivers": [
        "YTD +56.35%",
        "strong_buy",
        "P/E 16.13",
        "beta 1.82"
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
      "rank": 7,
      "ticker": "VZ",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "Strong YTD +25.7% and 1y +28% returns with low beta 0.24 and high dividend 5.9%; analyst buy (2.29).",
      "drivers": [
        "YTD +25.7%",
        "1y +28%",
        "low beta 0.24",
        "high dividend 5.9%"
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
      "rank": 8,
      "ticker": "DPZ",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Strong 1M momentum (+10.9%), new CEO focused on innovation and franchisee profits, and BTIG reiterated Buy with $425 target; P/E 20.2 is below sector average.",
      "drivers": [
        "+10.9% 1M momentum",
        "P/E 20.2 below sector",
        "BTIG Buy $425 target",
        "New CEO catalyst"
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
      "rank": 9,
      "ticker": "DIS",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Strong YTD +17.3% and 1y +23% returns with 1m +11.1% momentum; analyst buy (1.56) and low short interest 1.42%.",
      "drivers": [
        "YTD +17.3%",
        "1y +23%",
        "1m +11.1% momentum",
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
      "rank": 10,
      "ticker": "CASY",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Exceptional YTD return of +34.57% and strong near-term momentum (+6.13% 1M, +4.32% 1W) combined with a strong analyst buy consensus (score 1.74).",
      "drivers": [
        "+34.57% YTD",
        "+6.13% 1M",
        "Analyst buy (1.74)",
        "Convenience retail resilience"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-staples",
      "from_group_name": "Consumer Staples",
      "group_rank": 3
    },
    {
      "rank": 11,
      "ticker": "EXR",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "YTD +25.24%, P/E 32.3, dividend 4.11%, analyst buy (2.19), self-storage sector resilient with steady demand.",
      "drivers": [
        "YTD +25.2%",
        "P/E 32.3",
        "dividend 4.11%",
        "analyst buy"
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
      "rank": 12,
      "ticker": "LYV",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Exceptional YTD +35.7% and 1y +39% returns with 1m +8.5% momentum; analyst buy (1.64) despite high short interest 17.2%.",
      "drivers": [
        "YTD +35.7%",
        "1y +39%",
        "1m +8.5% momentum",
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
      "rank": 13,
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
      "rank": 14,
      "ticker": "SPG",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "YTD +27.55%, P/E 16.27, dividend 4.07%, analyst buy (2.48) \u2013 leading retail REIT with strong cash flow and low leverage.",
      "drivers": [
        "YTD +27.6%",
        "P/E 16.3",
        "dividend 4.07%",
        "analyst buy"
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
      "rank": 15,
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
      "rank": 16,
      "ticker": "YUM",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Solid Q3 beat (+2.8% revenue surprise), +5.3% 1M gain, low P/E of 13.5, and stock up 7.3% since earnings; strong fast-food portfolio with KFC/Taco Bell.",
      "drivers": [
        "Q3 revenue beat 2.8%",
        "P/E 13.5 attractive",
        "+5.3% 1M gain",
        "Post-earnings momentum"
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
      "ticker": "KO",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Outstanding YTD performance of +39.56% with a strong analyst buy rating (1.77) and a reasonable P/E of 27.91, underpinned by unmatched brand strength.",
      "drivers": [
        "+39.56% YTD",
        "Analyst buy (1.77)",
        "P/E 27.91",
        "Brand strength"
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
      "rank": 18,
      "ticker": "V",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "YTD +23.72%, 1M +1.78%, P/E 34.94, strong_buy consensus.",
      "drivers": [
        "+23.72% YTD",
        "strong_buy consensus",
        "P/E 34.94",
        "market leader"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "financials",
      "from_group_name": "Financials",
      "group_rank": 4
    },
    {
      "rank": 19,
      "ticker": "CVS",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "Strong buy consensus (an_score 1.46) with a low P/E of 9.59 and 3.24% dividend yield; +6.56% YTD offers value.",
      "drivers": [
        "Strong buy consensus",
        "Low P/E",
        "High dividend",
        "Value"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 8
    },
    {
      "rank": 20,
      "ticker": "KIM",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "YTD +28.99%, P/E 23.36, dividend 4.48%, analyst buy (2.42) \u2013 strong YTD performance and resilient retail portfolio.",
      "drivers": [
        "YTD +29%",
        "P/E 23.4",
        "dividend 4.48%",
        "analyst buy"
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
      "rank": 21,
      "ticker": "FRT",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "YTD +14.08%, P/E 22.05, dividend 4.21%, analyst buy (1.89), short interest 0.03% \u2013 high-quality retail REIT with minimal bearish sentiment.",
      "drivers": [
        "YTD +14.1%",
        "P/E 22.1",
        "short 0.03%",
        "analyst buy 1.89"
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
      "rank": 22,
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
      "rank": 23,
      "ticker": "OKE",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "YTD +31.60%, PE 14.33, high div 4.64%, and 1M +5.47% strong momentum.",
      "drivers": [
        "YTD +31.60%",
        "PE 14.33",
        "div 4.64%",
        "1M +5.47%"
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
      "rank": 24,
      "ticker": "WMB",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "YTD +21.02%, strong_buy consensus (score 1.4), 1M +5.51% momentum, and div 2.95%.",
      "drivers": [
        "strong_buy consensus",
        "1M +5.51%",
        "YTD +21.02%",
        "div 2.95%"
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
      "rank": 25,
      "ticker": "CME",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "YTD +21.33%, 1M +3.67%, P/E 26.26, low beta 0.168.",
      "drivers": [
        "+21.33% YTD",
        "+3.67% 1M",
        "P/E 26.26",
        "low beta 0.168"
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
      "rank": 26,
      "ticker": "ECL",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "YTD +15.20%, strong_buy, P/E 40.82, low beta 0.84, stable chemicals demand.",
      "drivers": [
        "YTD +15.20%",
        "strong_buy",
        "P/E 40.82",
        "beta 0.84"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "materials",
      "from_group_name": "Materials",
      "group_rank": 8
    },
    {
      "rank": 27,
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
      "rank": 28,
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
      "rank": 29,
      "ticker": "DUK",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "+13.98% YTD, P/E 18.93, dividend 3.36%, analyst buy (2.13). Low beta 0.30, large cap electric utility with data centre exposure.",
      "drivers": [
        "Low beta 0.30",
        "Buy rating",
        "Dividend 3.36%",
        "Data centre demand"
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
      "rank": 30,
      "ticker": "MCK",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Steady +32.37% YTD with low beta 0.257, P/E 28.18, and buy consensus (an_score 1.56); consistent performer.",
      "drivers": [
        "Strong YTD",
        "Low beta",
        "Buy consensus",
        "Steady growth"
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
      "rank": 31,
      "ticker": "MLM",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "YTD -12.30% but 1m +2.94%, buy, P/E 40.51, infrastructure spending tailwind.",
      "drivers": [
        "1m +2.94%",
        "buy consensus",
        "P/E 40.51",
        "infrastructure tailwind"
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
      "rank": 32,
      "ticker": "DOC",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "YTD +30.11%, P/E 35.85, dividend 6.19%, analyst buy (2.32) \u2013 healthcare REIT with strong YTD gains and attractive yield.",
      "drivers": [
        "YTD +30.1%",
        "dividend 6.19%",
        "analyst buy",
        "healthcare demand"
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
      "rank": 33,
      "ticker": "LH",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Impressive +52.11% YTD and +2.14% 1M with P/E 30.99 and buy consensus (an_score 1.56); strong earnings momentum.",
      "drivers": [
        "Strong YTD return",
        "Positive 1M",
        "Buy consensus",
        "Reasonable P/E"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 10
    },
    {
      "rank": 34,
      "ticker": "OKTA",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Okta shows +126.99% YTD and +10.05% 1M, with a buy rating (1.67) and low beta of 0.702, though P/E is elevated at 106.67.",
      "drivers": [
        "+126.99% YTD",
        "+10.05% 1M",
        "low beta 0.702",
        "buy analyst"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.507,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 4
    },
    {
      "rank": 35,
      "ticker": "CMG",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Strong 1M gain (+9.69%), YTD +6.5%, and low beta of 0.92; premium P/E of 37.2 reflects brand strength and pricing power in fast-casual dining.",
      "drivers": [
        "+9.69% 1M momentum",
        "YTD +6.5%",
        "Low beta 0.92",
        "Pricing power"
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
      "rank": 36,
      "ticker": "EIX",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "P/E 6.66, dividend 5.61%, raised dividend 6% for 23rd consecutive year. CEO transition but strong outlook. [newsfilter.io](https://newsfilter.io/sectors/utilities)",
      "drivers": [
        "Very low P/E 6.66",
        "High dividend 5.61%",
        "Dividend increase 6%",
        "Value play"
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
      "rank": 37,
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
      "rank": 38,
      "ticker": "TSN",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Positive near-term momentum (+5.85% 1M, +1.09% 1D) and a solid YTD of +11.71%, with an analyst buy rating (2.5) and a safe 3.29% dividend yield.",
      "drivers": [
        "+5.85% 1M",
        "+11.71% YTD",
        "Analyst buy (2.5)",
        "Div yield 3.29%"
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
      "rank": 39,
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
      "rank": 40,
      "ticker": "CHTR",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Huge recent momentum with 1m +30.2% and 1w +15.6% driven by transformation overhaul and $2B cost cuts [uk.investing.com]; analyst hold but catalysts suggest turnaround.",
      "drivers": [
        "1m +30.2% momentum",
        "1w +15.6% momentum",
        "transformation overhaul",
        "$2B cost cuts"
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
      "rank": 41,
      "ticker": "AKAM",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Akamai has +23.71% YTD and +28.95% 1M, with a buy rating (2.0) and low beta of 0.65, though short interest is high at 21.23%.",
      "drivers": [
        "+28.95% 1M",
        "+23.71% YTD",
        "low beta 0.65",
        "buy analyst"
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
      "rank": 42,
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
      "rank": 43,
      "ticker": "DRI",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Strong YTD (+30.7%) and 1Y (+34%) returns, low beta of 0.59, P/E 22.6 reasonable, and 2.78% dividend yield; resilient restaurant demand.",
      "drivers": [
        "+30.7% YTD return",
        "Low beta 0.59",
        "P/E 22.6 reasonable",
        "2.78% dividend yield"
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
      "rank": 44,
      "ticker": "KMI",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "YTD +20.91%, div 3.72%, 1M +2.69% momentum, and announced 2027 dividend increase [seekingalpha.com](https://seekingalpha.com/market-news/energy).",
      "drivers": [
        "YTD +20.91%",
        "div 3.72%",
        "1M +2.69%",
        "dividend increase"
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
      "rank": 45,
      "ticker": "ED",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "+23.45% YTD, P/E 19.06, dividend 2.99%, low beta 0.22. Strong YTD performance with defensive characteristics.",
      "drivers": [
        "Strong YTD +23.45%",
        "Low beta 0.22",
        "Defensive utility",
        "Dividend 2.99%"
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
      "rank": 46,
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
      "rank": 47,
      "ticker": "GNRC",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "Generac has strong YTD performance of +49.05% and +11.82% 1M, though a -13.42% 1W pullback offers a potential entry; P/E 40.09 is high but analyst consensus is buy (score 1.64) and the stock benefits from backup power demand.",
      "drivers": [
        "YTD +49.05%",
        "+11.82% 1M momentum",
        "Buy analyst consensus",
        "Backup power demand"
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
      "rank": 48,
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
  ]
};
