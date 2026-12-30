window.SIGNALS_DATA = {
  "updated": "2026-12-30 08:03",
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
  ],
  "momentum_picks": [],
  "previous_picks": [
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
  ]
};
