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
  "group": "nasdaq100",
  "group_name": "Nasdaq-100",
  "group_kind": "market",
  "note": "Picks from the 11 sector runs that are members of the Nasdaq-100; no separate AI run (too many stocks for one prompt).",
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
      "rank": 4,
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
      "rank": 5,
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
      "rank": 6,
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
      "rank": 7,
      "ticker": "PDD",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "1M +9.00%, P/E 9.64, Bernstein upgrade to Outperform citing 6.9x 2027 earnings per [investing.com](https://www.investing.com/news/stock-market-news/bernstein-gets-bullish-on-pdd-calls-it-a-vote-for-defensive-growth-5045945) \u2013 deep value with momentum.",
      "drivers": [
        "1M +9.00%",
        "P/E 9.64",
        "Bernstein upgrade",
        "6.9x 2027 earnings"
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
      "rank": 8,
      "ticker": "SHOP",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "YTD +2.03%, but 1W +11.71% showing recent momentum reversal, buy consensus, beta 2.68 high but e-commerce tailwind.",
      "drivers": [
        "1W +12%",
        "buy consensus",
        "e-commerce growth",
        "momentum shift"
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
      "rank": 9,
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
      "ticker": "PDD",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "Exceptional short-term momentum with +15.83% 1M and +9.03% 1W, low P/E of 10.09, and a buy consensus (an_score 1.74); negative beta (-0.114) offers portfolio diversification.",
      "drivers": [
        "+15.83% 1M",
        "+9.03% 1W",
        "P/E 10.09",
        "buy consensus (1.74)"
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
      "rank": 5,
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
      "rank": 6,
      "ticker": "CCEP",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "YTD +32.52%, P/E 22.34, analyst buy consensus 2.08, strong momentum.",
      "drivers": [
        "+32.52% YTD",
        "P/E 22.34",
        "buy consensus",
        "solid 1M +0.9%"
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
      "rank": 7,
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
      "rank": 8,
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
      "rank": 9,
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
      "rank": 10,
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
      "rank": 11,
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
      "rank": 12,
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
      "rank": 13,
      "ticker": "SHOP",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Shopify is up +8.05% in the past month and +13.84% in the past week with a +10.31% 1D surge, but a P/E of 98.94 and high beta of 2.678 make it speculative; the buy consensus (an_score 1.7) supports the momentum trade.",
      "drivers": [
        "+13.84% 1W gain",
        "+10.31% 1D gain",
        "buy consensus",
        "e-commerce growth"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 9
    }
  ]
};
