window.SIGNALS_DATA = {
  "updated": "2026-12-28 08:02",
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
      "rationale": "Equinix has delivered a stellar +42.89% YTD return with strong momentum (+9.18% 1M) and a strong_buy consensus (score 1.45), driven by surging data center demand from AI and cloud workloads.",
      "drivers": [
        "+42.89% YTD",
        "strong_buy consensus 1.45",
        "data center AI demand",
        "+9.18% 1M momentum"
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
      "ticker": "VST",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "Vistra surged +23.4% in 1M and +9.94% in 1W after Amazon signed a 20-year nuclear PPA; trades at 20.1x P/E with strong_buy consensus (score 1.36).",
      "drivers": [
        "Amazon nuclear deal",
        "strong_buy consensus",
        "1M +23.4%",
        "P/E 20.1"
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
      "rank": 3,
      "ticker": "CRH",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Strong buy consensus, deeply undervalued after -30% 1Y, P/E 16.7, recent weekly bounce +3.8%.",
      "drivers": [
        "Strong buy consensus",
        "-30% 1Y deep value",
        "P/E 16.7",
        "Weekly bounce +3.8%"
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
      "ticker": "CSCO",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "CSCO is up 76% YTD, P/E 35, and raised its hyperscaler AI revenue forecast to $9B, with firewall orders rising 30%+ for a third straight quarter, signalling strong demand [investing.com]. Low short interest (1.7%) and a buy consensus support further upside.",
      "drivers": [
        "+76% YTD momentum",
        "P/E 35 (reasonable)",
        "AI revenue forecast $9B",
        "Firewall orders +30%"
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
      "rank": 5,
      "ticker": "IQV",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Strong buy consensus with an_score 1.43, YTD +22.74%, 1M +9.79%, P/E 33.66, and low short interest of 2.42%.",
      "drivers": [
        "strong_buy analyst consensus",
        "YTD +22.74%",
        "1M +9.79% momentum",
        "P/E 33.66 reasonable"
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
      "rank": 6,
      "ticker": "META",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "META has strong momentum (+25% 1M, +12% YTD) with a P/E of 25.14 and a strong_buy consensus (an_score 1.4). KeyBanc lowered its target to $880 but maintained Overweight, citing AI cost headwinds offset by future monetization potential.",
      "drivers": [
        "+25% 1M momentum",
        "strong_buy consensus",
        "P/E 25.14",
        "AI monetization upside"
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
      "rank": 7,
      "ticker": "TRGP",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Targa Resources has the best analyst score (1.26) in the sector, with a strong_buy consensus, +74.79% YTD, and strong 1M (+11.78%) and 1W (+5.89%) momentum.",
      "drivers": [
        "an_score 1.26 (strong_buy)",
        "+74.79% YTD",
        "+11.78% 1M",
        "Permian NGL exposure"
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
      "ticker": "AMT",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "American Tower is on a 10-day winning streak (+19.93% YTD) with a strong_buy rating (score 1.5), benefiting from a $525M Dish settlement and CEO guidance that 2026 is the growth trough with AFFO accelerating in 2027.",
      "drivers": [
        "+19.93% YTD",
        "strong_buy consensus 1.5",
        "$525M Dish settlement catalyst",
        "2027 AFFO growth acceleration"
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
      "rank": 9,
      "ticker": "CASY",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Earnings beat and raised guidance fuel +42% YTD, +14% 1M, strong buy consensus.",
      "drivers": [
        "Earnings beat",
        "Raised guidance",
        "+42% YTD",
        "Strong buy consensus"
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
      "rank": 10,
      "ticker": "DLR",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Digital Realty shows a strong_buy consensus (score 1.38), +16.08% YTD, and minimal short interest (0.01%), with data center tailwinds from AI and cloud expansion supporting its growth.",
      "drivers": [
        "strong_buy consensus 1.38",
        "+16.08% YTD",
        "0.01% short interest",
        "data center AI demand"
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
      "rank": 11,
      "ticker": "XEL",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Xcel Energy has a strong_buy rating (score 1.43), low beta 0.34, P/E 18.7, and steady YTD +11.13%.",
      "drivers": [
        "strong_buy consensus",
        "beta 0.34",
        "P/E 18.7",
        "YTD +11.13%"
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
      "rank": 12,
      "ticker": "ANET",
      "signal": "strong_buy",
      "confidence": 0.82,
      "rationale": "ANET is up 79% YTD with a strong_buy consensus (score 1.30) and P/E 63. Named a post-quantum cryptography winner by William Blair, benefiting from data-center upgrades tied to AI buildouts [ava.fund].",
      "drivers": [
        "Strong_buy consensus (1.30)",
        "+79% YTD",
        "Post-quantum winner",
        "AI data-center catalyst"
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
      "rank": 13,
      "ticker": "AMZN",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Strong momentum with +8.69% in 1M and +5.70% in 1W, backed by a strong_buy consensus (score 1.32) and solid P/E of 22.17, making it a top pick in broadline retail.",
      "drivers": [
        "+8.69% 1M return",
        "strong_buy consensus",
        "P/E 22.17"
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
      "rank": 14,
      "ticker": "APP",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "APP surged +32.68% in 1M and +12.35% in 1W, backed by a strong_buy rating (an_score 1.5) and a cheap Criteo bid ($1.5B) adding 17K advertisers. Evercore raised target to $600.",
      "drivers": [
        "+32.68% 1M momentum",
        "strong_buy consensus",
        "Criteo acquisition catalyst",
        "P/E 34.05"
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
      "rank": 15,
      "ticker": "IBKR",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "IBKR gained +29.49% YTD and +11.13% in the last month, with a P/E of 31.15 and a buy analyst consensus (score 1.71).",
      "drivers": [
        "+29.49% YTD",
        "+11.13% 1M",
        "buy consensus",
        "strong fee income"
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
      "rank": 16,
      "ticker": "WMB",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Williams Companies has a strong_buy consensus (an_score 1.40), +28.14% YTD, +14.19% 1M momentum, and recent analyst price target upgrades to $92.",
      "drivers": [
        "an_score 1.40 (strong_buy)",
        "+14.19% 1M",
        "P/E 28.77",
        "analyst upgrades to $92"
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
      "rank": 17,
      "ticker": "MO",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Strong +41% YTD, high div 5.7%, P/E 16, catalyst from Imperial bid participation.",
      "drivers": [
        "+41% YTD",
        "Dividend yield 5.7%",
        "P/E 16",
        "Imperial bid catalyst"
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
      "rank": 18,
      "ticker": "WST",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Strong buy with an_score 1.29, YTD +39.82%, P/E 44.7, and low short interest of 3.68%.",
      "drivers": [
        "strong_buy analyst consensus",
        "YTD +39.82%",
        "P/E 44.7",
        "low short interest"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 3
    },
    {
      "rank": 19,
      "ticker": "CEG",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Constellation Energy rose +14.63% in 1M and +4.71% in 1W, with buy rating (score 1.77) and nuclear deals with Amazon/Google.",
      "drivers": [
        "nuclear PPA catalysts",
        "1M +14.63%",
        "buy consensus",
        "P/E 22.56"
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
      "rank": 20,
      "ticker": "WELL",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Welltower has surged +45.80% YTD with strong 1M momentum (+8.84%) and a buy consensus (score 1.59), driven by robust senior housing occupancy and rent growth in the healthcare REIT sector.",
      "drivers": [
        "+45.80% YTD",
        "buy consensus 1.59",
        "+8.84% 1M momentum",
        "senior housing demand"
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
      "ticker": "IRM",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Iron Mountain has rallied +43.91% YTD with +10.05% 1M momentum and a buy consensus (score 1.71), benefiting from data management and record storage demand tailwinds.",
      "drivers": [
        "+43.91% YTD",
        "buy consensus 1.71",
        "+10.05% 1M momentum",
        "data management demand"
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
      "ticker": "ADI",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "ADI has a strong_buy consensus (1.37), +34% YTD, P/E 35, and a 1.2% dividend yield. Its analog and mixed-signal chips are essential for AI infrastructure, with solid fundamentals and low beta of 1.3.",
      "drivers": [
        "Strong_buy consensus",
        "+34% YTD",
        "P/E 35",
        "AI infrastructure exposure"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 6
    },
    {
      "rank": 23,
      "ticker": "AEP",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "American Electric Power trades at P/E 20.71, YTD +13.28%, with buy rating (score 1.87) and low beta 0.45.",
      "drivers": [
        "YTD +13.28%",
        "buy consensus",
        "P/E 20.71",
        "low beta 0.45"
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
      "ticker": "ETR",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Entergy gained +18.28% YTD, P/E 24.42, buy rating (score 1.71), benefiting from regulated utility stability.",
      "drivers": [
        "YTD +18.28%",
        "buy consensus",
        "P/E 24.42",
        "regulated utility"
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
      "rank": 25,
      "ticker": "MU",
      "signal": "strong_buy",
      "confidence": 0.79,
      "rationale": "MU is up 167% YTD with a P/E of just 7 (very low) and a strong_buy consensus (1.43). Memory demand from AI and data centers is strong, and the low valuation offers upside despite high beta (2.5).",
      "drivers": [
        "+167% YTD",
        "P/E 7 (undervalued)",
        "Strong_buy consensus",
        "AI memory demand"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": "buy",
      "momentum_score": 0.665,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 8
    },
    {
      "rank": 26,
      "ticker": "PANW",
      "signal": "buy",
      "confidence": 0.78,
      "rationale": "PANW has surged 172% YTD and closed above $500 for the first time after raising its fiscal 2027 revenue guidance to $14.5B+, with 20+ brokerages raising price targets [investing.com]. Although P/E is 879, strong demand for AI-driven cybersecurity and a buy consensus support the rally.",
      "drivers": [
        "+172% YTD",
        "Raised revenue guidance",
        "20+ analyst PT hikes",
        "AI cybersecurity demand"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.687,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 2
    },
    {
      "rank": 27,
      "ticker": "DVN",
      "signal": "strong_buy",
      "confidence": 0.78,
      "rationale": "Devon Energy shows a strong_buy analyst consensus (an_score 1.38), +22.22% YTD, +9.30% 1W momentum, and a low P/E of 9.97.",
      "drivers": [
        "an_score 1.38 (strong_buy)",
        "P/E 9.97",
        "+9.30% 1W",
        "dividend yield 2.94%"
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
      "rank": 28,
      "ticker": "TMO",
      "signal": "strong_buy",
      "confidence": 0.78,
      "rationale": "Strong buy with an_score 1.47, YTD +26.12%, 1M +4.77%, P/E 38.41, and low short interest of 1.42%.",
      "drivers": [
        "strong_buy analyst consensus",
        "YTD +26.12%",
        "P/E 38.41",
        "low short interest"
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
      "rank": 29,
      "ticker": "DELL",
      "signal": "buy",
      "confidence": 0.77,
      "rationale": "DELL is up 197% YTD with a P/E of 15, benefiting from AI server demand and a buy consensus. Its low P/E relative to growth suggests value, despite high beta (1.5). Strong one-year return of 191%.",
      "drivers": [
        "+197% YTD",
        "P/E 15 (value)",
        "AI server demand",
        "Buy consensus"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.786,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 7
    },
    {
      "rank": 30,
      "ticker": "CVS",
      "signal": "strong_buy",
      "confidence": 0.76,
      "rationale": "Strong buy with an_score 1.46, P/E 9.34, dividend yield 3.31%, YTD +4.46%, and low short interest of 1.47%.",
      "drivers": [
        "strong_buy analyst consensus",
        "P/E 9.34 value",
        "dividend yield 3.31%",
        "low short interest"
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
      "rank": 31,
      "ticker": "NDAQ",
      "signal": "buy",
      "confidence": 0.76,
      "rationale": "NDAQ gained +20.05% YTD and +8.47% in the last month, with a buy analyst consensus (score 1.78) and strong exchange revenue.",
      "drivers": [
        "+20.05% YTD",
        "+8.47% 1M",
        "buy consensus",
        "exchange revenue"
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
      "rank": 32,
      "ticker": "GM",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Powerful near-term surge with +11.60% in 1M and +9.96% in 1W, supported by a buy rating (score 1.52) and reasonable P/E of 20.06, reflecting strong auto demand.",
      "drivers": [
        "+11.60% 1M return",
        "+9.96% 1W return",
        "buy consensus 1.52"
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
      "rank": 33,
      "ticker": "CHTR",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "CHTR rallied +35.77% in 1M and +6.54% in 1W, with BofA raising its target to $220 on Cox broadband gains. Despite high short interest (31.82%), the P/E of 17.34 is attractive.",
      "drivers": [
        "+35.77% 1M momentum",
        "BofA target raise to $220",
        "P/E 17.34",
        "Cox broadband improvement"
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
      "rank": 34,
      "ticker": "NRG",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "NRG Energy gained +20.41% in 1M, P/E 19.13, and carries a strong_buy rating (score 1.47), benefiting from IPP tailwinds.",
      "drivers": [
        "1M +20.41%",
        "strong_buy consensus",
        "P/E 19.13",
        "IPP tailwinds"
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
      "rank": 35,
      "ticker": "NEM",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Buy rating, low P/E 12.6, gold exposure, +9.3% 1M momentum.",
      "drivers": [
        "P/E 12.6",
        "Gold exposure",
        "+9.3% 1M",
        "Low beta 0.58"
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
      "rank": 36,
      "ticker": "TKO",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "TKO gained +20.29% in 1M and +7.84% in 1W, with a strong_buy consensus (an_score 1.5). The P/E of 60.71 is elevated but reflects strong live event and media rights growth.",
      "drivers": [
        "+20.29% 1M momentum",
        "strong_buy consensus",
        "live event demand",
        "media rights growth"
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
      "rank": 37,
      "ticker": "CCI",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Crown Castle gained +8.80% YTD with strong 1M momentum (+12.50%) and a buy consensus (score 2.17), supported by tower leasing activity and a 4.63% dividend yield.",
      "drivers": [
        "+12.50% 1M momentum",
        "buy consensus 2.17",
        "4.63% dividend yield",
        "tower leasing activity"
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
      "ticker": "DUK",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Duke Energy has a low beta of 0.30, P/E 18.91, YTD +14.02%, and buy rating (score 2.17), offering defensive exposure.",
      "drivers": [
        "low beta 0.30",
        "P/E 18.91",
        "YTD +14.02%",
        "buy consensus"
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
      "rank": 39,
      "ticker": "FFIV",
      "signal": "buy",
      "confidence": 0.73,
      "rationale": "FFIV is up 76% YTD with a P/E of 35 and was named a post-quantum cryptography winner by William Blair, positioning it for data-center security upgrades [ava.fund]. No analyst score, but strong momentum and reasonable valuation.",
      "drivers": [
        "+76% YTD",
        "P/E 35",
        "Post-quantum winner",
        "Data-center catalyst"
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
      "rank": 40,
      "ticker": "OKE",
      "signal": "buy",
      "confidence": 0.72,
      "rationale": "ONEOK has a buy consensus, +35.53% YTD, +11.92% 1M momentum, and a P/E of 14.74 with a 4.51% dividend yield, though Wells Fargo recently downgraded on fading commodity tailwinds.",
      "drivers": [
        "+35.53% YTD",
        "+11.92% 1M",
        "P/E 14.74",
        "dividend yield 4.51%"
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
      "ticker": "ILMN",
      "signal": "buy",
      "confidence": 0.72,
      "rationale": "YTD +77.46%, 1M +13.80%, P/E 40.06, analyst buy with an_score 2.5, and strong momentum in life sciences tools.",
      "drivers": [
        "YTD +77.46%",
        "1M +13.80% strong momentum",
        "P/E 40.06",
        "life sciences tools leader"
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
      "rank": 42,
      "ticker": "DASH",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "Strong_buy consensus (score 1.48) with +10.75% 1M and +4.35% 1W momentum, though P/E is elevated at 73.59 the analyst outlook is bullish on delivery demand.",
      "drivers": [
        "+10.75% 1M return",
        "strong_buy consensus",
        "delivery demand catalyst"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-discretionary",
      "from_group_name": "Consumer Discretionary",
      "group_rank": 3
    },
    {
      "rank": 43,
      "ticker": "AXON",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Strong +37.96% 1M recovery on public safety tech demand and TASER adoption; analyst consensus is buy with a score of 1.73, though P/E of 141.65 is elevated.",
      "drivers": [
        "+37.96% 1M recovery",
        "buy analyst consensus",
        "public safety tech demand",
        "P/E 141.65 high but justified"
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
      "rank": 44,
      "ticker": "RDDT",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "RDDT rebounded +27.6% in 1M and +14.66% in 1W, with Citi reiterating Buy ($186 target) amid ongoing Google data-licensing talks. P/E of 23.52 is reasonable for a high-growth ad platform.",
      "drivers": [
        "+27.6% 1M momentum",
        "Google data deal catalyst",
        "Citi Buy rating",
        "P/E 23.52"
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
      "rank": 45,
      "ticker": "BE",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Exceptional +144.47% YTD and +35.81% 1M on fuel cell momentum and data center demand; analyst consensus is buy with a score of 2.18, but beta of 3.616 signals high risk.",
      "drivers": [
        "+144.47% YTD",
        "+35.81% 1M",
        "fuel cell & data center catalyst",
        "beta 3.616 high risk"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.577,
      "from_group": "industrials",
      "from_group_name": "Industrials",
      "group_rank": 5
    },
    {
      "rank": 46,
      "ticker": "KMI",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Kinder Morgan has a buy consensus, +28.57% YTD, +9.59% 1M momentum, and a 3.49% dividend yield, supported by stable midstream cash flows.",
      "drivers": [
        "+28.57% YTD",
        "+9.59% 1M",
        "dividend yield 3.49%",
        "P/E 21.02"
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
      "rank": 47,
      "ticker": "MNST",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Good +16% YTD, +5.6% 1M, buy consensus, though P/E 40.5.",
      "drivers": [
        "+16% YTD",
        "+5.6% 1-month",
        "Buy consensus",
        "Momentum"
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
      "rank": 48,
      "ticker": "BG",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Attractive P/E 15.1, strong analyst buy (1.56), +4.5% 1M.",
      "drivers": [
        "P/E 15.1",
        "Analyst score 1.56",
        "+4.5% 1-month",
        "Value"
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
      "rank": 49,
      "ticker": "ECHO",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "ECHO surged +20.2% in 1M with a strong_buy rating (an_score 1.4) and a very low P/E of 3.73, indicating deep value. High short interest (22.23%) could fuel further upside.",
      "drivers": [
        "+20.2% 1M momentum",
        "strong_buy consensus",
        "P/E 3.73",
        "short squeeze potential"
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
      "rank": 50,
      "ticker": "HOOD",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "HOOD rebounded +16.74% in the last month despite a -32.24% YTD, with a buy analyst consensus (score 1.68) and high beta of 2.57.",
      "drivers": [
        "+16.74% 1M",
        "buy consensus",
        "high beta 2.57",
        "trading volume recovery"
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
      "rank": 51,
      "ticker": "NUE",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "Strong buy, +70% YTD, P/E 17.6, steel demand momentum but high beta 1.82.",
      "drivers": [
        "Strong buy",
        "+70% YTD",
        "P/E 17.6",
        "Steel momentum"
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
      "rank": 52,
      "ticker": "SBAC",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "SBA Communications has +11.59% 1M momentum and a P/E of 20.8, with an $88M Dish settlement and tower sector tailwinds from 5G and potential SpaceX leases.",
      "drivers": [
        "+11.59% 1M momentum",
        "P/E 20.8",
        "$88M Dish settlement",
        "tower sector tailwinds"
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
      "rank": 53,
      "ticker": "STLD",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Buy rating, +32% YTD, P/E 16.5, strong weekly momentum +8.8%.",
      "drivers": [
        "Buy rating",
        "+32% YTD",
        "P/E 16.5",
        "Weekly +8.8%"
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
      "rank": 54,
      "ticker": "UDR",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "UDR has +10.71% YTD, +7.44% 1M momentum, a P/E of 18.26, and a buy consensus (score 2.32), with multifamily fundamentals improving as interest rate expectations stabilize.",
      "drivers": [
        "+10.71% YTD",
        "P/E 18.26",
        "buy consensus 2.32",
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
      "rank": 55,
      "ticker": "PG",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Strong +27% YTD, +2.3% 1M, P/E 26.6, buy consensus.",
      "drivers": [
        "+27% YTD",
        "+2.3% 1-month",
        "P/E 26.6",
        "Buy consensus"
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
      "confidence": 0.7,
      "rationale": "Ventas has gained +22.57% YTD with +6.84% 1M momentum and a buy consensus (score 1.61), driven by healthcare real estate demand and a low beta of 0.75.",
      "drivers": [
        "+22.57% YTD",
        "buy consensus 1.61",
        "+6.84% 1M momentum",
        "healthcare REIT demand"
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
      "rank": 57,
      "ticker": "PSX",
      "signal": "buy",
      "confidence": 0.68,
      "rationale": "Phillips 66 has a buy consensus, +101.04% YTD, a low P/E of 8.11, and recent analyst upgrades (Evercore ISI raised target to $270, Goldman Sachs upgraded to Buy).",
      "drivers": [
        "+101.04% YTD",
        "P/E 8.11",
        "analyst upgrades to $270",
        "beta 0.717"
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
      "rank": 58,
      "ticker": "BIIB",
      "signal": "buy",
      "confidence": 0.68,
      "rationale": "YTD +72.98%, 1M +13.12%, analyst buy with an_score 1.78, low beta 0.076, and short interest 3.73%.",
      "drivers": [
        "YTD +72.98%",
        "1M +13.12% momentum",
        "low beta 0.076",
        "analyst buy consensus"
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
      "rank": 59,
      "ticker": "AKAM",
      "signal": "buy",
      "confidence": 0.68,
      "rationale": "AKAM is up 36% YTD with a buy consensus and P/E 46. High short interest of 22% could trigger a squeeze, and its edge computing platform is well-positioned for content delivery and security amid rising AI traffic.",
      "drivers": [
        "+36% YTD",
        "High short interest (22%)",
        "Buy consensus",
        "Edge computing demand"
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
      "rank": 60,
      "ticker": "FOXA",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "FOXA rose +13.66% in 1M and +8.25% in 1W, with a buy consensus (an_score 1.68) and a P/E of 15.77. Strong broadcasting and sports rights provide stable revenue.",
      "drivers": [
        "+13.66% 1M momentum",
        "buy consensus",
        "P/E 15.77",
        "sports rights strength"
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
      "rank": 61,
      "ticker": "VLO",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Valero Energy has a buy consensus, +128.69% YTD, +12.58% 1M momentum, and a low P/E of 8.31, though recent refinery flare events add operational risk.",
      "drivers": [
        "+128.69% YTD",
        "+12.58% 1M",
        "P/E 8.31",
        "consensus target $396.99"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.514,
      "from_group": "energy",
      "from_group_name": "Energy",
      "group_rank": 7
    },
    {
      "rank": 62,
      "ticker": "SW",
      "signal": "strong_buy",
      "confidence": 0.65,
      "rationale": "Strong buy, 4.62% yield, packaging leader, but P/E 43.5.",
      "drivers": [
        "Strong buy",
        "4.62% dividend yield",
        "Packaging",
        "Low beta 0.93"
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
      "rank": 63,
      "ticker": "MAA",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Mid-America Apartment Communities shows +6.65% 1M momentum and a 4.97% dividend yield, with a hold consensus (score 2.69) but attractive valuation at P/E 37.44 and improving multifamily rents.",
      "drivers": [
        "+6.65% 1M momentum",
        "4.97% dividend yield",
        "multifamily rent growth",
        "low beta 0.696"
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
      "rank": 64,
      "ticker": "CVNA",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Highest 1M momentum at +22.27% and +4.24% 1W, with a buy rating (score 2.0), but high beta (3.607) and short interest (13.66%) add risk; momentum driven by used-car demand.",
      "drivers": [
        "+22.27% 1M return",
        "buy consensus",
        "used-car demand"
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
      "rank": 65,
      "ticker": "TPL",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "Texas Pacific Land has no analyst consensus but shows +11.30% 1M momentum and a low beta of 0.647, though P/E is elevated at 32.77 and short interest is 8.94%.",
      "drivers": [
        "+11.30% 1M",
        "beta 0.647",
        "low debt",
        "royalty business model"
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
      "rank": 66,
      "ticker": "SKYD",
      "signal": "buy",
      "confidence": 0.5,
      "rationale": "SKYD jumped +34.92% in 1M and +3.79% in 1W, but has a hold consensus (an_score 3.08) and no P/E. The rally is speculative; fundamentals do not support a buy.",
      "drivers": [
        "+34.92% 1M momentum",
        "hold consensus",
        "no P/E",
        "speculative rally"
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
  ]
};
