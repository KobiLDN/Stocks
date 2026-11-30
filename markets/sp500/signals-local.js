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
  "group": "sp500",
  "group_name": "S&P 500",
  "group_kind": "market",
  "note": "Picks from the 11 sector runs that are members of the S&P 500; no separate AI run (too many stocks for one prompt).",
  "picks": [
    {
      "rank": 1,
      "ticker": "WYNN",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "Strong buy consensus (score 1.29), +25.6% 1M momentum, P/E 25.3, travel demand catalyst.",
      "drivers": [
        "strong_buy consensus (1.29)",
        "+25.6% 1M momentum",
        "P/E 25.3",
        "travel demand catalyst"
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
      "rank": 3,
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
      "rank": 4,
      "ticker": "CRH",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Strong buy consensus (an_score 1.35) with a 1-month rebound of +13.84% and a P/E of 18.34, supported by improving construction demand.",
      "drivers": [
        "strong_buy consensus",
        "1M +13.84% rebound",
        "P/E 18.34"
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
      "ticker": "GEN",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "GEN has strong momentum with +25.65% 1-month gain, a P/E of 15.31, and a 1.64% dividend yield, supported by a buy analyst consensus.",
      "drivers": [
        "+25.65% 1M momentum",
        "P/E 15.31",
        "1.64% dividend yield",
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
      "rank": 6,
      "ticker": "ICE",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "ICE reported record Q3 2026 with net revenues +15% y/y to $2.8B and adj. EPS +18% to $2.02, while returning $2.5B to shareholders YTD; the stock has strong momentum (+14.45% 1M, +12.71% YTD) and a buy consensus with an_score 1.88.",
      "drivers": [
        "record Q3 earnings +15% y/y",
        "strong 1M momentum +14.45%",
        "buy analyst consensus",
        "capital returns $2.5B YTD"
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
      "rank": 7,
      "ticker": "KIM",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Kimco Realty delivered record portfolio occupancy of 96.6% and 6.8% FFO per share growth in Q3 2026, raising full-year guidance for the third consecutive year (+34% YTD, P/E 24.3).",
      "drivers": [
        "record occupancy 96.6%",
        "FFO growth 6.8%",
        "raised 2026 guidance",
        "strong YTD momentum +34%"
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
      "rank": 8,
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
      "rank": 9,
      "ticker": "VLTO",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "YTD +22.42%, 1M +16.79%, P/E 29.64 \u2014 Q3 sales grew 7.5% YoY, raised FY EPS guidance to $4.49-$4.52, with 5.1% core sales growth and strong free cash flow [sec.gov](https://www.sec.gov/Archives/edgar/data/1967680/000196768026000047/vlto-20261029xex991.htm).",
      "drivers": [
        "YTD +22.42%",
        "1M +16.79%",
        "raised FY EPS guidance",
        "core sales growth 5.1%"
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
      "rank": 10,
      "ticker": "WEC",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "WEC raised 2026 EPS guidance to $5.60-$5.64 after strong Q3 results ($1.18 vs $0.83 YoY) and received a constructive ICC rate order for its gas utilities, supporting a 5-7% long-term growth profile. YTD +15.68%, P/E 21.65, dividend yield 3.2%.",
      "drivers": [
        "raised guidance",
        "constructive rate case",
        "strong Q3 beat",
        "5-7% EPS growth target"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "utilities",
      "from_group_name": "Utilities",
      "group_rank": 1
    },
    {
      "rank": 11,
      "ticker": "CMG",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "Buy consensus (1.83), +29.9% 1M surge, P/E 34.9, restaurant spending tailwind.",
      "drivers": [
        "+29.9% 1M surge",
        "buy consensus (1.83)",
        "P/E 34.9",
        "restaurant spending tailwind"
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
      "rank": 12,
      "ticker": "WELL",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Welltower reported Q3 normalized FFO per share up 24.6% YoY and same-store NOI growth of 15.8%, driven by 21% seniors housing NOI growth (+35% YTD, P/E 105.8).",
      "drivers": [
        "FFO growth 24.6% YoY",
        "SSNOI growth 15.8%",
        "seniors housing NOI +21%",
        "strong YTD +35%"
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
      "ticker": "MGM",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "Buy consensus (2.30), +29.4% 1M momentum, analyst upgrade from strong sell to hold, special dividend catalyst.",
      "drivers": [
        "+29.4% 1M momentum",
        "analyst upgrade catalyst",
        "special dividend catalyst",
        "P/E 13.3"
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
      "rank": 14,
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
      "rank": 15,
      "ticker": "AIZ",
      "signal": "strong_buy",
      "confidence": 0.82,
      "rationale": "Assurant has outstanding momentum (+39.52% YTD, +15.15% 1M) with a strong_buy consensus (an_score 1.43) and a reasonable P/E of 15.36, reflecting solid underwriting and capital returns.",
      "drivers": [
        "strong_buy analyst consensus",
        "exceptional YTD return +39.52%",
        "strong 1M momentum +15.15%",
        "attractive P/E 15.36"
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
      "rank": 16,
      "ticker": "CPAY",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Corpay has exceptional momentum (+52.47% YTD, +15.77% 1M, +5.53% 1W) and a buy consensus (an_score 1.69), with a reasonable P/E of 25.2 for a high-growth payments processor.",
      "drivers": [
        "strong YTD return +52.47%",
        "robust 1M momentum +15.77%",
        "favorable analyst consensus",
        "attractive growth valuation"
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
      "ticker": "CVX",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Chevron has a solid P/E of 15.6, a 3.35% dividend yield, and strong YTD return of +41.24%. Recent news shows the stock up 1.4% despite regulatory scrutiny over methane venting, but its integrated model and capital discipline support resilience.",
      "drivers": [
        "Strong YTD +41.24%",
        "Dividend yield 3.35%",
        "Moderate P/E 15.6",
        "Recent price uptick"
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
      "ticker": "ES",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Eversource updated 2026 non-GAAP EPS guidance to $4.62-$4.70 (midpoint $4.66) and reaffirmed 5-7% long-term EPS growth, with a constructive PURA storm cost securitization decision. YTD +11%, P/E 19.27, dividend yield 4.31%.",
      "drivers": [
        "raised guidance midpoint",
        "constructive regulatory decision",
        "5-7% EPS growth",
        "4.31% dividend yield"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "utilities",
      "from_group_name": "Utilities",
      "group_rank": 2
    },
    {
      "rank": 19,
      "ticker": "MAS",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "YTD +37.66%, 1M +15.14%, P/E 18.92 \u2014 Q3 adjusted EPS grew 23% YoY to $1.19, raised FY adjusted EPS guidance to $4.65-$4.75, with 4% organic sales growth and 160 bps margin expansion [businesswire.com](https://investor.masco.com/news-stream/news-details/2026/Masco-Corporation-Reports-Third-Quarter-2026-Results/default.aspx).",
      "drivers": [
        "YTD +37.66%",
        "1M +15.14%",
        "P/E 18.92",
        "raised FY EPS guidance"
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
      "rank": 20,
      "ticker": "MSI",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "MSI shows robust YTD return of +44.17%, a 1-month gain of +12.71%, and an 11% dividend increase announced in November 2026, with a buy rating.",
      "drivers": [
        "+44.17% YTD",
        "+12.71% 1M",
        "11% dividend increase",
        "buy consensus"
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
      "rank": 21,
      "ticker": "TKO",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Strong buy consensus (an_score 1.41) with +11.40% 1M and +6.74% weekly momentum; low beta 0.65 and P/E 51.93 reflect premium growth valuation.",
      "drivers": [
        "strong_buy consensus",
        "low beta 0.65",
        "+11.40% 1M return",
        "low an_score 1.41"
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
      "rank": 22,
      "ticker": "CDW",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "CDW delivered a strong Q3 earnings beat with net sales up 17.7% YoY, driving a +37.20% YTD return and a P/E of 20.9, with a buy rating.",
      "drivers": [
        "+37.20% YTD",
        "Q3 sales +17.7% YoY",
        "P/E 20.9",
        "buy consensus"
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
      "rank": 23,
      "ticker": "CLX",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Clorox surged +28.12% in the past month after Q1 FY27 results beat expectations, with a P/E of 20.01 and a 4.49% dividend yield, supported by margin recovery and the GOJO acquisition.",
      "drivers": [
        "+28.12% 1M momentum",
        "P/E 20.01",
        "4.49% dividend yield",
        "Q1 earnings beat"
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
      "rank": 24,
      "ticker": "DIS",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Buy consensus (an_score 1.56) with +16.69% 1M and +24% 1Y returns; strong subscriber growth and content pipeline support momentum per [quantisnow.com](https://www.quantisnow.com/sector-performance/communication-services).",
      "drivers": [
        "+16.69% 1M return",
        "+24% 1Y return",
        "buy consensus",
        "low short 1.28%"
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
      "rank": 25,
      "ticker": "SPG",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Simon Property Group shows strong momentum with +32% YTD and +11% in the last month, supported by a reasonable P/E of 16.9 and a 3.9% dividend yield.",
      "drivers": [
        "YTD +32%",
        "1M +11.4%",
        "P/E 16.9 attractive",
        "dividend yield 3.9%"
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
      "ticker": "EXR",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Extra Space Storage has gained +28% YTD and +12% in the last month, with a P/E of 32.8 and a 4.0% dividend yield, benefiting from strong self-storage demand.",
      "drivers": [
        "YTD +28%",
        "1M +11.8%",
        "dividend yield 4.0%",
        "self-storage demand"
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
      "rank": 27,
      "ticker": "TSCO",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Buy consensus (2.23), +27.4% 1M momentum, low beta 0.48, P/E 21.7.",
      "drivers": [
        "+27.4% 1M momentum",
        "low beta 0.48",
        "P/E 21.7",
        "YTD recovery play"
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
      "rank": 28,
      "ticker": "CAH",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Cardinal Health gained +15.57% in 1M and +38.45% YTD, with a buy analyst consensus and P/E of 36.59; strong distribution momentum.",
      "drivers": [
        "+15.57% 1M momentum",
        "+38.45% YTD return",
        "buy analyst consensus",
        "P/E 36.59"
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
      "rank": 29,
      "ticker": "LOW",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Buy consensus (1.91), +19.2% 1M momentum, P/E 19.8, housing demand catalyst.",
      "drivers": [
        "+19.2% 1M momentum",
        "buy consensus (1.91)",
        "P/E 19.8",
        "housing demand catalyst"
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
      "rank": 30,
      "ticker": "PSA",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Public Storage is up +35% YTD and +9% in the last month, with a P/E of 35.5 and a 3.6% dividend yield, reflecting strong self-storage fundamentals.",
      "drivers": [
        "YTD +35%",
        "1M +9.1%",
        "dividend yield 3.6%",
        "self-storage strength"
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
      "rank": 31,
      "ticker": "RCL",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Strong buy consensus (1.48), +13.2% YTD, P/E 18.7, travel demand catalyst.",
      "drivers": [
        "strong_buy consensus (1.48)",
        "+13.2% YTD",
        "P/E 18.7",
        "travel demand catalyst"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-discretionary",
      "from_group_name": "Consumer Discretionary",
      "group_rank": 6
    },
    {
      "rank": 32,
      "ticker": "DRI",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Buy consensus (1.86), +34.1% YTD, +12.3% 1M momentum, P/E 23.6.",
      "drivers": [
        "+34.1% YTD",
        "+12.3% 1M momentum",
        "buy consensus (1.86)",
        "P/E 23.6"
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
      "rank": 33,
      "ticker": "AEE",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Ameren beat Q3 estimates ($2.42 vs $2.29 consensus) with revenue up 6.8% YoY, and Morgan Stanley raised its price target to $119 (5.85% upside). YTD +16.27%, P/E 19.97, dividend yield 2.61%.",
      "drivers": [
        "Q3 earnings beat",
        "price target upgrade",
        "revenue growth 6.8%",
        "low beta 0.42"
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
      "rank": 34,
      "ticker": "COP",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "ConocoPhillips has a P/E of 14.4, a 2.72% dividend yield, and an impressive YTD return of +45.54%. Its strong production guidance and capital returns make it attractive despite a slight 1-month pullback.",
      "drivers": [
        "High YTD +45.54%",
        "Low P/E 14.4",
        "Dividend yield 2.72%",
        "Strong production outlook"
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
      "rank": 35,
      "ticker": "IR",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "YTD +6.81%, 1M +12.83%, P/E 23.58 \u2014 strong short-term momentum with analyst consensus 'buy' and reasonable valuation, benefiting from industrial automation and infrastructure demand.",
      "drivers": [
        "1M +12.83%",
        "P/E 23.58",
        "analyst consensus buy",
        "industrial automation tailwinds"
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
      "rank": 36,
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
      "rank": 37,
      "ticker": "TGT",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Target has gained +96% over the past year and +16.26% in the past month, with a P/E of 16.01 and a 2.7% dividend yield, reflecting strong retail execution.",
      "drivers": [
        "+96% 1-year return",
        "+16.26% 1M gain",
        "P/E 16.01",
        "2.7% dividend yield"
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
      "rank": 38,
      "ticker": "VRSN",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "VRSN has a solid +34.72% YTD return, +4.57% 1-month gain, low beta of 0.67, and a buy analyst consensus.",
      "drivers": [
        "+34.72% YTD",
        "+4.57% 1M",
        "beta 0.67",
        "buy consensus"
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
      "rank": 39,
      "ticker": "DOC",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Healthpeak Properties has surged +37% YTD and +14% in the last month, with a P/E of 38.8 and a 5.8% dividend yield, driven by healthcare real estate demand.",
      "drivers": [
        "YTD +37%",
        "1M +13.6%",
        "dividend yield 5.8%",
        "healthcare REIT demand"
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
      "ticker": "EW",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Edwards Lifesciences rose +15.49% in 1M and +24.22% YTD, with a buy analyst consensus; strong TAVR and structural heart momentum.",
      "drivers": [
        "+15.49% 1M momentum",
        "+24.22% YTD return",
        "buy analyst consensus",
        "P/E 61.63"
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
      "rank": 41,
      "ticker": "VTR",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Ventas is up +17% YTD and +9% in the last month, with a P/E of 167.15 and a 2.4% dividend yield, benefiting from strong seniors housing and healthcare demand.",
      "drivers": [
        "YTD +17%",
        "1M +9.3%",
        "seniors housing demand",
        "healthcare REIT"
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
      "rank": 42,
      "ticker": "CBRE",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "CBRE reported Q3 Core EPS up 28% YoY and revenue up 13%, with strong infrastructure services growth (+50% trailing 12-month), despite a -13% YTD (-14% 1Y).",
      "drivers": [
        "Core EPS +28% YoY",
        "revenue +13%",
        "infrastructure services +50%",
        "strong Q3 results"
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
      "rank": 43,
      "ticker": "JKHY",
      "signal": "buy",
      "confidence": 0.72,
      "rationale": "Jack Henry has strong 1M momentum (+15.14%) and a buy consensus (an_score 1.76), with a P/E of 25.0 reflecting its stable recurring revenue from core banking systems.",
      "drivers": [
        "strong 1M momentum +15.14%",
        "buy analyst consensus",
        "stable recurring revenue model",
        "reasonable P/E 25.0"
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
      "rank": 44,
      "ticker": "DUK",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Duke Energy shows strong momentum with YTD +16.24%, 1-month +7.66%, and a reasonable P/E of 19.2 with a 3.29% dividend yield. Analyst consensus is Buy (score 2.13).",
      "drivers": [
        "strong YTD momentum",
        "low P/E 19.2",
        "3.29% dividend yield",
        "buy consensus"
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
      "rank": 45,
      "ticker": "EOG",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "EOG Resources has a low P/E of 9.6, a 2.96% dividend yield, and a YTD return of +43.03%. Its capital discipline and low-cost production make it a resilient pick in the E&P space.",
      "drivers": [
        "Low P/E 9.6",
        "Strong YTD +43.03%",
        "Dividend yield 2.96%",
        "Low-cost producer"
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
      "rank": 46,
      "ticker": "FERG",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "YTD +18.14%, 1M +13.92%, P/E 24.32 \u2014 strong recent momentum driven by resilient North American construction and repair/remodel demand, with analyst 'buy' rating.",
      "drivers": [
        "1M +13.92%",
        "YTD +18.14%",
        "P/E 24.32",
        "construction demand"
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
      "rank": 47,
      "ticker": "SHW",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Buy consensus (an_score 2.07), +13.49% 1-month momentum, and P/E 33.2, benefiting from strong coatings demand.",
      "drivers": [
        "1M +13.49%",
        "buy consensus",
        "P/E 33.2"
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
      "rank": 48,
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
      "rank": 49,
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
      "rank": 50,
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
      "rank": 51,
      "ticker": "DLTR",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Dollar Tree reported Q3 revenue up 6.9% and raised adjusted EPS outlook to $8.05-$8.25, with a +16.79% 1M gain and P/E of 18.43, though analyst sentiment is mixed.",
      "drivers": [
        "Q3 revenue +6.9%",
        "raised EPS outlook",
        "+16.79% 1M gain",
        "P/E 18.43"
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
      "rank": 52,
      "ticker": "LNT",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Alliant Energy has solid YTD +15.12% and 1-month +6.35% momentum, with a P/E of 20.4 and a 2.92% dividend yield. Analyst consensus is Buy (score 2.0).",
      "drivers": [
        "solid YTD return",
        "buy consensus",
        "low beta 0.5",
        "2.92% dividend yield"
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
      "rank": 53,
      "ticker": "T",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Buy consensus (an_score 2.12) with +12.13% 1M and 4.78% dividend yield; low beta 0.494 and P/E 12.28 offer defensive telecom exposure.",
      "drivers": [
        "4.78% dividend yield",
        "P/E 12.28",
        "low beta 0.494",
        "+12.13% 1M return"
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
      "rank": 54,
      "ticker": "DPZ",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Buy consensus (2.23), +15.8% 1M momentum, P/E 19.9, restaurant spending.",
      "drivers": [
        "+15.8% 1M momentum",
        "buy consensus (2.23)",
        "P/E 19.9",
        "restaurant spending"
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
      "rank": 55,
      "ticker": "TPR",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Buy consensus (1.77), +15.1% 1M momentum, P/E 16.7, luxury pricing power.",
      "drivers": [
        "+15.1% 1M momentum",
        "buy consensus (1.77)",
        "P/E 16.7",
        "luxury pricing power"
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
      "rank": 56,
      "ticker": "ZBH",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Zimmer Biomet rose +14.57% in 1M and +23.66% YTD, with a buy analyst consensus and P/E of 27.89; strong orthopedic recovery momentum.",
      "drivers": [
        "+14.57% 1M momentum",
        "+23.66% YTD return",
        "buy analyst consensus",
        "P/E 27.89"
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
      "rank": 57,
      "ticker": "GPN",
      "signal": "buy",
      "confidence": 0.68,
      "rationale": "Global Payments has exceptional momentum (+29.76% YTD, +16.15% 1M, +16.19% 1W) and a buy consensus (an_score 2.22), though the P/E of 173.29 is elevated; near-term catalysts from payment volume growth.",
      "drivers": [
        "strong YTD return +29.76%",
        "exceptional 1M momentum +16.15%",
        "buy analyst consensus",
        "payment volume growth catalyst"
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
      "rank": 58,
      "ticker": "EIX",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Edison International offers a compelling value with a P/E of 6.75, a high dividend yield of 5.52%, and YTD +10.13% with 1-month +7.99% momentum. Analyst consensus is Hold but the valuation is attractive.",
      "drivers": [
        "low P/E 6.75",
        "high dividend yield 5.52%",
        "strong 1-month momentum",
        "value play"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "utilities",
      "from_group_name": "Utilities",
      "group_rank": 5
    },
    {
      "rank": 59,
      "ticker": "PNR",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "1M +14.04%, 1W +6.89%, P/E 19.84 \u2014 deep value rebound after -29% YTD, with analyst 'buy' rating and potential catalyst from water treatment and industrial demand.",
      "drivers": [
        "1M +14.04%",
        "P/E 19.84",
        "analyst buy",
        "value rebound"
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
      "rank": 60,
      "ticker": "OKE",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Oneok has a P/E of 13.6, a high dividend yield of 4.88%, and a YTD return of +23.88%. Its midstream infrastructure provides stable cash flows and growth from natural gas demand.",
      "drivers": [
        "High dividend yield 4.88%",
        "Low P/E 13.6",
        "Stable midstream cash flows",
        "Natural gas demand tailwind"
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
      "rank": 61,
      "ticker": "VMC",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "No analyst rating but +11.54% 1-month, low beta 0.994, and stable construction aggregates demand.",
      "drivers": [
        "1M +11.54%",
        "beta 0.994",
        "construction demand"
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
      "rank": 62,
      "ticker": "KMI",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Kinder Morgan has a P/E of 19.6, a dividend yield of 3.71%, and a YTD return of +20.10%. Its extensive pipeline network and exposure to natural gas transport benefit from LNG growth.",
      "drivers": [
        "Dividend yield 3.71%",
        "YTD +20.10%",
        "Natural gas infrastructure",
        "LNG growth exposure"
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
      "rank": 63,
      "ticker": "SW",
      "signal": "strong_buy",
      "confidence": 0.65,
      "rationale": "Strong buy consensus (an_score 1.31), +12.84% 1-week, +14.54% YTD, and high dividend yield 4.15%.",
      "drivers": [
        "strong_buy consensus",
        "1W +12.84%",
        "div yield 4.15%"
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
      "rank": 64,
      "ticker": "TYL",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "TYL shows a strong +17.06% 1-month gain, low beta of 0.73, and a buy analyst consensus, despite a P/E of 52.48.",
      "drivers": [
        "+17.06% 1M",
        "beta 0.73",
        "buy consensus",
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
      "rank": 65,
      "ticker": "BRO",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Brown & Brown shows strong momentum (+19.28% 1M, +8.33% 1W) with a buy consensus (an_score 2.48) and a P/E of 24.8, benefiting from insurance brokerage growth and rate hardening.",
      "drivers": [
        "strong 1M momentum +19.28%",
        "buy analyst consensus",
        "insurance brokerage growth",
        "rate hardening tailwind"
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
      "rank": 66,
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
      "rank": 67,
      "ticker": "ARE",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Alexandria Real Estate Equities is down -7% YTD but has rebounded +9% in the last month, with a 6.6% dividend yield and a P/E of null, offering value in life sciences real estate.",
      "drivers": [
        "1M +8.7% rebound",
        "dividend yield 6.6%",
        "life sciences real estate",
        "value opportunity"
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
      "ticker": "STE",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Steris gained +14.47% in 1M and +5.64% YTD, with a P/E of 30.98 and low short interest of 2.0%; steady healthcare services demand.",
      "drivers": [
        "+14.47% 1M momentum",
        "P/E 30.98",
        "low short interest 2.0%",
        "1.06% dividend yield"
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
      "rank": 69,
      "ticker": "CHRW",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "1M +15.19%, 1W +6.55%, P/E 26.01 \u2014 strong short-term momentum in logistics, with analyst 'buy' rating and potential tailwinds from supply chain normalization.",
      "drivers": [
        "1M +15.19%",
        "1W +6.55%",
        "analyst buy",
        "logistics demand"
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
      "rank": 70,
      "ticker": "EQT",
      "signal": "strong_buy",
      "confidence": 0.6,
      "rationale": "EQT has a low P/E of 12.2, a strong buy analyst consensus, and recent news highlights a rebound in natural gas prices and its LNG-linked story. The stock is up 5.19% in the last week, signaling momentum.",
      "drivers": [
        "Strong buy consensus",
        "Low P/E 12.2",
        "Natural gas price rebound",
        "Recent weekly gain +5.19%"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "energy",
      "from_group_name": "Energy",
      "group_rank": 8
    },
    {
      "rank": 71,
      "ticker": "HSY",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Hershey has risen +12.54% in the past month and +5.01% in the past week, with a P/E of 20.65 and a 3.18% dividend yield, supported by stable demand.",
      "drivers": [
        "+12.54% 1M gain",
        "P/E 20.65",
        "3.18% dividend yield",
        "low beta 0.068"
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
      "rank": 72,
      "ticker": "CHTR",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Hold consensus but massive +46% 1M and +15.54% weekly rebound; P/E 14.46 is cheap, though short interest 39.79% signals high risk.",
      "drivers": [
        "+46.00% 1M return",
        "P/E 14.46",
        "low beta 0.731",
        "high short 39.79%"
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
      "rank": 73,
      "ticker": "ERIE",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Erie Indemnity has strong momentum (+13.78% 1M, +4.24% 1W) and a P/E of 25.42, with a dividend yield of 2.09% and low beta of 0.22, offering defensive growth in insurance.",
      "drivers": [
        "strong 1M momentum +13.78%",
        "low beta 0.22",
        "attractive dividend yield 2.09%",
        "defensive insurance growth"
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
      "rank": 74,
      "ticker": "CSGP",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "CoStar Group is down -47% YTD but has surged +27% in the last month and +22% in the last week, with a P/E of 79.4 and no dividend, as a potential turnaround play.",
      "drivers": [
        "1M +26.8% surge",
        "1W +21.7%",
        "turnaround potential",
        "real estate services"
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
      "rank": 75,
      "ticker": "OMC",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Buy consensus (an_score 2.08) with +18.59% 1M and +34% 1Y return; 3.47% dividend yield and low beta 0.737, though P/E 91.3 is elevated.",
      "drivers": [
        "+18.59% 1M return",
        "+34% 1Y return",
        "3.47% dividend yield",
        "low beta 0.737"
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
      "rank": 76,
      "ticker": "ROL",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "1M +15.13%, P/E 35.2 \u2014 strong monthly rebound after -33.9% YTD, with analyst 'buy' rating and defensive pest control business providing stable cash flows.",
      "drivers": [
        "1M +15.13%",
        "analyst buy",
        "defensive business",
        "rebound momentum"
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
      "rank": 77,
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
      "rank": 78,
      "ticker": "EXE",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "Expand Energy has a very low P/E of 7.5, a 2.63% dividend yield, and a strong weekly gain of +6.08%. Despite a negative YTD, its low valuation and recent momentum make it a turnaround play.",
      "drivers": [
        "Very low P/E 7.5",
        "Recent weekly gain +6.08%",
        "Dividend yield 2.63%",
        "Turnaround potential"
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
      "rank": 79,
      "ticker": "MOS",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "Buy consensus (an_score 2.5), +14.78% 1-month, dividend yield 4.18%, and recent cost-cutting actions despite phosphate uncertainty [investing.com](https://www.investing.com/news/analyst-ratings/rbc-capital-lowers-mosaic-stock-price-target-to-23-on-phosphate-uncertainty-93CH-5012446).",
      "drivers": [
        "1M +14.78%",
        "div yield 4.18%",
        "cost-cutting"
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
      "rank": 80,
      "ticker": "PCG",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "PG&E shows a strong 1-month rebound of +9.73% and a low P/E of 10.53, with YTD -10.43% offering a potential value entry. Analyst consensus is Buy (score 2.06).",
      "drivers": [
        "low P/E 10.53",
        "strong 1-month rebound",
        "buy consensus",
        "low beta 0.177"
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
      "rank": 81,
      "ticker": "TSN",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "Tyson Foods has gained +14.16% in the past month and +11.73% YTD, with a P/E of 49.76 and a 3.29% dividend yield, though valuation is elevated.",
      "drivers": [
        "+14.16% 1M gain",
        "+11.73% YTD",
        "3.29% dividend yield",
        "hold consensus"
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
      "rank": 82,
      "ticker": "FISV",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "Fiserv has strong momentum (+28.48% 1M, +8.60% 1W) and recently beat Q3 EPS estimates ($1.75 vs $1.72); despite a hold consensus (an_score 2.77), the recent Baird upgrade to $85 target and strong 1M move signal upside.",
      "drivers": [
        "strong 1M momentum +28.48%",
        "Q3 EPS beat",
        "Baird upgrade to $85 target",
        "positive short-term momentum"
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
      "rank": 83,
      "ticker": "DD",
      "signal": "buy",
      "confidence": 0.5,
      "rationale": "YTD +29.87%, 1M +13.41%, P/E 54.8 \u2014 strong YTD and monthly performance, with analyst 'buy' rating and exposure to electronics and industrial materials demand.",
      "drivers": [
        "YTD +29.87%",
        "1M +13.41%",
        "analyst buy",
        "industrial materials"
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
      "rank": 84,
      "ticker": "AMCR",
      "signal": "buy",
      "confidence": 0.5,
      "rationale": "Buy consensus (an_score 2.15), +14.90% YTD, low beta 0.538, and high dividend yield 5.79%.",
      "drivers": [
        "YTD +14.90%",
        "div yield 5.79%",
        "low beta 0.538"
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
      "rank": 85,
      "ticker": "AWK",
      "signal": "buy",
      "confidence": 0.5,
      "rationale": "American Water Works has strong YTD +21.16% and 1-month +10.66% momentum, but UBS downgraded to Neutral on valuation after a 21% rally. P/E 26.46 is elevated, and short interest is high at 11.84%.",
      "drivers": [
        "strong YTD momentum",
        "valuation downgrade",
        "high P/E 26.46",
        "high short interest"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "utilities",
      "from_group_name": "Utilities",
      "group_rank": 10
    }
  ],
  "momentum_picks": [],
  "previous_picks": [
    {
      "rank": 1,
      "ticker": "TRGP",
      "signal": "strong_buy",
      "confidence": 0.95,
      "rationale": "Strong buy consensus (score 1.27), YTD +55.76%, 1Y +68%, and a 20% dividend increase catalyst for 2027 [targaresources.com].",
      "drivers": [
        "strong_buy consensus 1.27",
        "+55.76% YTD",
        "20% dividend increase 2027",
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
      "rank": 2,
      "ticker": "AEE",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "+16.30% YTD, P/E 19.98, Morgan Stanley raised target to $119 [marketbeat.com], strong earnings guidance 8-10% CAGR through 2031 [amereninvestors.com].",
      "drivers": [
        "+16.30% YTD",
        "P/E 19.98",
        "analyst buy",
        "price target raised"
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
      "ticker": "GEN",
      "signal": "buy",
      "confidence": 0.9,
      "rationale": "Gen Digital delivered its sixth consecutive double-digit bookings growth quarter and raised FY27 guidance, with +12% revenue and +19% EPS beat, trading at P/E 15.3 with +18% YTD and +24% 1M momentum.",
      "drivers": [
        "+24% 1M momentum",
        "P/E 15.3",
        "earnings beat & raised guidance",
        "analyst buy"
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
      "rank": 4,
      "ticker": "KIM",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "KIM has +34.32% YTD and +10.15% 1M momentum, with record 96.6% occupancy and raised 2026 FFO guidance per Q3 results [investors.kimcorealty.com](https://investors.kimcorealty.com/news/detail/606/kimco-realty-announces-third-quarter-2026-results). P/E 24.35 and beta 0.931 support solid fundamentals.",
      "drivers": [
        "+34.32% YTD",
        "+10.15% 1M",
        "record 96.6% occupancy",
        "raised 2026 outlook"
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
      "rank": 5,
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
      "rank": 6,
      "ticker": "WYNN",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "Strong_buy consensus (an_score 1.29), +16.35% 1M momentum, P/E 24.32, travel demand catalyst.",
      "drivers": [
        "+16.35% 1M",
        "strong_buy consensus",
        "P/E 24.32",
        "travel demand"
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
      "rank": 7,
      "ticker": "EQT",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "Strong buy (1.50), 1D bounce +4.38%, Range acquisition catalyst creating largest vertically integrated US nat gas producer, Q3 capex beat guidance [ir.eqt.com].",
      "drivers": [
        "strong_buy consensus 1.50",
        "Range acquisition catalyst",
        "Q3 capex beat guidance",
        "1D +4.38% bounce"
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
      "rank": 8,
      "ticker": "KMI",
      "signal": "buy",
      "confidence": 0.88,
      "rationale": "Buy consensus, record $14.4B project backlog, Q3 EPS +21%, YTD +18.67% [ir.kindermorgan.com].",
      "drivers": [
        "record $14.4B backlog",
        "Q3 EPS +21%",
        "YTD +18.67%",
        "dividend increase"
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
      "rank": 9,
      "ticker": "CPAY",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Corpay has delivered exceptional momentum with +55% 1-year and +51% YTD returns, a strong buy analyst consensus (an_score 1.69), and a 1-month surge of +13.66%.",
      "drivers": [
        "+55% 1-year return",
        "+51% YTD",
        "strong_buy consensus",
        "1-month +13.66%"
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
      "rank": 10,
      "ticker": "CRH",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "CRH has a strong_buy consensus (an_score 1.35), a reasonable P/E of 18.32, and a +14.37% 1-month rebound. The Q3 2026 report showed resilient demand and a new $6B buyback program, while the Arcosa acquisition strengthens its aggregates position.",
      "drivers": [
        "strong_buy consensus (1.35)",
        "P/E 18.32",
        "+14.37% 1M momentum",
        "new $6B buyback program"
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
      "rank": 11,
      "ticker": "DIS",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Beat Q4 estimates with $1.77 adj. EPS vs $1.67 expected, targeting $3B cost savings, YTD +13.15%, P/E 22.31, analyst buy.",
      "drivers": [
        "Q4 earnings beat",
        "$3B cost savings target",
        "Streaming + parks strength",
        "Dividend increase to $2/share"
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
      "rank": 12,
      "ticker": "DLTR",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Q3 earnings beat with revenue +6.9% and comps +4.6%, raised FY2026 adjusted EPS outlook to $8.05-$8.25; stock surged +21.85% in 1M and P/E 18.43 offers value.",
      "drivers": [
        "Earnings beat & raised guidance",
        "Strong traffic growth +3.8%",
        "Reasonable P/E 18.43",
        "1M momentum +21.85%"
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
      "rank": 13,
      "ticker": "CDW",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "CDW shows strong momentum with +34% YTD, +7.6% 1M, and a reasonable P/E of 20.4, supported by analyst buy consensus and solid IT spending demand.",
      "drivers": [
        "+34% YTD",
        "P/E 20.4",
        "analyst buy",
        "strong 1M momentum"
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
      "rank": 14,
      "ticker": "EXR",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "EXR shows +27.49% YTD and +12.57% 1M surge, with P/E 32.8 and buy analyst consensus (score 2.19). Strong storage demand drives momentum.",
      "drivers": [
        "+27.49% YTD",
        "+12.57% 1M",
        "P/E 32.8",
        "buy consensus"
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
      "rank": 15,
      "ticker": "RCL",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Strong_buy rating, +11.94% 1M, +21% 1Y, P/E 18.59, cruise demand.",
      "drivers": [
        "+11.94% 1M",
        "+21% 1Y",
        "strong_buy rating",
        "P/E 18.59"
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
      "ticker": "CMG",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "Buy rating, +31.64% 1M, Bernstein reiterates outperform on sales momentum, P/E 34.31.",
      "drivers": [
        "+31.64% 1M",
        "Bernstein outperform",
        "P/E 34.31",
        "sales momentum"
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
      "rank": 17,
      "ticker": "DUK",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "+16.23% YTD, P/E 19.34, beta 0.308, analyst buy.",
      "drivers": [
        "+16.23% YTD",
        "P/E 19.34",
        "low beta 0.308",
        "analyst buy"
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
      "rank": 18,
      "ticker": "PSA",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "PSA delivers +34.70% YTD and +10.10% 1M, with low beta 0.871 and P/E 35.54. Analyst buy consensus supports continued strength.",
      "drivers": [
        "+34.70% YTD",
        "+10.10% 1M",
        "beta 0.871",
        "buy consensus"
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
      "rank": 19,
      "ticker": "CVX",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "Buy consensus (1.62), YTD +40.24%, 1Y +46%, P/E 15.49, strong dividend yield 3.38%.",
      "drivers": [
        "+40.24% YTD",
        "+46% 1Y",
        "P/E 15.49",
        "dividend yield 3.38%"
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
      "rank": 20,
      "ticker": "DOC",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "DOC posts +35.63% YTD and +7.52% 1M, with +7.08% 1W acceleration. P/E 38.35 and beta 0.98 reflect healthcare REIT resilience.",
      "drivers": [
        "+35.63% YTD",
        "+7.52% 1M",
        "+7.08% 1W",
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
      "rank": 21,
      "ticker": "SLB",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Strong buy consensus (1.50), 1Y +39%, YTD +22.68%, 1D bounce +3.26%.",
      "drivers": [
        "strong_buy consensus 1.50",
        "+39% 1Y",
        "+22.68% YTD",
        "1D +3.26%"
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
      "rank": 22,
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
      "rank": 23,
      "ticker": "UPS",
      "signal": "buy",
      "confidence": 0.82,
      "rationale": "Q3 adj EPS of $1.69 beat the $1.63 consensus and UPS raised FY26 EPS guidance to ~$7.28 ([about.ups.com](https://about.ups.com/us/en/newsroom/press-releases/financials/ups-releases-3q-2026-earnings.html)); shares are +12.8% over 1M at 21.5x P/E with a 5.89% yield.",
      "drivers": [
        "Q3 EPS beat",
        "raised FY26 guide",
        "+12.8% 1M",
        "5.89% yield"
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
      "rank": 24,
      "ticker": "AIZ",
      "signal": "strong_buy",
      "confidence": 0.82,
      "rationale": "Assurant shows outstanding momentum with +45% 1-year and +38.48% YTD returns, a strong_buy analyst consensus (an_score 1.43), and a 1-month gain of +13.44%.",
      "drivers": [
        "+45% 1-year return",
        "+38.48% YTD",
        "strong_buy consensus",
        "1-month +13.44%"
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
      "rank": 25,
      "ticker": "PPG",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "PPG reported record Q3 2026 EPS of $2.25 (+6% YoY) and raised full-year guidance. With a P/E of 17.5, +22.36% YTD, and strong organic sales growth of 5%, the company is executing well across aerospace and architectural coatings.",
      "drivers": [
        "record Q3 EPS $2.25",
        "P/E 17.5",
        "+22.36% YTD",
        "raised FY guidance"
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
      "rank": 26,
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
      "rank": 27,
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
      "rank": 28,
      "ticker": "VRSN",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Verisign has +34% YTD and +3.8% 1M momentum, with a P/E of 34.4 and analyst buy rating, benefiting from stable internet infrastructure demand.",
      "drivers": [
        "+34% YTD",
        "P/E 34.4",
        "analyst buy",
        "low beta 0.67"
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
      "rank": 29,
      "ticker": "HD",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Buy rating, +13.11% 1M, +7.00% 1W, P/E 25.09, home improvement demand.",
      "drivers": [
        "+13.11% 1M",
        "+7.00% 1W",
        "P/E 25.09",
        "home improvement"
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
      "rank": 30,
      "ticker": "MSI",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Motorola Solutions raised its quarterly dividend by 11% to $1.34, with +43% YTD, +11.4% 1M, and analyst buy, though P/E of 43.5 is elevated.",
      "drivers": [
        "+43% YTD",
        "dividend increase 11%",
        "analyst buy",
        "strong 1M momentum"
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
      "rank": 31,
      "ticker": "WEC",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "+15.69% YTD, +8.05% 1M, P/E 21.65, analyst buy.",
      "drivers": [
        "+15.69% YTD",
        "+8.05% 1M",
        "P/E 21.65",
        "analyst buy"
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
      "rank": 32,
      "ticker": "EVRG",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "+24.19% YTD, P/E 19.55, analyst buy score 1.81.",
      "drivers": [
        "+24.19% YTD",
        "P/E 19.55",
        "analyst buy",
        "strong YTD"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "utilities",
      "from_group_name": "Utilities",
      "group_rank": 5
    },
    {
      "rank": 33,
      "ticker": "LOW",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Buy rating, +18.88% 1M, +5.78% 1W, P/E 19.77, housing catalyst.",
      "drivers": [
        "+18.88% 1M",
        "+5.78% 1W",
        "P/E 19.77",
        "housing demand"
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
      "ticker": "CBRE",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "CBRE rebounds with +12.22% 1M and +5.65% 1W, after Q3 Core EPS rose 28% to $2.05 on 13% revenue growth [cbre.com](https://www.cbre.com/press-releases/cbre-q3-2026-earnings). Analyst score 1.54 signals strong buy.",
      "drivers": [
        "+12.22% 1M",
        "+5.65% 1W",
        "Q3 Core EPS +28%",
        "analyst score 1.54"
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
      "rank": 35,
      "ticker": "AMT",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "AMT holds strong_buy analyst (score 1.5) with Q3 AFFO $2.87 beating consensus and raised 2026 outlook [finance.yahoo.com](https://finance.yahoo.com/markets/stocks/articles/american-tower-amt-0-5-153006806.html). P/E 26 and beta 0.842 support tower demand thesis.",
      "drivers": [
        "strong_buy analyst",
        "Q3 AFFO beat consensus",
        "P/E 26",
        "tower demand"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "real-estate",
      "from_group_name": "Real Estate",
      "group_rank": 7
    },
    {
      "rank": 36,
      "ticker": "WMB",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Strong buy consensus (1.40), YTD +11.61%, stable infrastructure play, dividend yield 3.16%.",
      "drivers": [
        "strong_buy consensus 1.40",
        "YTD +11.61%",
        "dividend yield 3.16%",
        "stable infrastructure"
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
      "ticker": "DVN",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Strong buy consensus (1.32), P/E 9.96, YTD +14.22%, 1D bounce +2.71%.",
      "drivers": [
        "strong_buy consensus 1.32",
        "P/E 9.96",
        "YTD +14.22%",
        "1D +2.71%"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "energy",
      "from_group_name": "Energy",
      "group_rank": 8
    },
    {
      "rank": 38,
      "ticker": "NI",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "+9.87% YTD, analyst buy score 1.65, low short interest 5.13%.",
      "drivers": [
        "+9.87% YTD",
        "analyst buy score 1.65",
        "low short interest 5.13%"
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
      "rank": 39,
      "ticker": "ETR",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "+17.12% YTD, analyst buy score 1.71, low beta 0.427.",
      "drivers": [
        "+17.12% YTD",
        "analyst buy score 1.71",
        "low beta 0.427"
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
      "rank": 40,
      "ticker": "PWR",
      "signal": "strong_buy",
      "confidence": 0.78,
      "rationale": "+28.7% YTD with a strong_buy 1.44 consensus; grid and infrastructure backlog supports the 51.2x P/E despite a -6.2% 1W pullback.",
      "drivers": [
        "+28.7% YTD",
        "strong_buy 1.44",
        "infrastructure backlog",
        "P/E 51.2"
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
      "rank": 41,
      "ticker": "GPN",
      "signal": "buy",
      "confidence": 0.78,
      "rationale": "Global Payments reported Q3 2026 adjusted EPS of $3.58 (+10% YoY), reaffirmed full-year outlook, and raised Worldpay synergy target to $650M, driving a 1-month +17.31% and 1-week +12.16% surge.",
      "drivers": [
        "Q3 adjusted EPS +10%",
        "raised synergy target to $650M",
        "1-month +17.31%",
        "1-week +12.16%"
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
      "rank": 42,
      "ticker": "WAB",
      "signal": "strong_buy",
      "confidence": 0.76,
      "rationale": "+33.6% YTD, 35.7x P/E and strong_buy 1.42; rail equipment demand and margin execution remain supportive after a modest +3.7% 1M move.",
      "drivers": [
        "+33.6% YTD",
        "strong_buy 1.42",
        "rail demand",
        "P/E 35.7"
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
      "rank": 43,
      "ticker": "SHW",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Sherwin-Williams shows solid momentum with +7.96% 1M and +11.16% YTD, supported by a buy consensus (an_score 2.07) and a P/E of 33.21. The company benefits from strong demand in architectural and industrial coatings.",
      "drivers": [
        "+7.96% 1M momentum",
        "buy consensus (2.07)",
        "P/E 33.21",
        "+11.16% YTD"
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
      "rank": 44,
      "ticker": "TGT",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Remarkable 1Y return +98% and YTD +77.30%, 1M +16.77%, with a reasonable P/E 16.01 and analyst buy rating.",
      "drivers": [
        "1Y return +98%",
        "YTD +77.30%",
        "P/E 16.01",
        "Analyst buy"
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
      "rank": 45,
      "ticker": "DAL",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "+21.4% YTD at 16.6x P/E with strong_buy 1.32; airline capacity discipline and a 1.04% yield support the risk/reward.",
      "drivers": [
        "+21.4% YTD",
        "P/E 16.6",
        "strong_buy 1.32",
        "1.04% yield"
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
      "rank": 46,
      "ticker": "T",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "P/E 12.28, dividend 4.83%, 1M +10.17%, analyst buy, low beta 0.494.",
      "drivers": [
        "Low P/E 12.28",
        "High dividend yield 4.83%",
        "1M momentum +10%",
        "Analyst buy consensus"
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
      "rank": 47,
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
      "rank": 48,
      "ticker": "SPG",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "SPG gains +31.46% YTD and +10.01% 1M, with low P/E 16.89. Beta 1.306 is elevated but retail occupancy trends remain favorable.",
      "drivers": [
        "+31.46% YTD",
        "+10.01% 1M",
        "P/E 16.89",
        "retail REIT"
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
      "rank": 49,
      "ticker": "TPR",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Buy rating, +16.86% 1M, +19% 1Y, P/E 16.66, apparel spending.",
      "drivers": [
        "+16.86% 1M",
        "+19% 1Y",
        "P/E 16.66",
        "apparel spending"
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
      "rank": 50,
      "ticker": "DRI",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Buy rating, +13.09% 1M, +32.91% YTD, P/E 23.41, restaurant spending.",
      "drivers": [
        "+13.09% 1M",
        "+32.91% YTD",
        "P/E 23.41",
        "restaurant demand"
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
      "ticker": "FRT",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "FRT achieves +18.96% YTD and +4.60% 1M, with P/E 22.85 and beta 0.952. Analyst buy (score 1.89) and low short interest 0.05% indicate stability.",
      "drivers": [
        "+18.96% YTD",
        "+4.60% 1M",
        "P/E 22.85",
        "low short interest 0.05%"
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
      "ticker": "MRSH",
      "signal": "buy",
      "confidence": 0.74,
      "rationale": "Marsh McLennan has delivered +21% 1-year and +21.34% YTD returns, with strong recent momentum (1-month +11.27%, 1-week +5.47%) and a buy consensus (an_score 2.35).",
      "drivers": [
        "+21% 1-year return",
        "+21.34% YTD",
        "1-month +11.27%",
        "buy consensus"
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
      "rank": 53,
      "ticker": "JKHY",
      "signal": "buy",
      "confidence": 0.72,
      "rationale": "Jack Henry & Associates shows accelerating momentum with a 1-month gain of +12.15% and 1-week +4.30%, a buy consensus (an_score 1.76), and a reasonable P/E of 25.01.",
      "drivers": [
        "1-month +12.15%",
        "1-week +4.30%",
        "buy consensus",
        "P/E 25.01"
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
      "rank": 54,
      "ticker": "CHTR",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Cox acquisition synergies $1B+, $2B cost reductions, 1M +44.13%, P/E 13.84, but high short interest 39.79%.",
      "drivers": [
        "Cox deal synergies",
        "$2B cost reduction plan",
        "1M +44% momentum",
        "Cheap P/E 13.84"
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
      "rank": 55,
      "ticker": "VMC",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Vulcan Materials has a +11.49% 1M rebound and a P/E of 34.44, with YTD nearly flat at +0.19%. The company is well-positioned for infrastructure spending and benefits from pricing discipline in aggregates.",
      "drivers": [
        "+11.49% 1M rebound",
        "P/E 34.44",
        "infrastructure tailwinds",
        "aggregates pricing power"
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
      "rank": 56,
      "ticker": "EW",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "1M +17.45%, YTD +24.65%, analyst buy score 1.53, beta 0.832.",
      "drivers": [
        "+17.45% 1M",
        "+24.65% YTD",
        "an_score 1.53",
        "beta 0.832"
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
      "rank": 57,
      "ticker": "VZ",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "YTD +24.45%, P/E 12.06, dividend 5.99%, low beta 0.26, strong YTD performance.",
      "drivers": [
        "Strong YTD +24.45%",
        "Highest dividend yield 5.99%",
        "Low beta 0.26",
        "Cheap P/E 12.06"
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
      "rank": 58,
      "ticker": "AON",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Aon surged +15.33% in the past month after completing the $17B USI acquisition; Fitch affirmed its 'BBB+' rating, though the outlook is negative due to elevated leverage.",
      "drivers": [
        "1-month +15.33%",
        "USI acquisition completed",
        "Fitch affirms BBB+",
        "buy consensus"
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
      "rank": 59,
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
      "rank": 60,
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
      "rank": 61,
      "ticker": "PHM",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Buy rating, +11.15% 1M, +7.86% 1W, P/E 14.41, housing demand.",
      "drivers": [
        "+11.15% 1M",
        "+7.86% 1W",
        "P/E 14.41",
        "housing demand"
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
      "rank": 62,
      "ticker": "ZBH",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Robotics launch targeting faster growth; 1M +12.95%, YTD +23.24%, P/E 27.79.",
      "drivers": [
        "robotics launch",
        "+12.95% 1M",
        "+23.24% YTD",
        "P/E 27.79"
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
      "rank": 63,
      "ticker": "MGM",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Buy rating, +21.41% 1M, P/E 13.33, upgraded to hold by Zacks, special dividend catalyst.",
      "drivers": [
        "+21.41% 1M",
        "P/E 13.33",
        "upgraded to hold",
        "special dividend"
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
      "rank": 64,
      "ticker": "REG",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "REG shows +14.41% YTD and +2.51% 1M, with P/E 27.07 and beta 0.817. Analyst buy consensus (score 2.05) supports retail REIT exposure.",
      "drivers": [
        "+14.41% YTD",
        "+2.51% 1M",
        "P/E 27.07",
        "beta 0.817"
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
      "rank": 65,
      "ticker": "YUM",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Buy rating, +11.81% 1M, +12.67% YTD, P/E 13.46, restaurant demand.",
      "drivers": [
        "+11.81% 1M",
        "+12.67% YTD",
        "P/E 13.46",
        "restaurant demand"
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
      "rank": 66,
      "ticker": "FIX",
      "signal": "strong_buy",
      "confidence": 0.68,
      "rationale": "Strong_buy 1.46 and 23.8x P/E; the -11.6% 1M pullback in data-center mechanical services offers a better entry despite +9.8% YTD.",
      "drivers": [
        "strong_buy 1.46",
        "P/E 23.8",
        "-11.6% 1M pullback",
        "data-center exposure"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "industrials",
      "from_group_name": "Industrials",
      "group_rank": 7
    },
    {
      "rank": 67,
      "ticker": "FERG",
      "signal": "buy",
      "confidence": 0.67,
      "rationale": "+15.9% YTD and +12.4% 1M at 24.3x P/E; buy 1.79 consensus and distribution leverage to US repair/infrastructure demand.",
      "drivers": [
        "+12.4% 1M",
        "+15.9% YTD",
        "P/E 24.3",
        "buy 1.79"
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
      "rank": 68,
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
      "rank": 69,
      "ticker": "FISV",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Fiserv reported Q3 EPS of $1.75 beating estimates by $0.03, and Baird raised its target to $85 (Outperform), driving a 1-month surge of +23.69%.",
      "drivers": [
        "Q3 EPS beat",
        "Baird target $85",
        "1-month +23.69%",
        "buy consensus"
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
      "rank": 70,
      "ticker": "VLTO",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "+22.6% YTD, +16.3% 1M and 29.7x P/E; buy 1.82 and low beta 0.67 with recurring water-quality revenue.",
      "drivers": [
        "+16.3% 1M",
        "+22.6% YTD",
        "beta 0.67",
        "buy 1.82"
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
      "rank": 71,
      "ticker": "PNR",
      "signal": "buy",
      "confidence": 0.62,
      "rationale": "Pentair's +32.0% 1M rebound follows a new research note ([frontierpicks.com](https://frontierpicks.com/latest/)); 19.9x P/E and buy 2.06, though YTD -29.9% keeps it contrarian.",
      "drivers": [
        "+32.0% 1M",
        "P/E 19.9",
        "new research note",
        "YTD -29.9%"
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
      "rank": 72,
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
      "rank": 73,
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
      "rank": 74,
      "ticker": "TKO",
      "signal": "strong_buy",
      "confidence": 0.6,
      "rationale": "Strong_buy analyst score 1.41, 1M +11.80%, low beta 0.65, but high P/E 51.32.",
      "drivers": [
        "Strong_buy consensus",
        "1M momentum +11.80%",
        "Low beta 0.65"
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
      "rank": 75,
      "ticker": "TYL",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Tyler Technologies has -3.6% YTD but +8.8% 1M momentum, with a P/E of 52.5 and analyst buy, driven by government software demand recovery.",
      "drivers": [
        "+8.8% 1M",
        "analyst buy",
        "low beta 0.73",
        "recent momentum reversal"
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
      "rank": 76,
      "ticker": "ERIE",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Erie Indemnity has strong recent momentum with a 1-month gain of +11.35% and 1-week +1.32%, a low beta of 0.22, and a dividend yield of 2.09%.",
      "drivers": [
        "1-month +11.35%",
        "beta 0.22",
        "dividend yield 2.09%",
        "momentum"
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
      "rank": 77,
      "ticker": "STE",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "1M +13.79%, YTD +5.63%, analyst buy score 1.62, P/E 30.98.",
      "drivers": [
        "+13.79% 1M",
        "YTD +5.63%",
        "an_score 1.62",
        "P/E 30.98"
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
      "rank": 78,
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
      "rank": 79,
      "ticker": "CLX",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "Massive 1M +29.73% on Q1 results with net sales +33%, P/E 19.95, dividend yield 4.51%, but margin pressure and Jefferies Hold.",
      "drivers": [
        "1M momentum +29.73%",
        "Dividend yield 4.51%",
        "P/E 19.95",
        "Q1 sales +33%"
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
      "rank": 80,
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
    },
    {
      "rank": 81,
      "ticker": "OMC",
      "signal": "buy",
      "confidence": 0.5,
      "rationale": "YTD +15.02%, 1M +13.62%, dividend 3.53%, but P/E 91.62 extremely high.",
      "drivers": [
        "Strong YTD and 1M returns",
        "Dividend yield 3.53%",
        "High P/E risk"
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
      "rank": 82,
      "ticker": "TSN",
      "signal": "buy",
      "confidence": 0.5,
      "rationale": "Decent 1M +12.62% and YTD +12.29%, dividend yield 3.27%, but high P/E 49.62 and analyst hold.",
      "drivers": [
        "1M momentum +12.62%",
        "Dividend yield 3.27%",
        "YTD +12.29%"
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
      "rank": 83,
      "ticker": "MOS",
      "signal": "buy",
      "confidence": 0.4,
      "rationale": "Mosaic has a +14.91% 1M rebound and a buy consensus (an_score 2.5). Despite a Q3 loss and phosphate uncertainty, the company is reducing costs and refinancing debt, with a 4.32% dividend yield providing a floor.",
      "drivers": [
        "+14.91% 1M rebound",
        "buy consensus (2.5)",
        "4.32% dividend yield",
        "cost reduction efforts"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "materials",
      "from_group_name": "Materials",
      "group_rank": 10
    }
  ]
};
