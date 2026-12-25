window.SIGNALS_DATA = {
  "updated": "2026-12-25 08:03",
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
      "ticker": "AMZN",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "+18.80% YTD, +8.69% 1M, P/E 22.17, strong_buy consensus (an_score 1.32).",
      "drivers": [
        "Strong YTD and 1M momentum",
        "Strong buy analyst consensus",
        "Reasonable P/E 22.17",
        "Large-cap stability"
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
      "ticker": "AMT",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "AMT shows strong momentum (+19.93% YTD, +11.74% 1M) with a strong_buy consensus (an_score 1.5), supported by a $2B buyback top-up and 16% data center revenue growth.",
      "drivers": [
        "+19.93% YTD",
        "strong_buy consensus",
        "$2B buyback top-up",
        "16% data center revenue growth"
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
      "rank": 3,
      "ticker": "APP",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "AppLovin surged +32.68% in the past month and +12.35% in the past week, with a strong_buy consensus (an_score 1.5) and a pending Criteo acquisition that could boost its consumer advertising business.",
      "drivers": [
        "+32.68% 1M momentum",
        "strong_buy consensus",
        "Criteo acquisition catalyst",
        "low short interest 4.27%"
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
      "ticker": "PANW",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Palo Alto Networks is up +168% YTD and +41.92% in the last month, with a raised sales forecast and a $4.5B AI acquisition driving momentum. Analyst consensus is buy with a median PT of $425, and the stock closed at a record $493.26 on Dec 21.",
      "drivers": [
        "+168% YTD",
        "+41.92% 1M",
        "raised sales forecast",
        "AI acquisition"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": "buy",
      "momentum_score": 0.687,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 1
    },
    {
      "rank": 5,
      "ticker": "TRGP",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "TRGP has a strong_buy consensus (an_score 1.26), +74.79% YTD, +11.78% 1M momentum, and a P/E of 28.01, supported by robust midstream demand.",
      "drivers": [
        "strong_buy consensus",
        "+74.79% YTD",
        "+11.78% 1M",
        "P/E 28.01"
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
      "ticker": "VST",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "VST has a strong_buy consensus (an_score 1.36), +23.4% in 1M, and a new 20-year Amazon PPA for Beaver Valley nuclear output, with 98% of 2027 generation hedged and 2027 EBITDA guidance of $7.7-8.5B.",
      "drivers": [
        "strong_buy consensus (1.36)",
        "+23.4% 1M momentum",
        "20-year Amazon nuclear PPA",
        "98% of 2027 generation hedged"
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
      "ticker": "GM",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "+13.72% YTD, +11.60% 1M, P/E 19.67, buy consensus (an_score 1.52). Auto sector recovery tailwind.",
      "drivers": [
        "Strong 1M and 1W momentum",
        "Attractive P/E 19.67",
        "Auto sector recovery catalyst",
        "Low short interest 2.25%"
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
      "rank": 8,
      "ticker": "MO",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Bidder for Imperial Brands with strong strategic rationale; +40.8% YTD, P/E 16.0, 5.73% dividend yield, low short interest 2.26%.",
      "drivers": [
        "Acquisition catalyst",
        "+40.8% YTD momentum",
        "P/E 16.0 attractive",
        "Dividend 5.73%"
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
      "rank": 9,
      "ticker": "META",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Meta Platforms gained +25.03% in the past month and +4.70% in the past week, with a strong_buy consensus (an_score 1.4) and a reasonable P/E of 25.14, driven by strong advertising demand.",
      "drivers": [
        "+25.03% 1M momentum",
        "strong_buy consensus",
        "low P/E 25.14",
        "advertising growth"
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
      "rank": 10,
      "ticker": "DAL",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Strong_buy consensus (1.32), P/E 16.49 cheap, YTD +22.70%, benefiting from airline demand recovery.",
      "drivers": [
        "Strong_buy consensus",
        "P/E 16.49",
        "YTD +22.70%",
        "Airline travel demand"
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
      "rank": 11,
      "ticker": "ANET",
      "signal": "strong_buy",
      "confidence": 0.82,
      "rationale": "Arista Networks has surged +79% YTD and +39.14% in the last month, with a strong_buy analyst consensus (score 1.3) and low short interest of 1.34%. The stock benefits from AI-driven data center demand.",
      "drivers": [
        "+79% YTD",
        "+39.14% 1M",
        "strong_buy consensus",
        "low short interest"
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
      "rank": 12,
      "ticker": "EQIX",
      "signal": "strong_buy",
      "confidence": 0.82,
      "rationale": "EQIX has outstanding momentum (+42.89% YTD, +9.18% 1M) and a strong_buy consensus (an_score 1.45), driven by AI and cloud demand for data centers.",
      "drivers": [
        "+42.89% YTD",
        "strong_buy consensus",
        "AI/cloud tailwinds",
        "low short interest 2.28%"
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
      "rank": 13,
      "ticker": "WMB",
      "signal": "strong_buy",
      "confidence": 0.82,
      "rationale": "WMB has a strong_buy consensus (an_score 1.40), +28.14% YTD, +14.19% 1M, and a P/E of 29.45, boosted by a 2.5 GW Texas power project deal.",
      "drivers": [
        "strong_buy consensus",
        "+14.19% 1M",
        "2.5 GW Texas power project",
        "P/E 29.45"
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
      "rank": 14,
      "ticker": "NUE",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Nucor shows exceptional momentum with +70.46% YTD and +11.19% in the last month, supported by a strong_buy analyst consensus and a reasonable P/E of 17.75.",
      "drivers": [
        "YTD +70.46%",
        "1M +11.19%",
        "P/E 17.75",
        "strong_buy consensus"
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
      "rank": 15,
      "ticker": "CHTR",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Charter Communications rallied +35.77% in the past month and +6.54% in the past week, with BofA raising its price target to $220 on improving Cox broadband trends, despite a high short interest of 40.76%.",
      "drivers": [
        "+35.77% 1M momentum",
        "BofA target raise to $220",
        "Cox broadband improvement",
        "low P/E 16.32"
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
      "rank": 16,
      "ticker": "IBKR",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Buy consensus (an_score 1.71), +29.5% YTD, +26% 1-year, +11.1% 1-month momentum, strong fee income growth and AI trading platform launch.",
      "drivers": [
        "strong YTD and 1-year returns",
        "buy analyst consensus",
        "high 1-month momentum",
        "AI trading catalyst"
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
      "rank": 17,
      "ticker": "NEM",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Newmont offers attractive gold exposure with a low P/E of 12.61, +9.84% YTD, and a buy analyst consensus.",
      "drivers": [
        "P/E 12.61",
        "YTD +9.84%",
        "1M +9.31%",
        "buy consensus"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "materials",
      "from_group_name": "Materials",
      "group_rank": 3
    },
    {
      "rank": 18,
      "ticker": "CASY",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Strong momentum with +42.3% YTD and +14.1% 1M, P/E 37.0 reflects premium but growth justifies; analyst buy consensus.",
      "drivers": [
        "+42.3% YTD momentum",
        "+14.1% 1-month gain",
        "Analyst buy consensus",
        "Strong retail execution"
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
      "rank": 19,
      "ticker": "FCX",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Freeport-McMoRan is a copper play with improving momentum (+7.23% 1M), a buy rating, and a P/E of 21.5, benefiting from electrification demand.",
      "drivers": [
        "1M +7.23%",
        "P/E 21.5",
        "buy consensus",
        "copper demand"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "materials",
      "from_group_name": "Materials",
      "group_rank": 4
    },
    {
      "rank": 20,
      "ticker": "IQV",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "IQVIA has a strong_buy consensus (score 1.43), +22.74% YTD, +9.79% 1M, and a reasonable P/E of 33.66, benefiting from CRO demand and clinical trial activity.",
      "drivers": [
        "strong_buy consensus",
        "+22.74% YTD",
        "+9.79% 1M",
        "P/E 33.66"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 4
    },
    {
      "rank": 21,
      "ticker": "TKO",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "TKO Group Holdings gained +20.29% in the past month and +7.84% in the past week, with a strong_buy consensus (an_score 1.5) and a beta of 0.619, driven by live events and media rights.",
      "drivers": [
        "+20.29% 1M momentum",
        "strong_buy consensus",
        "low beta 0.619",
        "live events growth"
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
      "rank": 22,
      "ticker": "UAL",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Strong_buy consensus (1.32), P/E 9.92 very cheap, offering upside as travel normalizes.",
      "drivers": [
        "Strong_buy consensus",
        "P/E 9.92",
        "Low valuation",
        "Airline recovery"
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
      "rank": 23,
      "ticker": "FTNT",
      "signal": "buy",
      "confidence": 0.78,
      "rationale": "Fortinet is up +149% YTD and +52.56% in the last month, with TD Cowen raising its PT to $225 on Dec 21. The stock is on pace for its best year ever, supported by AI-driven cybersecurity spending, though the P/E of 66 is elevated.",
      "drivers": [
        "+149% YTD",
        "+52.56% 1M",
        "PT raised to $225",
        "AI cybersecurity tailwind"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.617,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 3
    },
    {
      "rank": 24,
      "ticker": "ILMN",
      "signal": "buy",
      "confidence": 0.78,
      "rationale": "Illumina's +77.46% YTD and +13.80% 1M reflect strong momentum from oncology partnerships and Diatech expansion, though a P/E of 40.06 and high short interest of 7.92% warrant caution.",
      "drivers": [
        "+77.46% YTD",
        "+13.80% 1M",
        "P/E 40.06",
        "short interest 7.92%"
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
      "rank": 25,
      "ticker": "IRM",
      "signal": "buy",
      "confidence": 0.78,
      "rationale": "IRM leads the sector with +43.91% YTD and +10.05% 1M momentum, supported by a buy consensus (an_score 1.71) and data management growth.",
      "drivers": [
        "+43.91% YTD",
        "+10.05% 1M",
        "buy consensus",
        "data management demand"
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
      "rank": 26,
      "ticker": "VLO",
      "signal": "buy",
      "confidence": 0.78,
      "rationale": "VLO has a buy consensus (an_score 2.36), +128.69% YTD, +12.58% 1M, P/E 8.31, and was upgraded to outperform by Mizuho on Dec 21.",
      "drivers": [
        "+128.69% YTD",
        "+12.58% 1M",
        "P/E 8.31",
        "Mizuho upgrade"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.514,
      "from_group": "energy",
      "from_group_name": "Energy",
      "group_rank": 3
    },
    {
      "rank": 27,
      "ticker": "CSCO",
      "signal": "buy",
      "confidence": 0.76,
      "rationale": "Cisco is up +74% YTD and +41.75% in the last month, with a reasonable P/E of 35.43 and a 1.26% dividend yield. The stock benefits from networking demand tied to AI and cloud infrastructure.",
      "drivers": [
        "+74% YTD",
        "+41.75% 1M",
        "P/E 35.43",
        "dividend yield 1.26%"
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
      "rank": 28,
      "ticker": "OKE",
      "signal": "buy",
      "confidence": 0.76,
      "rationale": "OKE has a buy consensus (an_score 2.35), +35.53% YTD, +11.92% 1M, P/E 14.49, and raised 2026 guidance after strong Q3 results.",
      "drivers": [
        "+11.92% 1M",
        "P/E 14.49",
        "raised 2026 guidance",
        "strong Q3 results"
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
      "rank": 29,
      "ticker": "WELL",
      "signal": "buy",
      "confidence": 0.76,
      "rationale": "WELL has strong momentum (+45.80% YTD, +8.84% 1M) and a buy consensus (an_score 1.55), benefiting from aging demographics and healthcare real estate demand.",
      "drivers": [
        "+45.80% YTD",
        "buy consensus",
        "healthcare REIT tailwinds",
        "low short interest 2.46%"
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
      "rank": 30,
      "ticker": "HWM",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "Strong_buy consensus (1.27), YTD +22.13% and 1M +18.50% momentum, benefiting from aerospace aftermarket strength.",
      "drivers": [
        "Strong_buy analyst consensus",
        "1M +18.50%",
        "YTD +22.13%",
        "Aerospace & Defense exposure"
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
      "rank": 31,
      "ticker": "NRG",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "NRG has a strong_buy consensus (an_score 1.47), +20.4% in 1M, and a low P/E of 19.1, benefiting from AI-driven power demand and a recent 8-K filing on Dec 23.",
      "drivers": [
        "strong_buy consensus (1.47)",
        "+20.4% 1M momentum",
        "P/E 19.1 attractive",
        "AI power demand catalyst"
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
      "rank": 32,
      "ticker": "DASH",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "+10.75% 1M, +4.35% 1W, strong_buy consensus (an_score 1.48). Food delivery demand resilient.",
      "drivers": [
        "Strong short-term momentum",
        "Strong buy analyst consensus",
        "Food delivery demand",
        "High growth potential"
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
      "rank": 33,
      "ticker": "RDDT",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Reddit surged +27.60% in the past month and +14.66% in the past week, with a buy consensus (an_score 2.18) and a P/E of 23.52, benefiting from strong user growth and advertising revenue.",
      "drivers": [
        "+27.60% 1M momentum",
        "buy consensus",
        "P/E 23.52",
        "user growth"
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
      "rank": 34,
      "ticker": "BIIB",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Biogen's +72.98% YTD and +13.12% 1M are driven by Alzheimer's drug momentum, but a high P/E of 131.79 and short interest of 3.88% suggest elevated expectations.",
      "drivers": [
        "+72.98% YTD",
        "+13.12% 1M",
        "P/E 131.79",
        "short interest 3.88%"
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
      "rank": 35,
      "ticker": "FOXA",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Fox Corporation (Class A) rose +13.66% in the past month and +8.25% in the past week, with a buy consensus (an_score 1.68) and a P/E of 15.71, supported by strong broadcasting results.",
      "drivers": [
        "+13.66% 1M momentum",
        "buy consensus",
        "P/E 15.71",
        "broadcasting strength"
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
      "rank": 36,
      "ticker": "ECHO",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "EchoStar surged +20.20% in the past month and +2.99% in the past week, with a strong_buy consensus (an_score 1.4) and a very low P/E of 3.73, despite high short interest of 21.78%.",
      "drivers": [
        "+20.20% 1M momentum",
        "strong_buy consensus",
        "P/E 3.73",
        "low beta 1.109"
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
      "rank": 37,
      "ticker": "DLR",
      "signal": "strong_buy",
      "confidence": 0.74,
      "rationale": "DLR has a strong_buy consensus (an_score 1.38) with solid momentum (+16.08% YTD, +6.45% 1M), driven by data center demand from AI and cloud.",
      "drivers": [
        "strong_buy consensus",
        "+16.08% YTD",
        "data center demand",
        "low short interest"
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
      "rank": 38,
      "ticker": "FFIV",
      "signal": "buy",
      "confidence": 0.74,
      "rationale": "F5 is up +72% YTD and +42.05% in the last month, with a P/E of 35.0 and a beta of 1.086. The stock is riding the wave of increased cybersecurity and application delivery spending.",
      "drivers": [
        "+72% YTD",
        "+42.05% 1M",
        "P/E 35.0",
        "low beta 1.086"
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
      "rank": 39,
      "ticker": "KMI",
      "signal": "buy",
      "confidence": 0.72,
      "rationale": "KMI has a buy consensus (an_score 2.04), +28.57% YTD, +9.59% 1M, P/E 21.02, and a 3.49% dividend yield with strong midstream fundamentals.",
      "drivers": [
        "+9.59% 1M",
        "P/E 21.02",
        "3.49% dividend yield",
        "buy consensus"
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
      "rank": 40,
      "ticker": "CCI",
      "signal": "buy",
      "confidence": 0.72,
      "rationale": "CCI shows strong recent momentum (+12.50% 1M, +8.80% YTD) with a buy consensus (an_score 2.17), supported by tower leasing and potential SpaceX tenant growth.",
      "drivers": [
        "+12.50% 1M",
        "buy consensus",
        "tower leasing demand",
        "SpaceX catalyst"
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
      "ticker": "CEG",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "CEG has a buy consensus (an_score 1.77), +14.6% in 1M, +4.7% in 1W, and 20-year nuclear PPAs with Amazon and Google, though YTD is -20.1% and P/E is 22.6.",
      "drivers": [
        "buy consensus (1.77)",
        "+14.6% 1M momentum",
        "20-year nuclear PPAs with Amazon/Google",
        "P/E 22.6 reasonable"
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
      "rank": 42,
      "ticker": "NDAQ",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Buy consensus (an_score 1.78), +20.1% YTD, +18% 1-year, +8.5% 1-month, P/E 31.5, benefiting from market data and listing revenue growth.",
      "drivers": [
        "strong YTD return",
        "buy analyst consensus",
        "solid 1-month momentum",
        "exchange data revenue catalyst"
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
      "ticker": "PWR",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "Strong_buy consensus (1.44), YTD +58.36% and 1M +13.26%, supported by infrastructure and energy transition spending.",
      "drivers": [
        "Strong_buy consensus",
        "YTD +58.36%",
        "1M +13.26%",
        "Infrastructure & energy transition"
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
      "rank": 44,
      "ticker": "SKYD",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Skydance jumped +34.92% in the past month and +3.79% in the past week, with a hold consensus (an_score 3.08) but strong momentum and a 2.28% dividend yield.",
      "drivers": [
        "+34.92% 1M momentum",
        "low short interest 2.84%",
        "dividend yield 2.28%",
        "entertainment sector strength"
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
      "rank": 45,
      "ticker": "MNST",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Energy drink leader with +16.1% YTD, +5.6% 1M, P/E 40.5 premium but growth profile supports; analyst buy (score 1.89).",
      "drivers": [
        "+16.1% YTD",
        "+5.6% 1-month",
        "Analyst score 1.89",
        "Category growth"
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
      "rank": 46,
      "ticker": "PSX",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "PSX has a buy consensus (an_score 1.95), +101.04% YTD, +6.69% 1M, P/E 8.11, and short interest fell 25.3% indicating bullish sentiment.",
      "drivers": [
        "+101.04% YTD",
        "P/E 8.11",
        "short interest -25.3%",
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
      "rank": 47,
      "ticker": "SBAC",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "SBAC has strong 1M momentum (+11.59%) and a buy consensus (an_score 2.18), with potential growth from SpaceX and AI edge computing on towers.",
      "drivers": [
        "+11.59% 1M",
        "buy consensus",
        "SpaceX catalyst",
        "AI edge computing"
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
      "rank": 48,
      "ticker": "CRH",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "CRH offers value with a strong_buy rating, a P/E of 16.67, and a recent weekly gain of +3.80%, despite a negative YTD.",
      "drivers": [
        "strong_buy consensus",
        "P/E 16.67",
        "1W +3.80%",
        "value play"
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
      "rank": 49,
      "ticker": "SW",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "Smurfit Westrock has a strong_buy consensus, a high dividend yield of 4.62%, and a 1W gain of +4.23%.",
      "drivers": [
        "strong_buy consensus",
        "div yield 4.62%",
        "1W +4.23%",
        "P/E 45.55"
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
      "rank": 50,
      "ticker": "P",
      "signal": "buy",
      "confidence": 0.68,
      "rationale": "Everpure is up +110% YTD and +52.59% in the last month, with a buy analyst consensus. The stock has strong momentum, though the P/E of 154.6 is very high, indicating risk.",
      "drivers": [
        "+110% YTD",
        "+52.59% 1M",
        "buy consensus",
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
      "rank": 51,
      "ticker": "UDR",
      "signal": "buy",
      "confidence": 0.68,
      "rationale": "UDR has solid momentum (+10.71% YTD, +7.44% 1M) with a buy consensus (an_score 2.32) and a reasonable P/E of 18.26, benefiting from multifamily demand.",
      "drivers": [
        "+10.71% YTD",
        "buy consensus",
        "P/E 18.26",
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
      "rank": 52,
      "ticker": "TPL",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "TPL has +11.30% 1M momentum, P/E 33.0, and a 0.86% dividend yield, with a unique land-royalty model benefiting from Permian activity.",
      "drivers": [
        "+11.30% 1M",
        "P/E 33.0",
        "Permian exposure",
        "unique business model"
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
      "rank": 53,
      "ticker": "AKAM",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Akamai is up +34% YTD and +32.77% in the last month, with a buy analyst consensus and a low beta of 0.65. The stock benefits from cloud security and edge computing demand, though short interest is high at 21.23%.",
      "drivers": [
        "+34% YTD",
        "+32.77% 1M",
        "low beta 0.65",
        "buy consensus"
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
      "rank": 54,
      "ticker": "BG",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Agri-commodity play with +1.1% YTD, +4.5% 1M, P/E 15.3, 3.28% dividend yield, analyst buy (score 1.56).",
      "drivers": [
        "P/E 15.3 low",
        "+4.5% 1-month",
        "Dividend 3.28%",
        "Analyst score 1.56"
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
      "rank": 55,
      "ticker": "VTR",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "VTR has strong momentum (+22.57% YTD, +6.84% 1M) and a buy consensus (an_score 1.61), driven by healthcare real estate and aging population trends.",
      "drivers": [
        "+22.57% YTD",
        "buy consensus",
        "healthcare REIT tailwinds",
        "low short interest 2.97%"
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
      "rank": 56,
      "ticker": "CVNA",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "+22.27% 1M, +4.24% 1W, buy consensus (an_score 2.0). Used car market momentum.",
      "drivers": [
        "Exceptional 1M momentum",
        "Used car market recovery",
        "High short interest may squeeze",
        "Buy analyst consensus"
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
      "rank": 57,
      "ticker": "MRNA",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Moderna's extraordinary +750.66% YTD and +10.33% 1M reflect pandemic-related demand, but a hold consensus (score 3.0), no P/E, and high short interest of 9.01% signal extreme risk.",
      "drivers": [
        "+750.66% YTD",
        "+10.33% 1M",
        "hold consensus",
        "short interest 9.01%"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "strong_buy",
      "momentum_score": 1.0,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 9
    },
    {
      "rank": 58,
      "ticker": "MAA",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "MAA shows improving momentum (+6.65% 1M, +4.82% 1W) but a hold consensus (an_score 2.69) and -6.66% YTD; attractive for value-oriented investors.",
      "drivers": [
        "+6.65% 1M",
        "improving momentum",
        "multifamily demand",
        "value opportunity"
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
      "rank": 59,
      "ticker": "HOOD",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "Buy consensus (an_score 1.65), -32.2% YTD but +16.7% 1-month rebound, P/E 35.3, regulatory overhang on prediction markets but crypto and trading recovery potential.",
      "drivers": [
        "strong 1-month rebound",
        "buy analyst consensus",
        "crypto/trading recovery catalyst",
        "regulatory risk"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "financials",
      "from_group_name": "Financials",
      "group_rank": 9
    }
  ],
  "momentum_picks": [],
  "previous_picks": [
    {
      "rank": 1,
      "ticker": "MU",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "Micron has +180.50% YTD, a P/E of just 6.98, and a strong_buy consensus (an_score 1.46), offering exceptional value and momentum in semiconductors.",
      "drivers": [
        "+180.50% YTD",
        "P/E 6.98",
        "strong_buy consensus",
        "low short interest 2.16%"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": "buy",
      "momentum_score": 0.721,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 1
    },
    {
      "rank": 2,
      "ticker": "NUE",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "Nucor: +66.55% YTD, P/E 17.34, strong_buy consensus, 1M +12.44%.",
      "drivers": [
        "+66.55% YTD",
        "P/E 17.34",
        "strong_buy rating",
        "strong 1M momentum"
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
      "rank": 3,
      "ticker": "TRGP",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "TRGP has a strong_buy consensus (an_score 1.26), +72% YTD, +12% 1M, and is boosted by a $13.3B accretive Kinetik deal with mid-single-digit CFPS accretion and multiple analyst PT hikes (Truist to $361, Wells Fargo to $337).",
      "drivers": [
        "strong_buy consensus",
        "+72% YTD",
        "accretive Kinetik acquisition",
        "multiple PT upgrades"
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
      "ticker": "SNDK",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "SanDisk leads with +209.55% YTD, a P/E of 5.52, and a strong_buy rating (an_score 1.48), combining explosive growth with deep value.",
      "drivers": [
        "+209.55% YTD",
        "P/E 5.52",
        "strong_buy consensus",
        "low short interest 5.12%"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": "buy",
      "momentum_score": 0.837,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 2
    },
    {
      "rank": 5,
      "ticker": "APP",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Strong momentum (+42.5% 1M, +14.9% 1W) driven by a binding offer for Criteo and multiple analyst upgrades; consensus Strong Buy with an average price target of $507.45, and P/E of 33.4 is reasonable given 55.5% revenue growth.",
      "drivers": [
        "+42.5% 1-month momentum",
        "Criteo acquisition catalyst",
        "Strong Buy consensus",
        "55.5% revenue growth"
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
      "rank": 6,
      "ticker": "EQIX",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "EQIX shows exceptional momentum with +40.50% YTD and +8.96% in the past month, supported by a strong_buy analyst consensus (score 1.45). Data center demand remains a powerful secular tailwind, and the stock's 1.97% dividend yield adds income.",
      "drivers": [
        "+40.5% YTD",
        "+8.96% 1M",
        "strong_buy consensus",
        "data center demand"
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
      "ticker": "GM",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "GM surged 7.44% on its Nasdaq-100 debut, with Goldman Sachs forecasting a 20% jump in global auto profits for 2027 and HSBC upgrading to Buy with a $105 target; the stock has +13.43% YTD, P/E 19.16, and a $20B buyback.",
      "drivers": [
        "Nasdaq-100 inclusion",
        "Goldman Sachs bullish auto profit forecast",
        "HSBC upgrade to Buy",
        "China car ban bill support"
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
      "rank": 8,
      "ticker": "VLO",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "VLO surged +129% YTD, +12% 1W, with a P/E of 8.3 and strong earnings beat (13% above forecast). Barclays maintains Overweight with a $443 PT, and the stock is trending well above its 200-day average.",
      "drivers": [
        "+129% YTD",
        "P/E 8.3",
        "earnings beat",
        "Barclays Overweight"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.514,
      "from_group": "energy",
      "from_group_name": "Energy",
      "group_rank": 2
    },
    {
      "rank": 9,
      "ticker": "DELL",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "Dell has surged +179.95% YTD with a P/E of 14.52 and a buy rating (an_score 1.83), reflecting strong demand for AI infrastructure.",
      "drivers": [
        "+179.95% YTD",
        "P/E 14.52",
        "buy consensus",
        "low short interest 4.22%"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.719,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 3
    },
    {
      "rank": 10,
      "ticker": "NEM",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "Newmont: +7.64% YTD, P/E 12.36, Q3 beat estimates, lower cost guidance.",
      "drivers": [
        "P/E 12.36",
        "Q3 earnings beat",
        "cost guidance lowered",
        "gold price support"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "materials",
      "from_group_name": "Materials",
      "group_rank": 3
    },
    {
      "rank": 11,
      "ticker": "HPE",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "Hewlett Packard Enterprise is up +105.19% YTD, trades at a P/E of 15.81, and carries a buy rating (an_score 1.96), benefiting from enterprise AI adoption.",
      "drivers": [
        "+105.19% YTD",
        "P/E 15.81",
        "buy consensus",
        "low short interest 4.36%"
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
      "rank": 12,
      "ticker": "WDC",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "Western Digital gained +113.06% YTD, has a P/E of 12.89, and a buy rating (an_score 1.54), driven by storage demand in AI data centers.",
      "drivers": [
        "+113.06% YTD",
        "P/E 12.89",
        "buy consensus",
        "low short interest 3.24%"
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
      "rank": 13,
      "ticker": "V",
      "signal": "strong_buy",
      "confidence": 0.82,
      "rationale": "Strong buy consensus (an_score 1.48), +26.08% YTD, +9.17% 1M, P/E 35.61 \u2014 KBW raised target to $500 on Dec 3, 2026 [gurufocus.com], supported by 7 consecutive EPS beats.",
      "drivers": [
        "strong_buy consensus",
        "+26.08% YTD",
        "KBW $500 target",
        "7 EPS beats streak"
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
      "rank": 14,
      "ticker": "VST",
      "signal": "strong_buy",
      "confidence": 0.82,
      "rationale": "Best analyst score in sector (1.36 strong_buy) plus blistering momentum (+28.61% 1M, +14.53% 1W) and a reasonable P/E of 20.11; power-demand tailwinds from AI data centres.",
      "drivers": [
        "strong_buy an_score 1.36",
        "+28.61% 1M",
        "P/E 20.11",
        "data centre power demand"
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
      "rank": 15,
      "ticker": "AMT",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "AMT has rallied for eight straight sessions to $200.66, with YTD +17.79% and 1M +8.93%, and a strong_buy rating (score 1.5). The pending $525M DISH settlement and management's view that 2026 is the leasing trough provide catalysts.",
      "drivers": [
        "+17.79% YTD",
        "8-session win streak",
        "DISH settlement catalyst",
        "strong_buy consensus"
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
      "rank": 16,
      "ticker": "AMZN",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Amazon shows strong momentum with +16.81% YTD, +9.24% 1M, and a strong_buy analyst consensus (score 1.32), supported by a P/E of 22.06 and massive market cap of $2.95T.",
      "drivers": [
        "Strong YTD and 1M momentum",
        "Strong buy consensus",
        "Low P/E relative to growth",
        "Broadline retail leader"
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
      "rank": 17,
      "ticker": "DG",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Upgraded to Buy by Stifel and Citigroup with PTs of $170 and $165; +7.62% 1M, P/E 17.65, low short interest 2.8%.",
      "drivers": [
        "Double analyst upgrade to Buy",
        "+7.62% 1M momentum",
        "P/E 17.65 attractive",
        "Low short interest 2.8%"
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
      "rank": 18,
      "ticker": "META",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Strong momentum (+28.9% 1M, +9.6% 1W) with a strong_buy consensus and a reasonable P/E of 25.0; benefits from robust digital advertising spend and AI-driven engagement.",
      "drivers": [
        "+28.9% 1-month momentum",
        "Strong Buy consensus",
        "P/E 25.0",
        "Digital ad tailwinds"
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
      "rank": 19,
      "ticker": "IBKR",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Buy consensus (an_score 1.71), +29.74% YTD, +16.85% 1M, P/E 30.83 \u2014 strong net interest income growth (+19% YoY) and dividend hike of 71.4% [finance.yahoo.com].",
      "drivers": [
        "+29.74% YTD",
        "+16.85% 1M",
        "dividend +71.4%",
        "NII +19% YoY"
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
      "rank": 20,
      "ticker": "WMB",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "WMB has a strong_buy consensus (an_score 1.40), +26% YTD, +15% 1M momentum, and Barclays raised its PT to $86 with an Overweight rating, citing stable cash flows and growth.",
      "drivers": [
        "strong_buy consensus",
        "+15% 1M",
        "Barclays PT $86",
        "stable cash flows"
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
      "ticker": "STX",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Seagate Technology is up +122.84% YTD with a P/E of 30.88 and a buy rating (an_score 1.54), capitalizing on HDD demand for cloud and AI.",
      "drivers": [
        "+122.84% YTD",
        "P/E 30.88",
        "buy consensus",
        "low short interest 3.42%"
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
      "rank": 22,
      "ticker": "AXON",
      "signal": "buy",
      "confidence": 0.78,
      "rationale": "Axon Enterprise rebounded +53% in the past month and +13.7% in the past week, with a Buy consensus (score 1.73); the stock benefits from strong law-enforcement and defense demand for its TASER and cloud evidence platforms.",
      "drivers": [
        "+53% 1M rebound",
        "defense & public safety demand",
        "Buy analyst consensus",
        "strong weekly momentum"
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
      "rank": 23,
      "ticker": "CEG",
      "signal": "buy",
      "confidence": 0.78,
      "rationale": "Explosive 1-week rally of +19.10% and +18.25% 1M on strong_buy consensus, with analysts seeing 26.6% upside to $338; nuclear fleet positioned for data centre contracts.",
      "drivers": [
        "+19.10% 1W",
        "consensus price target $338, 26.6% upside",
        "P/E 22.49",
        "nuclear & data centre catalyst"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "utilities",
      "from_group_name": "Utilities",
      "group_rank": 3
    },
    {
      "rank": 24,
      "ticker": "NDAQ",
      "signal": "buy",
      "confidence": 0.76,
      "rationale": "Buy consensus (an_score 1.78), +17.09% YTD, +9.39% 1M, P/E 31.09 \u2014 Nasdaq's market services and anti-financial crime solutions drive recurring revenue.",
      "drivers": [
        "buy consensus",
        "+17.09% YTD",
        "+9.39% 1M",
        "recurring revenue growth"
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
      "rank": 25,
      "ticker": "F",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Ford rallied 10.11% in the last week on the China car ban bill and Morgan Stanley's upgrade citing Ford Energy upside and moderating commodity prices; P/E is negative but dividend yield is 5.17%.",
      "drivers": [
        "China car ban tailwind",
        "Morgan Stanley upgrade",
        "Strong 1W momentum",
        "High dividend yield"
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
      "rank": 26,
      "ticker": "IRM",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "IRM is up +40.97% YTD and +11.83% in the past month, with a buy rating (score 1.71). The company benefits from data center and records management growth, though the P/E of 73.99 is elevated.",
      "drivers": [
        "+40.97% YTD",
        "+11.83% 1M",
        "data center growth",
        "buy consensus"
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
      "rank": 27,
      "ticker": "DVN",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "DVN carries a strong_buy consensus (an_score 1.38), +20% YTD, P/E of 10, and a 3.2% dividend yield, offering value with momentum and analyst support.",
      "drivers": [
        "strong_buy consensus",
        "P/E 10",
        "3.2% dividend yield",
        "+20% YTD"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "energy",
      "from_group_name": "Energy",
      "group_rank": 4
    },
    {
      "rank": 28,
      "ticker": "TKO",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "Strong momentum (+26.4% 1M) with a strong_buy consensus; live events and media rights deals drive revenue, though P/E of 59.6 is elevated.",
      "drivers": [
        "+26.4% 1-month momentum",
        "Strong Buy consensus",
        "Live events catalyst",
        "Media rights growth"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "communication-services",
      "from_group_name": "Communication Services",
      "group_rank": 4
    },
    {
      "rank": 29,
      "ticker": "DOC",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "DOC is up +35.82% YTD with a 1M gain of +6.99%, a buy rating (score 2.41), and an attractive dividend yield of 6.12%. The P/E of 37.93 is reasonable relative to peers.",
      "drivers": [
        "+35.82% YTD",
        "+6.99% 1M",
        "6.12% dividend yield",
        "buy consensus"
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
      "rank": 30,
      "ticker": "ANET",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "Arista Networks has rallied +72.71% YTD, P/E 58.93, and a strong_buy consensus (an_score 1.30), riding the networking upgrade cycle for AI clusters.",
      "drivers": [
        "+72.71% YTD",
        "strong_buy consensus (1.30)",
        "low short interest 1.34%",
        "high 1M return +35.01%"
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
      "rank": 31,
      "ticker": "MRVL",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "Marvell Technology is up +106.16% YTD, P/E 101.59, with a strong_buy rating (an_score 1.40), benefiting from custom AI silicon and data center growth.",
      "drivers": [
        "+106.16% YTD",
        "strong_buy consensus (1.40)",
        "high 1M return +43.03%",
        "low short interest 4.79%"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 8
    },
    {
      "rank": 32,
      "ticker": "RDDT",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Sharp recovery (+33.9% 1M, +18.9% 1W) from a 51% 1-year decline; P/E of 23.3 is attractive for a high-growth platform, and user growth catalysts support a buy.",
      "drivers": [
        "+33.9% 1-month recovery",
        "P/E 23.3",
        "User growth catalyst",
        "Buy consensus"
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
      "rank": 33,
      "ticker": "CASY",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Exceptional YTD +37.60% and 1M +9.67%, analyst consensus Buy (score 1.74), but P/E 36.29 is elevated.",
      "drivers": [
        "+37.60% YTD return",
        "+9.67% 1M momentum",
        "Strong analyst score 1.74",
        "High P/E 36.29"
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
      "rank": 34,
      "ticker": "CCL",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Carnival has strong 1M momentum (+14.86%) and a P/E of 12.62, with a buy analyst consensus (score 1.60) and improving travel demand; YTD is +2.12%.",
      "drivers": [
        "Strong 1M momentum",
        "Low P/E",
        "Travel demand recovery",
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
      "rank": 35,
      "ticker": "WELL",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "WELL has strong YTD performance at +41.34% and a 1M gain of +7.62%, with a buy rating (score 1.55). The healthcare REIT benefits from aging demographics, though the P/E of 109.6 is stretched.",
      "drivers": [
        "+41.34% YTD",
        "+7.62% 1M",
        "buy consensus",
        "healthcare demographics"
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
      "rank": 36,
      "ticker": "DASH",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "DoorDash has a strong_buy consensus (score 1.48) and strong 1M momentum (+15.05%), though P/E is elevated at 72.87; YTD is -22.48% offering a potential turnaround.",
      "drivers": [
        "Strong buy consensus",
        "Strong 1M momentum",
        "Potential turnaround play",
        "Food delivery demand"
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
      "rank": 37,
      "ticker": "FCX",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Freeport-McMoRan: +10.46% 1M, P/E 21.62, copper demand catalyst.",
      "drivers": [
        "+10.46% 1M",
        "P/E 21.62",
        "copper exposure",
        "buy consensus"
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
      "rank": 38,
      "ticker": "PG",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Solid YTD +24.90%, 1M +2.70%, P/E 26.08, low beta 0.33, analyst consensus Buy with score 2.0.",
      "drivers": [
        "+24.90% YTD return",
        "+2.70% 1M momentum",
        "Low beta 0.33",
        "Analyst consensus Buy"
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
      "rank": 39,
      "ticker": "SLB",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "SLB has a strong_buy consensus (an_score 1.50), +23% YTD, +11% 1W, and a P/E of 21.7, reflecting solid fundamentals and recent momentum in oilfield services.",
      "drivers": [
        "strong_buy consensus",
        "+11% 1W",
        "+23% YTD",
        "P/E 21.7"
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
      "rank": 40,
      "ticker": "BE",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Bloom Energy surged +124% over the past year and +45.4% in the past month, driven by demand for clean energy and data-center power solutions; analyst consensus is Buy (score 2.14) but high beta (3.62) and P/E (124.7) add risk.",
      "drivers": [
        "+124% 1Y return",
        "clean energy catalyst",
        "data-center power demand",
        "Buy consensus"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.552,
      "from_group": "industrials",
      "from_group_name": "Industrials",
      "group_rank": 6
    },
    {
      "rank": 41,
      "ticker": "BIIB",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Biogen has impressive +68.98% YTD and +19.15% 1M returns, with a buy consensus (score 1.78) and Morgan Stanley raising its price target to $305.",
      "drivers": [
        "+68.98% YTD",
        "+19.15% 1M",
        "buy consensus",
        "price target raised to $305"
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
      "rank": 42,
      "ticker": "BKR",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "BKR has a strong_buy consensus (an_score 1.50), +7% YTD, +8% 1W, and a P/E of 16.4, with a 2% dividend yield, offering a balanced risk/reward in equipment & services.",
      "drivers": [
        "strong_buy consensus",
        "P/E 16.4",
        "+8% 1W",
        "2% dividend yield"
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
      "rank": 43,
      "ticker": "ECHO",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "Strong momentum (+21.2% 1M, +9.0% 1W) with a strong_buy consensus and a very low P/E of 3.6; potential catalyst from spectrum and satellite assets.",
      "drivers": [
        "+21.2% 1-month momentum",
        "Strong Buy consensus",
        "P/E 3.6",
        "Spectrum asset catalyst"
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
      "rank": 44,
      "ticker": "PLD",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "PLD shows solid momentum with +4.95% YTD and +6.87% 1M, a buy rating (score 1.71), and a P/E of 28.34 that is reasonable. Industrial/logistics demand remains stable, and the 3.32% yield provides income.",
      "drivers": [
        "+6.87% 1M",
        "P/E 28.34",
        "buy consensus",
        "industrial demand"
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
      "ticker": "ECL",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "Ecolab: +16.59% YTD, strong_buy, P/E 41.19, steady growth.",
      "drivers": [
        "+16.59% YTD",
        "strong_buy rating",
        "specialty chemicals"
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
      "rank": 46,
      "ticker": "PANW",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Palo Alto Networks soared +167.79% YTD (P/E 864.7) and maintains a buy rating (an_score 1.65); recent earnings beat and raised guidance [investing.com](https://www.investing.com/news/stock-market-news/palo-altos-raised-sales-forecast-powers-cybersecurity-stock-rally-5038632) reinforce its AI security leadership.",
      "drivers": [
        "+167.79% YTD",
        "buy consensus (1.65)",
        "earnings beat & raised guidance",
        "low short interest 2.9%"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.67,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 9
    },
    {
      "rank": 47,
      "ticker": "ILMN",
      "signal": "buy",
      "confidence": 0.68,
      "rationale": "Illumina has strong momentum with +81.32% YTD, +23.34% 1M, and +18.41% 1W, though high short interest of 7.92% and a buy consensus (score 2.5) suggest caution.",
      "drivers": [
        "+81.32% YTD",
        "+23.34% 1M",
        "+18.41% 1W",
        "buy consensus"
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
      "rank": 48,
      "ticker": "CHTR",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Massive 1-month rebound (+35.9%) and low P/E of 15.6, with a BofA Buy rating and $220 price target; short interest of 40.8% could fuel further upside.",
      "drivers": [
        "+35.9% 1-month rebound",
        "P/E 15.6",
        "BofA Buy rating",
        "40.8% short interest"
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
      "rank": 49,
      "ticker": "CCI",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "CCI gained +7.00% YTD and +11.05% in the past month, with a buy rating (score 2.17) and a 4.82% yield. The DISH settlement opposition adds risk, but recent momentum and low beta of 0.909 support the case.",
      "drivers": [
        "+11.05% 1M",
        "4.82% dividend yield",
        "low beta 0.909",
        "buy consensus"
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
      "rank": 50,
      "ticker": "NCLH",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Norwegian Cruise Line has strong 1M momentum (+15.07%) and a low P/E of 10.17, with a buy analyst consensus (score 2.31); YTD is -17.56% but travel demand is recovering.",
      "drivers": [
        "Strong 1M momentum",
        "Low P/E",
        "Travel demand recovery",
        "Buy analyst consensus"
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
      "rank": 51,
      "ticker": "CRH",
      "signal": "strong_buy",
      "confidence": 0.65,
      "rationale": "CRH: P/E 16.26, strong_buy consensus, cheap after -29.73% YTD.",
      "drivers": [
        "P/E 16.26",
        "strong_buy rating",
        "contrarian value",
        "construction materials"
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
      "rank": 52,
      "ticker": "KMI",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "KMI has a buy consensus (an_score 2.04), +26% YTD, +10% 1M, and Barclays raised its PT to $37 with Overweight, supported by a 3.7% dividend yield and strong midstream positioning.",
      "drivers": [
        "+26% YTD",
        "+10% 1M",
        "Barclays PT $37",
        "3.7% dividend yield"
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
      "rank": 53,
      "ticker": "SW",
      "signal": "strong_buy",
      "confidence": 0.65,
      "rationale": "Smurfit Westrock: strong_buy score 1.29, div 4.81%, P/E 44.34.",
      "drivers": [
        "top analyst rating",
        "4.81% dividend yield",
        "packaging sector"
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
      "rank": 54,
      "ticker": "PCG",
      "signal": "buy",
      "confidence": 0.63,
      "rationale": "Low P/E of 10.92, low beta of 0.147, and a buy consensus; 1M +6.97% indicates momentum shift from -7.37% YTD, with rate-case and wildfire mitigation catalysts.",
      "drivers": [
        "P/E 10.92",
        "beta 0.147",
        "buy an_score 2.06",
        "+6.97% 1M"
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
      "rank": 55,
      "ticker": "FOX",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Solid 1-month gain (+14.2%) and low P/E of 13.9; benefits from sports and news broadcasting, with a 4.9% 1D move indicating buying interest.",
      "drivers": [
        "+14.2% 1-month gain",
        "P/E 13.9",
        "Sports broadcasting catalyst",
        "4.9% 1D move"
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
      "rank": 56,
      "ticker": "CVNA",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Carvana has explosive 1M momentum (+26.89%) and a buy analyst consensus (score 1.96), though P/E is 38.95 and short interest is high at 13.38%; YTD is -4.01%.",
      "drivers": [
        "Explosive 1M momentum",
        "Buy analyst consensus",
        "Used car market recovery",
        "High short interest potential squeeze"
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
      "rank": 57,
      "ticker": "DLTR",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "YTD +18.28%, 1M +5.47%, P/E 17.61, but analyst consensus Hold (score 2.53) and short interest 6.67%.",
      "drivers": [
        "+18.28% YTD return",
        "+5.47% 1M momentum",
        "P/E 17.61 reasonable",
        "Analyst consensus Hold"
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
      "rank": 58,
      "ticker": "OKE",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "OKE has a buy consensus (an_score 2.35), +32% YTD, +9% 1M, P/E of 14.1, and a 4.8% dividend yield. Barclays maintains Equal-Weight with a $98 PT, reflecting steady performance.",
      "drivers": [
        "+32% YTD",
        "P/E 14.1",
        "4.8% dividend yield",
        "Barclays PT $98"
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
      "rank": 59,
      "ticker": "SBAC",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "SBAC is nearly flat YTD (+0.02%) but has surged +8.72% in the past month, with a buy rating (score 2.18) and a low P/E of 20.43. The DISH settlement of $88M is a potential catalyst, and low valuation offers a margin of safety.",
      "drivers": [
        "+8.72% 1M",
        "P/E 20.43",
        "low valuation",
        "DISH settlement catalyst"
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
      "rank": 60,
      "ticker": "MRNA",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Moderna has exceptional +733.03% YTD and +25.98% 1M returns, but a hold consensus (score 3.0) and high short interest of 9.01% indicate caution; Morgan Stanley rates it Equal-Weight.",
      "drivers": [
        "+733.03% YTD",
        "+25.98% 1M",
        "hold consensus",
        "high short interest 9.01%"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "strong_buy",
      "momentum_score": 1.0,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 9
    },
    {
      "rank": 61,
      "ticker": "NRG",
      "signal": "strong_buy",
      "confidence": 0.6,
      "rationale": "Strong_buy consensus (1.47) and 1M +22.80% suggest a sharp turnaround from -31.29% YTD; P/E 18.85 and IPP positioning for rising power prices offer upside.",
      "drivers": [
        "strong_buy an_score 1.47",
        "+22.80% 1M",
        "P/E 18.85",
        "IPP power price exposure"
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
      "rank": 62,
      "ticker": "HOOD",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Buy consensus (an_score 1.65), -33.64% YTD but +20.72% 1M, P/E 34.55 \u2014 Goldman Sachs cut target to $97 but maintained Buy; net deposits robust at $9B (28% annualized) [investing.com].",
      "drivers": [
        "buy consensus",
        "+20.72% 1M",
        "net deposits $9B",
        "Goldman Buy rating"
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
      "rank": 63,
      "ticker": "CBRE",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "CBRE is down -15.15% YTD but has rebounded +7.66% in the past month, with a strong buy rating (score 1.54) and a P/E of 29.21. The real estate services sector may be bottoming, and the recent momentum is encouraging.",
      "drivers": [
        "+7.66% 1M",
        "strong buy consensus (1.54)",
        "YTD decline may reverse",
        "real estate services rebound"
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
      "rank": 64,
      "ticker": "TSLA",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "Tesla has strong 1M momentum (+13.22%) and a buy analyst consensus (score 2.32), but P/E is extremely high at 435.73; YTD is -12.94% and benefits from EV and autonomy growth.",
      "drivers": [
        "Strong 1M momentum",
        "Buy analyst consensus",
        "EV and autonomy growth",
        "China car ban tailwind"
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
      "rank": 65,
      "ticker": "SKYD",
      "signal": "buy",
      "confidence": 0.5,
      "rationale": "Sharp 1-month rally (+39.4%) from a depressed base; no P/E but a 2.4% dividend yield provides some support; hold consensus limits conviction.",
      "drivers": [
        "+39.4% 1-month rally",
        "2.4% dividend yield",
        "Content pipeline catalyst",
        "Hold consensus"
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
      "rank": 66,
      "ticker": "EL",
      "signal": "buy",
      "confidence": 0.5,
      "rationale": "1M +4.40%, analyst consensus Buy (score 2.23), but P/E 104.56 is extremely high and YTD only +0.19%.",
      "drivers": [
        "+4.40% 1M momentum",
        "Analyst consensus Buy",
        "Very high P/E 104.56",
        "Low YTD return +0.19%"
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
      "ticker": "CSGP",
      "signal": "buy",
      "confidence": 0.4,
      "rationale": "CSGP has plunged -50.73% YTD but shows a sharp reversal with +11.89% in the past month and +8.77% in the last trading day. No analyst rating is available, but the extreme oversold condition and recent volume suggest a potential turn.",
      "drivers": [
        "+11.89% 1M",
        "+8.77% 1D",
        "oversold bounce potential",
        "no analyst rating"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "real-estate",
      "from_group_name": "Real Estate",
      "group_rank": 10
    }
  ]
};
