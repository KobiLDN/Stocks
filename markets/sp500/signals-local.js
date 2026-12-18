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
  "group": "sp500",
  "group_name": "S&P 500",
  "group_kind": "market",
  "note": "Picks from the 11 sector runs that are members of the S&P 500; no separate AI run (too many stocks for one prompt).",
  "picks": [
    {
      "rank": 1,
      "ticker": "AMT",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "YTD +15.14% with 1-month +7.07% momentum, strong_buy consensus (score 1.5), and catalysts from SpaceX/AI tower demand and 3.65% dividend yield [seekingalpha.com](https://seekingalpha.com/article/4978583-american-tower-diversified-spectrum-6g-satellite-and-ai-tailwinds-debt-risks-entering-2027).",
      "drivers": [
        "YTD +15.14%",
        "strong_buy consensus",
        "SpaceX/AI catalysts",
        "3.65% dividend yield"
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
      "rank": 3,
      "ticker": "CPAY",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "Corpay has surged +53.69% YTD and +50% over 1 year, with strong 1D (+2.78%) and 1W (+3.37%) momentum, a P/E of 25.43, and a strong buy consensus (an_score 1.63).",
      "drivers": [
        "+53.69% YTD",
        "strong 1W momentum",
        "low P/E 25.43",
        "strong analyst consensus"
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
      "rank": 4,
      "ticker": "DG",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Upgraded to Buy at Citigroup with $165 PT, +5.2% 1M, P/E 18.2, low beta 0.17.",
      "drivers": [
        "Citigroup upgrade",
        "1M momentum +5.2%",
        "P/E 18.2 below 5-yr median",
        "low beta 0.17"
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
      "rank": 5,
      "ticker": "HWM",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Strong momentum (+11.9% 1M, +17.77% YTD) and a strong_buy analyst consensus (score 1.27) reflect robust aerospace demand and rising margins; P/E 47 is elevated but justified by sector-leading backlog and order books.",
      "drivers": [
        "+11.9% 1M momentum",
        "strong_buy consensus (score 1.27)",
        "low short interest 2.74%",
        "aerospace order book growth"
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
      "rank": 6,
      "ticker": "NRG",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "NRG has a strong_buy consensus (an_score 1.47) with a +15.64% 1-month rebound, and recent index inclusion in the PHLX Utility Sector Index adds fresh demand catalysts despite a -32.38% YTD drawdown.",
      "drivers": [
        "strong_buy consensus",
        "+15.64% 1M momentum",
        "index inclusion catalyst",
        "P/E 18.55"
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
      "ticker": "NUE",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "+56.84% YTD, PE 16.18, strong_buy consensus, strong momentum across timeframes.",
      "drivers": [
        "+56.84% YTD",
        "PE 16.18",
        "strong_buy consensus",
        "low short interest 2.64%"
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
      "rank": 8,
      "ticker": "TRGP",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "TRGP has a strong_buy consensus (an_score 1.26), +65% YTD, and recent news highlights a 20% dividend hike to $6.00 for 2027 and record Permian volumes driving Q3 adjusted EBITDA up 18% YoY to $1.5B.",
      "drivers": [
        "+65% YTD",
        "strong_buy consensus",
        "20% dividend increase",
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
      "rank": 9,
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
      "rank": 10,
      "ticker": "DIS",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "YTD +12.80%, 1-month +8.90%, P/E 22.45, and a buy consensus (an_score 1.58). Jefferies raised target to $155 on Dec 14, reflecting confidence in streaming and parks recovery.",
      "drivers": [
        "+12.80% YTD",
        "buy consensus",
        "P/E 22",
        "Jefferies target raise to $155"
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
      "rank": 11,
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
      "rank": 12,
      "ticker": "WELL",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "YTD +39.04% with buy rating (score 1.55), healthcare REIT benefiting from demographic tailwinds and low beta 0.769.",
      "drivers": [
        "YTD +39.04%",
        "buy consensus",
        "healthcare REIT demand",
        "low beta 0.769"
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
      "rank": 13,
      "ticker": "YUM",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "YTD +14.87%, 1M +6.16%, P/E 13.56, Taco Bell recovery with 3% SSS in recent month per [cnbc.com](https://www.cnbc.com/2026/11/03/yum-brands-yum-q3-2026-earnings.html) \u2013 attractive valuation and catalyst.",
      "drivers": [
        "YTD +14.87%",
        "1M +6.16%",
        "P/E 13.56",
        "Taco Bell SSS recovery"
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
      "rank": 14,
      "ticker": "IBKR",
      "signal": "buy",
      "confidence": 0.82,
      "rationale": "Interactive Brokers shows robust momentum with +25.43% YTD, +5.18% 1M, +3.80% 1W, and +5.41% 1D, supported by a buy consensus (an_score 1.71) and a P/E of 31.85.",
      "drivers": [
        "+25.43% YTD",
        "strong 1M/1W/1D momentum",
        "buy consensus",
        "P/E 31.85"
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
      "rank": 15,
      "ticker": "BIIB",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "+68.49% YTD, +18.23% 1M, buy consensus (1.78), JPMorgan raised target to $375 on pipeline catalysts.",
      "drivers": [
        "YTD +68.49%",
        "1M +18.23%",
        "Multiple analyst upgrades",
        "Pipeline catalysts"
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
      "rank": 16,
      "ticker": "CASY",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Upgraded to Buy at Gordon Haskett, +36.7% YTD, +5.6% 1M, analyst score 1.74.",
      "drivers": [
        "Gordon Haskett upgrade",
        "strong YTD +36.7%",
        "analyst consensus buy",
        "1M momentum +5.6%"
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
      "rank": 17,
      "ticker": "WMB",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "WMB earns a strong_buy (an_score 1.4) with +20.5% YTD, a 2.98% dividend yield, and recent analyst upgrade citing AI-driven gas demand and a $5.5B Momentum Midstream acquisition boosting EBITDA guidance.",
      "drivers": [
        "strong_buy consensus",
        "+20.5% YTD",
        "2.98% dividend yield",
        "EBITDA guidance raised"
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
      "rank": 18,
      "ticker": "COHR",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "YTD +55.70%, 1M +36.28%, P/E 59.5 \u2014 strong AI/optical demand catalyst; strong_buy consensus.",
      "drivers": [
        "YTD +55.70%",
        "1M +36.28%",
        "strong_buy consensus",
        "AI/optical demand"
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
      "rank": 19,
      "ticker": "DPZ",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "1M +7.13%, P/E 19.84, Baird upgrade to Outperform with $400 target per [investing.com](https://www.investing.com/news/stock-market-news/dominos-pizza-shares-rise-after-baird-upgrades-stock-on-improving-sales-outlook-5025934) \u2013 improving sales outlook.",
      "drivers": [
        "1M +7.13%",
        "Baird upgrade to $400",
        "P/E 19.84",
        "improving SSS trajectory"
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
      "ticker": "EQIX",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Strong_buy consensus (score 1.45) with YTD +39.77% and 1-week +7.27%, driven by AI data center demand and 1.97% dividend.",
      "drivers": [
        "YTD +39.77%",
        "strong_buy consensus",
        "AI data center demand",
        "1-week +7.27%"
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
      "rank": 21,
      "ticker": "LYV",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "1-year return +38%, YTD +32.01%, with a buy consensus (an_score 1.64). Strong live event demand and BTIG reiteration support the outlook despite high short interest.",
      "drivers": [
        "+38% 1Y return",
        "+32% YTD",
        "buy consensus",
        "live event demand"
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
      "rank": 22,
      "ticker": "NDAQ",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Nasdaq has gained +15.19% YTD and +19% over 1 year, with a +5.35% 1M move, a buy consensus (an_score 1.78), and recent analyst upgrades and tokenization catalysts.",
      "drivers": [
        "+15.19% YTD",
        "strong 1M momentum",
        "analyst upgrades",
        "tokenization catalyst"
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
      "rank": 23,
      "ticker": "VST",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Vistra has a strong_buy consensus (an_score 1.36) with +6.57% 1-month and +4.01% 1-day momentum, supported by data centre load growth and a reasonable P/E of 18.31.",
      "drivers": [
        "strong_buy consensus",
        "+6.57% 1M momentum",
        "data centre demand catalyst",
        "P/E 18.31"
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
      "rank": 24,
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
      "rank": 25,
      "ticker": "DLR",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Strong_buy consensus (score 1.38) with YTD +14.41% and 1-week +7.20%, data center tailwinds from AI and cloud growth.",
      "drivers": [
        "YTD +14.41%",
        "strong_buy consensus",
        "data center tailwinds",
        "1-week +7.20%"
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
      "rank": 26,
      "ticker": "VZ",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "YTD +26.92%, 1-year +26%, P/E 12.3, dividend yield 5.84%, and a buy consensus (an_score 2.35). Low beta 0.238 and steady telecom cash flows provide defensive appeal.",
      "drivers": [
        "+26.92% YTD",
        "5.84% dividend yield",
        "low P/E 12.3",
        "low beta 0.238"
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
      "rank": 27,
      "ticker": "ECL",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "+15.06% YTD, PE 40.65, strong_buy consensus, stable short-term moves.",
      "drivers": [
        "strong_buy consensus",
        "+15.06% YTD",
        "low short interest 1.45%",
        "stable 1M -0.98%"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "materials",
      "from_group_name": "Materials",
      "group_rank": 5
    },
    {
      "rank": 28,
      "ticker": "JBL",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "YTD +35.22%, 1W +33.30%, P/E 25.06 \u2014 exceptional weekly momentum; strong_buy consensus.",
      "drivers": [
        "1W +33.30%",
        "P/E 25.06",
        "strong_buy consensus",
        "momentum"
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
      "rank": 29,
      "ticker": "IQV",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "+19.29% YTD, +4.38% 1M, +5.45% 1W, strong_buy consensus (1.43), P/E 32.71.",
      "drivers": [
        "YTD +19.29%",
        "1M +4.38%",
        "Strong buy consensus 1.43",
        "P/E 32.71"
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
      "rank": 30,
      "ticker": "OKE",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "OKE trades at a P/E of 13.77 with a 4.83% yield, +26.5% YTD, and recent analysis notes three 2026 guidance raises and 90% fee-based earnings, though the stock sold off with oil.",
      "drivers": [
        "4.83% dividend yield",
        "P/E 13.77",
        "three guidance raises",
        "fee-based earnings"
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
      "rank": 31,
      "ticker": "PLD",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Buy rating (score 1.71) with 1-week +4.51% and reasonable P/E 28.43, logistics real estate demand supported by e-commerce.",
      "drivers": [
        "1-week +4.51%",
        "buy consensus",
        "P/E 28.43",
        "logistics demand"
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
      "rank": 32,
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
      "rank": 33,
      "ticker": "MCD",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "1M +6.46%, low beta 0.399, P/E 22.37, analyst buy \u2013 defensive strength with improving short-term momentum.",
      "drivers": [
        "1M +6.46%",
        "low beta 0.399",
        "P/E 22.37",
        "analyst buy"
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
      "rank": 34,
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
      "rank": 35,
      "ticker": "KMI",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "KMI offers a 3.74% dividend yield, +20% YTD, and a buy consensus (an_score 2.04) with stable midstream cash flows and a P/E of 19.62.",
      "drivers": [
        "3.74% dividend yield",
        "+20% YTD",
        "buy consensus",
        "stable midstream cash flows"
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
      "rank": 36,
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
      "rank": 37,
      "ticker": "KO",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "+36% YTD, strong brand, analyst buy 1.77, P/E 27.2, safe dividend 2.3%.",
      "drivers": [
        "YTD +36%",
        "analyst consensus strong buy",
        "brand strength",
        "dividend safety"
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
      "rank": 38,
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
      "rank": 39,
      "ticker": "DOC",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Buy rating with YTD +31.43% and 6.12% dividend yield, healthcare REIT with stable occupancy trends.",
      "drivers": [
        "YTD +31.43%",
        "buy consensus",
        "6.12% dividend yield",
        "healthcare REIT"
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
      "ticker": "MO",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "+37.8% YTD, P/E 15.6, dividend 5.9%, low beta 0.47, defensive.",
      "drivers": [
        "YTD +37.8%",
        "low P/E 15.6",
        "high dividend 5.9%",
        "defensive beta"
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
      "rank": 41,
      "ticker": "PCG",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "PG&E has a buy consensus (an_score 2.06) with +8.86% 1-month and +5.29% 1-week momentum, a low P/E of 10.92, and benefits from California regulatory tailwinds.",
      "drivers": [
        "buy consensus",
        "+8.86% 1M momentum",
        "low P/E 10.92",
        "regulatory tailwinds"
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
      "ticker": "CCI",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Buy rating with 1-month +6.01% and 4.82% dividend yield, tower REIT benefiting from 5G densification.",
      "drivers": [
        "1-month +6.01%",
        "buy consensus",
        "4.82% dividend yield",
        "5G densification"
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
      "rank": 43,
      "ticker": "ILMN",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "+76.36% YTD, +14.17% 1M, +14.74% 1W, buy consensus (2.5), P/E 39.81.",
      "drivers": [
        "YTD +76.36%",
        "1M +14.17%",
        "1W +14.74%",
        "P/E 39.81"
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
      "rank": 44,
      "ticker": "TJX",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "1D +2.40%, 1M +2.99%, low beta 0.588, analyst buy (1.70) \u2013 recent positive price action and solid fundamentals.",
      "drivers": [
        "1D +2.40%",
        "1M +2.99%",
        "low beta 0.588",
        "analyst buy 1.70"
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
      "rank": 45,
      "ticker": "DRI",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "YTD +30.40%, 1M +1.67%, P/E 22.05, analyst buy \u2013 strong YTD return with consistent momentum.",
      "drivers": [
        "YTD +30.40%",
        "1M +1.67%",
        "P/E 22.05",
        "analyst buy"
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
      "ticker": "FFIV",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "YTD +73.10%, 1M +44.80%, P/E 34.25 \u2014 strong momentum but hold consensus suggests caution on valuation.",
      "drivers": [
        "YTD +73.10%",
        "1M +44.80%",
        "hold consensus",
        "valuation caution"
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
      "rank": 47,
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
    },
    {
      "rank": 48,
      "ticker": "HOOD",
      "signal": "buy",
      "confidence": 0.68,
      "rationale": "Robinhood shows strong short-term momentum with +4.68% 1M, +4.67% 1W, and +12.12% 1D, a buy consensus (an_score 1.61), despite a -35.96% YTD decline.",
      "drivers": [
        "strong 1D/1W/1M momentum",
        "buy consensus",
        "low P/E 33.38",
        "reversal potential"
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
      "rank": 49,
      "ticker": "VLO",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "VLO is up +117% YTD with a P/E of 7.9 and a buy consensus (an_score 2.45), benefiting from strong refining margins and a +4.2% one-day gain.",
      "drivers": [
        "+117% YTD",
        "P/E 7.9",
        "buy consensus",
        "strong refining margins"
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
      "rank": 50,
      "ticker": "MLM",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Record Q3 revenue $2.37B, raised 2026 guidance, Lhoist acquisition; 1M +6.69%, analyst buy.",
      "drivers": [
        "record Q3 revenue",
        "raised 2026 guidance",
        "1M +6.69%",
        "buy consensus"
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
      "rank": 51,
      "ticker": "TKO",
      "signal": "strong_buy",
      "confidence": 0.65,
      "rationale": "1-month +12.42%, strong_buy consensus (an_score 1.5), though a recent downgrade to Neutral by Seaport Global tempers confidence. P/E 56 is elevated.",
      "drivers": [
        "+12.42% 1M",
        "strong_buy consensus",
        "recent downgrade risk",
        "high P/E 56"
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
      "rank": 52,
      "ticker": "UDR",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Buy rating with low P/E 17.55 and 4.68% dividend, multi-family residential with 1-month +3.54% momentum.",
      "drivers": [
        "P/E 17.55",
        "buy consensus",
        "4.68% dividend yield",
        "1-month +3.54%"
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
      "rank": 53,
      "ticker": "HAS",
      "signal": "strong_buy",
      "confidence": 0.65,
      "rationale": "YTD +47.71%, P/E 17.31, strong_buy analyst consensus (1.50) \u2013 exceptional YTD performance with strong analyst support.",
      "drivers": [
        "YTD +47.71%",
        "P/E 17.31",
        "strong_buy consensus",
        "low beta 0.38"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-discretionary",
      "from_group_name": "Consumer Discretionary",
      "group_rank": 9
    },
    {
      "rank": 54,
      "ticker": "AKAM",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "YTD +28.85%, 1M +32.82%, P/E 43.74 \u2014 strong monthly momentum; buy consensus.",
      "drivers": [
        "1M +32.82%",
        "YTD +28.85%",
        "buy consensus",
        "momentum"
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
      "rank": 55,
      "ticker": "PPG",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "+14% YTD, PE 15.88, low PE, analyst buy, stable dividend 2.6%.",
      "drivers": [
        "PE 15.88",
        "+14% YTD",
        "buy consensus",
        "dividend 2.6%"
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
      "rank": 56,
      "ticker": "WTW",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Willis Towers Watson is up +5.22% YTD and +5% over 1 year, with a +3.40% 1M gain, a low beta of 0.397, and a buy consensus (an_score 1.76).",
      "drivers": [
        "+5.22% YTD",
        "low beta 0.397",
        "buy consensus",
        "strong 1M momentum"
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
      "rank": 57,
      "ticker": "GNRC",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Exceptional YTD return of +66.88% and +21.7% 1M drive strong momentum; buy rating (score 1.64) but P/E 44.9 and beta 1.78 indicate elevated risk\u2014catalysed by power reliability demand trends.",
      "drivers": [
        "+66.88% YTD",
        "+21.7% 1M",
        "buy consensus an_score 1.64",
        "power reliability demand"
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
      "rank": 58,
      "ticker": "CHTR",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "1-month +25.01%, P/E 16.27, but YTD -17.06% and high short interest 40.76%. TD Cowen maintains Buy with $345 target despite new operating model risks.",
      "drivers": [
        "+25.01% 1M",
        "P/E 16.27",
        "high short interest 40.76%",
        "TD Cowen Buy $345 target"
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
      "rank": 59,
      "ticker": "VMC",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "-2.02% YTD, PE 32.82, 1M +0.81%, analyst buy, stable aggregates demand.",
      "drivers": [
        "1M +0.81%",
        "PE 32.82",
        "buy consensus",
        "low beta 0.973"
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
      "ticker": "CRH",
      "signal": "strong_buy",
      "confidence": 0.6,
      "rationale": "Strong_buy consensus, PE 16.06, -30.63% YTD offers value, recent 1D +1.13%.",
      "drivers": [
        "strong_buy consensus",
        "PE 16.06",
        "low valuation",
        "1D +1.13%"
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
      "rank": 61,
      "ticker": "VMRK",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Buy rating with YTD +9.97% and 1-month +3.50%, large-cap multi-family REIT with low beta 0.465.",
      "drivers": [
        "YTD +9.97%",
        "buy consensus",
        "low beta 0.465",
        "1-month +3.50%"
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
      "rank": 62,
      "ticker": "SBAC",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Buy rating with attractive P/E 19.87 and 1-month +5.41%, tower REIT with potential upside from spectrum auctions.",
      "drivers": [
        "P/E 19.87",
        "buy consensus",
        "1-month +5.41%",
        "spectrum auction catalysts"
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
      "rank": 63,
      "ticker": "SRE",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Sempra has a buy consensus (an_score 1.67) with a P/E of 17.01 and a 3.34% dividend yield, showing +2.41% 1-month momentum and benefiting from LNG export and data centre demand.",
      "drivers": [
        "buy consensus",
        "P/E 17.01",
        "3.34% dividend yield",
        "LNG & data centre catalyst"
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
      "rank": 64,
      "ticker": "AWK",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "American Water Works has +20.85% YTD and +3.67% 1-month momentum, with a P/E of 26.57 and a 2.33% dividend yield, supported by regulated water utility stability.",
      "drivers": [
        "+20.85% YTD",
        "+3.67% 1M momentum",
        "regulated utility stability",
        "2.33% dividend yield"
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
      "rank": 65,
      "ticker": "EXE",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "EXE trades at a low P/E of 7.02 with a 2.83% yield and a buy consensus (an_score 1.67), though YTD is -24.5%; recent +1.4% one-day move suggests stabilization.",
      "drivers": [
        "P/E 7.02",
        "2.83% dividend yield",
        "buy consensus",
        "low valuation"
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
      "rank": 66,
      "ticker": "RDDT",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "1-week +7.50%, 1-month +6.40%, P/E 20.52, but YTD -56.27%. Jefferies cut target to $125, yet consensus remains buy (an_score 2.18) with potential ad growth.",
      "drivers": [
        "+7.50% 1W",
        "P/E 20.52",
        "buy consensus",
        "Jefferies target cut to $125"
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
      "rank": 67,
      "ticker": "CLX",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "Upgraded to Neutral at Goldman Sachs, P/E 19.6, dividend 4.6%, YTD +13.3%.",
      "drivers": [
        "Goldman Sachs upgrade",
        "dividend 4.6%",
        "P/E 19.6 reasonable",
        "YTD +13.3%"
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
      "rank": 68,
      "ticker": "TPL",
      "signal": "buy",
      "confidence": 0.5,
      "rationale": "TPL has a hold consensus (an_score 3.0) with -3.8% YTD, but a P/E of 32.27 and a +5.4% one-day gain; high short interest of 9.08% adds risk.",
      "drivers": [
        "hold consensus",
        "P/E 32.27",
        "high short interest",
        "recent bounce"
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
      "rank": 69,
      "ticker": "SKYD",
      "signal": "buy",
      "confidence": 0.5,
      "rationale": "1-month +22.11%, 1-week +21.93%, 1-day +10.60%, but YTD -36.02% and hold consensus (an_score 3.08). UFC start time shift catalyst, but high debt and integration risks persist.",
      "drivers": [
        "+22.11% 1M",
        "UFC start time catalyst",
        "hold consensus",
        "high debt risk"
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
      "rank": 70,
      "ticker": "BE",
      "signal": "buy",
      "confidence": 0.4,
      "rationale": "Extreme momentum (+144.23% YTD, +22.34% 1M) with buy rating (score 2.1) but very high trailing P/E 128.6 and beta 3.61 make it highly speculative\u2014fuel cell catalysts could drive further upside but risk is elevated.",
      "drivers": [
        "+144.23% YTD",
        "+22.34% 1M",
        "buy rating",
        "fuel cell technology catalyst"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.576,
      "from_group": "industrials",
      "from_group_name": "Industrials",
      "group_rank": 10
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
      "ticker": "DIS",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "YTD +17.1%, P/E 23.04, BofA raised PT to $195 and added to US 1 List [tipranks.com](https://www.tipranks.com/news/the-fly/disney-price-target-raised-to-195-from-135-at-bofa-thefly-news).",
      "drivers": [
        "BofA upgrade & US 1 List",
        "+17% YTD",
        "P/E 23",
        "1M +11%"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "communication-services",
      "from_group_name": "Communication Services",
      "group_rank": 1
    },
    {
      "rank": 4,
      "ticker": "WMB",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "WMB shows strong momentum with a +1.49% 1M return and +1.40% 1D gain, a strong_buy consensus (an_score 1.4), and Barclays raised its price target to $86, citing a 20.9% upside. [americanbankingnews.com](https://www.americanbankingnews.com/2026/12/11/williams-companies-nysewmb-stock-price-expected-to-rise-barclays-analyst-says.html)",
      "drivers": [
        "+1.49% 1M return",
        "strong_buy consensus (1.4)",
        "Barclays PT $86 (+20.9%)",
        "low short interest 2.39%"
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
      "rank": 5,
      "ticker": "BIIB",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "BIIB has exceptional YTD performance (+70.65%) and strong 1M momentum (+18.52%), with JPMorgan raising its price target to $375 and placing it on Positive Catalyst Watch ahead of key clinical readouts.",
      "drivers": [
        "+70.65% YTD",
        "+18.52% 1M",
        "JPMorgan price target $375",
        "Positive Catalyst Watch"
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
      "rank": 6,
      "ticker": "YUM",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "YTD +14.87%, 1M +6.16%, P/E 13.56, Taco Bell recovery with 3% SSS in recent month per [cnbc.com](https://www.cnbc.com/2026/11/03/yum-brands-yum-q3-2026-earnings.html) \u2013 attractive valuation and catalyst.",
      "drivers": [
        "YTD +14.87%",
        "1M +6.16%",
        "P/E 13.56",
        "Taco Bell SSS recovery"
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
      "rank": 7,
      "ticker": "V",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Visa has a strong_buy consensus (an_score 1.48) with a +24% 1-year return and +23.2% YTD, a +0.69% 1M gain, and a P/E of 33.85x, underpinned by resilient payment volumes.",
      "drivers": [
        "strong_buy consensus (1.48)",
        "+24% 1-year return",
        "+0.69% 1M gain",
        "P/E 33.85x"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "financials",
      "from_group_name": "Financials",
      "group_rank": 8
    },
    {
      "rank": 8,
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
      "rank": 9,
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
      "rank": 10,
      "ticker": "WELL",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "YTD +38.70%, 1M +3.83%, analyst consensus buy with score 1.55; strong senior-housing growth (FFO +24.6% YoY) and raised 2026 FFO guidance to ~$6.50, though new $7.5B ATM program and P/E 106.5 temper upside.",
      "drivers": [
        "+38.7% YTD",
        "1M +3.83% momentum",
        "analyst score 1.55 (buy)",
        "FFO +24.6% YoY"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "real-estate",
      "from_group_name": "Real Estate",
      "group_rank": 1
    },
    {
      "rank": 11,
      "ticker": "TKO",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Strong buy consensus (score 1.41), early talks to acquire Formula One [tipranks.com](https://www.tipranks.com/news/the-fly/tko-held-early-talks-to-acquire-formula-one-semafor-reports-thefly-news), 1M +12.06%.",
      "drivers": [
        "M&A catalyst (F1 talks)",
        "strong_buy consensus",
        "1M +12%",
        "low beta 0.62"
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
      "rank": 12,
      "ticker": "TRGP",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "TRGP has a strong_buy consensus (an_score 1.26), a resilient +1.43% 1D gain, and a +62.89% YTD return, supported by midstream tailwinds and high-single-digit growth outlook. [watchlistnews.com](https://www.watchlistnews.com/oneok-sees-2027-growth-tailwinds-from-new-projects-and-higher-hedge-prices/11340840.html)",
      "drivers": [
        "strong_buy consensus (1.26)",
        "+62.89% YTD",
        "+1.43% 1D gain",
        "midstream growth tailwinds"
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
      "rank": 13,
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
      "rank": 14,
      "ticker": "DPZ",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "1M +7.13%, P/E 19.84, Baird upgrade to Outperform with $400 target per [investing.com](https://www.investing.com/news/stock-market-news/dominos-pizza-shares-rise-after-baird-upgrades-stock-on-improving-sales-outlook-5025934) \u2013 improving sales outlook.",
      "drivers": [
        "1M +7.13%",
        "Baird upgrade to $400",
        "P/E 19.84",
        "improving SSS trajectory"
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
      "rank": 15,
      "ticker": "COHR",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "YTD +36.60%, 1M +15.57%, strong_buy consensus, PE 52 \u2013 positioned in AI optical components and datacom.",
      "drivers": [
        "YTD +37%",
        "1M +16%",
        "strong_buy",
        "AI optical demand"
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
      "rank": 16,
      "ticker": "WTW",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Willis Towers Watson has a buy consensus (an_score 1.76) and a +1.26% 1M return, with UBS recently raising its price target to $415 (18% upside) and a low beta of 0.397 providing stability.",
      "drivers": [
        "buy consensus (1.76)",
        "UBS target $415",
        "low beta 0.397",
        "+1.26% 1M"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "financials",
      "from_group_name": "Financials",
      "group_rank": 4
    },
    {
      "rank": 17,
      "ticker": "HWM",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Strong_buy consensus, YTD +16.15%, 1M +7.60%, P/E 45.3, aerospace growth.",
      "drivers": [
        "strong_buy consensus",
        "YTD +16.15%",
        "1M +7.60%",
        "aerospace"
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
      "rank": 18,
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
      "rank": 19,
      "ticker": "OKE",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "OKE offers a 4.87% dividend yield, a low P/E of 13.42, and management sees 2027 tailwinds from new projects and higher hedge prices, despite a 4.9% drop on oil price weakness. [watchlistnews.com](https://www.watchlistnews.com/oneok-sees-2027-growth-tailwinds-from-new-projects-and-higher-hedge-prices/11340840.html)",
      "drivers": [
        "4.87% dividend yield",
        "P/E 13.42",
        "2027 growth tailwinds",
        "+0.68% 1D gain"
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
      "rank": 20,
      "ticker": "VZ",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "YTD +27.11%, P/E 12.13, dividend 5.83%, low beta 0.24, buy consensus (score 2.38).",
      "drivers": [
        "YTD +27%",
        "5.8% dividend",
        "P/E 12",
        "low beta 0.24"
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
      "rank": 21,
      "ticker": "MCD",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "1M +6.46%, low beta 0.399, P/E 22.37, analyst buy \u2013 defensive strength with improving short-term momentum.",
      "drivers": [
        "1M +6.46%",
        "low beta 0.399",
        "P/E 22.37",
        "analyst buy"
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
      "rank": 22,
      "ticker": "MLM",
      "signal": "buy",
      "confidence": 0.72,
      "rationale": "Martin Marietta has +9.2% 1-month momentum and a buy rating (an_score 1.75); UBS cut its target to $640 but maintained Buy, citing flat volumes but strong pricing.",
      "drivers": [
        "+9.2% 1-month momentum",
        "buy analyst consensus",
        "UBS target $640, Buy maintained"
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
      "rank": 23,
      "ticker": "OKTA",
      "signal": "buy",
      "confidence": 0.72,
      "rationale": "YTD +127.05%, 1M +7.36%, buy consensus \u2013 cybersecurity identity leader with strong subscription growth.",
      "drivers": [
        "YTD +127%",
        "1M +7%",
        "buy",
        "identity security"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.507,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 7
    },
    {
      "rank": 24,
      "ticker": "VMRK",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "1M +3.30%, YTD +10.11%, analyst score 2.20 (buy); Wells Fargo raised target to $72, multiple analyst target hikes, but P/E is null (trailing loss) and revenue missed estimates by 10%.",
      "drivers": [
        "1M +3.30% momentum",
        "Wells Fargo target $72",
        "multiple analyst upgrades",
        "YTD +10.11%"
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
      "rank": 25,
      "ticker": "CASY",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Casey's has strong momentum with +37.49% YTD, +6.36% 1M, and +5.41% 1W, backed by a 'buy' analyst consensus; P/E of 36.12 is elevated but justified by consistent growth in convenience retail.",
      "drivers": [
        "+37.49% YTD",
        "+6.36% 1M",
        "analyst buy consensus",
        "strong momentum"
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
      "rank": 26,
      "ticker": "EIX",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Edison International has a very low P/E of 6.74, a high dividend yield of 5.92%, and a 1M gain of +4.49%. The stock benefits from California's regulatory environment and data centre power demand, though analyst consensus is hold (3.19).",
      "drivers": [
        "P/E 6.74",
        "div yield 5.92%",
        "1M +4.49%",
        "YTD +10.66%"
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
      "rank": 27,
      "ticker": "KMI",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "KMI has a stable 3.84% dividend yield, a P/E of 19.04, and a +17.13% YTD return, with a flat 1D performance and low beta of 0.589, making it a defensive midstream pick.",
      "drivers": [
        "3.84% dividend yield",
        "+17.13% YTD",
        "low beta 0.589",
        "flat 1D performance"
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
      "rank": 28,
      "ticker": "TSN",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Bernstein upgraded Tyson Foods to Outperform, citing supply chain cost savings in beef and a turning beef cycle; +7.33% 1M, +10.51% YTD, P/E 49.55 is high but sum-of-parts valuation suggests hidden value.",
      "drivers": [
        "Bernstein upgrade",
        "+7.33% 1M",
        "beef cycle turnaround",
        "sum-of-parts value"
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
      "rank": 29,
      "ticker": "LYV",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "YTD +35.87%, 1M +8.5%, buy consensus (score 1.64), strong live-event demand.",
      "drivers": [
        "YTD +36%",
        "1M +8.5%",
        "buy consensus",
        "live-event tailwind"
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
      "rank": 30,
      "ticker": "NDAQ",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Nasdaq has gained +18% over 1 year and +14.1% YTD, with a +1.11% 1M return and a buy consensus (an_score 1.83), benefiting from exchange and data services demand.",
      "drivers": [
        "+18% 1-year return",
        "+1.11% 1M gain",
        "buy consensus (1.83)",
        "P/E 29.69x"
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
      "rank": 31,
      "ticker": "VMC",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Vulcan Materials has +1.4% 1-month gain and a buy rating (an_score 1.75); the aggregates pricing environment remains supportive despite flat volumes.",
      "drivers": [
        "+1.4% 1-month gain",
        "buy analyst consensus",
        "supportive aggregates pricing"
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
      "rank": 32,
      "ticker": "TJX",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "1D +2.40%, 1M +2.99%, low beta 0.588, analyst buy (1.70) \u2013 recent positive price action and solid fundamentals.",
      "drivers": [
        "1D +2.40%",
        "1M +2.99%",
        "low beta 0.588",
        "analyst buy 1.70"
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
      "ticker": "DRI",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "YTD +30.40%, 1M +1.67%, P/E 22.05, analyst buy \u2013 strong YTD return with consistent momentum.",
      "drivers": [
        "YTD +30.40%",
        "1M +1.67%",
        "P/E 22.05",
        "analyst buy"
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
      "rank": 34,
      "ticker": "MRSH",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Marsh McLennan has a +14% 1-year return and +14.6% YTD, with a +0.14% 1M gain and a buy consensus (an_score 2.39), supported by a P/E of 24.62x and low beta of 0.492.",
      "drivers": [
        "+14% 1-year return",
        "+0.14% 1M gain",
        "buy consensus (2.39)",
        "low beta 0.492"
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
      "rank": 35,
      "ticker": "IFF",
      "signal": "buy",
      "confidence": 0.68,
      "rationale": "IFF has +22% YTD and a buy rating (an_score 1.89), though a high P/E of 227 and elevated short interest of 7% temper conviction.",
      "drivers": [
        "+22% YTD return",
        "buy analyst consensus",
        "high short interest 7%"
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
      "rank": 36,
      "ticker": "AKAM",
      "signal": "buy",
      "confidence": 0.68,
      "rationale": "YTD +24.61%, 1M +27.31%, buy consensus \u2013 cloud infrastructure expansion to $1.1-1.3B revenue guided for FY27 [finance.yahoo.com](https://finance.yahoo.com/quote/AKAM/news/).",
      "drivers": [
        "YTD +25%",
        "1M +27%",
        "cloud infra guide",
        "buy consensus"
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
      "ticker": "IBM",
      "signal": "buy",
      "confidence": 0.67,
      "rationale": "YTD -6.09%, but 1M +9.56%, PE 22.67, div 2.5%, buy consensus \u2013 value play with AI and hybrid cloud exposure.",
      "drivers": [
        "1M +10%",
        "PE 22.7",
        "div 2.5%",
        "buy consensus"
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
      "rank": 38,
      "ticker": "UDR",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "1M +2.19%, YTD +5.66%, P/E 17.41, dividend yield 4.69%; multi-family residential benefits from stable rents, though short interest 5.56% and analyst score 2.32 (buy) moderate conviction.",
      "drivers": [
        "1M +2.19%",
        "P/E 17.41 reasonable",
        "div yield 4.69%",
        "multi-family stability"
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
      "rank": 39,
      "ticker": "DG",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Dollar General offers a defensive retail play with +6.83% YTD, +3.75% 1M, a low P/E of 17.82, and a 'buy' analyst consensus; low beta of 0.173 provides stability in uncertain markets.",
      "drivers": [
        "low P/E 17.82",
        "+3.75% 1M",
        "analyst buy consensus",
        "low beta 0.173"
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
      "rank": 40,
      "ticker": "INVH",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "1M +2.01%, YTD +1.92%, P/E 23.9, dividend yield 4.53%; single-family rental demand steady, though short interest 4.23% and analyst score 2.16 (buy) suggest caution.",
      "drivers": [
        "1M +2.01%",
        "P/E 23.9",
        "div yield 4.53%",
        "SFR demand"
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
      "ticker": "PCG",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "PG&E has a low P/E of 10.94, a 1D surge of +6.18% on news of a 50% dividend increase and strategic review, and a 1M gain of +8.91%. The stock trades below its GF Value and the gas business separation could reduce wildfire risk.",
      "drivers": [
        "P/E 10.94",
        "1D +6.18%",
        "1M +8.91%",
        "div increase 50%"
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
      "rationale": "Brown & Brown shows a +0.71% 1M gain despite a -10% 1-year return, with a buy consensus (an_score 2.48) and a P/E of 22.92x, offering a contrarian opportunity in insurance broking.",
      "drivers": [
        "+0.71% 1M gain",
        "buy consensus (2.48)",
        "P/E 22.92x",
        "contrarian entry"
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
      "rank": 43,
      "ticker": "CHTR",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "1M +26.13%, CEO $2B turnaround plan, P/E 16.3, but high short interest 40.76% [barchart.com](https://finance.yahoo.com/markets/stocks/articles/charter-stock-rallies-ceo-unveils-163003411.html).",
      "drivers": [
        "1M +26%",
        "turnaround plan",
        "P/E 16.3",
        "high short interest"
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
      "rank": 44,
      "ticker": "BALL",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Ball Corp has +23% YTD and a buy rating (an_score 1.71), but a P/E of 32 and short interest of 4.3% suggest caution.",
      "drivers": [
        "+23% YTD return",
        "buy analyst consensus",
        "short interest 4.3%"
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
      "rank": 45,
      "ticker": "HAS",
      "signal": "strong_buy",
      "confidence": 0.65,
      "rationale": "YTD +47.71%, P/E 17.31, strong_buy analyst consensus (1.50) \u2013 exceptional YTD performance with strong analyst support.",
      "drivers": [
        "YTD +47.71%",
        "P/E 17.31",
        "strong_buy consensus",
        "low beta 0.38"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-discretionary",
      "from_group_name": "Consumer Discretionary",
      "group_rank": 9
    },
    {
      "rank": 46,
      "ticker": "DLTR",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Dollar Tree shows +18.63% YTD and +5.69% 1M momentum, with a P/E of 17.24; 'hold' consensus is neutral but recent price action and discount retail resilience support a buy.",
      "drivers": [
        "+18.63% YTD",
        "+5.69% 1M",
        "P/E 17.24",
        "discount retail resilience"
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
      "rank": 47,
      "ticker": "NRG",
      "signal": "strong_buy",
      "confidence": 0.6,
      "rationale": "NRG Energy has a strong_buy analyst consensus (score 1.47) and a 1M gain of +2.83%, despite a -37% 1Y return. The low P/E of 17.65 and beta of 1.19 suggest a potential turnaround in the IPP sector.",
      "drivers": [
        "analyst score 1.47",
        "1M +2.83%",
        "P/E 17.65",
        "beta 1.19"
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
      "rank": 48,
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
    },
    {
      "rank": 49,
      "ticker": "AWK",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "American Water Works has a strong YTD return of +24.49% and a 1M gain of +5.76%, with a P/E of 26.85. The water utility sector benefits from infrastructure spending, though short interest is high at 10.59%.",
      "drivers": [
        "YTD +24.49%",
        "1M +5.76%",
        "P/E 26.85",
        "short interest 10.59%"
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
      "rank": 50,
      "ticker": "HSY",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "Hershey has modest +1% YTD but +3.17% 1M, a reasonable P/E of 19.62, and a 3.26% dividend yield; stable demand for confectionery and low beta of 0.042 offer defensive appeal.",
      "drivers": [
        "P/E 19.62",
        "3.26% dividend yield",
        "low beta 0.042",
        "defensive demand"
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
      "rank": 51,
      "ticker": "O",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "1M +1.00%, YTD +10.16%, dividend yield 5.57%; net-lease REIT with stable income, but P/E 40.06 and analyst score 2.52 (hold) limit upside.",
      "drivers": [
        "div yield 5.57%",
        "YTD +10.16%",
        "P/E 40.06 high",
        "analyst hold"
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
      "ticker": "AES",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "AES Corporation has a low P/E of 6.04, a YTD return of +10.01%, and a 1M gain of +1.42%. The IPP sector is supported by data centre demand, but the analyst consensus is hold (3.0), limiting upside conviction.",
      "drivers": [
        "P/E 6.04",
        "YTD +10.01%",
        "1M +1.42%",
        "analyst hold"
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
      "rank": 53,
      "ticker": "EXE",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "EXE has a low P/E of 6.96, a 2.82% dividend yield, and a slight +0.10% 1D gain, with a -24.18% YTD that offers a contrarian value play if natural gas prices recover.",
      "drivers": [
        "P/E 6.96",
        "2.82% dividend yield",
        "+0.10% 1D gain",
        "contrarian value"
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
      "rank": 54,
      "ticker": "SKYD",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "1W +20.19%, 1D +9.63%, plans to shift UFC start times to boost viewership [tipranks.com](https://www.tipranks.com/news/skydance-stock-nyseskyd-surges-over-10-amid-plans-to-shift-ufc-start-times).",
      "drivers": [
        "1W +20%",
        "UFC start time catalyst",
        "short-term momentum",
        "high beta 1.68"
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
      "rank": 55,
      "ticker": "MKC",
      "signal": "buy",
      "confidence": 0.5,
      "rationale": "McCormick is down -26.42% YTD but has a compelling P/E of 8.68 and 4.19% dividend yield; recent Bernstein downgrade to Market-Perform is a headwind, but value-oriented investors may find a turnaround opportunity.",
      "drivers": [
        "low P/E 8.68",
        "4.19% dividend yield",
        "value opportunity",
        "recent weakness"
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
      "confidence": 0.5,
      "rationale": "YTD +17.94%, 1M +0.78%, analyst score 1.57 (buy); healthcare REIT with senior housing exposure, but P/E 168.92 is extremely high and dividend yield 2.32% is low.",
      "drivers": [
        "YTD +17.94%",
        "analyst score 1.57 (buy)",
        "healthcare REIT demand",
        "P/E 168.92 high"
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
