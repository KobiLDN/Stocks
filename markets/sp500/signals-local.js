window.SIGNALS_DATA = {
  "updated": "2027-01-01 08:02",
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
      "ticker": "BIIB",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "Biogen has +72% YTD, +18.43% 1M, and a buy consensus (an_score 1.78) driven by LEQEMBI Germany reimbursement, HSBC upgrade to hold, and Phase 2 diranersen data showing 38% slowing of decline at Week 96 [finance.yahoo.com](https://finance.yahoo.com/markets/stocks/articles/biogen-biib-upgraded-buy-heres-160004453.html).",
      "drivers": [
        "+72% YTD",
        "+18.43% 1M",
        "buy consensus",
        "LEQEMBI reimbursement",
        "diranersen Phase 2 data"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": "strong_buy",
      "momentum_score": 1.0,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 2
    },
    {
      "rank": 2,
      "ticker": "CSCO",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "CSCO has rallied +77.6% YTD and +32.1% in the last month, with a reasonable P/E of 35.7 and a 1.25% dividend yield, benefiting from AI-driven networking demand. According to [tipranks.com](https://www.tipranks.com/news/article/3-buy-rated-cybersecurity-stocks-trading-above-wall-street-price-targets-heading-into-2027), CSCO carries a Moderate Buy rating with upside potential.",
      "drivers": [
        "+77.6% YTD",
        "P/E 35.7",
        "1.25% dividend yield",
        "AI networking catalyst"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "strong_buy",
      "momentum_score": 1.0,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 1
    },
    {
      "rank": 3,
      "ticker": "EQIX",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Equinix has surged +40% YTD and +3.89% in the last month, with a massive $103.9B market cap and strong data center demand as a key catalyst.",
      "drivers": [
        "+40% YTD",
        "+3.89% 1M",
        "data center demand",
        "low short interest 2.02%"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": "strong_buy",
      "momentum_score": 1.0,
      "from_group": "real-estate",
      "from_group_name": "Real Estate",
      "group_rank": 1
    },
    {
      "rank": 4,
      "ticker": "MO",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Altria has strong YTD momentum (+41.33%), a low P/E of 15.8, and a high dividend yield of 5.8%, with recent news of a best and final offer for Imperial Brands and a raised 2026 full-year earnings guidance.",
      "drivers": [
        "+41% YTD",
        "P/E 15.8",
        "dividend 5.8%",
        "Imperial Brands bid catalyst"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": "strong_buy",
      "momentum_score": 1.0,
      "from_group": "consumer-staples",
      "from_group_name": "Consumer Staples",
      "group_rank": 1
    },
    {
      "rank": 5,
      "ticker": "VST",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Analyst strong_buy score 1.36, 1M +6.02%, P/E 18.25; signed 20-year Amazon PPA for 1,872 MW and joint nuclear study, analysts raised targets to $215.",
      "drivers": [
        "strong_buy consensus",
        "20-year Amazon PPA",
        "nuclear study with X-energy",
        "1M momentum +6%"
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
      "ticker": "ILMN",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "Illumina has +77% YTD, +11.60% 1M, and a buy consensus (an_score 2.5) with strong momentum and a P/E of 40, reflecting robust demand for sequencing tools.",
      "drivers": [
        "+77% YTD",
        "+11.60% 1M",
        "buy consensus",
        "strong momentum"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "strong_buy",
      "momentum_score": 1.0,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 3
    },
    {
      "rank": 7,
      "ticker": "AMZN",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "P/E 21.83, +2.87% 1M, +16.98% YTD, strong_buy consensus (score 1.32); broadline retail leader with solid fundamentals.",
      "drivers": [
        "strong_buy consensus",
        "+16.98% YTD",
        "P/E 21.83",
        "+2.87% 1M"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": "strong_buy",
      "momentum_score": 0.693,
      "from_group": "consumer-discretionary",
      "from_group_name": "Consumer Discretionary",
      "group_rank": 10
    },
    {
      "rank": 8,
      "ticker": "AMT",
      "signal": "strong_buy",
      "confidence": 0.82,
      "rationale": "American Tower is up +16% YTD and +8.45% 1M, with a strong buy rating (score 1.5), a DISH settlement catalyst, and low leverage at 4.9x.",
      "drivers": [
        "+8.45% 1M",
        "strong_buy analyst",
        "DISH settlement catalyst",
        "low leverage 4.9x"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": "strong_buy",
      "momentum_score": 0.652,
      "from_group": "real-estate",
      "from_group_name": "Real Estate",
      "group_rank": 4
    },
    {
      "rank": 9,
      "ticker": "FCX",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "FCX surged +12.53% in 1D and +10% in 1W on copper tariff news; +11.88% YTD, P/E 23.66, strong momentum.",
      "drivers": [
        "+12.53% 1D",
        "+10% 1W",
        "copper tariff catalyst",
        "P/E 23.66"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": "buy",
      "momentum_score": 0.849,
      "from_group": "materials",
      "from_group_name": "Materials",
      "group_rank": 2
    },
    {
      "rank": 10,
      "ticker": "FFIV",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "FFIV surged +82.7% YTD and +39.9% in the last month, with a P/E of 36.2, and was highlighted as a beneficiary of the cybersecurity rally in [investing.com](https://www.investing.com/news/stock-market-news/palo-altos-raised-sales-forecast-powers-cybersecurity-stock-rally-5038632).",
      "drivers": [
        "+39.9% 1M",
        "P/E 36.2",
        "cybersecurity tailwind"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "strong_buy",
      "momentum_score": 1.0,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 2
    },
    {
      "rank": 11,
      "ticker": "IRM",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Iron Mountain gained +40% YTD and +6.64% in the last month, with a P/E of 73.67 reflecting high growth expectations in data management.",
      "drivers": [
        "+40% YTD",
        "+6.64% 1M",
        "data center demand",
        "strong momentum"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "strong_buy",
      "momentum_score": 1.0,
      "from_group": "real-estate",
      "from_group_name": "Real Estate",
      "group_rank": 2
    },
    {
      "rank": 12,
      "ticker": "PM",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Philip Morris shows solid momentum (+18.57% YTD, +3.13% 1M), a reasonable P/E of 26.82, a dividend yield of 3.48%, and very low short interest of 0.81%, with a 'buy' analyst consensus.",
      "drivers": [
        "+18.6% YTD",
        "P/E 26.8",
        "dividend 3.48%",
        "low short interest 0.81%"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": "strong_buy",
      "momentum_score": 0.758,
      "from_group": "consumer-staples",
      "from_group_name": "Consumer Staples",
      "group_rank": 2
    },
    {
      "rank": 13,
      "ticker": "VLO",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Valero is up 3.2% on refinery tailwinds and geopolitical supply risk; YTD +136.84%, P/E 8.62, with strong refining margins and a large share repurchase authorization.",
      "drivers": [
        "+136.84% YTD",
        "P/E 8.62",
        "strong refining margins",
        "share repurchase authorization"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "strong_buy",
      "momentum_score": 1.0,
      "from_group": "energy",
      "from_group_name": "Energy",
      "group_rank": 2
    },
    {
      "rank": 14,
      "ticker": "VZ",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Verizon leads the sector with +33.97% YTD and a 5.53% dividend yield, combined with a low P/E of 13.05 and low beta of 0.24, making it a defensive income play with strong momentum.",
      "drivers": [
        "+33.97% YTD",
        "5.53% dividend yield",
        "P/E 13.05",
        "low beta 0.24"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "strong_buy",
      "momentum_score": 1.0,
      "from_group": "communication-services",
      "from_group_name": "Communication Services",
      "group_rank": 3
    },
    {
      "rank": 15,
      "ticker": "IQV",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "IQVIA has +21% YTD, +8.15% 1M, a P/E of 33, and a buy consensus (an_score 2.5) with no analyst rating data but strong fundamental momentum in life sciences tools.",
      "drivers": [
        "+21% YTD",
        "+8.15% 1M",
        "P/E 33",
        "strong 1M momentum"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "strong_buy",
      "momentum_score": 0.861,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 4
    },
    {
      "rank": 16,
      "ticker": "GM",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "P/E 19.76, +5.71% 1M, +12.04% YTD, analyst buy score 1.52; solid momentum and reasonable valuation.",
      "drivers": [
        "P/E 19.76",
        "+5.71% 1M",
        "+12.04% YTD",
        "analyst score 1.52"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.86,
      "from_group": "consumer-discretionary",
      "from_group_name": "Consumer Discretionary",
      "group_rank": 5
    },
    {
      "rank": 17,
      "ticker": "MCD",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "P/E 22.83, +6.15% 1M, 2.68% dividend yield, low beta 0.399; defensive strength with recent momentum.",
      "drivers": [
        "+6.15% 1M",
        "P/E 22.83",
        "2.68% dividend",
        "beta 0.399"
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
      "rank": 18,
      "ticker": "LMT",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "+33% YTD, +5% 1M, P/E 22, analyst buy; F-35 and missile defence programmes underpin long-term revenue.",
      "drivers": [
        "Attractive P/E",
        "Strong YTD",
        "Analyst buy",
        "Programme backlog"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "strong_buy",
      "momentum_score": 1.0,
      "from_group": "industrials",
      "from_group_name": "Industrials",
      "group_rank": 9
    },
    {
      "rank": 19,
      "ticker": "PSX",
      "signal": "buy",
      "confidence": 0.78,
      "rationale": "Phillips 66 has YTD +106.98%, P/E 8.35, and a 2.04% dividend yield, benefiting from record refining margins and strong sector momentum.",
      "drivers": [
        "+106.98% YTD",
        "P/E 8.35",
        "dividend yield 2.04%",
        "record refining margins"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "strong_buy",
      "momentum_score": 1.0,
      "from_group": "energy",
      "from_group_name": "Energy",
      "group_rank": 3
    },
    {
      "rank": 20,
      "ticker": "WELL",
      "signal": "buy",
      "confidence": 0.78,
      "rationale": "Welltower delivered +40% YTD and +6.21% 1M, with a strong buy analyst consensus (score 1.59) and favorable demographics in healthcare REITs.",
      "drivers": [
        "+40% YTD",
        "+6.21% 1M",
        "analyst consensus strong_buy",
        "healthcare REIT demand"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "strong_buy",
      "momentum_score": 1.0,
      "from_group": "real-estate",
      "from_group_name": "Real Estate",
      "group_rank": 3
    },
    {
      "rank": 21,
      "ticker": "APP",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "AppLovin has strong analyst support ('strong_buy' consensus) and a +15.29% monthly gain, with catalysts including a $1.5B Criteo acquisition and $1.4B free cash flow, though high beta (2.212) and short interest (4.41%) add risk.",
      "drivers": [
        "strong_buy consensus",
        "+15.29% 1M",
        "$1.5B Criteo deal",
        "high beta 2.212"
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
      "rank": 22,
      "ticker": "OKTA",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "OKTA soared +187.9% YTD and +20.7% in the last month, with a strong buy consensus per [tipranks.com](https://www.tipranks.com/news/article/3-buy-rated-cybersecurity-stocks-trading-above-wall-street-price-targets-heading-into-2027) and robust enterprise demand, though P/E is elevated at 135.3.",
      "drivers": [
        "+187.9% YTD",
        "strong buy consensus",
        "enterprise demand",
        "P/E 135.3"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": "strong_buy",
      "momentum_score": 1.0,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 4
    },
    {
      "rank": 23,
      "ticker": "UHS",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Universal Health Services has -10% YTD but +10.42% 1M, a low P/E of 8.05, and a market cap of $11.2B, offering value with recent momentum and no analyst consensus data.",
      "drivers": [
        "+10.42% 1M",
        "P/E 8.05",
        "value play",
        "recent momentum"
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
      "rank": 24,
      "ticker": "DPZ",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "P/E 20.83, +8.10% 1M, 2.11% dividend yield, analyst buy; positive momentum in quick-service restaurant space.",
      "drivers": [
        "+8.10% 1M",
        "P/E 20.83",
        "2.11% dividend",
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
      "rank": 25,
      "ticker": "META",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "Meta Platforms has a 'strong_buy' consensus with a low P/E of 23.99 and +6.88% YTD, supported by strong advertising revenue and AI investments, though recent weekly weakness (-4.58%) is a minor concern.",
      "drivers": [
        "strong_buy consensus",
        "P/E 23.99",
        "+6.88% YTD",
        "advertising strength"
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
      "rank": 26,
      "ticker": "TRGP",
      "signal": "strong_buy",
      "confidence": 0.73,
      "rationale": "Targa Resources has YTD +71.91%, a strong_buy analyst consensus (score 1.26), and benefits from robust NGL demand and infrastructure expansion.",
      "drivers": [
        "+71.91% YTD",
        "strong_buy consensus",
        "analyst score 1.26",
        "NGL demand"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": "strong_buy",
      "momentum_score": 1.0,
      "from_group": "energy",
      "from_group_name": "Energy",
      "group_rank": 5
    },
    {
      "rank": 27,
      "ticker": "CCI",
      "signal": "buy",
      "confidence": 0.72,
      "rationale": "Crown Castle gained +5% YTD and +7.08% 1M, with a buy rating (score 2.17) and a SpaceX tower deal catalyst boosting growth outlook.",
      "drivers": [
        "+7.08% 1M",
        "buy analyst",
        "SpaceX tower deal catalyst",
        "dividend yield 4.78%"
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
      "rank": 28,
      "ticker": "CHTR",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Charter Communications has rallied +20.97% in the last month despite a -14.89% YTD, with a low P/E of 16.7 and multiple analyst upgrades (BofA, Citi, TD Cowen), though short interest is very high at 31.82%.",
      "drivers": [
        "+20.97% 1M",
        "P/E 16.7",
        "analyst upgrades",
        "high short interest 31.82%"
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
      "rank": 29,
      "ticker": "HCA",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "HCA Healthcare has +10% YTD, +9.30% 1M, a P/E of 16.87, and a buy consensus (an_score 2.15) with strong hospital utilization trends supporting earnings.",
      "drivers": [
        "+9.30% 1M",
        "P/E 16.87",
        "buy consensus",
        "hospital utilization"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.696,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 6
    },
    {
      "rank": 30,
      "ticker": "WMB",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "Williams Companies has a strong_buy consensus (score 1.40), YTD +24.44%, and a 2.89% dividend yield, supported by stable natural gas transportation demand.",
      "drivers": [
        "strong_buy consensus",
        "analyst score 1.40",
        "YTD +24.44%",
        "dividend yield 2.89%"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": "strong_buy",
      "momentum_score": 0.998,
      "from_group": "energy",
      "from_group_name": "Energy",
      "group_rank": 6
    },
    {
      "rank": 31,
      "ticker": "SBAC",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "SBA Communications is up +4.04% 1M, with a P/E of 19.81 (cheapest among tower REITs) and a SpaceX catalyst, though YTD is slightly negative.",
      "drivers": [
        "+4.04% 1M",
        "low P/E 19.81",
        "SpaceX catalyst",
        "tower REIT demand"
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
      "rank": 32,
      "ticker": "OKE",
      "signal": "buy",
      "confidence": 0.68,
      "rationale": "Oneok has YTD +32.78%, P/E 14.44, and a 4.6% dividend yield, with strong momentum in natural gas storage and transportation.",
      "drivers": [
        "YTD +32.78%",
        "P/E 14.44",
        "dividend yield 4.6%",
        "natural gas infrastructure"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "strong_buy",
      "momentum_score": 1.0,
      "from_group": "energy",
      "from_group_name": "Energy",
      "group_rank": 7
    },
    {
      "rank": 33,
      "ticker": "FTNT",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "FTNT skyrocketed +169.1% YTD and +46.9% in the last month, but analyst consensus is hold; P/E is 69.8. It was part of the cybersecurity rally mentioned in [investing.com](https://www.investing.com/news/stock-market-news/palo-altos-raised-sales-forecast-powers-cybersecurity-stock-rally-5038632).",
      "drivers": [
        "+169.1% YTD",
        "+46.9% 1M",
        "P/E 69.8",
        "hold consensus"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "strong_buy",
      "momentum_score": 1.0,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 6
    },
    {
      "rank": 34,
      "ticker": "MNST",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Monster Beverage has solid YTD (+14.39%) and 1M (+3.27%) returns, a 'buy' analyst consensus, and a low short interest of 3.93%, though its P/E of 39.86 is elevated.",
      "drivers": [
        "+14.4% YTD",
        "+3.3% 1M",
        "analyst consensus buy",
        "short interest 3.93%"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "strong_buy",
      "momentum_score": 0.587,
      "from_group": "consumer-staples",
      "from_group_name": "Consumer Staples",
      "group_rank": 6
    },
    {
      "rank": 35,
      "ticker": "XEL",
      "signal": "strong_buy",
      "confidence": 0.65,
      "rationale": "Analyst strong_buy score 1.43, YTD +9.64%, P/E 18.31, div yield 3.02%; regulated utility with clean energy transition strategy.",
      "drivers": [
        "strong_buy consensus",
        "P/E 18.3",
        "3% yield",
        "regulated stability"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": "buy",
      "momentum_score": 0.689,
      "from_group": "utilities",
      "from_group_name": "Utilities",
      "group_rank": 7
    },
    {
      "rank": 36,
      "ticker": "D",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "YTD +16.65%, analyst buy score 2.5, div yield 4.07%, P/E 21.67; solid regulated multi-utility with attractive yield.",
      "drivers": [
        "+17% YTD",
        "4.1% dividend yield",
        "buy rating",
        "regulated earnings"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "strong_buy",
      "momentum_score": 0.68,
      "from_group": "utilities",
      "from_group_name": "Utilities",
      "group_rank": 9
    },
    {
      "rank": 37,
      "ticker": "TKO",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "TKO Group has gained +6.98% YTD and +8.98% in the last month, with a low beta of 0.619, but a high P/E of 58.86 and elevated short interest of 11.22% warrant caution.",
      "drivers": [
        "+6.98% YTD",
        "+8.98% 1M",
        "low beta 0.619",
        "high P/E 58.86"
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
      "rank": 38,
      "ticker": "CPAY",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "CPAY: +53.48% YTD, +2.86% 1M, P/E 25.39, analyst Buy, payment processing leader.",
      "drivers": [
        "53.5% YTD",
        "2.9% 1M",
        "P/E 25.4",
        "analyst Buy"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "strong_buy",
      "momentum_score": 1.0,
      "from_group": "financials",
      "from_group_name": "Financials",
      "group_rank": 10
    },
    {
      "rank": 39,
      "ticker": "AKAM",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "AKAM rose +40.5% YTD and +27.1% in the last month, with a buy consensus and P/E of 47.7, but short interest is high at 22.3%.",
      "drivers": [
        "+40.5% YTD",
        "+27.1% 1M",
        "buy consensus",
        "short interest 22.3%"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "strong_buy",
      "momentum_score": 1.0,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 7
    },
    {
      "rank": 40,
      "ticker": "AXON",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "-26% YTD but +20% 1M, P/E 136 high, but BofA maintains Buy; Dedrone delays are timing, federal demand solid.",
      "drivers": [
        "1M bounce",
        "Analyst buy",
        "Timing issue catalyst",
        "Federal drone demand"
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
      "rank": 41,
      "ticker": "TSN",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Tyson Foods has positive YTD (+13.31%) and 1M (+4.14%) momentum, a 'buy' analyst rating, and a 3.24% dividend yield, though its P/E of 49.77 is high.",
      "drivers": [
        "+13.3% YTD",
        "+4.1% 1M",
        "analyst consensus buy",
        "dividend 3.24%"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "strong_buy",
      "momentum_score": 0.543,
      "from_group": "consumer-staples",
      "from_group_name": "Consumer Staples",
      "group_rank": 7
    },
    {
      "rank": 42,
      "ticker": "CEG",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "YTD -23.91% but 1M +5.43%, analyst buy score 1.77, P/E 21.48; AI data centre power demand catalyst expected to drive rebound.",
      "drivers": [
        "AI data centre demand",
        "analyst buy",
        "1M momentum +5%",
        "potential turnaround"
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
      "rank": 43,
      "ticker": "DG",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Dollar General shows positive YTD (+8.09%) and 1M (+4.74%) returns, a low P/E of 17.85, a 1.68% dividend yield, and a 'buy' analyst consensus with low short interest of 2.52%.",
      "drivers": [
        "+8.1% YTD",
        "+4.7% 1M",
        "P/E 17.9",
        "low short interest 2.52%"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.578,
      "from_group": "consumer-staples",
      "from_group_name": "Consumer Staples",
      "group_rank": 8
    },
    {
      "rank": 44,
      "ticker": "SKYD",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Skydance has bounced +22.92% in the last month despite a -38.85% YTD, with a 2.49% dividend yield, but a 'hold' consensus and high beta of 1.679 suggest speculative recovery potential.",
      "drivers": [
        "+22.92% 1M",
        "2.49% dividend yield",
        "high beta 1.679",
        "hold consensus"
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
      "rank": 45,
      "ticker": "DLTR",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "Dollar Tree has strong YTD (+19.86%) and 1M (+3.40%) gains, a P/E of 18.62, and a 'hold' analyst consensus, but benefits from discount retail momentum.",
      "drivers": [
        "+19.9% YTD",
        "+3.4% 1M",
        "P/E 18.6",
        "discount retail momentum"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "strong_buy",
      "momentum_score": 0.811,
      "from_group": "consumer-staples",
      "from_group_name": "Consumer Staples",
      "group_rank": 9
    },
    {
      "rank": 46,
      "ticker": "NEM",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "NEM P/E 12.29, analyst score 1.60 (buy), +7.07% YTD; gold as safe-haven amid macro uncertainty.",
      "drivers": [
        "P/E 12.29",
        "analyst score 1.60",
        "+7.07% YTD",
        "gold safe-haven"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.505,
      "from_group": "materials",
      "from_group_name": "Materials",
      "group_rank": 10
    },
    {
      "rank": 47,
      "ticker": "NRG",
      "signal": "strong_buy",
      "confidence": 0.55,
      "rationale": "Analyst strong_buy score 1.47, 1M +3.29%, P/E 18.33; deep value after -33% YTD, potential turnaround in independent power space.",
      "drivers": [
        "strong_buy consensus",
        "deep value post -33%",
        "P/E 18.3",
        "1M positive"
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
      "rank": 48,
      "ticker": "P",
      "signal": "buy",
      "confidence": 0.5,
      "rationale": "P gained +103.0% YTD and +22.0% in the last month, with a buy consensus but a very high P/E of 158.2.",
      "drivers": [
        "+103.0% YTD",
        "+22.0% 1M",
        "buy consensus",
        "P/E 158.2"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "strong_buy",
      "momentum_score": 1.0,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 9
    },
    {
      "rank": 49,
      "ticker": "CASY",
      "signal": "buy",
      "confidence": 0.5,
      "rationale": "Casey's has exceptional YTD (+39.16%) and 1M (+10.85%) returns, a 'buy' analyst consensus, but a high P/E of 36.19 and elevated short interest of 7.15% warrant caution.",
      "drivers": [
        "+39.2% YTD",
        "+10.9% 1M",
        "analyst consensus buy",
        "high P/E 36.2"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "strong_buy",
      "momentum_score": 1.0,
      "from_group": "consumer-staples",
      "from_group_name": "Consumer Staples",
      "group_rank": 10
    },
    {
      "rank": 50,
      "ticker": "PANW",
      "signal": "buy",
      "confidence": 0.4,
      "rationale": "PANW surged +179.1% YTD and +29.3% in the last month, with a buy consensus, but its P/E of 902 is extremely stretched. According to [finance.yahoo.com](https://finance.yahoo.com/markets/stocks/articles/palo-alto-stock-closes-above-123217742.html), the stock closed above $500 for the first time but valuation concerns persist.",
      "drivers": [
        "+179.1% YTD",
        "+29.3% 1M",
        "buy consensus",
        "P/E 902"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "strong_buy",
      "momentum_score": 1.0,
      "from_group": "technology",
      "from_group_name": "Technology",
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
      "rationale": "Strong buy consensus with an analyst score of 1.32, +18.70% YTD, and a reasonable P/E of 22.13; recent news of a UK Autos launch and a raised Oppenheimer price target to $310 provide fresh catalysts.",
      "drivers": [
        "strong_buy consensus (an_score 1.32)",
        "+18.70% YTD",
        "P/E 22.13",
        "UK Autos expansion & Oppenheimer target raise"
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
      "ticker": "EQIX",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "Data center REIT with +42.77% YTD, +8.85% 1M, strong_buy consensus (an_score 1.45) and soaring demand for digital infrastructure.",
      "drivers": [
        "+42.77% YTD",
        "+8.85% 1M",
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
      "rank": 3,
      "ticker": "TRGP",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "TRGP has a strong_buy consensus (an_score 1.26), +76.79% YTD, and a 14.11% 1-month gain. The company hit a new 52-week high on record Permian volumes and raised 2026 EBITDA guidance to at least $6B, with plans for a 20% dividend hike in 2027.",
      "drivers": [
        "strong_buy consensus",
        "+76.79% YTD",
        "record Permian volumes",
        "20% dividend hike planned"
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
      "ticker": "BIIB",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "YTD +73.80%, 1M +15.77%, upgraded to Outperform by BMO Capital with a $350 target on Leqembi uptake and pipeline catalysts; forward P/E ~21x is reasonable given growth.",
      "drivers": [
        "+73.8% YTD",
        "BMO upgrade to Outperform",
        "Leqembi at-home launch in China",
        "litifilimab CLE approval path"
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
      "rank": 5,
      "ticker": "META",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "META has strong momentum with +14.89% in the past month and +9.76% YTD, supported by a strong_buy consensus (an_score 1.4) and a reasonable P/E of 24.64. The company continues to benefit from robust digital ad spending and AI-driven engagement.",
      "drivers": [
        "+14.89% 1M momentum",
        "strong_buy consensus",
        "P/E 24.64",
        "digital ad tailwinds"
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
      "ticker": "NUE",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Nucor leads with +75.46% YTD, +10.56% 1M momentum, P/E 18.27, and a strong_buy analyst consensus (score 1.47), driven by robust steel demand and pricing power.",
      "drivers": [
        "+75.46% YTD",
        "strong_buy consensus",
        "P/E 18.27",
        "strong 1M momentum +10.56%"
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
      "rank": 7,
      "ticker": "VST",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Vistra has the best analyst score (1.36, strong_buy) and a 19.88% 1-month surge driven by a 20-year Amazon PPA and X-energy reactor study, with P/E of 19.84 and low short interest of 3.1%.",
      "drivers": [
        "strong_buy consensus",
        "19.88% 1M momentum",
        "Amazon 20-year PPA catalyst",
        "low short interest 3.1%"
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
      "rank": 8,
      "ticker": "AMT",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Telecom tower REIT with +18.97% YTD, +9.59% 1M, strong_buy rating, new 52-week high, $2B buyback, and 3.56% dividend yield.",
      "drivers": [
        "+9.59% 1M",
        "strong_buy consensus",
        "$2B buyback",
        "3.56% dividend yield"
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
      "ticker": "GM",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "Buy-rated with an analyst score of 1.52, +12.42% YTD, and a P/E of 19.83; Argus raised its price target to $78 citing Q3 earnings beat and guidance raise, signaling strong management.",
      "drivers": [
        "buy consensus (an_score 1.52)",
        "+12.42% YTD",
        "P/E 19.83",
        "Argus PT raise to $78 on Q3 beat"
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
      "rank": 10,
      "ticker": "VLO",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "VLO surged +136.32% YTD with a 14.67% 1-month gain, P/E of 8.59, and strong refining margins. Recent analyst upgrades (RBC, JPM, Goldman) and a large share buyback authorization support the bullish case.",
      "drivers": [
        "+136.32% YTD",
        "P/E 8.59",
        "analyst upgrades",
        "share buyback"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.544,
      "from_group": "energy",
      "from_group_name": "Energy",
      "group_rank": 2
    },
    {
      "rank": 11,
      "ticker": "ANET",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Arista Networks is up 77.61% YTD and 33.19% in the last month, with a P/E of 60.6 and a strong_buy analyst consensus (score 1.30), driven by demand for high-speed networking in AI data centers.",
      "drivers": [
        "+77.61% YTD",
        "+33.19% 1M",
        "strong_buy consensus",
        "AI networking demand"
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
      "rationale": "Data center REIT with +14.05% YTD, +3.43% 1M, strongest analyst score (1.38), low short interest (0.01%), and robust leasing demand.",
      "drivers": [
        "strong_buy (an_score 1.38)",
        "low short interest 0.01%",
        "data center growth",
        "+14.05% YTD"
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
      "ticker": "AVGO",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Broadcom is up 15.84% YTD and 27.65% in the last month, with a P/E of 42.75 and a strong_buy consensus (score 1.29), driven by AI chip demand and networking growth.",
      "drivers": [
        "+15.84% YTD",
        "+27.65% 1M",
        "strong_buy consensus",
        "AI chip demand"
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
      "rank": 14,
      "ticker": "APP",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "APP surged +23.73% in the past month and +70.07% over 90 days, with a strong_buy consensus and a BTIG price target of $705 implying 43% upside. The pure-play AI ad platform story is gaining traction despite YTD weakness.",
      "drivers": [
        "+23.73% 1M momentum",
        "strong_buy consensus",
        "BTIG $705 PT",
        "AI ad platform pivot"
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
      "ticker": "CBOE",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Cboe Global Markets has surged +53% YTD and +8.5% in 1M, with a low beta of 0.34 and a P/E of 27.35, reflecting strong exchange volumes and data revenue growth.",
      "drivers": [
        "+53% YTD",
        "low beta 0.34",
        "P/E 27.35",
        "strong 1M momentum"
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
      "ticker": "CEG",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Constellation Energy has a buy consensus (1.77) and a 17.10% 1-month rebound after a 30% YTD decline, with long-term nuclear contracts extending into the 2040s and P/E of 22.41.",
      "drivers": [
        "17.10% 1M rebound",
        "buy consensus 1.77",
        "long-term nuclear PPAs",
        "P/E 22.41"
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
      "rank": 17,
      "ticker": "CSCO",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Cisco is up 78.43% YTD and 39.07% in the last month, with a P/E of 35.89 and a 1.24% dividend yield, benefiting from the post-quantum compute security upgrade cycle and strong demand for networking equipment.",
      "drivers": [
        "+78.43% YTD",
        "+39.07% 1M",
        "P/E 35.89",
        "post-quantum security catalyst"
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
      "rank": 18,
      "ticker": "MNST",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Upgraded to Overweight by Piper Sandler (PT $74) and to Buy by Deutsche Bank (PT $50); +4% in a month, +15.6% YTD, improving growth visibility.",
      "drivers": [
        "Analyst upgrades",
        "Monthly momentum",
        "Revenue growth beat",
        "Global shipment gains"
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
      "rank": 19,
      "ticker": "DPZ",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Buy-rated with an analyst score of 2.23, +7.20% 1M momentum, and a P/E of 21.05; strong short-term price action and a 2.08% dividend yield support a balanced risk/reward.",
      "drivers": [
        "+7.20% 1M momentum",
        "P/E 21.05",
        "dividend yield 2.08%",
        "buy consensus"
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
      "ticker": "IRM",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Data storage/records REIT with +42.52% YTD, +10.74% 1M, buy consensus (an_score 1.71), benefiting from secular data growth.",
      "drivers": [
        "+42.52% YTD",
        "+10.74% 1M",
        "buy consensus",
        "data demand"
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
      "rank": 21,
      "ticker": "PSX",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "PSX gained +108.23% YTD with an 8.15% 1-month move, P/E of 8.40, and a buy consensus. Refining tailwinds and strong earnings momentum make it attractive.",
      "drivers": [
        "+108.23% YTD",
        "P/E 8.40",
        "buy consensus",
        "refining tailwinds"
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
      "rank": 22,
      "ticker": "MPC",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "MPC returned +134.89% YTD with a 4.66% 1-month gain, P/E of 7.46, and a buy rating. Its low valuation and strong refining margins are key drivers.",
      "drivers": [
        "+134.89% YTD",
        "P/E 7.46",
        "buy rating",
        "strong refining margins"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.539,
      "from_group": "energy",
      "from_group_name": "Energy",
      "group_rank": 4
    },
    {
      "rank": 23,
      "ticker": "IQV",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "YTD +22.58%, 1M +10.79%, analyst consensus 'strong_buy' with an_score 1.43; P/E 33.6x reasonable for CRO leader benefiting from biotech R&D recovery.",
      "drivers": [
        "+22.6% YTD",
        "1M +10.8%",
        "strong_buy consensus",
        "CRO sector tailwind"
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
      "rank": 24,
      "ticker": "PLD",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Industrial/logistics REIT with +6.43% YTD, +4.57% 1M, buy consensus (an_score 1.71), P/E 29x, and e-commerce tailwinds.",
      "drivers": [
        "+4.57% 1M",
        "buy consensus",
        "P/E 29.0",
        "e-commerce demand"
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
      "rank": 25,
      "ticker": "ILMN",
      "signal": "buy",
      "confidence": 0.78,
      "rationale": "YTD +78.82%, 1M +14.00%, strong momentum in life sciences tools; P/E 40x elevated but justified by revenue acceleration and market leadership in sequencing.",
      "drivers": [
        "+78.8% YTD",
        "1M +14.0%",
        "strong momentum",
        "life sciences tools leader"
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
      "rank": 26,
      "ticker": "HUM",
      "signal": "buy",
      "confidence": 0.76,
      "rationale": "YTD +75.96%, 1M +10.10%, 1W +5.56%, strong managed care momentum; P/E 43x reflects earnings recovery, analyst consensus 'buy' with an_score 1.62.",
      "drivers": [
        "+76.0% YTD",
        "1M +10.1%",
        "strong momentum",
        "analyst consensus buy"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 4
    },
    {
      "rank": 27,
      "ticker": "PANW",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Palo Alto Networks is up 175.63% YTD and 38.43% in the last month, with a P/E of 890.72 reflecting extreme valuation, but the company's 39% revenue growth and 66% growth in next-gen security ARR, plus analyst upgrades (BofA $560 target) and strong demand for cybersecurity, make it a top momentum pick despite stretched multiples.",
      "drivers": [
        "+175.63% YTD",
        "+38.43% 1M",
        "39% revenue growth",
        "strong_buy analyst consensus"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.701,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 1
    },
    {
      "rank": 28,
      "ticker": "MO",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Bidding for Imperial Brands with Japan Tobacco; +43.5% YTD, P/E 16, dividend 5.7%, low short interest 2.4%.",
      "drivers": [
        "M&A catalyst",
        "Strong YTD return",
        "Low P/E",
        "High dividend yield"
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
      "rank": 29,
      "ticker": "TKO",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "TKO has strong_buy consensus with an average price target of $222.93, and +15.12% in the past month. The stock benefits from live sports and entertainment demand, with BTIG reiterating a Buy and $235 PT.",
      "drivers": [
        "strong_buy consensus",
        "+15.12% 1M",
        "BTIG Buy rating",
        "live sports demand"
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
      "ticker": "WELL",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Healthcare REIT with +43.76% YTD, +5.36% 1M, buy consensus (an_score 1.59), driven by aging demographics and medical office demand.",
      "drivers": [
        "+43.76% YTD",
        "+5.36% 1M",
        "buy consensus",
        "healthcare demand"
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
      "ticker": "WMB",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "WMB has a strong_buy consensus (an_score 1.40), +27.56% YTD, and an 11.76% 1-month gain. Its midstream infrastructure and stable cash flows support the positive outlook.",
      "drivers": [
        "strong_buy consensus",
        "+27.56% YTD",
        "11.76% 1-month gain",
        "stable cash flows"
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
      "rank": 32,
      "ticker": "CCI",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Telecom tower REIT with +7.73% YTD, +9.41% 1M, buy consensus (an_score 2.17), 4.67% dividend yield, and 5G deployment catalyst.",
      "drivers": [
        "+9.41% 1M",
        "buy consensus",
        "4.67% dividend yield",
        "5G catalyst"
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
      "ticker": "FOXA",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "FOXA gained +13.15% in the past month and +2.56% YTD, with a buy consensus (an_score 1.68) and a P/E of 15.73. The company benefits from strong political and sports advertising ahead of the midterm cycle.",
      "drivers": [
        "+13.15% 1M momentum",
        "buy consensus",
        "P/E 15.73",
        "political ad cycle"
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
      "ticker": "NRG",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "NRG Energy has a strong_buy consensus (1.47) and a 14.69% 1-month recovery from a 32% 1-year decline, with P/E of 18.81 and low short interest of 4.1%.",
      "drivers": [
        "strong_buy consensus",
        "14.69% 1M recovery",
        "P/E 18.81",
        "low short interest 4.1%"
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
      "rank": 35,
      "ticker": "CCL",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Buy-rated with an analyst score of 1.63, +6.04% 1M momentum, and a P/E of 13.82; cruise demand remains robust, supported by a 2.68% dividend yield and low valuation.",
      "drivers": [
        "buy consensus (an_score 1.63)",
        "+6.04% 1M momentum",
        "P/E 13.82",
        "dividend yield 2.68%"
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
      "ticker": "FFIV",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "F5 is up 79.02% YTD and 41.54% in the last month, with a P/E of 35.53, benefiting from increased demand for application delivery and security in a hybrid cloud environment.",
      "drivers": [
        "+79.02% YTD",
        "+41.54% 1M",
        "P/E 35.53",
        "hybrid cloud demand"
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
      "ticker": "OKE",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "OKE gained +36.24% YTD with an 8.73% 1-month move, P/E of 14.56, and a 4.49% dividend yield. The buy consensus and strong midstream performance are supportive.",
      "drivers": [
        "+36.24% YTD",
        "P/E 14.56",
        "4.49% dividend yield",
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
      "rank": 38,
      "ticker": "NDAQ",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Nasdaq has risen +20% YTD and +6.1% in 1M, with a P/E of 31.56 and a buy consensus (score 1.78), driven by growth in market services and anti-financial crime solutions.",
      "drivers": [
        "+20% YTD",
        "6.1% 1M gain",
        "buy consensus",
        "P/E 31.56"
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
      "rank": 39,
      "ticker": "ECHO",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "ECHO has a strong_buy consensus (an_score 1.4) and a very low P/E of 3.69, with +14.64% in the past month. The stock is attractively valued despite high short interest of 22.23%.",
      "drivers": [
        "strong_buy consensus",
        "P/E 3.69",
        "+14.64% 1M",
        "value play"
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
      "rank": 40,
      "ticker": "UDR",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Multi-family REIT with +9.54% YTD, +4.57% 1M, buy consensus (an_score 2.32), P/E 18.1x, and resilient rental demand.",
      "drivers": [
        "+4.57% 1M",
        "buy consensus",
        "P/E 18.07",
        "rental demand"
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
      "rank": 41,
      "ticker": "VTR",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Healthcare REIT with +21.38% YTD, +4.11% 1M, buy consensus (an_score 1.61), low beta 0.75, and stable medical office cash flows.",
      "drivers": [
        "+21.38% YTD",
        "+4.11% 1M",
        "buy consensus",
        "low beta 0.75"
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
      "rank": 42,
      "ticker": "MLM",
      "signal": "buy",
      "confidence": 0.68,
      "rationale": "Martin Marietta Materials has +4.49% 1M, buy consensus (score 1.79), and benefits from infrastructure spending and construction demand, despite a higher P/E of 42.24.",
      "drivers": [
        "buy consensus",
        "infrastructure demand",
        "positive 1M momentum +4.49%",
        "construction materials pricing"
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
      "rank": 43,
      "ticker": "FTNT",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Fortinet is up 161.94% YTD and 49.13% in the last month, with a P/E of 67.98, but the analyst consensus is 'hold' (score 2.89), suggesting caution despite strong momentum in the cybersecurity sector.",
      "drivers": [
        "+161.94% YTD",
        "+49.13% 1M",
        "P/E 67.98",
        "hold analyst consensus"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.647,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 3
    },
    {
      "rank": 44,
      "ticker": "CASY",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Exceptional momentum: +41.2% YTD, +8.8% in a month, P/E 36.7, analyst consensus buy (score 1.74).",
      "drivers": [
        "Strong YTD return",
        "Monthly momentum",
        "Bullish analyst consensus",
        "Low beta"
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
      "rank": 45,
      "ticker": "KMI",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "KMI is up +28.72% YTD with a 6.33% 1-month gain, P/E of 21.05, and a 3.49% dividend yield. The buy consensus and midstream stability underpin the pick.",
      "drivers": [
        "+28.72% YTD",
        "6.33% 1-month gain",
        "3.49% dividend yield",
        "buy consensus"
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
      "rank": 46,
      "ticker": "TPR",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Buy-rated with an analyst score of 1.77, +9.28% 1W momentum, and a P/E of 17.2; strong recent price action and a 1.38% dividend yield reflect positive consumer spending trends.",
      "drivers": [
        "+9.28% 1W momentum",
        "P/E 17.2",
        "buy consensus (an_score 1.77)",
        "dividend yield 1.38%"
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
      "rank": 47,
      "ticker": "AKAM",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Akamai is up 39.83% YTD and 34.63% in the last month, with a P/E of 47.47, but the short interest is high at 22.33%, indicating potential for a squeeze or caution.",
      "drivers": [
        "+39.83% YTD",
        "+34.63% 1M",
        "P/E 47.47",
        "high short interest 22.33%"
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
      "ticker": "CHTR",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "CHTR rallied +18.90% in the past month and +4.13% in the past week, with a P/E of 16.19. However, high short interest of 31.82% and a hold consensus suggest caution, but momentum is strong.",
      "drivers": [
        "+18.90% 1M momentum",
        "P/E 16.19",
        "31.82% short interest",
        "hold consensus"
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
      "ticker": "CVNA",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Buy consensus (an_score 2.0) with +13.81% 1M momentum, though P/E of 38.35 is elevated and short interest is high at 13.66%; recent news highlights growth but margin pressure.",
      "drivers": [
        "+13.81% 1M momentum",
        "buy consensus",
        "high short interest 13.66%",
        "P/E 38.35"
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
      "rank": 50,
      "ticker": "PWR",
      "signal": "strong_buy",
      "confidence": 0.6,
      "rationale": "YTD +58.68% and 1-month +15.26% with analyst strong_buy (score 1.44); P/E 60.56 is high but infrastructure and grid modernisation demand provide a strong catalyst.",
      "drivers": [
        "+58.68% YTD",
        "+15.26% 1M",
        "strong_buy 1.44",
        "grid infrastructure"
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
      "rank": 51,
      "ticker": "TPL",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "TPL is down -1.16% YTD but has a 7.27% 1-month rebound, P/E of 33.34, and no analyst coverage. Its unique land holdings in the Permian offer long-term value.",
      "drivers": [
        "7.27% 1-month rebound",
        "Permian land holdings",
        "long-term value",
        "no analyst coverage"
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
      "rank": 52,
      "ticker": "XEL",
      "signal": "strong_buy",
      "confidence": 0.6,
      "rationale": "Xcel Energy has a strong_buy consensus (1.43), 11.27% YTD, P/E of 18.59, and a 2.97% dividend yield, though short interest is elevated at 10.33%.",
      "drivers": [
        "strong_buy consensus",
        "P/E 18.59",
        "dividend yield 2.97%",
        "short interest 10.33%"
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
      "ticker": "HWM",
      "signal": "strong_buy",
      "confidence": 0.6,
      "rationale": "YTD +21.31% and 1-month +14.15% with analyst strong_buy (score 1.27); P/E 48.38 is elevated but aerospace content growth and strong margins support the rating.",
      "drivers": [
        "+21.31% YTD",
        "+14.15% 1M",
        "strong_buy 1.27",
        "aerospace content"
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
      "rank": 54,
      "ticker": "P",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Everpure is up 102.42% YTD and 33.69% in the last month, with a P/E of 157.72, reflecting high growth expectations in the technology hardware space.",
      "drivers": [
        "+102.42% YTD",
        "+33.69% 1M",
        "P/E 157.72",
        "high growth momentum"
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
      "rank": 55,
      "ticker": "AXON",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "1-month +18.20% despite YTD -24.35%; analyst consensus buy (score 1.73) but P/E of 138.14 is stretched; Q3 revenue grew 28% YoY and software revenue +43%.",
      "drivers": [
        "+18.20% 1M",
        "buy consensus 1.73",
        "Q3 revenue +28%",
        "software revenue +43%"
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
      "rank": 56,
      "ticker": "TSN",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "Recent momentum: +3.7% in a week, +3% in a month, +13.9% YTD, P/E 50.4 but dividend 3.2%, analyst buy consensus.",
      "drivers": [
        "Weekly momentum",
        "Monthly momentum",
        "Dividend yield",
        "Analyst buy rating"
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
      "rank": 57,
      "ticker": "MRNA",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "YTD +751.14%, 1M +9.78%, 1D +6.89%, extraordinary momentum driven by pandemic resurgence; P/E negative, high risk but strong short-term catalyst.",
      "drivers": [
        "+751% YTD",
        "1M +9.8%",
        "pandemic catalyst",
        "high momentum"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "strong_buy",
      "momentum_score": 1.0,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 10
    },
    {
      "rank": 58,
      "ticker": "DG",
      "signal": "buy",
      "confidence": 0.5,
      "rationale": "Recent recovery: +3.7% in a month, +2.5% in a week, P/E 18.1, low beta 0.17, dividend 1.6%, analyst buy (score 2.19).",
      "drivers": [
        "Monthly momentum",
        "Low P/E",
        "Low beta",
        "Analyst buy consensus"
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
      "rank": 59,
      "ticker": "MOS",
      "signal": "buy",
      "confidence": 0.5,
      "rationale": "Mosaic has +5.91% 1M, 3.99% dividend yield, but hold consensus (score 2.55) and -4.97% YTD; fertilizer demand and crop prices are supportive but earnings visibility is low.",
      "drivers": [
        "+5.91% 1M",
        "3.99% dividend yield",
        "hold consensus",
        "fertilizer demand"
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
      "ticker": "SKYD",
      "signal": "buy",
      "confidence": 0.5,
      "rationale": "SKYD surged +31.87% in the past month driven by the Harry Potter series record of 46.8M viewers and record HBO Max signups. However, the stock is down -33.90% YTD with a hold consensus, making it a high-risk momentum trade.",
      "drivers": [
        "+31.87% 1M momentum",
        "Harry Potter record 46.8M viewers",
        "hold consensus",
        "high risk"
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
      "rank": 61,
      "ticker": "SJM",
      "signal": "buy",
      "confidence": 0.45,
      "rationale": "Strong YTD +38.5%, +3.5% in a week, +2.7% in a month, P/E 59.2 but dividend 3.4%, analyst buy (score 2.15).",
      "drivers": [
        "Strong YTD",
        "Weekly momentum",
        "Dividend yield",
        "Analyst buy rating"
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
      "ticker": "RDDT",
      "signal": "buy",
      "confidence": 0.45,
      "rationale": "RDDT gained +14.75% in the past month but is down -53.16% YTD, with a buy consensus and P/E of 21.97. High beta of 2.165 and short interest of 16.9% indicate speculative interest, but recent momentum is positive.",
      "drivers": [
        "+14.75% 1M momentum",
        "buy consensus",
        "P/E 21.97",
        "high beta"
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
