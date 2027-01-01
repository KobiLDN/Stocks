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
  "group": "nasdaq100",
  "group_name": "Nasdaq-100",
  "group_kind": "market",
  "note": "Picks from the 11 sector runs that are members of the Nasdaq-100; no separate AI run (too many stocks for one prompt).",
  "picks": [
    {
      "rank": 1,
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
      "rank": 2,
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
      "rank": 3,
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
      "rank": 4,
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
      "rank": 5,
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
      "rank": 6,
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
      "rank": 7,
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
      "rank": 8,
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
      "rank": 9,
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
      "rank": 10,
      "ticker": "SHOP",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "SHOP is up +6.9% YTD but +22.2% in the last month, with a buy consensus and P/E of 105.6, reflecting high growth expectations.",
      "drivers": [
        "+22.2% 1M",
        "buy consensus",
        "P/E 105.6"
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
      "rank": 11,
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
      "rank": 3,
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
      "rank": 4,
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
      "rank": 5,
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
      "rank": 6,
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
      "rank": 7,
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
      "rank": 8,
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
      "rank": 9,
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
      "rank": 10,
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
      "rank": 11,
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
      "rank": 12,
      "ticker": "CRWV",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "CoreWeave is down 21.16% YTD but up 27.88% in the last month, with a P/E of null (negative earnings), but the buy consensus (score 1.82) and recent momentum in AI cloud services support a speculative pick.",
      "drivers": [
        "-21.16% YTD",
        "+27.88% 1M",
        "buy consensus",
        "AI cloud momentum"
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
      "rank": 13,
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
    }
  ]
};
