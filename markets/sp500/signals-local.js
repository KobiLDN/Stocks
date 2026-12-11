window.SIGNALS_DATA = {
  "updated": "2026-12-11 08:02",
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
      "ticker": "TRGP",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "YTD +69.86%, strong_buy consensus (score 1.26), 1M +9.34% momentum, and recent price target raises to $363 with 20% dividend increase for 2027 [targaresources.gcs-web.com](https://targaresources.gcs-web.com/static-files/b58093e0-22cd-4344-aed9-1eedb4425dca).",
      "drivers": [
        "YTD +69.86%",
        "strong_buy consensus",
        "1M +9.34% momentum",
        "20% dividend increase"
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
      "ticker": "WELL",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "YTD +37.03%, 1M +1.25%, analyst consensus buy (score 1.55), and healthcare REIT demand remains robust.",
      "drivers": [
        "YTD +37%",
        "analyst buy 1.55",
        "healthcare tailwind",
        "positive 1M momentum"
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
      "rank": 3,
      "ticker": "TKO",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Strong buy signal (an_score 1.41) and positive catalysts from Florida partnership [investor.tkogrp.com] and F1 takeover talks [semafor.com]; YTD +0.9% with 1m +4.6% momentum.",
      "drivers": [
        "strong_buy analyst consensus",
        "Florida partnership & F1 talks",
        "1m +4.6% momentum",
        "low beta 0.62"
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
      "ticker": "BIIB",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "JPMorgan placed on Positive Catalyst Watch and H.C. Wainwright raised target to $328 on litifilimab; +71.27% YTD and +19.02% 1M with buy consensus (an_score 1.78).",
      "drivers": [
        "Analyst catalyst watch",
        "Litifilimab CLE prospects",
        "Strong YTD return",
        "Buy consensus"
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
      "rank": 5,
      "ticker": "CSCO",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "Cisco delivers +53.48% YTD and +18.27% 1M, with a buy rating (1.82), reasonable P/E of 29.17, and low beta of 1.014, benefiting from networking demand.",
      "drivers": [
        "+53.48% YTD",
        "+18.27% 1M",
        "P/E 29.17",
        "buy analyst"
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
      "rank": 6,
      "ticker": "NUE",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "YTD +56.35%, strong_buy, P/E 16.13 attractive, steel demand supports.",
      "drivers": [
        "YTD +56.35%",
        "strong_buy",
        "P/E 16.13",
        "beta 1.82"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "materials",
      "from_group_name": "Materials",
      "group_rank": 2
    },
    {
      "rank": 7,
      "ticker": "VZ",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "Strong YTD +25.7% and 1y +28% returns with low beta 0.24 and high dividend 5.9%; analyst buy (2.29).",
      "drivers": [
        "YTD +25.7%",
        "1y +28%",
        "low beta 0.24",
        "high dividend 5.9%"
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
      "rank": 8,
      "ticker": "DPZ",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Strong 1M momentum (+10.9%), new CEO focused on innovation and franchisee profits, and BTIG reiterated Buy with $425 target; P/E 20.2 is below sector average.",
      "drivers": [
        "+10.9% 1M momentum",
        "P/E 20.2 below sector",
        "BTIG Buy $425 target",
        "New CEO catalyst"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-discretionary",
      "from_group_name": "Consumer Discretionary",
      "group_rank": 1
    },
    {
      "rank": 9,
      "ticker": "DIS",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Strong YTD +17.3% and 1y +23% returns with 1m +11.1% momentum; analyst buy (1.56) and low short interest 1.42%.",
      "drivers": [
        "YTD +17.3%",
        "1y +23%",
        "1m +11.1% momentum",
        "analyst buy"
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
      "rank": 10,
      "ticker": "CASY",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Exceptional YTD return of +34.57% and strong near-term momentum (+6.13% 1M, +4.32% 1W) combined with a strong analyst buy consensus (score 1.74).",
      "drivers": [
        "+34.57% YTD",
        "+6.13% 1M",
        "Analyst buy (1.74)",
        "Convenience retail resilience"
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
      "rank": 11,
      "ticker": "EXR",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "YTD +25.24%, P/E 32.3, dividend 4.11%, analyst buy (2.19), self-storage sector resilient with steady demand.",
      "drivers": [
        "YTD +25.2%",
        "P/E 32.3",
        "dividend 4.11%",
        "analyst buy"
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
      "rank": 12,
      "ticker": "LYV",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Exceptional YTD +35.7% and 1y +39% returns with 1m +8.5% momentum; analyst buy (1.64) despite high short interest 17.2%.",
      "drivers": [
        "YTD +35.7%",
        "1y +39%",
        "1m +8.5% momentum",
        "analyst buy"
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
      "rank": 13,
      "ticker": "REGN",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Solid +34.82% YTD and +13.16% 1M with a reasonable P/E of 22.35 and buy consensus (an_score 1.79).",
      "drivers": [
        "Strong YTD",
        "Reasonable P/E",
        "Positive 1M momentum",
        "Buy consensus"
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
      "rank": 14,
      "ticker": "SPG",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "YTD +27.55%, P/E 16.27, dividend 4.07%, analyst buy (2.48) \u2013 leading retail REIT with strong cash flow and low leverage.",
      "drivers": [
        "YTD +27.6%",
        "P/E 16.3",
        "dividend 4.07%",
        "analyst buy"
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
      "rank": 15,
      "ticker": "XEL",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "+7.91% YTD, P/E 18.16, dividend 3.04%, analyst strong_buy (1.45). Low beta 0.34, stable regulated utility.",
      "drivers": [
        "Strong_buy rating 1.45",
        "Low beta 0.34",
        "Reasonable P/E 18.16",
        "Stable dividend"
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
      "rank": 16,
      "ticker": "YUM",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Solid Q3 beat (+2.8% revenue surprise), +5.3% 1M gain, low P/E of 13.5, and stock up 7.3% since earnings; strong fast-food portfolio with KFC/Taco Bell.",
      "drivers": [
        "Q3 revenue beat 2.8%",
        "P/E 13.5 attractive",
        "+5.3% 1M gain",
        "Post-earnings momentum"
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
      "rank": 17,
      "ticker": "KO",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Outstanding YTD performance of +39.56% with a strong analyst buy rating (1.77) and a reasonable P/E of 27.91, underpinned by unmatched brand strength.",
      "drivers": [
        "+39.56% YTD",
        "Analyst buy (1.77)",
        "P/E 27.91",
        "Brand strength"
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
      "rank": 18,
      "ticker": "V",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "YTD +23.72%, 1M +1.78%, P/E 34.94, strong_buy consensus.",
      "drivers": [
        "+23.72% YTD",
        "strong_buy consensus",
        "P/E 34.94",
        "market leader"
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
      "rank": 19,
      "ticker": "CVS",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "Strong buy consensus (an_score 1.46) with a low P/E of 9.59 and 3.24% dividend yield; +6.56% YTD offers value.",
      "drivers": [
        "Strong buy consensus",
        "Low P/E",
        "High dividend",
        "Value"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 8
    },
    {
      "rank": 20,
      "ticker": "KIM",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "YTD +28.99%, P/E 23.36, dividend 4.48%, analyst buy (2.42) \u2013 strong YTD performance and resilient retail portfolio.",
      "drivers": [
        "YTD +29%",
        "P/E 23.4",
        "dividend 4.48%",
        "analyst buy"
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
      "rank": 21,
      "ticker": "FRT",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "YTD +14.08%, P/E 22.05, dividend 4.21%, analyst buy (1.89), short interest 0.03% \u2013 high-quality retail REIT with minimal bearish sentiment.",
      "drivers": [
        "YTD +14.1%",
        "P/E 22.1",
        "short 0.03%",
        "analyst buy 1.89"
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
      "rank": 22,
      "ticker": "PANW",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Palo Alto Networks surged +138.39% YTD and +34.55% 1M, with analyst buy (1.64) and catalysts from AI threat surge and post-quantum refresh cycle [ph.investing.com], though P/E is high at 770.",
      "drivers": [
        "+138.39% YTD",
        "+34.55% 1M",
        "AI threat catalyst",
        "buy analyst"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.553,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 3
    },
    {
      "rank": 23,
      "ticker": "OKE",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "YTD +31.60%, PE 14.33, high div 4.64%, and 1M +5.47% strong momentum.",
      "drivers": [
        "YTD +31.60%",
        "PE 14.33",
        "div 4.64%",
        "1M +5.47%"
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
      "rank": 24,
      "ticker": "WMB",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "YTD +21.02%, strong_buy consensus (score 1.4), 1M +5.51% momentum, and div 2.95%.",
      "drivers": [
        "strong_buy consensus",
        "1M +5.51%",
        "YTD +21.02%",
        "div 2.95%"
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
      "rank": 25,
      "ticker": "CME",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "YTD +21.33%, 1M +3.67%, P/E 26.26, low beta 0.168.",
      "drivers": [
        "+21.33% YTD",
        "+3.67% 1M",
        "P/E 26.26",
        "low beta 0.168"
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
      "rank": 26,
      "ticker": "ECL",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "YTD +15.20%, strong_buy, P/E 40.82, low beta 0.84, stable chemicals demand.",
      "drivers": [
        "YTD +15.20%",
        "strong_buy",
        "P/E 40.82",
        "beta 0.84"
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
      "rank": 27,
      "ticker": "META",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "Strong buy signal (an_score 1.40) with stable 1y return and recent 1w +3.5% momentum; large cap with reasonable P/E 21.4.",
      "drivers": [
        "strong_buy analyst consensus",
        "stable performance",
        "1w +3.5% momentum",
        "large cap stability"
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
      "rank": 28,
      "ticker": "CMCSA",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Attractive value with low P/E 8.3 and high dividend 5.0%; recent 1m +6.2% and 1w +5.5% momentum despite flat YTD.",
      "drivers": [
        "low P/E 8.3",
        "high dividend 5.0%",
        "1m +6.2% momentum",
        "1w +5.5% momentum"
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
      "rank": 29,
      "ticker": "DUK",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "+13.98% YTD, P/E 18.93, dividend 3.36%, analyst buy (2.13). Low beta 0.30, large cap electric utility with data centre exposure.",
      "drivers": [
        "Low beta 0.30",
        "Buy rating",
        "Dividend 3.36%",
        "Data centre demand"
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
      "rank": 30,
      "ticker": "MCK",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Steady +32.37% YTD with low beta 0.257, P/E 28.18, and buy consensus (an_score 1.56); consistent performer.",
      "drivers": [
        "Strong YTD",
        "Low beta",
        "Buy consensus",
        "Steady growth"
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
      "rank": 31,
      "ticker": "MLM",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "YTD -12.30% but 1m +2.94%, buy, P/E 40.51, infrastructure spending tailwind.",
      "drivers": [
        "1m +2.94%",
        "buy consensus",
        "P/E 40.51",
        "infrastructure tailwind"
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
      "rank": 32,
      "ticker": "DOC",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "YTD +30.11%, P/E 35.85, dividend 6.19%, analyst buy (2.32) \u2013 healthcare REIT with strong YTD gains and attractive yield.",
      "drivers": [
        "YTD +30.1%",
        "dividend 6.19%",
        "analyst buy",
        "healthcare demand"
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
      "rank": 33,
      "ticker": "LH",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Impressive +52.11% YTD and +2.14% 1M with P/E 30.99 and buy consensus (an_score 1.56); strong earnings momentum.",
      "drivers": [
        "Strong YTD return",
        "Positive 1M",
        "Buy consensus",
        "Reasonable P/E"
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
      "rank": 34,
      "ticker": "OKTA",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Okta shows +126.99% YTD and +10.05% 1M, with a buy rating (1.67) and low beta of 0.702, though P/E is elevated at 106.67.",
      "drivers": [
        "+126.99% YTD",
        "+10.05% 1M",
        "low beta 0.702",
        "buy analyst"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.507,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 4
    },
    {
      "rank": 35,
      "ticker": "CMG",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Strong 1M gain (+9.69%), YTD +6.5%, and low beta of 0.92; premium P/E of 37.2 reflects brand strength and pricing power in fast-casual dining.",
      "drivers": [
        "+9.69% 1M momentum",
        "YTD +6.5%",
        "Low beta 0.92",
        "Pricing power"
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
      "ticker": "EIX",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "P/E 6.66, dividend 5.61%, raised dividend 6% for 23rd consecutive year. CEO transition but strong outlook. [newsfilter.io](https://newsfilter.io/sectors/utilities)",
      "drivers": [
        "Very low P/E 6.66",
        "High dividend 5.61%",
        "Dividend increase 6%",
        "Value play"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "utilities",
      "from_group_name": "Utilities",
      "group_rank": 7
    },
    {
      "rank": 37,
      "ticker": "FANG",
      "signal": "strong_buy",
      "confidence": 0.65,
      "rationale": "YTD +22.92%, strong_buy consensus (score 1.5), 1M +2.02% momentum, and div 2.61%.",
      "drivers": [
        "strong_buy consensus",
        "YTD +22.92%",
        "1M +2.02%",
        "div 2.61%"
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
      "rank": 38,
      "ticker": "TSN",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Positive near-term momentum (+5.85% 1M, +1.09% 1D) and a solid YTD of +11.71%, with an analyst buy rating (2.5) and a safe 3.29% dividend yield.",
      "drivers": [
        "+5.85% 1M",
        "+11.71% YTD",
        "Analyst buy (2.5)",
        "Div yield 3.29%"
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
      "rank": 39,
      "ticker": "WDC",
      "signal": "strong_buy",
      "confidence": 0.65,
      "rationale": "Western Digital shows +72.53% YTD and +2.66% 1M, with a strong_buy rating (1.5) and low P/E of 10.5, though beta is high at 2.37.",
      "drivers": [
        "+72.53% YTD",
        "P/E 10.5",
        "strong_buy analyst",
        "+2.66% 1M"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 9
    },
    {
      "rank": 40,
      "ticker": "CHTR",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Huge recent momentum with 1m +30.2% and 1w +15.6% driven by transformation overhaul and $2B cost cuts [uk.investing.com]; analyst hold but catalysts suggest turnaround.",
      "drivers": [
        "1m +30.2% momentum",
        "1w +15.6% momentum",
        "transformation overhaul",
        "$2B cost cuts"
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
      "rank": 41,
      "ticker": "AKAM",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Akamai has +23.71% YTD and +28.95% 1M, with a buy rating (2.0) and low beta of 0.65, though short interest is high at 21.23%.",
      "drivers": [
        "+28.95% 1M",
        "+23.71% YTD",
        "low beta 0.65",
        "buy analyst"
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
      "rank": 42,
      "ticker": "AXON",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Axon Enterprise has rebounded +27.36% 1M and +6.86% 1W despite a Q3 miss and Dedrone delays; revenue still grew 28% to $909M, software revenue +43%, and analyst consensus remains buy (score 1.71) with a price target of $527.21.",
      "drivers": [
        "Revenue +28% to $909M",
        "Software revenue +43%",
        "+27.36% 1M rebound",
        "Buy consensus"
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
      "rank": 43,
      "ticker": "DRI",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Strong YTD (+30.7%) and 1Y (+34%) returns, low beta of 0.59, P/E 22.6 reasonable, and 2.78% dividend yield; resilient restaurant demand.",
      "drivers": [
        "+30.7% YTD return",
        "Low beta 0.59",
        "P/E 22.6 reasonable",
        "2.78% dividend yield"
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
      "rank": 44,
      "ticker": "KMI",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "YTD +20.91%, div 3.72%, 1M +2.69% momentum, and announced 2027 dividend increase [seekingalpha.com](https://seekingalpha.com/market-news/energy).",
      "drivers": [
        "YTD +20.91%",
        "div 3.72%",
        "1M +2.69%",
        "dividend increase"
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
      "rank": 45,
      "ticker": "ED",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "+23.45% YTD, P/E 19.06, dividend 2.99%, low beta 0.22. Strong YTD performance with defensive characteristics.",
      "drivers": [
        "Strong YTD +23.45%",
        "Low beta 0.22",
        "Defensive utility",
        "Dividend 2.99%"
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
      "rank": 46,
      "ticker": "STX",
      "signal": "strong_buy",
      "confidence": 0.6,
      "rationale": "Seagate has +83.82% YTD and +0.59% 1M, with a strong_buy rating (1.5) and P/E of 26.46, benefiting from storage demand.",
      "drivers": [
        "+83.82% YTD",
        "P/E 26.46",
        "strong_buy analyst",
        "storage demand"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 10
    },
    {
      "rank": 47,
      "ticker": "GNRC",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "Generac has strong YTD performance of +49.05% and +11.82% 1M, though a -13.42% 1W pullback offers a potential entry; P/E 40.09 is high but analyst consensus is buy (score 1.64) and the stock benefits from backup power demand.",
      "drivers": [
        "YTD +49.05%",
        "+11.82% 1M momentum",
        "Buy analyst consensus",
        "Backup power demand"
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
      "rank": 48,
      "ticker": "FTNT",
      "signal": "buy",
      "confidence": 0.5,
      "rationale": "Fortinet gained +115.83% YTD and +38.70% 1M, with catalysts from Truist price target [seekingalpha.com] despite analyst hold (2.86) and vulnerability news [helpnetsecurity.com]; P/E 56.01.",
      "drivers": [
        "+115.83% YTD",
        "+38.70% 1M",
        "Truist catalyst",
        "strong momentum"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 7
    }
  ],
  "momentum_picks": [],
  "previous_picks": [
    {
      "rank": 1,
      "ticker": "HAS",
      "signal": "strong_buy",
      "confidence": 0.95,
      "rationale": "+46.9% YTD, +48% 1Y, P/E 17.5, beta 0.38, strong_buy analyst consensus.",
      "drivers": [
        "+46.9% YTD return",
        "+48% 1-year return",
        "P/E 17.5",
        "beta 0.38"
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
      "ticker": "CBOE",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "YTD +56.40%, 1M +10.31%, record Q3 EPS $4.08 and raised revenue guidance to 'high teens' [finance.yahoo.com](https://finance.yahoo.com/quote/CBOE/news/). P/E 27.67, beta 0.34.",
      "drivers": [
        "YTD +56%",
        "record EPS & raised guidance",
        "low beta 0.34",
        "strong trading volumes"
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
      "rank": 3,
      "ticker": "NUE",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "Nucor has strong momentum (+68% 1Y, +63% YTD), a consensus strong_buy rating (score 1.47), and a reasonable P/E of 16.8. Recent analyst upgrades and a positive Q4 outlook support continued gains.",
      "drivers": [
        "+68% 1-year return",
        "strong_buy consensus",
        "P/E 16.8",
        "positive Q4 outlook"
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
      "ticker": "TKO",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "Strong buy analyst (an_score 1.41), +10.50% 1-month move, and catalysts from Florida deal and UBS conference highlighting 20% revenue growth and $0.80 dividend.",
      "drivers": [
        "strong_buy analyst (1.41)",
        "+10.50% 1-month",
        "Florida/UBS catalysts",
        "$0.80 dividend"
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
      "rank": 5,
      "ticker": "TRGP",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "YTD +73.74%, 1M +18.91%, P/E 27.84; pending Kinetik acquisition and multiple price target raises to $372 signal strong upside.",
      "drivers": [
        "+73.74% YTD",
        "+18.91% 1M",
        "Kinetik acquisition catalyst",
        "Strong Buy analyst consensus"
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
      "ticker": "DRI",
      "signal": "buy",
      "confidence": 0.9,
      "rationale": "+34.3% YTD, +37% 1Y, P/E 23.3, beta 0.59, buy analyst.",
      "drivers": [
        "+34.3% YTD",
        "+37% 1-year",
        "P/E 23.3",
        "beta 0.59"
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
      "ticker": "HST",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "YTD +55.51%, P/E 19.29, analyst buy (1.90) \u2014 strong momentum with reasonable valuation and travel demand tailwinds.",
      "drivers": [
        "+55.5% YTD",
        "P/E 19.3",
        "analyst buy 1.90",
        "1M +5.8%"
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
      "rank": 8,
      "ticker": "PANW",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "YTD +155.76%, 1M +50.11%, analyst buy consensus with an_score 1.64; NSA post-quantum push and Mizuho target raise to $510 (10% upside) drive strong momentum despite high P/E of 798.",
      "drivers": [
        "YTD +155.76%",
        "1M +50.11%",
        "NSA encryption catalyst",
        "Mizuho target $510"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.622,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 1
    },
    {
      "rank": 9,
      "ticker": "META",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Strong buy analyst (an_score 1.40), +8.27% 1-month move, and dominant position in digital advertising with $1.69T market cap.",
      "drivers": [
        "strong_buy analyst (1.40)",
        "+8.27% 1-month",
        "dominant ad platform",
        "low short interest 2.71%"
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
      "rank": 10,
      "ticker": "WMB",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "YTD +25.02%, 1M +14.75%, P/E 28.39; strong_buy analyst score of 1.4 reflects solid midstream outlook.",
      "drivers": [
        "+14.75% 1M",
        "strong_buy consensus (1.4)",
        "midstream growth"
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
      "rank": 11,
      "ticker": "CRWD",
      "signal": "buy",
      "confidence": 0.82,
      "rationale": "YTD +119.50%, 1M +18.59%, analyst buy (an_score 1.59); 28% organic revenue growth with 6th straight acceleration, Mizuho target raised to $300, and post-quantum tailwind.",
      "drivers": [
        "YTD +119.50%",
        "28% organic revenue growth",
        "Mizuho target $300",
        "post-quantum catalyst"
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
      "rank": 12,
      "ticker": "PG",
      "signal": "strong_buy",
      "confidence": 0.82,
      "rationale": "TD Cowen upgraded to Buy citing operational turnaround; +7.06% 1M, +27.15% YTD, P/E 26.67, and only 47% analyst Buys leave room for upgrades.",
      "drivers": [
        "+7.06% 1M",
        "analyst upgrade to Buy",
        "P/E 26.67",
        "turnaround momentum"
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
      "rank": 13,
      "ticker": "BIIB",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Q3 beat ($2.62 vs $1.99) and Argus upgrade to Buy with $280 PT citing rare disease strength; +71% YTD, +21% 1M, pipeline catalysts litifilimab and felzartamab due 2026-2027 [investing.com](https://uk.investing.com/news/stock-market-news/argus-upgrades-biogen-stock-rating-on-rare-disease-strength-93CH-4942137).",
      "drivers": [
        "Q3 earnings beat",
        "Argus upgrade to Buy",
        "+71% YTD, +21% 1M",
        "Rare disease pipeline catalysts"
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
      "rank": 14,
      "ticker": "WELL",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "YTD +39.02%, 1W +5.13%, analyst buy (1.55) \u2014 healthcare REIT benefiting from aging demographics and strong occupancy trends.",
      "drivers": [
        "+39.0% YTD",
        "1W +5.1%",
        "analyst buy 1.55",
        "healthcare demand"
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
      "rank": 15,
      "ticker": "CME",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "YTD +22.15%, 1M +5.46%, RBC and UBS raised PT to $330, launched tungsten futures [app.ultralayer.ai](https://app.ultralayer.ai/wire/CME). P/E 26.44, beta 0.168.",
      "drivers": [
        "YTD +22%",
        "PT raises to $330",
        "new product launch",
        "low beta 0.17"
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
      "rank": 16,
      "ticker": "DIS",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Buy analyst (an_score 1.56), +25% 1-year return, +17.86% YTD, and strong content portfolio driving subscriber growth.",
      "drivers": [
        "buy analyst (1.56)",
        "+25% 1-year",
        "+17.86% YTD",
        "content strength"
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
      "rank": 17,
      "ticker": "OKE",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "YTD +33.65%, 1M +9.86%, P/E 14.53, dividend yield 4.65%; attractive valuation and income.",
      "drivers": [
        "+33.65% YTD",
        "low P/E 14.53",
        "high dividend 4.65%"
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
      "rank": 18,
      "ticker": "AMZN",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "+12.4% YTD, +14% 1Y, P/E 21, strong_buy consensus.",
      "drivers": [
        "+12.4% YTD",
        "+14% 1-year",
        "P/E 21",
        "strong_buy analyst"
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
      "rank": 19,
      "ticker": "LYV",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Buy analyst (an_score 1.64), +39% 1-year return, +34.98% YTD, and leadership in live events with strong demand.",
      "drivers": [
        "buy analyst (1.64)",
        "+39% 1-year",
        "+34.98% YTD",
        "live events demand"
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
      "rank": 20,
      "ticker": "YUM",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "+13.6% YTD, +21% 1Y, P/E 13.6, beta 0.5, price target raised by Citigroup.",
      "drivers": [
        "+13.6% YTD",
        "+21% 1-year",
        "P/E 13.6",
        "price target increase"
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
      "rank": 21,
      "ticker": "DVN",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "YTD +20.67%, P/E 10.18, strong_buy analyst score 1.32; compelling value with strong consensus.",
      "drivers": [
        "low P/E 10.18",
        "strong_buy consensus (1.32)",
        "value play"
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
      "rank": 22,
      "ticker": "PCG",
      "signal": "buy",
      "confidence": 0.78,
      "rationale": "P/E 10.59, 1M +10.25%, low beta 0.147, analyst buy (score 2.06); web search shows options surge, short interest down 20%, and JP Morgan raised target to $19 (38% upside).",
      "drivers": [
        "P/E 10.59",
        "+10.25% 1M",
        "beta 0.147",
        "JP Morgan target $19"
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
      "rank": 23,
      "ticker": "CSCO",
      "signal": "buy",
      "confidence": 0.78,
      "rationale": "YTD +54.71%, 1M +24.68%, no analyst rating; strong networking demand, P/E 31.12, 1.52% dividend yield, and post-quantum encryption upgrade cycle supports multiyear spending.",
      "drivers": [
        "YTD +54.71%",
        "1M +24.68%",
        "P/E 31.12",
        "post-quantum cycle"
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
      "rank": 24,
      "ticker": "TGT",
      "signal": "buy",
      "confidence": 0.76,
      "rationale": "Exceptional +83.86% YTD and +10.41% 1M, P/E 16.14 remains reasonable; retail momentum and margin recovery drive continued upside.",
      "drivers": [
        "+83.86% YTD",
        "+10.41% 1M",
        "P/E 16.14",
        "retail momentum"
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
      "rank": 25,
      "ticker": "PWR",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "Quanta Services has +47.26% YTD and a strong_buy analyst consensus (score 1.44). The company benefits from infrastructure and energy transition spending, with strong momentum (+14.82% 1M).",
      "drivers": [
        "+47% YTD",
        "Strong_buy consensus",
        "+14.8% 1M",
        "Infrastructure spending tailwind"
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
      "rank": 26,
      "ticker": "REGN",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Dupixent sales +35% to $6.54B in Q3, Argus raises PT to $1,050; +38% YTD, +17% 1M, P/E 23.4x, pipeline cenvacibart with $2-4B peak potential [investing.com](https://uk.investing.com/news/stock-market-news/argus-raises-regeneron-stock-price-target-on-dupixent-strength-93CH-4995686).",
      "drivers": [
        "Dupixent sales +35%",
        "Argus PT $1,050",
        "+38% YTD, +17% 1M",
        "P/E 23.4x"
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
      "rank": 27,
      "ticker": "EXR",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "YTD +27.91%, 1W +2.27%, analyst buy (2.19) \u2014 self-storage demand remains resilient with solid price power.",
      "drivers": [
        "+27.9% YTD",
        "1W +2.3%",
        "analyst buy 2.19",
        "P/E 32.7"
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
      "rank": 28,
      "ticker": "NDAQ",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "YTD +21.00%, 1M +8.61%, analyst buy (score 1.83), strong fee income momentum. P/E 31.7, beta 0.938.",
      "drivers": [
        "YTD +21%",
        "1M +8.6%",
        "buy consensus",
        "exchange volume growth"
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
      "rank": 29,
      "ticker": "NRG",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "Strong buy consensus (score 1.41), P/E 16.97, 1M rebound +9.94%, despite -38.14% YTD; turnaround potential with data center demand.",
      "drivers": [
        "strong_buy 1.41",
        "P/E 16.97",
        "+9.94% 1M",
        "data center catalyst"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "utilities",
      "from_group_name": "Utilities",
      "group_rank": 5
    },
    {
      "rank": 30,
      "ticker": "VZ",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Buy analyst (an_score 2.25), +27% 1-year return, +28.39% YTD, low beta 0.238, and high dividend yield 5.81%.",
      "drivers": [
        "buy analyst (2.25)",
        "+27% 1-year",
        "+28.39% YTD",
        "low beta 0.238",
        "high dividend 5.81%"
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
      "rank": 31,
      "ticker": "DLTR",
      "signal": "buy",
      "confidence": 0.74,
      "rationale": "Strong +21.86% YTD and +14.31% 1M, P/E 18.17; discount retail tailwinds and value positioning support further gains.",
      "drivers": [
        "+14.31% 1M",
        "+21.86% YTD",
        "P/E 18.17",
        "discount retail tailwinds"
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
      "rank": 32,
      "ticker": "VST",
      "signal": "strong_buy",
      "confidence": 0.74,
      "rationale": "Strong buy consensus (score 1.36), P/E 17.45, 1M +5.01%, low short interest 3.16%; benefiting from data center power demand.",
      "drivers": [
        "strong_buy 1.36",
        "P/E 17.45",
        "+5.01% 1M",
        "data center demand"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "utilities",
      "from_group_name": "Utilities",
      "group_rank": 6
    },
    {
      "rank": 33,
      "ticker": "OKTA",
      "signal": "buy",
      "confidence": 0.72,
      "rationale": "YTD +158.44%, 1M +32.47%, analyst buy (an_score 1.67); identity security demand from post-quantum push, but P/E 99.76 and high short interest 4.51% warrant caution.",
      "drivers": [
        "YTD +158.44%",
        "1M +32.47%",
        "identity security catalyst",
        "P/E 99.76"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.633,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 7
    },
    {
      "rank": 34,
      "ticker": "GNRC",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Generac has +55.96% YTD, a P/E of 41.95, and a buy analyst consensus (score 1.64). The stock has strong momentum (+20.31% 1M) driven by demand for backup power and grid resilience.",
      "drivers": [
        "+56% YTD",
        "+20.3% 1M",
        "Buy consensus",
        "Backup power demand"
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
      "ticker": "SPG",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "YTD +28.99%, P/E 16.65, analyst buy (2.48) \u2014 low valuation for a top mall REIT with strong leasing momentum.",
      "drivers": [
        "+29.0% YTD",
        "P/E 16.7",
        "analyst buy 2.48",
        "retail strength"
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
      "rank": 36,
      "ticker": "CMCSA",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Upgraded to buy by Wolfe Research, +11.97% 1-month move, low P/E 7.96, high dividend 5.25%, and catalyst from AT&T's broadband stumble.",
      "drivers": [
        "Wolfe upgrade to buy",
        "+11.97% 1-month",
        "low P/E 7.96",
        "high dividend 5.25%"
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
      "rank": 37,
      "ticker": "KIM",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "YTD +30.49%, P/E 23.64, analyst buy (2.42) \u2014 grocery-anchored retail REIT with stable cash flows and dividend growth.",
      "drivers": [
        "+30.5% YTD",
        "P/E 23.6",
        "analyst buy 2.42",
        "div 4.44%"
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
      "ticker": "WTW",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "YTD +10.71%, 1M +9.49%, analyst buy (score 1.76), P/E 21.9, beta 0.397.",
      "drivers": [
        "1M +9.5%",
        "buy consensus",
        "low beta 0.40",
        "insurance brokerage strength"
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
      "rank": 39,
      "ticker": "CLX",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Strong +18.17% YTD and +13.44% 1M, P/E 20.39 with a 4.4% dividend yield; household products demand and cost efficiencies drive recovery.",
      "drivers": [
        "+13.44% 1M",
        "+18.17% YTD",
        "P/E 20.39",
        "dividend 4.4%"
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
      "rank": 40,
      "ticker": "EQT",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "YTD -4.73% but 1M +2.15%, P/E 11.9, strong_buy 1.48; permitting reforms could spark pipeline demand.",
      "drivers": [
        "strong_buy consensus (1.48)",
        "low P/E 11.9",
        "permitting reform catalyst"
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
      "rank": 41,
      "ticker": "AKAM",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "YTD +30.22%, 1M +36.74%, analyst buy (an_score 2.0); edge security and CDN demand from encryption upgrades, P/E 41.77, but high short interest 18.0% signals risk.",
      "drivers": [
        "YTD +30.22%",
        "1M +36.74%",
        "edge security catalyst",
        "short interest 18.0%"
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
      "rank": 42,
      "ticker": "APP",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "Strong buy consensus per BTIG with $705 target, +11.40% 1-day move, but -37% 1-year return; advertising recovery play.",
      "drivers": [
        "strong_buy consensus",
        "+11.40% 1-day",
        "advertising recovery",
        "price target $705"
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
      "rank": 43,
      "ticker": "FANG",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "YTD +23.32%, P/E 24.24, buy consensus 1.53; disciplined capital returns and production growth.",
      "drivers": [
        "+23.32% YTD",
        "buy consensus (1.53)",
        "capital discipline"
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
      "rank": 44,
      "ticker": "RCL",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "+20.2% YTD, +33% 1Y, P/E 19.5, an_score 1.52, buy analyst.",
      "drivers": [
        "+20.2% YTD",
        "+33% 1-year",
        "P/E 19.5",
        "strong analyst score"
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
      "rank": 45,
      "ticker": "EIX",
      "signal": "buy",
      "confidence": 0.68,
      "rationale": "Very low P/E 6.74, high dividend yield 5.49%, 1M +6.87%, YTD +11.66%; analyst hold (score 3.19) but valuation attractive.",
      "drivers": [
        "P/E 6.74",
        "div 5.49%",
        "+6.87% 1M",
        "low valuation"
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
      "rank": 46,
      "ticker": "TSN",
      "signal": "buy",
      "confidence": 0.68,
      "rationale": "Solid +12.96% YTD and +8.13% 1M, P/E 50.0 but improving protein margins and volume recovery support the buy thesis.",
      "drivers": [
        "+8.13% 1M",
        "+12.96% YTD",
        "improving protein margins",
        "volume recovery"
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
      "rank": 47,
      "ticker": "COHR",
      "signal": "buy",
      "confidence": 0.68,
      "rationale": "YTD +24.88%, 1M +19.55%, analyst buy (an_score 1.52); photonics and datacom demand from AI/cloud, P/E 49.46, but beta 2.164 and recent 1W -13.30% pullback add risk.",
      "drivers": [
        "YTD +24.88%",
        "1M +19.55%",
        "AI/photonics demand",
        "beta 2.164"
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
      "rank": 48,
      "ticker": "FTNT",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "YTD +132.41%, 1M +55.30%, analyst hold (an_score 2.86); NSA tailwind and Mizuho target $140 but Underperform rating, stretched valuation at P/E 60.31 and 20% revenue growth.",
      "drivers": [
        "YTD +132.41%",
        "1M +55.30%",
        "NSA catalyst",
        "Mizuho target $140"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.529,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 4
    },
    {
      "rank": 49,
      "ticker": "AXON",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Axon Enterprise has -30.02% YTD but a strong 1M rebound of +26.97% and a buy analyst consensus (score 1.71). Software growth accelerated to 43% and future contracted bookings rose 39% to $15.8B, suggesting a bottom.",
      "drivers": [
        "+27% 1M rebound",
        "Buy consensus",
        "43% software growth",
        "$15.8B contracted bookings"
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
      "rank": 50,
      "ticker": "DOC",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "YTD +32.82%, div 6.0%, analyst buy (2.41) \u2014 healthcare REIT with high yield and strong total return.",
      "drivers": [
        "+32.8% YTD",
        "div 6.0%",
        "analyst buy 2.41",
        "P/E 37.3"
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
      "rank": 51,
      "ticker": "MLM",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Martin Marietta Materials has a buy consensus (score 1.75) and recent positive momentum (+3.4% 1M). The P/E of 40.2 is high but reflects strong pricing in construction materials.",
      "drivers": [
        "buy consensus",
        "+3.4% 1-month",
        "construction materials pricing",
        "infrastructure demand"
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
      "rank": 52,
      "ticker": "TRV",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "YTD +42.42%, 1M +3.37%, P/E 10.74, beta 0.392, strong underwriting results.",
      "drivers": [
        "YTD +42%",
        "P/E 10.7",
        "low beta 0.39",
        "P&C insurance momentum"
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
      "rank": 53,
      "ticker": "KMI",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "YTD +25.59%, 1M +11.05%, dividend 3.6%, buy consensus 2.04; dividend increase supports income.",
      "drivers": [
        "+11.05% 1M",
        "dividend 3.6%",
        "dividend increase catalyst"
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
      "ticker": "MAR",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "+40.4% YTD, +51% 1Y, P/E 43.1, strong travel demand.",
      "drivers": [
        "+40.4% YTD",
        "+51% 1-year",
        "P/E 43.1",
        "travel demand"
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
      "rank": 55,
      "ticker": "SYY",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Steady +15.30% YTD and +7.43% 1M, P/E 21.96; foodservice demand recovery and operational leverage drive consistent performance.",
      "drivers": [
        "+7.43% 1M",
        "+15.30% YTD",
        "P/E 21.96",
        "foodservice demand recovery"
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
      "ticker": "FFIV",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "YTD +61.61%, 1M +32.71%, analyst hold (an_score 2.77); strong short-term momentum from post-quantum demand, but P/E 32.95 and no dividend yield limit upside.",
      "drivers": [
        "YTD +61.61%",
        "1M +32.71%",
        "post-quantum tailwind",
        "P/E 32.95"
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
      "rank": 57,
      "ticker": "CHTR",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Catalyst from AT&T stumble driving +51.09% 1-month and +11.48% 1-day moves, but hold analyst consensus and high short interest 39.79%.",
      "drivers": [
        "AT&T catalyst",
        "+51.09% 1-month",
        "+11.48% 1-day",
        "high short interest 39.79%"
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
      "rank": 58,
      "ticker": "CHRW",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "C.H. Robinson has -8.40% YTD, a P/E of 26.41, and a strong buy analyst consensus (score 1.61). The stock has strong momentum (+16.20% 1M) driven by improving freight market conditions and cost-cutting initiatives.",
      "drivers": [
        "+16.2% 1M",
        "Strong buy consensus",
        "Improving freight market",
        "Cost-cutting initiatives"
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
      "rank": 59,
      "ticker": "RL",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "+11.8% YTD, +11% 1Y, +4.1% 1M, P/E 22.5, an_score 1.58.",
      "drivers": [
        "+11.8% YTD",
        "+11% 1-year",
        "+4.1% 1-month",
        "P/E 22.5"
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
      "rank": 60,
      "ticker": "COR",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "Pharma distributor with +8% YTD, +9% 1M, P/E 19.9x, 0.7% yield; analyst score 1.79 (buy) and stable cash flows from drug distribution.",
      "drivers": [
        "+8% YTD, +9% 1M",
        "P/E 19.9x",
        "Stable distribution cash flows",
        "Analyst consensus buy"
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
      "rank": 61,
      "ticker": "CSGP",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "1M +13.22%, 1W +7.72%, forward P/E 19.6, analyst buy (2.18) \u2014 recent rebound after Vexcel acquisition and raised EBITDA guidance.",
      "drivers": [
        "1M +13.2%",
        "forward P/E 19.6",
        "acquisition catalyst",
        "insider buying"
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
