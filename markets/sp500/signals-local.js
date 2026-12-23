window.SIGNALS_DATA = {
  "updated": "2026-12-23 08:03",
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
  ],
  "momentum_picks": [],
  "previous_picks": [
    {
      "rank": 1,
      "ticker": "EQIX",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "Equinix has +40% YTD, +42% 1-year return, and a strong_buy consensus with an analyst score of 1.45, driven by structural tailwinds in data center demand and AI.",
      "drivers": [
        "+40% YTD",
        "strong_buy consensus",
        "data center AI tailwinds",
        "low short interest 2.28%"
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
      "ticker": "CCL",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Record FY2026 revenue of $27.7B and record bookings for 2027/2028, with +15.21% 1M momentum and a P/E of 12.85, supported by a strong analyst consensus (an_score 1.60) and recent earnings beat.",
      "drivers": [
        "Record revenue $27.7B",
        "+15.21% 1M momentum",
        "P/E 12.85",
        "Strong analyst consensus"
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
      "rank": 3,
      "ticker": "META",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "META has strong momentum (+30.5% 1M, +11.2% 1W, +11.2% YTD), a reasonable P/E of 24.7, and a strong_buy consensus with an analyst score of 1.4. Recent analyst reiterations (Rosenblatt Buy) and robust advertising revenue trends support the positive outlook.",
      "drivers": [
        "+30.5% 1M momentum",
        "P/E 24.7",
        "strong_buy consensus (score 1.4)",
        "advertising revenue growth"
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
      "ticker": "NUE",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Nucor has surged +66% YTD and +12.3% in the past month, with a strong_buy consensus (an_score 1.47) and a reasonable P/E of 17.1, reflecting robust steel demand and pricing power.",
      "drivers": [
        "+66% YTD momentum",
        "strong_buy analyst consensus",
        "P/E 17.1",
        "1M +12.3%"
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
      "rationale": "YTD +72.64%, 1M +12.34%, analyst consensus strong_buy with score 1.26 (best in sector), P/E 27.3 reflects growth premium in midstream.",
      "drivers": [
        "strong_buy consensus",
        "YTD +72.64%",
        "1M +12.34% momentum",
        "midstream growth tailwinds"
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
      "rationale": "VST has strong analyst consensus (strong_buy, an_score 1.36), a +28.36% 1-month surge driven by AI power demand and nuclear deals with Amazon/Meta, and BofA raised its price target to $215 citing the Beaver Valley agreement.",
      "drivers": [
        "strong_buy consensus (an_score 1.36)",
        "+28.36% 1M momentum",
        "BofA PT raise to $215",
        "nuclear/AI demand catalysts"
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
      "ticker": "IRM",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "Iron Mountain surged +39.9% YTD and +43% over 1 year, with strong momentum (+10.98% 1M) and a buy consensus, benefiting from data center and records management growth.",
      "drivers": [
        "+39.9% YTD",
        "+10.98% 1M",
        "buy consensus",
        "data center growth"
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
      "rank": 8,
      "ticker": "AMT",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "American Tower has a strong_buy consensus (score 1.5), +17.63% YTD, and is benefiting from a $525M DISH settlement and data center growth via CoreSite, with Deutsche Bank naming it top pick.",
      "drivers": [
        "strong_buy consensus",
        "DISH settlement catalyst",
        "data center growth",
        "lowest leverage 4.9x"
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
      "rank": 9,
      "ticker": "PANW",
      "signal": "strong_buy",
      "confidence": 0.82,
      "rationale": "Palo Alto Networks up 167% YTD, with BofA and Wells Fargo raising targets to $560 and $540, citing AI-driven cybersecurity spending boom.",
      "drivers": [
        "analyst upgrades",
        "AI cybersecurity tailwind",
        "record high",
        "strong YTD return"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": "buy",
      "momentum_score": 0.667,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 2
    },
    {
      "rank": 10,
      "ticker": "V",
      "signal": "strong_buy",
      "confidence": 0.82,
      "rationale": "Strong buy consensus (score 1.48), +25.92% YTD, +9.04% 1M, P/E 35.12, with recent dividend hike and $20.5B buyback signaling strong capital returns.",
      "drivers": [
        "strong_buy consensus",
        "25.92% YTD",
        "9.04% 1M momentum",
        "dividend hike and buybacks"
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
      "rank": 11,
      "ticker": "DG",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Dollar General was upgraded to Buy by Stifel with a $170 target (+21% upside), trades at a P/E of 17.46, and beat Q3 EPS estimates ($1.49 vs $1.42) with improving same-store sales trends.",
      "drivers": [
        "Stifel upgrade to Buy",
        "P/E 17.46",
        "EPS beat",
        "+7.27% 1M"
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
      "rank": 12,
      "ticker": "ECHO",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "ECHO has a very attractive P/E of 3.7, strong_buy consensus (score 1.4), and strong 1M momentum (+19.2%). The low valuation and analyst optimism provide a compelling risk/reward.",
      "drivers": [
        "P/E 3.7",
        "strong_buy consensus (score 1.4)",
        "+19.2% 1M momentum",
        "low valuation"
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
      "rank": 13,
      "ticker": "NEM",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Newmont trades at a P/E of 12.4, below its 5-year average of 16x, with a +12.7% 1M gain and a buy consensus; recent Q3 beat ($2.20 EPS vs $1.94 est) and strong free cash flow support the value case.",
      "drivers": [
        "P/E 12.4 below 5-yr avg",
        "Q3 EPS beat $0.26",
        "1M +12.7%",
        "buy consensus"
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
      "rank": 14,
      "ticker": "WMB",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "YTD +26.08%, 1M +15.31%, strong_buy consensus (score 1.4), catalyst from 2.5 GW Project Argo gas-fired power deal with 20-year contract [yahoo.com].",
      "drivers": [
        "Project Argo catalyst",
        "1M +15.31%",
        "strong_buy consensus",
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
      "ticker": "CSCO",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Cisco +71.72% YTD, CFO highlighted AI networking demand and $100B+ equipment replacement cycle, with $9B AI revenue outlook for FY2027.",
      "drivers": [
        "AI networking demand",
        "equipment replacement cycle",
        "strong YTD",
        "low beta 1.014"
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
      "rank": 16,
      "ticker": "WELL",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Welltower has +41.13% YTD and +40% 1-year return, with a buy consensus and strong momentum (+7.46% 1M), driven by aging demographics and healthcare real estate demand.",
      "drivers": [
        "+41.13% YTD",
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
      "rank": 17,
      "ticker": "DHR",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Strong_buy analyst consensus (score 1.42), low beta of 0.796, and reasonable P/E of 39.49; up 7.45% in the past month and 4.06% YTD with solid fundamentals.",
      "drivers": [
        "strong_buy score 1.42",
        "P/E 39.49",
        "+7.45% 1M",
        "beta 0.796"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 5
    },
    {
      "rank": 18,
      "ticker": "SBAC",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "SBA Communications has +9.29% 1M momentum and a buy consensus, with potential upside from SpaceX tower leasing talks and a reasonable P/E of 20.35.",
      "drivers": [
        "+9.29% 1M",
        "SpaceX catalyst",
        "buy consensus",
        "P/E 20.35"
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
      "rank": 19,
      "ticker": "IQV",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Strong_buy consensus (score 1.43) with 20.47% YTD return and 10.47% monthly momentum; P/E of 33.09 and beta of 1.167 indicate balanced growth and value.",
      "drivers": [
        "20.47% YTD",
        "+10.47% 1M",
        "strong_buy score 1.43",
        "P/E 33.09"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 6
    },
    {
      "rank": 20,
      "ticker": "TMO",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Strong_buy consensus (score 1.47) with 24.38% YTD gain, 7.35% monthly rise, and a stable P/E of 38.06; low beta of 0.841 provides defensive growth.",
      "drivers": [
        "24.38% YTD",
        "+7.35% 1M",
        "strong_buy score 1.47",
        "P/E 38.06"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 7
    },
    {
      "rank": 21,
      "ticker": "CVS",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Strong_buy consensus (score 1.46) with a P/E of only 9.19 and a 3.40% dividend yield; modest 3.06% YTD but recent weekly strength (+1.91%) offers value entry.",
      "drivers": [
        "strong_buy score 1.46",
        "P/E 9.19",
        "dividend yield 3.40%",
        "low beta 0.603"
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
      "rank": 22,
      "ticker": "BKR",
      "signal": "strong_buy",
      "confidence": 0.78,
      "rationale": "YTD +6.70%, 1W +9.67%, strong_buy consensus (score 1.5), P/E 16.52 reasonable for oil services, beta 1.095.",
      "drivers": [
        "strong_buy consensus",
        "1W +9.67%",
        "P/E 16.52",
        "oil services demand"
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
      "rank": 23,
      "ticker": "FTNT",
      "signal": "buy",
      "confidence": 0.78,
      "rationale": "Fortinet up 147% YTD with +57.78% 1M, benefiting from cybersecurity spending surge, though analyst consensus is hold (score 2.86).",
      "drivers": [
        "strong momentum",
        "cybersecurity demand",
        "record close",
        "high short interest 2.08%"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.589,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 3
    },
    {
      "rank": 24,
      "ticker": "GM",
      "signal": "buy",
      "confidence": 0.78,
      "rationale": "Strong +13.65% 1M and +10.35% 1W momentum, P/E 19.62, an_score 1.52 (buy), and positive sector sentiment from EU tariff relief hopes.",
      "drivers": [
        "+13.65% 1M momentum",
        "P/E 19.62",
        "Analyst score 1.52",
        "EU tariff relief hopes"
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
      "ticker": "IBKR",
      "signal": "buy",
      "confidence": 0.78,
      "rationale": "Buy consensus (score 1.71), +28.15% YTD, +15.42% 1M, P/E 31.21, benefiting from rising trading volumes and interest income in a high-rate environment.",
      "drivers": [
        "buy consensus",
        "28.15% YTD",
        "15.42% 1M momentum",
        "high-rate beneficiary"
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
      "rank": 26,
      "ticker": "DVN",
      "signal": "strong_buy",
      "confidence": 0.77,
      "rationale": "YTD +20.02%, P/E 9.85, dividend 3.21%, strong_buy consensus (score 1.38), attractive valuation with capital discipline.",
      "drivers": [
        "strong_buy consensus",
        "P/E 9.85",
        "dividend 3.21%",
        "YTD +20.02%"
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
      "rank": 27,
      "ticker": "BA",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "Strong_buy consensus, P/E 16.63, YTD -25.75% offers upside, +7.35% 1W.",
      "drivers": [
        "Strong_buy consensus",
        "Low P/E 16.63",
        "Defense recovery",
        "Recent 1W momentum"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "industrials",
      "from_group_name": "Industrials",
      "group_rank": 2
    },
    {
      "rank": 28,
      "ticker": "APP",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "APP shows explosive 1M momentum (+42.3%) and a strong_buy consensus (score 1.5). Recent analyst upgrades (Needham raised target to $550) and strong advertising spend trends are key catalysts.",
      "drivers": [
        "+42.3% 1M momentum",
        "strong_buy consensus (score 1.5)",
        "analyst target raised to $550",
        "advertising spend tailwind"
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
      "rank": 29,
      "ticker": "CEG",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "CEG surged +17.74% in 1 month and +15.37% in 1 week on AI/nuclear demand, with a buy rating (an_score 1.77) and 20-year nuclear contracts with Amazon/Google.",
      "drivers": [
        "+17.74% 1M momentum",
        "buy consensus (an_score 1.77)",
        "nuclear/AI demand catalyst"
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
      "rank": 30,
      "ticker": "DASH",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "Strong_buy consensus (an_score 1.48), +14.66% 1M momentum, and a large addressable market in food delivery; P/E of 72.85 is elevated but justified by growth expectations.",
      "drivers": [
        "Strong_buy consensus",
        "+14.66% 1M momentum",
        "Large addressable market",
        "Analyst score 1.48"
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
      "rank": 31,
      "ticker": "AKAM",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Akamai +35.87% YTD, enterprise cloud expansion with AI workloads driving 34% cloud revenue growth, though high short interest 21.23% adds risk.",
      "drivers": [
        "enterprise cloud growth",
        "AI workload adoption",
        "strong 1M +39.28%",
        "high short interest"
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
      "ticker": "SLB",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "YTD +23.08%, 1W +10.55%, strong_buy consensus (score 1.5), P/E 21.48, global oil services leader benefiting from rig activity.",
      "drivers": [
        "strong_buy consensus",
        "1W +10.55%",
        "YTD +23.08%",
        "global oil services exposure"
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
      "rank": 33,
      "ticker": "CCI",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Crown Castle surged +11.26% in the past month and +7.2% YTD, with a buy consensus and direct exposure to SpaceX tower leasing talks, though debt is high at 6.5x.",
      "drivers": [
        "+11.26% 1M",
        "SpaceX catalyst",
        "buy consensus",
        "high debt 6.5x"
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
      "ticker": "DOC",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Healthpeak Properties has +35.59% YTD and +36% 1-year return, with strong momentum (+6.81% 1M) and a buy consensus, supported by healthcare real estate demand.",
      "drivers": [
        "+35.59% YTD",
        "buy consensus",
        "healthcare REIT",
        "low P/E 37.67"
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
      "rank": 35,
      "ticker": "F",
      "signal": "buy",
      "confidence": 0.72,
      "rationale": "Strong +12.32% 1M and +10.34% 1W momentum, 5.17% dividend yield, and a P/E that is not applicable (negative earnings) but supported by a buy rating (an_score 2.24).",
      "drivers": [
        "+12.32% 1M momentum",
        "5.17% dividend yield",
        "Buy rating",
        "Strong 1W momentum"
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
      "ticker": "PLTR",
      "signal": "buy",
      "confidence": 0.72,
      "rationale": "Palantir +15.40% YTD with +42.96% 1M, strong AI-driven government and commercial demand, though P/E 136 is elevated.",
      "drivers": [
        "AI demand",
        "strong 1M momentum",
        "government contracts",
        "high beta 1.637"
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
      "rank": 37,
      "ticker": "VLO",
      "signal": "buy",
      "confidence": 0.72,
      "rationale": "YTD +128.25%, 1W +11.50%, P/E 8.21, low valuation despite massive rally, refining margins remain strong.",
      "drivers": [
        "YTD +128.25%",
        "P/E 8.21",
        "1W +11.50%",
        "refining margin tailwinds"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.512,
      "from_group": "energy",
      "from_group_name": "Energy",
      "group_rank": 6
    },
    {
      "rank": 38,
      "ticker": "CASY",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Casey's has surged +39.51% YTD with a +11.20% 1M gain, a buy analyst consensus, and a low beta of 0.585, though its P/E of 35.79 is elevated.",
      "drivers": [
        "+39.51% YTD",
        "+11.20% 1M",
        "buy consensus",
        "low beta 0.585"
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
      "rank": 39,
      "ticker": "FCX",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Freeport-McMoRan has rallied +10.4% in the past month and +6.2% in the past week, with a buy consensus (an_score 1.78) and P/E of 21.7, supported by copper demand and supply constraints.",
      "drivers": [
        "1M +10.4%",
        "1W +6.2%",
        "buy consensus",
        "copper demand tailwind"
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
      "rank": 40,
      "ticker": "HWM",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "Strong_buy (score 1.27), +19.39% YTD, +16.77% 1M, P/E 48.05.",
      "drivers": [
        "Strong_buy consensus",
        "16.77% 1M",
        "Aerospace components",
        "19% YTD"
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
      "rank": 41,
      "ticker": "NRG",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "NRG has a strong_buy rating (an_score 1.47) and +21.92% 1-month rebound, though Texas exposure and high beta (1.194) add risk; 2027 EPS guide of $8.05-$10.05 supports value.",
      "drivers": [
        "strong_buy consensus (an_score 1.47)",
        "+21.92% 1M momentum",
        "attractive 2027 EPS guide"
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
      "rank": 42,
      "ticker": "TKO",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "TKO has strong 1M momentum (+26.0%), a strong_buy consensus (score 1.5), and YTD gains of +8.6%. Despite a high P/E, the live events and media rights catalysts support the positive view.",
      "drivers": [
        "+26.0% 1M momentum",
        "strong_buy consensus (score 1.5)",
        "live events & media rights",
        "+8.6% YTD"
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
      "rank": 43,
      "ticker": "FOXA",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "FOXA has strong 1M momentum (+16.3%), a buy consensus (score 1.77), and a reasonable P/E of 15.3. The broadcasting sector benefits from political advertising and sports rights, with recent positive analyst coverage.",
      "drivers": [
        "+16.3% 1M momentum",
        "P/E 15.3",
        "buy consensus (score 1.77)",
        "political & sports advertising"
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
      "rank": 44,
      "ticker": "CVNA",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Exceptional +26.69% 1M momentum, an_score 1.96 (buy), but high beta (3.607) and short interest (13.38%) add risk; P/E 37.87 reflects growth expectations.",
      "drivers": [
        "+26.69% 1M momentum",
        "Buy rating",
        "High short interest 13.38%",
        "P/E 37.87"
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
      "rank": 45,
      "ticker": "BIIB",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Up 69.32% YTD and 19.39% in the last month, with a buy analyst consensus (score 1.78); P/E of 127.63 is stretched but momentum is strong and beta is only 0.076.",
      "drivers": [
        "+69.32% YTD",
        "+19.39% 1M",
        "analyst buy (1.78)",
        "beta 0.076"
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
      "rank": 46,
      "ticker": "NDAQ",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Buy consensus (score 1.78), +18.24% YTD, +10.46% 1M, P/E 30.67, benefiting from increased market volatility and exchange volumes.",
      "drivers": [
        "buy consensus",
        "18.24% YTD",
        "10.46% 1M momentum",
        "exchange volume growth"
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
      "rank": 47,
      "ticker": "PLD",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Prologis has +6.95% 1M momentum and a buy consensus (score 1.71), with a P/E of 28.36 and strong fundamentals in industrial/logistics real estate.",
      "drivers": [
        "+6.95% 1M",
        "buy consensus",
        "industrial REIT",
        "low short interest 2.16%"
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
      "rank": 48,
      "ticker": "CBRE",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "CBRE Group has +7.19% 1M momentum and a strong buy consensus (score 1.54), with a P/E of 28.99 and recovery in real estate services.",
      "drivers": [
        "+7.19% 1M",
        "strong buy consensus",
        "real estate services",
        "low short interest 2.03%"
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
      "ticker": "ILMN",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Strong YTD return of 76.70% and 20.19% monthly gain; P/E of 40.93 is justified by growth, although beta of 1.465 indicates volatility; analyst consensus is buy (2.50).",
      "drivers": [
        "+76.70% YTD",
        "+20.19% 1M",
        "P/E 40.93",
        "beta 1.465"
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
      "ticker": "NCLH",
      "signal": "buy",
      "confidence": 0.68,
      "rationale": "Strong +14.67% 1M momentum, P/E 10.63, and a buy rating (an_score 2.31); cruise demand tailwinds from record industry bookings, though short interest is high at 18.05%.",
      "drivers": [
        "+14.67% 1M momentum",
        "P/E 10.63",
        "Buy rating",
        "Cruise demand tailwinds"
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
      "rank": 51,
      "ticker": "FFIV",
      "signal": "buy",
      "confidence": 0.68,
      "rationale": "F5 +73.76% YTD with +45.91% 1M, strong momentum from AI and cloud traffic growth, but analyst consensus is hold (score 2.77).",
      "drivers": [
        "AI traffic growth",
        "strong 1M momentum",
        "cloud demand",
        "low beta 1.086"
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
      "rank": 52,
      "ticker": "COP",
      "signal": "buy",
      "confidence": 0.68,
      "rationale": "YTD +49.14%, 1W +10.30%, P/E 13.95, strong production growth and capital discipline in E&P.",
      "drivers": [
        "YTD +49.14%",
        "1W +10.30%",
        "P/E 13.95",
        "E&P capital discipline"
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
      "rank": 53,
      "ticker": "DAL",
      "signal": "strong_buy",
      "confidence": 0.65,
      "rationale": "Strong_buy consensus, P/E 16.09, +19.78% YTD, dividend 1.07%.",
      "drivers": [
        "Strong_buy consensus",
        "Low P/E 16",
        "Travel recovery",
        "Dividend yield"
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
      "rank": 54,
      "ticker": "MOS",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Mosaic has surged +18.7% in the past month and +5.2% in the past week, with a buy consensus (an_score 2.5) and a 4.3% dividend yield; fertilizer demand and tight potash supply are catalysts.",
      "drivers": [
        "1M +18.7%",
        "1W +5.2%",
        "dividend yield 4.3%",
        "fertilizer demand"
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
      "rank": 55,
      "ticker": "PWR",
      "signal": "strong_buy",
      "confidence": 0.65,
      "rationale": "Strong_buy, +55.65% YTD, +17.42% 1M, infrastructure spending tailwind.",
      "drivers": [
        "Strong_buy consensus",
        "55.65% YTD",
        "Infrastructure",
        "17.42% 1M"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "industrials",
      "from_group_name": "Industrials",
      "group_rank": 6
    },
    {
      "rank": 56,
      "ticker": "RDDT",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "RDDT has strong 1M momentum (+32.4%) and 1W momentum (+17.6%), with a P/E of 23.2. Despite a -50.9% YTD decline, the recent rally and analyst upgrades (Truist target $174) suggest a turnaround.",
      "drivers": [
        "+32.4% 1M momentum",
        "+17.6% 1W momentum",
        "P/E 23.2",
        "analyst target $174"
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
      "rank": 57,
      "ticker": "PG",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Procter & Gamble has strong YTD performance (+25.13%), a buy consensus, a low beta of 0.334, and a 2.53% dividend yield, with positive 1M (+2.89%) and 1W (+1.41%) momentum.",
      "drivers": [
        "+25.13% YTD",
        "buy consensus",
        "low beta 0.334",
        "+2.89% 1M"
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
      "rank": 58,
      "ticker": "HOOD",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Buy consensus (score 1.65), -33.91% YTD but +20.23% 1M, P/E 34.59, with recent analyst price target cuts but strong net deposits and options volumes as catalysts.",
      "drivers": [
        "buy consensus",
        "20.23% 1M momentum",
        "strong net deposits",
        "options volume growth"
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
      "rank": 59,
      "ticker": "LITE",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Lumentum +70.27% YTD with +36.28% 1M, driven by optical components demand for AI data centers, though P/E is negative.",
      "drivers": [
        "optical components demand",
        "AI data centers",
        "strong 1M momentum",
        "high short interest 7.49%"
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
      "rank": 60,
      "ticker": "CVX",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "YTD +41.68%, 1W +8.84%, P/E 15.0, dividend 3.62%, integrated major with strong balance sheet and buybacks.",
      "drivers": [
        "YTD +41.68%",
        "dividend 3.62%",
        "P/E 15.0",
        "buyback program"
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
      "rank": 61,
      "ticker": "P",
      "signal": "buy",
      "confidence": 0.62,
      "rationale": "Everpure +101.92% YTD with +46.99% 1M, strong momentum from AI hardware demand, but P/E 150.74 is very high.",
      "drivers": [
        "AI hardware demand",
        "strong YTD return",
        "strong 1M momentum",
        "high beta 1.498"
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
      "rank": 62,
      "ticker": "CHTR",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "CHTR has strong 1M momentum (+36.0%) and a low P/E of 15.5. Recent analyst upgrades (Citigroup raised target to $212) and subscriber growth potential in broadband are positive catalysts.",
      "drivers": [
        "+36.0% 1M momentum",
        "P/E 15.5",
        "analyst target raised to $212",
        "broadband subscriber growth"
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
      "rank": 63,
      "ticker": "DLTR",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Dollar Tree has gained +19.27% YTD with a +6.34% 1M return, a P/E of 16.96, and a hold consensus; the discount retail environment remains supportive.",
      "drivers": [
        "+19.27% YTD",
        "+6.34% 1M",
        "P/E 16.96",
        "discount retail tailwind"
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
      "rank": 64,
      "ticker": "GE",
      "signal": "strong_buy",
      "confidence": 0.6,
      "rationale": "Strong_buy, +13.23% YTD, +12.18% 1M, P/E 39.91, aerospace leader.",
      "drivers": [
        "Strong_buy consensus",
        "Aerospace leader",
        "12.18% 1M",
        "Defense budget"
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
      "rank": 65,
      "ticker": "MLM",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Martin Marietta Materials has gained +9.8% in the past month, with a buy consensus (an_score 1.75) and a P/E of 41.1; infrastructure spending and aggregates pricing are key drivers.",
      "drivers": [
        "1M +9.8%",
        "buy consensus",
        "infrastructure spending",
        "aggregates pricing"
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
      "rank": 66,
      "ticker": "TSLA",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Strong +13.29% 1M and +6.99% 1W momentum, but P/E of 435.04 is extremely high; a California driverless testing permit application adds a catalyst, though regulatory risk remains.",
      "drivers": [
        "+13.29% 1M momentum",
        "Driverless testing catalyst",
        "High P/E 435.04",
        "Regulatory risk"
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
      "rank": 67,
      "ticker": "CSGP",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "CoStar Group has +8.29% 1M momentum and a buy consensus, despite a -52% YTD decline, with a high P/E of 77.05 but potential for turnaround in real estate data services.",
      "drivers": [
        "+8.29% 1M",
        "buy consensus",
        "data services",
        "high P/E 77.05"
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
      "rank": 68,
      "ticker": "SKYD",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "SKYD has strong 1M momentum (+39.4%) and 1W momentum (+11.4%), with a 2.37% dividend yield. Recent insider buying and analyst upgrades (Morgan Stanley Buy, $9 target) provide catalysts, though the P/E is negative.",
      "drivers": [
        "+39.4% 1M momentum",
        "insider buying",
        "analyst upgrade to Buy ($9 target)",
        "dividend yield 2.37%"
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
      "rank": 69,
      "ticker": "FOX",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "FOX has strong 1M momentum (+16.5%) and a low P/E of 13.6. The broadcasting sector benefits from political advertising and sports rights, with a positive YTD return of +1.8%.",
      "drivers": [
        "+16.5% 1M momentum",
        "P/E 13.6",
        "political & sports advertising",
        "+1.8% YTD"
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
      "rank": 70,
      "ticker": "EL",
      "signal": "buy",
      "confidence": 0.5,
      "rationale": "Est\u00e9e Lauder has a +4.10% 1M gain, a buy consensus, and a beta of 1.192, but a very high P/E of 104.33; the recent momentum and analyst support justify a cautious buy.",
      "drivers": [
        "+4.10% 1M",
        "buy consensus",
        "beta 1.192",
        "recovery potential"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-staples",
      "from_group_name": "Consumer Staples",
      "group_rank": 10
    }
  ]
};
