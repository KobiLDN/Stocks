window.SIGNALS_DATA = {
  "updated": "2026-12-18 08:02",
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
      "ticker": "META",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "Strong momentum with +13.81% 1-month and +8.47% 1-week gains, P/E 24.01, and a strong_buy consensus (an_score 1.4). Recent analyst reiterations and a 21% upside target support the bullish view.",
      "drivers": [
        "+13.81% 1M momentum",
        "strong_buy consensus",
        "low P/E 24",
        "analyst upside +21%"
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
      "rank": 2,
      "ticker": "WDC",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "YTD +120.95%, 1M +34.20%, P/E 13.37 \u2014 strong momentum with reasonable valuation; analyst consensus strong_buy.",
      "drivers": [
        "YTD +120.95%",
        "P/E 13.37",
        "1M +34.20%",
        "strong_buy consensus"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 1
    },
    {
      "rank": 3,
      "ticker": "STX",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "YTD +129.80%, 1W +25.01%, P/E 33.08 \u2014 exceptional short-term momentum driven by HDD demand; strong_buy consensus.",
      "drivers": [
        "YTD +129.80%",
        "1W +25.01%",
        "strong_buy consensus",
        "HDD demand"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": "buy",
      "momentum_score": 0.518,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 2
    },
    {
      "rank": 4,
      "ticker": "CSCO",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "YTD +65.57%, 1M +31.66%, P/E 33.3 \u2014 networking demand and AI infrastructure tailwinds; buy consensus.",
      "drivers": [
        "YTD +65.57%",
        "1M +31.66%",
        "buy consensus",
        "AI networking tailwinds"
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
      "rank": 5,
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
      "rank": 6,
      "ticker": "FTNT",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "YTD +126.02%, 1M +44.16%, P/E 58.65 \u2014 cybersecurity demand surge; hold consensus but strong price momentum.",
      "drivers": [
        "YTD +126.02%",
        "1M +44.16%",
        "cybersecurity demand",
        "strong momentum"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.503,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 6
    },
    {
      "rank": 7,
      "ticker": "AXON",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Down 39% from highs but +38.86% 1M bounce on TD Cowen's $650 target (66% upside); revenue grew 28% YoY, and analysts maintain buy (score 1.73) despite high trailing P/E 133, seeing the sell-off as overdone.",
      "drivers": [
        "+38.86% 1M bounce",
        "TD Cowen $650 target (66% upside)",
        "28% YoY revenue growth",
        "buy consensus an_score 1.73"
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
      "rank": 8,
      "ticker": "BKR",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "BKR has a strong_buy consensus (an_score 1.5), a P/E of 15.56, and a 2.01% yield, with +2% YTD and a recent +3% one-day bounce suggesting momentum.",
      "drivers": [
        "strong_buy consensus",
        "P/E 15.56",
        "2.01% dividend yield",
        "recent bounce"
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
      "rank": 9,
      "ticker": "APP",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "1-month +12.82%, strong_buy consensus (an_score 1.5), with recent analyst upgrades and target raises. High beta 2.212 reflects growth risk but momentum is positive.",
      "drivers": [
        "+12.82% 1M",
        "strong_buy consensus",
        "analyst upgrades",
        "high beta growth"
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
      "rank": 10,
      "ticker": "PANW",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "YTD +152.98%, 1M +50.66%, P/E 817.53 \u2014 cybersecurity leader with post-quantum catalyst; buy consensus but high valuation.",
      "drivers": [
        "YTD +152.98%",
        "1M +50.66%",
        "buy consensus",
        "post-quantum catalyst"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.611,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 9
    }
  ],
  "momentum_picks": [],
  "previous_picks": [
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
  ]
};
