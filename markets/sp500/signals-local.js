window.SIGNALS_DATA = {
  "updated": "2026-12-07 08:02",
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
      "ticker": "NUE",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "YTD +69.47%, P/E 17.47, strong_buy analyst consensus, strong momentum in steel.",
      "drivers": [
        "YTD +69.47%",
        "P/E 17.47",
        "strong_buy analyst",
        "steel demand"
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
      "rank": 2,
      "ticker": "PWR",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "Quanta Services has surged +55.28% YTD and +12.82% in the last month, with a strong_buy consensus (an_score 1.44) and a P/E of 51.97 reflecting high growth expectations tied to infrastructure and grid modernization spending.",
      "drivers": [
        "+55% YTD",
        "strong_buy consensus",
        "infrastructure catalyst",
        "low dividend yield 0.08%"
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
      "rank": 3,
      "ticker": "TGT",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "Target has surged +100% over the past year and +87% YTD, yet trades at a reasonable P/E of 16.4 with a 2.6% dividend yield. Guggenheim raised its price target to $180, citing 10x S&P 500 outperformance and strong Q3 earnings beat ($2.65 vs $2.07 consensus).",
      "drivers": [
        "+100% 1-year return",
        "P/E 16.4",
        "analyst upgrades",
        "earnings beat"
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
      "rank": 4,
      "ticker": "TRGP",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "YTD +72.34%, 1W +11.24%, analyst Strong Buy per Raymond James [investing.com](https://uk.investing.com/news/stock-market-news/targa-resources-stock-price-target-raised-to-372-by-raymond-james-on-kinetik-deal-93CH-5019043), P/E 27.62.",
      "drivers": [
        "+72% YTD",
        "+11% 1W",
        "Strong Buy consensus",
        "Kinetik deal catalyst"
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
      "ticker": "VST",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "Strongest analyst consensus (an_score 1.36) with a 'Strong Buy' rating, massive upside catalysts from web search (nuclear, buyback), and strong 1M momentum (+7.28%).",
      "drivers": [
        "Strong Buy consensus (an_score 1.36)",
        "1M momentum +7.28%",
        "Nuclear upside catalyst",
        "$2.5B buyback catalyst"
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
      "ticker": "EQIX",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "YTD +35.11% and 1Y +43% with strong_buy analyst (an_score 1.47) and data center demand catalyst.",
      "drivers": [
        "YTD +35.11%",
        "1Y +43%",
        "strong_buy analyst",
        "data center demand"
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
      "rank": 7,
      "ticker": "CBOE",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "CBOE has surged +49.36% YTD with a +7.81% 1-month gain, driven by record index-options volume and raised 2026 organic revenue guidance to 'high teens' [ir.cboe.com](https://ir.cboe.com/news/news-details/2026/Cboe-Global-Markets-Reports-Results-for-Third-Quarter-2026/default.aspx).",
      "drivers": [
        "+49% YTD momentum",
        "record index-options volume",
        "raised revenue guidance",
        "low beta 0.34"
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
      "rank": 8,
      "ticker": "TKO",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "TKO has strong momentum (+7.7% 1M, +7.6% 1W) and analyst consensus strong_buy (score 1.41). Recent catalysts include a FIFA Women's World Cup hospitality deal and a $0.80 quarterly dividend, reinforcing its premium sports-entertainment growth story.",
      "drivers": [
        "+7.7% 1M momentum",
        "strong_buy analyst consensus",
        "FIFA hospitality deal",
        "new dividend"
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
      "ticker": "WELL",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "YTD +38.86% and 1Y +26% with very bullish analyst consensus (an_score 1.55) and low beta 0.769, supported by healthcare REIT demand tailwinds.",
      "drivers": [
        "YTD +38.86%",
        "1Y +26%",
        "analyst an_score 1.55",
        "low beta 0.769"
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
      "rank": 10,
      "ticker": "GNRC",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "Generac is up +66.87% YTD and +20.20% in the last month, with a buy consensus (an_score 1.64) and a P/E of 44.88; recent news highlights a $4.5B backlog and data-center growth with a TD Cowen price target raise to $295.",
      "drivers": [
        "+66.87% YTD",
        "$4.5B backlog",
        "data center catalyst",
        "buy consensus"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "industrials",
      "from_group_name": "Industrials",
      "group_rank": 2
    },
    {
      "rank": 11,
      "ticker": "NRG",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Deeply discounted (-40% 1Y, -36.66% YTD) with a 'Strong Buy' consensus (1.41) and explosive 1M reversal (+19.39%), powered by data centre demand catalysts.",
      "drivers": [
        "Strong Buy consensus (an_score 1.41)",
        "1M momentum +19.39%",
        "Data centre demand catalyst",
        "Deeply discounted YTD"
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
      "rank": 12,
      "ticker": "WMB",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Analyst strong_buy (score 1.4), 1W +8.89%, YTD +24.29%, dividend 2.87%.",
      "drivers": [
        "strong_buy analyst",
        "+8.9% 1W",
        "YTD +24%",
        "dividend 2.9%"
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
      "ticker": "FTNT",
      "signal": "strong_buy",
      "confidence": 0.82,
      "rationale": "Fortinet surged +124.47% YTD and +37.76% 1M, driven by a Scotiabank upgrade citing post-quantum cryptography opportunity and a BTIG price target raise to $199; Q3 EPS beat of $0.91 vs $0.86 and 20.5% revenue growth reinforce the momentum.",
      "drivers": [
        "+124.47% YTD",
        "+37.76% 1M",
        "Scotiabank upgrade",
        "Q3 beat"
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
      "rank": 14,
      "ticker": "BIIB",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "BMO Capital upgraded to Outperform on Leqembi uptake and pipeline; +71.34% YTD, +18.50% 1M, analyst score 1.78 (buy). Litifilimab CLE success and felzartamab AMR catalyst ahead [investing.com](https://www.investing.com/news/analyst-ratings/biogen-stock-rating-upgraded-by-bmo-capital-on-leqembi-uptake-pipeline-outlook-93CH-5066632).",
      "drivers": [
        "+71% YTD momentum",
        "BMO upgrade to Outperform",
        "Leqembi uptake accelerating",
        "pipeline catalysts (CLE, AMR)"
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
      "rank": 15,
      "ticker": "CF",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "YTD +58.60%, P/E 8.48, Mosaic ammonia deal and strong Q3 earnings growth.",
      "drivers": [
        "YTD +58.60%",
        "P/E 8.48",
        "Mosaic ammonia deal",
        "Q3 earnings +31%"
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
      "rank": 16,
      "ticker": "CMG",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Chipotle shows accelerating momentum (+9.8% 1M, +3.56% 1W) with positive transaction growth and a 3.8% September comp, while analysts expect a 21% EPS rebound in 2027 [yahoo.com](https://finance.yahoo.com/markets/stocks/articles/chipotle-just-gained-20-month-062705080.html).",
      "drivers": [
        "Strong 1M momentum +9.8%",
        "Positive transaction growth",
        "Expected 21% EPS rebound in 2027",
        "Analyst consensus buy"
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
      "ticker": "CPAY",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Corpay has rallied +54.73% YTD and +11.24% in the past month, with a P/E of 25.6 reflecting strong payment processing growth.",
      "drivers": [
        "+55% YTD",
        "strong 1-month momentum",
        "payment processing growth",
        "no dividend yield"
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
      "rank": 18,
      "ticker": "DIS",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Disney is up +15% YTD and +9.3% in the past month, with a reasonable P/E of 23.1 and a buy rating. Streaming subscriber growth and content cost discipline are key catalysts.",
      "drivers": [
        "+15% YTD return",
        "P/E 23.1",
        "buy analyst consensus",
        "streaming momentum"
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
      "rank": 19,
      "ticker": "DVN",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Analyst strong_buy (score 1.32, best in sector), P/E 10.23, YTD +21.25%.",
      "drivers": [
        "strong_buy analyst",
        "P/E 10.2",
        "YTD +21%",
        "dividend 2.9%"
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
      "rank": 20,
      "ticker": "VMRK",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "1M +4.19% and YTD +10.19% with strong earnings call catalyst raising synergy targets to $185M and occupancy near 96% [tipranks.com](https://www.tipranks.com/news/company-announcements/vivmark-residential-earnings-call-signals-stronger-growth).",
      "drivers": [
        "1M +4.19%",
        "occupancy ~96%",
        "merger synergies $185M",
        "low beta 0.465"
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
      "ticker": "VZ",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Verizon leads the telecom sector with +26.9% YTD, a low P/E of 12.4, and a 5.8% dividend yield. Wells Fargo ranks it #1 in telecom, citing self-help and go-to-market strength.",
      "drivers": [
        "+26.9% YTD",
        "P/E 12.4",
        "5.8% dividend yield",
        "Wells Fargo top pick"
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
      "ticker": "COP",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Roth Capital upgraded to Buy [tipranks.com](https://www.tipranks.com/news/cop-pr-and-fang-stocks-rise-as-roth-capital-upgrades-to-buy-after-recent-pullback), YTD +50.92%, P/E 14.47.",
      "drivers": [
        "Roth upgrade to Buy",
        "YTD +51%",
        "P/E 14.5",
        "low beta 0.2"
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
      "rank": 23,
      "ticker": "GOOGL",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Alphabet (GOOGL) trades at a cheap P/E of 14.9 with a strong_buy consensus (score 1.39). YTD is -8.6%, but the valuation and advertising recovery offer upside.",
      "drivers": [
        "P/E 14.9",
        "strong_buy analyst consensus",
        "advertising recovery",
        "low valuation"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "communication-services",
      "from_group_name": "Communication Services",
      "group_rank": 9
    },
    {
      "rank": 24,
      "ticker": "META",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Meta Platforms has a strong_buy consensus (score 1.40), P/E of 20.6, and a stable YTD of -5%. Its advertising platform and cost discipline support a favorable risk/reward.",
      "drivers": [
        "strong_buy analyst consensus",
        "P/E 20.6",
        "stable YTD",
        "advertising platform strength"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "communication-services",
      "from_group_name": "Communication Services",
      "group_rank": 10
    },
    {
      "rank": 25,
      "ticker": "XEL",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "'Strong Buy' consensus (1.45), very low beta (0.339), solid YTD (+13.26%), and stable fundamentals.",
      "drivers": [
        "Strong Buy consensus (an_score 1.45)",
        "Low beta 0.339",
        "YTD +13.26%"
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
      "rank": 26,
      "ticker": "PANW",
      "signal": "buy",
      "confidence": 0.78,
      "rationale": "Palo Alto Networks has +153.32% YTD and +34.07% 1M, riding the cybersecurity wave with a buy consensus; its platformization strategy and post-quantum tailwinds support continued strength despite a high P/E.",
      "drivers": [
        "+153.32% YTD",
        "+34.07% 1M",
        "cybersecurity demand",
        "buy consensus"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.612,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 3
    },
    {
      "rank": 27,
      "ticker": "REGN",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "FDA approval for Livsayis (cemdisiran) in myasthenia gravis and strong ASH 2026 data; +32.64% YTD, P/E 22.52, analyst score 1.82 (buy). New hematology data supports pipeline breadth [seekingalpha.com](https://seekingalpha.com/news/4674628-regeneron-alnylam-myasthenia-gravis-drug-approved).",
      "drivers": [
        "FDA approval for MG therapy",
        "ASH 2026 data readouts",
        "P/E 22.5 attractive",
        "diversified pipeline"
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
      "ticker": "CLX",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Clorox beat Q1 earnings ($1.55 vs $1.07 consensus) and raised its price target to $88 on productivity gains. The stock is up +17.5% YTD and +13.7% in the past month, with a 4.4% dividend yield and P/E of 20.8.",
      "drivers": [
        "earnings beat",
        "+13.7% 1-month",
        "4.4% dividend yield",
        "P/E 20.8"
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
      "rank": 29,
      "ticker": "DOC",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "YTD +36.58% and 1Y +29% with Barclays raising price target to $23 (11.7% upside) [tickerreport.com](https://www.tickerreport.com/banking-finance/13684074/healthpeak-properties-nysedoc-price-target-raised-to-23-00.html) and dividend yield 5.89%.",
      "drivers": [
        "YTD +36.58%",
        "Barclays PT $23",
        "div yield 5.89%",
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
      "rank": 30,
      "ticker": "DRI",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Darden Restaurants has strong momentum (+36.32% YTD, +42% 1Y, +5.43% 1M) with a low beta of 0.592 and a P/E of 23.6, supported by resilient consumer spending on dining.",
      "drivers": [
        "Strong YTD return +36.32%",
        "Low beta 0.592",
        "Solid 1M momentum +5.43%",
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
      "rank": 31,
      "ticker": "OKTA",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Okta hit a 52-week high on the NSA post-quantum advisory, with +164.15% YTD and +19.56% 1M; Q3 revenue grew 12% to $834M and RPO rose 17% to $5.02B, though Q4 guidance is cautious\u2014the identity upgrade cycle is a multi-year catalyst.",
      "drivers": [
        "+164.15% YTD",
        "+19.56% 1M",
        "post-quantum identity play",
        "$5.02B RPO"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.655,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 4
    },
    {
      "rank": 32,
      "ticker": "T",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "AT&T is up +4.9% in the past month, with a P/E of 12.3 and a 4.9% dividend. Wells Fargo upgraded it to Equal Weight, citing fiber and convergence prospects as less risky than peers.",
      "drivers": [
        "+4.9% 1M",
        "P/E 12.3",
        "4.9% dividend yield",
        "Wells Fargo upgrade"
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
      "rank": 33,
      "ticker": "APA",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Roth upgrade to Buy [tipranks.com](https://www.tipranks.com/news/cop-pr-and-fang-stocks-rise-as-roth-capital-upgrades-to-buy-after-recent-pullback), YTD +90.75%, P/E 7.38 (lowest in E&P).",
      "drivers": [
        "YTD +91%",
        "P/E 7.4",
        "Roth upgrade",
        "market cap $15B"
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
      "rank": 34,
      "ticker": "HST",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "YTD +54.08% and 1Y +62% with analyst buy (an_score 1.9) and low P/E 19.11, benefiting from hotel recovery.",
      "drivers": [
        "YTD +54.08%",
        "1Y +62%",
        "P/E 19.11",
        "analyst an_score 1.9"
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
      "rank": 35,
      "ticker": "PCG",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Attractive fundamentals (low beta 0.147, cheap P/E 10.79), recovering momentum (1M +8.73%), and a web search catalyst (+33% scenario value).",
      "drivers": [
        "Low beta 0.147",
        "P/E 10.79",
        "1M momentum +8.73%",
        "Scenario value +33%"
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
      "rank": 36,
      "ticker": "AKAM",
      "signal": "buy",
      "confidence": 0.72,
      "rationale": "Akamai jumped +26.64% in the last month and +24.72% YTD, with a buy consensus and low beta of 0.65; its edge security and content delivery network positions it well for the post-quantum encryption upgrade cycle.",
      "drivers": [
        "+26.64% 1M",
        "+24.72% YTD",
        "edge security catalyst",
        "low beta 0.65"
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
      "rank": 37,
      "ticker": "CME",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "CME Group has gained +20.96% YTD and +3.62% in the past month, with a low beta of 0.168 and a P/E of 26.18 reflecting stable exchange revenue.",
      "drivers": [
        "+21% YTD",
        "low beta 0.168",
        "stable exchange revenue",
        "positive 1-month momentum"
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
      "rank": 38,
      "ticker": "LYV",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Live Nation has surged +34.5% YTD and +4.6% in the past month, driven by strong live-event demand. Analyst consensus is buy, though P/E is negative due to pandemic-era costs.",
      "drivers": [
        "+34.5% YTD",
        "+4.6% 1M",
        "buy analyst consensus",
        "live events demand"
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
      "rank": 39,
      "ticker": "SPG",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "YTD +29.87% and 1Y +33% with attractive P/E 16.79 and dividend yield 3.96%, retail REIT with strong momentum.",
      "drivers": [
        "YTD +29.87%",
        "1Y +33%",
        "P/E 16.79",
        "div yield 3.96%"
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
      "rank": 40,
      "ticker": "BBY",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Best Buy has outstanding momentum (+64.03% YTD, +50% 1Y, +4.19% 1M) with a low P/E of 15.07 and a 3.64% dividend yield, though high short interest of 9.32% warrants caution.",
      "drivers": [
        "Exceptional YTD return +64.03%",
        "Low P/E 15.07",
        "High dividend yield 3.64%",
        "Strong 1M momentum +4.19%"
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
      "rank": 41,
      "ticker": "COHR",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Coherent Corp gained +32.36% YTD and +25.22% 1M, driven by strong demand for optical components in AI data centers; the buy consensus and 50.58 P/E reflect growth expectations from photonics and networking upgrades.",
      "drivers": [
        "+25.22% 1M",
        "+32.36% YTD",
        "AI optical demand",
        "buy consensus"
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
      "rank": 42,
      "ticker": "COST",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Costco continues to deliver strong momentum with a +32.5% YTD return and +28% over 1 year, supported by a 1-month gain of +8.6%. Despite a high P/E of 53.2, its consistent traffic growth and membership model justify the premium.",
      "drivers": [
        "+32.5% YTD",
        "strong 1-month",
        "consistent growth",
        "low short interest"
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
      "rank": 43,
      "ticker": "FANG",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Roth upgrade to Buy [tipranks.com](https://www.tipranks.com/news/cop-pr-and-fang-stocks-rise-as-roth-capital-upgrades-to-buy-after-recent-pullback), analyst score 1.53, YTD +24.19%.",
      "drivers": [
        "Roth upgrade",
        "analyst score 1.53",
        "YTD +24%",
        "dividend 2.6%"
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
      "rank": 44,
      "ticker": "TTWO",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "Take-Two has the best analyst score (1.21 strong_buy) and gained +11.2% in the past month. Anticipation of major game releases (e.g., GTA6) supports the bullish outlook.",
      "drivers": [
        "strong_buy analyst score 1.21",
        "+11.2% 1M",
        "upcoming game releases",
        "low beta 0.82"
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
      "rank": 45,
      "ticker": "ECL",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "YTD +20.32%, strong_buy analyst, P/E 42.63, stable growth.",
      "drivers": [
        "strong_buy analyst",
        "YTD +20.32%",
        "P/E 42.63",
        "low beta 0.841"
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
      "rank": 46,
      "ticker": "OKE",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "1W +5.04%, YTD +31.61%, dividend 4.64%, P/E 14.31.",
      "drivers": [
        "+5% 1W",
        "YTD +32%",
        "dividend 4.6%",
        "P/E 14.3"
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
      "rank": 47,
      "ticker": "NOC",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Northrop Grumman has gained +12.19% in the last month and +4.97% in the last week, with a buy consensus (an_score 1.89) and a P/E of 18.52, supported by a large defence backlog and missile/space programs.",
      "drivers": [
        "+12.19% monthly gain",
        "low P/E 18.52",
        "defence backlog catalyst",
        "buy consensus"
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
      "rank": 48,
      "ticker": "VTR",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "YTD +19.42% and 1Y +16% with very bullish analyst (an_score 1.57) and low beta 0.75, healthcare REIT.",
      "drivers": [
        "YTD +19.42%",
        "analyst an_score 1.57",
        "low beta 0.75",
        "healthcare REIT"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "real-estate",
      "from_group_name": "Real Estate",
      "group_rank": 8
    },
    {
      "rank": 49,
      "ticker": "FFIV",
      "signal": "buy",
      "confidence": 0.68,
      "rationale": "F5 Networks rallied +55.10% YTD and +20.07% 1M, with a hold consensus but strong momentum from application delivery and security upgrades; the post-quantum push could drive further demand for its traffic management solutions.",
      "drivers": [
        "+55.10% YTD",
        "+20.07% 1M",
        "application security demand",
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
      "rank": 50,
      "ticker": "EXR",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "YTD +28.42% and 1Y +29% with dividend yield 4.01% and self-storage demand, analyst buy.",
      "drivers": [
        "YTD +28.42%",
        "1Y +29%",
        "div yield 4.01%",
        "self-storage"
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
      "ticker": "LOW",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Lowe's shows improving momentum (+4.42% 1M, +1.51% YTD) with a low beta of 0.756, a P/E of 20.09, and a 2.09% dividend yield, benefiting from steady housing demand.",
      "drivers": [
        "Positive 1M momentum +4.42%",
        "Low beta 0.756",
        "Reasonable P/E 20.09",
        "Buy analyst consensus"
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
      "rank": 52,
      "ticker": "SYY",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Sysco has gained +16.4% YTD and +8.4% in the past month, with a P/E of 22.2 and a 2.6% dividend yield. The foodservice distributor benefits from steady demand and a low beta of 0.65.",
      "drivers": [
        "+8.4% 1-month",
        "P/E 22.2",
        "2.6% dividend yield",
        "steady demand"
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
      "rank": 53,
      "ticker": "WTW",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Willis Towers Watson has gained +5.41% in the past month and +9.34% YTD, with a 'buy' consensus and management targeting ~30% adjusted operating margins by 2028 [finance.yahoo.com](https://finance.yahoo.com/quote/WTW/latest-news/).",
      "drivers": [
        "+5.4% 1-month",
        "buy consensus",
        "margin expansion target",
        "automation-led growth"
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
      "rank": 54,
      "ticker": "KMI",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "YTD +25.44%, 1M +5.43%, dividend 3.58%, analyst buy.",
      "drivers": [
        "YTD +25%",
        "1M +5.4%",
        "dividend 3.6%",
        "analyst buy"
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
      "rank": 55,
      "ticker": "OMC",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Omnicom is up +19.4% YTD and +6.8% in the past month, with a 3.4% dividend yield. However, the P/E of 94.4 is very high, reflecting advertising sector optimism.",
      "drivers": [
        "+19.4% YTD",
        "+6.8% 1M",
        "3.4% dividend yield",
        "advertising sector strength"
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
      "rank": 56,
      "ticker": "EOG",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "YTD +47.30%, P/E 9.68, dividend 2.94%, analyst buy.",
      "drivers": [
        "YTD +47%",
        "P/E 9.7",
        "dividend 2.9%",
        "analyst buy"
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
      "rank": 57,
      "ticker": "FRT",
      "signal": "strong_buy",
      "confidence": 0.65,
      "rationale": "YTD +17.09% and 1Y +22% with strong analyst (an_score 1.89) and low short interest 0.05%, retail REIT.",
      "drivers": [
        "YTD +17.09%",
        "1Y +22%",
        "analyst an_score 1.89",
        "low short interest 0.05%"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "real-estate",
      "from_group_name": "Real Estate",
      "group_rank": 10
    },
    {
      "rank": 58,
      "ticker": "APP",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "AppLovin led the communication services sector rebound with a +42.6% 1M surge, but YTD is -42.5% and beta is high at 2.2. Analyst consensus is buy, but risk is elevated.",
      "drivers": [
        "+42.6% 1M momentum",
        "buy analyst consensus",
        "sector rebound leader",
        "high beta 2.2"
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
      "rank": 59,
      "ticker": "CRL",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Exceptional +82.22% YTD and +98% 1-year return; +11.40% 1M, analyst score 1.65 (buy). High P/E 395 reflects growth premium but momentum is powerful.",
      "drivers": [
        "+82% YTD momentum",
        "1-year +98%",
        "analyst buy consensus",
        "life sciences tailwind"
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
      "ticker": "DPZ",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Domino's has positive momentum (+4.99% 1M) with a P/E of 19.88 and a 2.23% dividend yield, supported by value-focused menu offerings and delivery demand.",
      "drivers": [
        "Positive 1M momentum +4.99%",
        "Reasonable P/E 19.88",
        "Attractive dividend yield 2.23%",
        "Buy analyst consensus"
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
      "rank": 61,
      "ticker": "CASY",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Casey's is up +31.2% YTD and +29% over 1 year, with a 1-month gain of +7.1%. The convenience store operator trades at a P/E of 34.2, but its consistent growth and low beta of 0.59 make it a solid pick.",
      "drivers": [
        "+31.2% YTD",
        "+7.1% 1-month",
        "low beta 0.59",
        "consistent growth"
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
      "ticker": "CVX",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "YTD +44.38%, analyst buy (score 1.62), dividend 3.35%, beta 0.486.",
      "drivers": [
        "YTD +44%",
        "analyst score 1.62",
        "dividend 3.4%",
        "beta 0.49"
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
      "rank": 63,
      "ticker": "LIN",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "YTD +25.65%, P/E 35.12, analyst buy, large cap industrial gases.",
      "drivers": [
        "YTD +25.65%",
        "analyst buy",
        "P/E 35.12",
        "low beta 0.663"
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
      "rank": 64,
      "ticker": "MSI",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Motorola Solutions gained +49.13% YTD and +14.08% 1M, with a buy consensus and low beta of 0.825; its critical communications and public safety focus provides defensive growth, though the P/E of 45.61 is elevated.",
      "drivers": [
        "+49.13% YTD",
        "+14.08% 1M",
        "defensive growth",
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
      "rank": 65,
      "ticker": "TSLA",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "Tesla has strong momentum (+6.61% 1M, +2.66% 1W) but a very high P/E of 451.26 and high beta of 1.713, making it a high-risk, high-reward pick driven by EV adoption and AI catalysts.",
      "drivers": [
        "Strong 1M momentum +6.61%",
        "High beta 1.713",
        "High P/E 451.26",
        "Buy analyst consensus"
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
      "rank": 66,
      "ticker": "TSN",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "Tyson Foods has gained +12.1% YTD and +6.7% in the past month, with a 3.3% dividend yield. The P/E of 49.6 is elevated, but the company benefits from improving protein demand and cost management.",
      "drivers": [
        "+6.7% 1-month",
        "3.3% dividend yield",
        "improving demand",
        "cost management"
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
      "ticker": "EW",
      "signal": "buy",
      "confidence": 0.5,
      "rationale": "YTD +26.30%, 1M +8.35%, analyst score 1.53 (buy). P/E 62.6 elevated but structural heart market leader with strong pipeline.",
      "drivers": [
        "YTD +26.3%",
        "1M +8.4% momentum",
        "analyst buy consensus",
        "structural heart leader"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "health-care",
      "from_group_name": "Health Care",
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
      "rationale": "42% 1Y return, +35.42% YTD, strong_buy consensus (score 1.47) and data-center tailwinds from AI demand.",
      "drivers": [
        "+42% 1Y return",
        "+35.42% YTD",
        "strong_buy analyst consensus",
        "data-center demand catalyst"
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
      "ticker": "UPS",
      "signal": "buy",
      "confidence": 0.9,
      "rationale": "YTD +27.67%, P/E 21.83, dividend 5.57%, and positive holiday volume outlook from CEO with raised full-year guidance.",
      "drivers": [
        "YTD +27.67%",
        "P/E 21.83",
        "Dividend 5.57%",
        "Holiday volume catalyst"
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
      "rank": 3,
      "ticker": "ABNB",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Strong Q3 beat with revenue +19% YoY, EPS $3.16 vs $2.21, and a new $12B buyback; YTD +34.23%, 1M +9.12%, analyst consensus Buy with an_score 1.88.",
      "drivers": [
        "+34% YTD",
        "Q3 revenue +19% YoY",
        "$12B buyback",
        "analyst consensus Buy"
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
      "rank": 4,
      "ticker": "ANET",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Strong_buy consensus (score 1.30), +53.5% YTD, +22.7% 1W, P/E 53.4, benefiting from AI networking demand and a multi-year encryption upgrade cycle.",
      "drivers": [
        "strong_buy consensus",
        "+53.5% YTD",
        "AI networking catalyst",
        "encryption upgrade cycle"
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
      "rank": 5,
      "ticker": "CPAY",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "CPAY has strong momentum (+55% 1Y, +54% YTD, +14% 1M), P/E 25.34, analyst buy (1.69), and recent catalysts: UBS reiterated $465 PT, acquisition of BILL with TPG, Q3 beat with 11% organic growth and raised guidance [investing.com](https://www.investing.com/news/analyst-ratings/corpay-stock-gets-465-price-target-reiterated-by-ubs-on-growth-outlook-93CH-5060970).",
      "drivers": [
        "+55% 1Y return",
        "+14% 1M momentum",
        "BILL acquisition catalyst",
        "analyst buy consensus"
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
      "rank": 6,
      "ticker": "TGT",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "+86% YTD, +14.76% 1M, P/E 16.04, analyst buy. Exceptional momentum with reasonable valuation and listed among past-month gainers.",
      "drivers": [
        "+86% YTD",
        "+14.76% 1M",
        "P/E 16.04",
        "analyst buy"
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
      "rank": 7,
      "ticker": "WMB",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "WMB shows strong momentum (+25.53% YTD, +11.11% 1W) and a strong_buy consensus (an_score 1.40). Stifel named it a top pick citing its AI-linked power platform and durable cash flows.",
      "drivers": [
        "strong_buy consensus",
        "strong 1W momentum",
        "AI/data center catalyst",
        "top pick at Stifel"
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
      "ticker": "NRG",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "NRG announced a $4B asset sale to LS Power, boosting share repurchases to $3B and debt reduction, while Q3 2026 adjusted EPS was $4.68; YTD -34.43% but 1W +11.92%, strong_buy consensus with analyst score 1.41.",
      "drivers": [
        "$4B asset sale",
        "Q3 adj. EPS $4.68",
        "1W +11.92%",
        "strong_buy consensus"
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
      "rank": 9,
      "ticker": "NUE",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "YTD +62.51%, P/E 16.58, strong_buy (1.47) with robust steel demand.",
      "drivers": [
        "YTD +62.51%",
        "P/E 16.58",
        "strong_buy consensus",
        "low P/E"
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
      "rank": 10,
      "ticker": "VZ",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "YTD +24.20%, P/E 12.14, dividend yield 5.92%, low beta 0.26, and analyst buy rating.",
      "drivers": [
        "YTD +24.20%",
        "P/E 12.14",
        "dividend yield 5.92%",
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
      "rank": 11,
      "ticker": "WELL",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "37.02% YTD, +4.33% 1M, buy rating (score 1.55) with healthcare REIT exposure benefiting from aging demographics.",
      "drivers": [
        "+37.02% YTD",
        "+4.33% 1M",
        "buy analyst consensus",
        "healthcare REIT tailwinds"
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
      "rank": 12,
      "ticker": "SPG",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "28.73% YTD, P/E 16.75, buy rating (score 2.48) with strong retail fundamentals and low valuation.",
      "drivers": [
        "+28.73% YTD",
        "P/E 16.75",
        "buy analyst consensus",
        "low valuation"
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
      "rank": 13,
      "ticker": "DAL",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Strong_buy consensus, P/E 16.58, YTD +22.33%, robust air travel demand and cost discipline.",
      "drivers": [
        "Strong_buy consensus",
        "P/E 16.58",
        "YTD +22.33%"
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
      "rank": 14,
      "ticker": "BIIB",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Soared +75.15% YTD and +18.71% 1D on mixed lupus drug data from Phase 3 litifilimab program, with analyst buy rating (an_score 1.81) and low beta 0.086 [seekingalpha.com](https://seekingalpha.com/market-news/biotech-stocks).",
      "drivers": [
        "+75.15% YTD",
        "+18.71% 1D",
        "Phase 3 lupus data",
        "low beta 0.086"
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
      "rank": 15,
      "ticker": "CMG",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "1M +16.06% momentum, YTD +4.32%, P/E 35.2 reasonable for growth, analyst consensus Buy (an_score 1.83), benefiting from resilient fast-casual demand.",
      "drivers": [
        "+16% 1M",
        "P/E 35.2",
        "analyst consensus Buy",
        "resilient consumer demand"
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
      "ticker": "FTNT",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Surged +11.3% on Dec 3 as TD Cowen highlighted strong product fit for post-quantum encryption; +107% YTD, P/E 54.3, with accelerating momentum (+28.5% 1M).",
      "drivers": [
        "encryption catalyst",
        "+107% YTD",
        "strong product fit",
        "+28.5% 1M"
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
      "rank": 17,
      "ticker": "TRGP",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "TRGP has outstanding momentum (+67.38% YTD, +6.15% 1W) and was named a top pick by Stifel for its Permian presence and integrated operations. P/E of 27.14 is elevated but justified by growth.",
      "drivers": [
        "strong YTD return",
        "Stifel top pick",
        "Permian exposure",
        "strong 1W momentum"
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
      "ticker": "DIS",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "YTD +15.10%, 1M +13.81%, P/E 23.1, analyst buy rating with strong momentum.",
      "drivers": [
        "YTD +15.10%",
        "1M +13.81%",
        "P/E 23.1",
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
      "rank": 19,
      "ticker": "GNRC",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Exceptional YTD +72.16%, 1W +15.09%, and buy consensus (score 1.64) reflecting strong demand for backup power.",
      "drivers": [
        "YTD +72.16%",
        "1W +15.09%",
        "Buy consensus 1.64"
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
      "rank": 20,
      "ticker": "DOC",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "35.59% YTD, +5.60% 1M, buy rating (score 2.41) and 5.95% dividend yield in healthcare REITs.",
      "drivers": [
        "+35.59% YTD",
        "+5.60% 1M",
        "buy analyst consensus",
        "5.95% dividend yield"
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
      "ticker": "ECL",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "YTD +19.92%, P/E 42.39, strong_buy (1.42) with consistent growth.",
      "drivers": [
        "YTD +19.92%",
        "P/E 42.39",
        "strong_buy consensus"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "materials",
      "from_group_name": "Materials",
      "group_rank": 4
    },
    {
      "rank": 22,
      "ticker": "TMUS",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "1M +10.04%, P/E 16.54, low beta 0.38, analyst buy, and a quarterly dividend of $1.17 per share was declared on Dec 3, 2026 [investor.t-mobile.com].",
      "drivers": [
        "1M +10.04%",
        "P/E 16.54",
        "low beta 0.38",
        "dividend declared"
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
      "rank": 23,
      "ticker": "DLR",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "12.96% YTD, strong_buy consensus (score 1.41) and data-center REIT benefiting from cloud/AI growth.",
      "drivers": [
        "+12.96% YTD",
        "strong_buy analyst consensus",
        "data-center demand catalyst"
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
      "rank": 24,
      "ticker": "TTWO",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Strong_buy with best analyst score of 1.21, 1M +17.54%, low short 5.06%, and YTD -10.48% offers a recovery play.",
      "drivers": [
        "strong_buy",
        "analyst score 1.21",
        "1M +17.54%",
        "low short 5.06%"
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
      "rank": 25,
      "ticker": "CDW",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Solid value play with +35.7% YTD, P/E 20.5, dividend yield 1.57%, and buy consensus (score 1.80); steady IT spending tailwind.",
      "drivers": [
        "P/E 20.5",
        "+35.7% YTD",
        "dividend 1.57%",
        "buy consensus"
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
      "rank": 26,
      "ticker": "GEV",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Strong_buy consensus, YTD +29.05%, P/E 22.36, energy transition and electrification tailwinds.",
      "drivers": [
        "Strong_buy consensus",
        "YTD +29.05%",
        "P/E 22.36"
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
      "rank": 27,
      "ticker": "HON",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Low P/E 11.51, YTD +17.93%, buy consensus, diversified industrial with margin expansion potential.",
      "drivers": [
        "P/E 11.51",
        "YTD +17.93%",
        "Buy consensus"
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
      "rank": 28,
      "ticker": "CBOE",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "CBOE has exceptional momentum (+47% 1Y, +48.75% YTD, +7.66% 1M), P/E 26.36, and catalysts: Q3 record EPS of $4.08 (+43%), raised 2026 organic revenue growth target to 'high teens', and extended S&P license through 2051 [cboe.com](https://ir.cboe.com/news/news-details/2026/Cboe-Global-Markets-Reports-Results-for-Third-Quarter-2026/default.aspx).",
      "drivers": [
        "+48.75% YTD return",
        "record Q3 EPS",
        "raised revenue guidance",
        "S&P license extension"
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
      "rank": 29,
      "ticker": "DRI",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "YTD +36.79%, 1Y +42%, 1M +11.21%, low beta 0.634, P/E 23.5, analyst consensus Buy (an_score 1.86), supported by strong casual dining traffic.",
      "drivers": [
        "+37% YTD",
        "low beta 0.634",
        "P/E 23.5",
        "analyst consensus Buy"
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
      "rank": 30,
      "ticker": "KMI",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "KMI offers steady momentum (+24.98% YTD, +4.48% 1W) with a solid 3.55% dividend yield and a buy consensus. Its midstream assets provide stable cash flows in a tight supply environment.",
      "drivers": [
        "stable YTD return",
        "attractive dividend yield",
        "midstream stability",
        "buy consensus"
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
      "ticker": "COHR",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Strong momentum with +46.3% YTD, +30.2% 1M, +37.6% 1W; P/E 55.9, analyst buy (score 1.52); optical/datacom demand supports growth.",
      "drivers": [
        "+46.3% YTD",
        "+30.2% 1M",
        "optical demand",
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
      "rank": 32,
      "ticker": "TKO",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "Strong_buy analyst consensus, 1M +8.95%, 1W +6.54%, short interest 10.61%, and a $0.80 quarterly dividend was declared on Dec 3, 2026 [investor.tkogrp.com].",
      "drivers": [
        "strong_buy",
        "1M +8.95%",
        "dividend declared",
        "short 10.61%"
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
      "rank": 33,
      "ticker": "EXR",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "27.63% YTD, +2.82% 1M, buy rating (score 2.19) with self-storage demand and 4.07% dividend.",
      "drivers": [
        "+27.63% YTD",
        "+2.82% 1M",
        "buy analyst consensus",
        "self-storage demand"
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
      "ticker": "PG",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "+25.76% YTD, +8.08% 1M, P/E 26.22, analyst buy. Consistent performer with good momentum and low short interest.",
      "drivers": [
        "+25.76% YTD",
        "+8.08% 1M",
        "P/E 26.22",
        "analyst buy"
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
      "rank": 35,
      "ticker": "SW",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "YTD +13.42%, P/E 48.19, strong_buy (1.31) with high dividend yield 4.39%.",
      "drivers": [
        "YTD +13.42%",
        "strong_buy consensus",
        "dividend yield 4.39%"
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
      "rank": 36,
      "ticker": "GOOGL",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "Strong_buy, P/E 15.15, 1W +6.81%, YTD -6.62% but recovering, low beta 1.23.",
      "drivers": [
        "strong_buy",
        "P/E 15.15",
        "1W +6.81%",
        "low beta 1.23"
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
      "rank": 37,
      "ticker": "PCAR",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "1M +11.23%, P/E 21.7, buy consensus, benefiting from strong truck demand and infrastructure spending.",
      "drivers": [
        "1M +11.23%",
        "P/E 21.7",
        "Buy consensus"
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
      "rank": 38,
      "ticker": "LIN",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "YTD +25.47%, P/E 35.11, buy (1.66) with low beta 0.68.",
      "drivers": [
        "YTD +25.47%",
        "P/E 35.11",
        "buy consensus",
        "low beta"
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
      "rank": 39,
      "ticker": "BBY",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "YTD +62.20%, 1Y +48%, 1M +11.25%, P/E 14.96, dividend yield 3.7%, analyst consensus Hold (an_score 2.81) but momentum and value are compelling.",
      "drivers": [
        "+62% YTD",
        "P/E 14.96",
        "dividend 3.7%",
        "strong momentum"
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
      "rank": 40,
      "ticker": "OKE",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "OKE has strong YTD performance (+29.43% YTD, +4.84% 1W) and a compelling 4.69% dividend yield. Its P/E of 14.11 is reasonable for the midstream sector.",
      "drivers": [
        "strong YTD return",
        "high dividend yield",
        "reasonable P/E",
        "positive 1W momentum"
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
      "ticker": "PANW",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Hit 52-week high after earnings beat ($1.05 vs $0.97) and +39.2% revenue growth; +151% YTD, +31.9% 1M, but P/E 830 is extreme; analyst buy (score 1.64).",
      "drivers": [
        "earnings beat",
        "+151% YTD",
        "encryption beneficiary",
        "high P/E risk"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.602,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 4
    },
    {
      "rank": 42,
      "ticker": "CRH",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "YTD -21.53% but P/E 17.75, strong_buy (1.35) offers value; 1M +3.54%.",
      "drivers": [
        "P/E 17.75",
        "strong_buy consensus",
        "value play",
        "1M +3.54%"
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
      "rank": 43,
      "ticker": "KMB",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "+12.78% YTD, +4.88% 1M, P/E 20.46, div 4.69%, analyst buy. Defensive with high yield and reasonable valuation.",
      "drivers": [
        "+12.78% YTD",
        "+4.88% 1M",
        "P/E 20.46",
        "div 4.69%"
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
      "rank": 44,
      "ticker": "UDR",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "5.60% YTD, +3.59% 1M, P/E 17.35, buy rating (score 2.36) with multi-family residential exposure.",
      "drivers": [
        "+3.59% 1M",
        "P/E 17.35",
        "buy analyst consensus",
        "multi-family residential"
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
      "ticker": "FRT",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "16.26% YTD, P/E 22.33, buy rating (score 1.89) and near-zero short interest (0.05%) in retail REITs.",
      "drivers": [
        "+16.26% YTD",
        "P/E 22.33",
        "buy analyst consensus",
        "0.05% short interest"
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
      "rank": 46,
      "ticker": "META",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "Strong_buy, P/E 20.82, 1W +2.89%, YTD -4.69%, low short 2.71%.",
      "drivers": [
        "strong_buy",
        "P/E 20.82",
        "1W +2.89%",
        "low short 2.71%"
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
      "rank": 47,
      "ticker": "STZ",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "+7.9% YTD, +4.69% 1M, P/E 13.15, analyst buy. Low valuation with positive momentum.",
      "drivers": [
        "+7.9% YTD",
        "+4.69% 1M",
        "P/E 13.15",
        "analyst buy"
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
      "rank": 48,
      "ticker": "MSI",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Steady performer with +48.8% YTD, +15.2% 1M, P/E 45.3, buy consensus (score 1.64); mission-critical communications demand remains strong.",
      "drivers": [
        "+48.8% YTD",
        "buy consensus",
        "mission-critical demand",
        "steady momentum"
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
      "rank": 49,
      "ticker": "AMT",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "6.71% YTD, P/E 25.64, strong_buy consensus (score 1.5) with tower REIT stability and 3.91% dividend.",
      "drivers": [
        "+6.71% YTD",
        "P/E 25.64",
        "strong_buy analyst consensus",
        "tower REIT stability"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "real-estate",
      "from_group_name": "Real Estate",
      "group_rank": 10
    },
    {
      "rank": 50,
      "ticker": "DPZ",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "1M +10.33%, P/E 19.4, dividend yield 2.27%, analyst consensus Buy (an_score 2.23), benefiting from value positioning and delivery demand.",
      "drivers": [
        "+10% 1M",
        "P/E 19.4",
        "dividend 2.27%",
        "value positioning"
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
      "rank": 51,
      "ticker": "OKTA",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Soared +15% on quantum encryption news, but DA Davidson cut PT to $230 citing light Q4 guide; +169% YTD, P/E 146, analyst buy (score 1.67).",
      "drivers": [
        "quantum encryption catalyst",
        "+169% YTD",
        "light Q4 guide",
        "buy consensus"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.673,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 6
    },
    {
      "rank": 52,
      "ticker": "EIX",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Edison International offers deep value with a P/E of 6.83 and a high dividend yield of 5.52%, while YTD +12.98% and 1M +7.68% show positive momentum despite a hold rating (3.19).",
      "drivers": [
        "P/E 6.83",
        "div yield 5.52%",
        "YTD +12.98%",
        "1M +7.68%"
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
      "rank": 53,
      "ticker": "EOG",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "EOG has strong YTD performance (+47.14% YTD) and a low P/E of 9.77 with a 2.87% dividend yield. Its low beta of 0.269 provides stability.",
      "drivers": [
        "strong YTD return",
        "low P/E",
        "low beta",
        "solid dividend yield"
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
      "rank": 54,
      "ticker": "VMRK",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "8.61% YTD, +5.48% 1M, merger synergies raised to $135M and core FFO per share up 5.1% YoY [businesswire.com](https://investors.vivmarkresidential.com/news-events/press-releases/detail/119/vivmark-residential-reports-third-quarter-2026-results-and-provides-fourth-quarter-and-full-year-2026-guidance).",
      "drivers": [
        "+5.48% 1M",
        "merger synergies $135M",
        "core FFO +5.1% YoY",
        "multi-family residential"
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
      "rank": 55,
      "ticker": "CLX",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "+16.71% YTD, +19.39% 1M, P/E 20.75, div 4.54%. Strong recent momentum and Q1 FY2027 earnings beat with sales up 33%.",
      "drivers": [
        "+19.39% 1M",
        "P/E 20.75",
        "div 4.54%",
        "Q1 earnings beat"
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
      "rank": 56,
      "ticker": "T",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "P/E 12.39, dividend yield 4.82%, 1M +7.01%, analyst buy, despite YTD -3.45%.",
      "drivers": [
        "P/E 12.39",
        "dividend yield 4.82%",
        "1M +7.01%",
        "analyst buy"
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
      "rank": 57,
      "ticker": "LOW",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "1M +11.58%, YTD +0.89%, P/E 20.03, dividend yield 2.11%, low beta 0.811, analyst consensus Buy (an_score 1.91), supported by housing repair/remodel demand.",
      "drivers": [
        "+12% 1M",
        "P/E 20.03",
        "low beta 0.811",
        "housing demand"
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
      "rank": 58,
      "ticker": "AKAM",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Up +6.8% on cybersecurity rally, +16.3% YTD, P/E 40.4, buy consensus (score 2.08); high short interest (18%) could fuel further upside.",
      "drivers": [
        "cybersecurity rally",
        "short interest 18%",
        "buy consensus",
        "+16.3% YTD"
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
      "rank": 59,
      "ticker": "PCG",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "PG&E has a low P/E of 10.78 and low beta of 0.177, with recent 1M +10.16% recovery; analyst rating is buy (2.06) and YTD -7.99% suggests potential upside.",
      "drivers": [
        "P/E 10.78",
        "low beta 0.177",
        "1M +10.16%",
        "analyst buy"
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
      "rank": 60,
      "ticker": "STE",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Gaining +10.94% 1M with P/E 30.02 and 1.07% dividend yield; steady demand for sterilization and infection prevention services supports +2.11% YTD.",
      "drivers": [
        "+10.94% 1M",
        "P/E 30.02",
        "1.07% dividend yield",
        "infection prevention demand"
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
      "rank": 61,
      "ticker": "WTW",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "WTW has good momentum (+13% 1Y, +8.61% YTD, +7.81% 1M), P/E 21.39, and analyst buy (1.76). Insurance broker with steady growth and margin expansion potential.",
      "drivers": [
        "+7.81% 1M momentum",
        "analyst buy consensus",
        "steady growth",
        "insurance broker"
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
      "rank": 62,
      "ticker": "EXE",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "EXE has a low P/E of 7.41 and a 2.62% dividend yield. Despite negative YTD (-20.10%), its low valuation and buy consensus (an_score 1.62) offer a contrarian opportunity.",
      "drivers": [
        "low P/E",
        "buy consensus",
        "dividend yield",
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
      "rank": 63,
      "ticker": "VST",
      "signal": "strong_buy",
      "confidence": 0.6,
      "rationale": "Vistra has a strong_buy consensus (analyst score 1.36) and a 1W +10.22% bounce, with P/E 18.32; YTD -16.75% reflects prior weakness but catalysts from data center demand may drive recovery.",
      "drivers": [
        "strong_buy consensus",
        "1W +10.22%",
        "P/E 18.32",
        "data center demand"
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
      "rank": 64,
      "ticker": "APO",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "APO has a recent bounce (+9.97% 1M, +3.15% 1W) despite negative YTD (-12.65%), analyst buy (1.74). Asset manager with strong fee income and capital deployment potential.",
      "drivers": [
        "+9.97% 1M bounce",
        "analyst buy consensus",
        "asset management",
        "turnaround potential"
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
      "rank": 65,
      "ticker": "EW",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "Up +10.26% 1M and +23.12% YTD with buy consensus (an_score 1.53); structural heart market leader with P/E 60.47 reflecting premium for TAVR growth.",
      "drivers": [
        "+23.12% YTD",
        "+10.26% 1M",
        "buy consensus",
        "TAVR market leader"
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
      "rank": 66,
      "ticker": "CEG",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "Constellation Energy has a strong buy rating (analyst score 1.72) and a 1W +11.99% surge, with P/E 21.38; YTD -24.97% offers a potential turnaround play on nuclear and data center growth.",
      "drivers": [
        "analyst score 1.72",
        "1W +11.99%",
        "P/E 21.38",
        "nuclear/data center"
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
      "rank": 67,
      "ticker": "NCLH",
      "signal": "buy",
      "confidence": 0.5,
      "rationale": "1W +12.59%, 1M +9.87%, P/E 9.62, analyst consensus Buy (an_score 2.31), benefiting from strong cruise demand and travel recovery.",
      "drivers": [
        "+13% 1W",
        "P/E 9.62",
        "cruise demand",
        "analyst consensus Buy"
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
      "rank": 68,
      "ticker": "ARES",
      "signal": "buy",
      "confidence": 0.5,
      "rationale": "ARES shows recent momentum (+8.69% 1M, +4.63% 1W) despite -10% 1Y, analyst buy (1.9). High P/E (111.26) and short interest (14.08%) add risk, but strong fee income and alternative asset growth.",
      "drivers": [
        "+8.69% 1M momentum",
        "analyst buy consensus",
        "alternative assets",
        "high short interest risk"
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
      "rank": 69,
      "ticker": "TPR",
      "signal": "buy",
      "confidence": 0.45,
      "rationale": "1M +9.02%, YTD +4.23%, P/E 16.88, dividend yield 1.41%, analyst consensus Buy (an_score 1.77), supported by luxury accessories demand.",
      "drivers": [
        "+9% 1M",
        "P/E 16.88",
        "analyst consensus Buy",
        "luxury demand"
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
      "rank": 70,
      "ticker": "FFIV",
      "signal": "buy",
      "confidence": 0.4,
      "rationale": "Spiked +18.1% on Dec 3 amid cybersecurity surge, +53.5% YTD, P/E 30.6, but hold consensus (score 2.69) limits conviction; momentum may be short-lived.",
      "drivers": [
        "+18.1% 1D",
        "+53.5% YTD",
        "hold consensus",
        "short-term momentum"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 10
    }
  ]
};
