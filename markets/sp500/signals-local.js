window.SIGNALS_DATA = {
  "updated": "2026-12-22 20:42",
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
      "rationale": "Equinix has +40% YTD, +42% 1-year return, and a strong_buy consensus with an analyst score of 1.45, driven by structural tailwinds in data center demand and AI.",
      "drivers": [
        "+40% YTD",
        "strong_buy consensus",
        "data center AI tailwinds",
        "low short interest 2.28%"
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
      "ticker": "CCL",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Record FY2026 revenue of $27.7B and record bookings for 2027/2028, with +15.21% 1M momentum and a P/E of 12.85, supported by a strong analyst consensus (an_score 1.60) and recent earnings beat.",
      "drivers": [
        "Record revenue $27.7B",
        "+15.21% 1M momentum",
        "P/E 12.85",
        "Strong analyst consensus"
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
      "rank": 3,
      "ticker": "META",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "META has strong momentum (+30.5% 1M, +11.2% 1W, +11.2% YTD), a reasonable P/E of 24.7, and a strong_buy consensus with an analyst score of 1.4. Recent analyst reiterations (Rosenblatt Buy) and robust advertising revenue trends support the positive outlook.",
      "drivers": [
        "+30.5% 1M momentum",
        "P/E 24.7",
        "strong_buy consensus (score 1.4)",
        "advertising revenue growth"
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
      "ticker": "NUE",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Nucor has surged +66% YTD and +12.3% in the past month, with a strong_buy consensus (an_score 1.47) and a reasonable P/E of 17.1, reflecting robust steel demand and pricing power.",
      "drivers": [
        "+66% YTD momentum",
        "strong_buy analyst consensus",
        "P/E 17.1",
        "1M +12.3%"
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
      "ticker": "TRGP",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "YTD +72.64%, 1M +12.34%, analyst consensus strong_buy with score 1.26 (best in sector), P/E 27.3 reflects growth premium in midstream.",
      "drivers": [
        "strong_buy consensus",
        "YTD +72.64%",
        "1M +12.34% momentum",
        "midstream growth tailwinds"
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
      "rationale": "VST has strong analyst consensus (strong_buy, an_score 1.36), a +28.36% 1-month surge driven by AI power demand and nuclear deals with Amazon/Meta, and BofA raised its price target to $215 citing the Beaver Valley agreement.",
      "drivers": [
        "strong_buy consensus (an_score 1.36)",
        "+28.36% 1M momentum",
        "BofA PT raise to $215",
        "nuclear/AI demand catalysts"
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
      "ticker": "IRM",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "Iron Mountain surged +39.9% YTD and +43% over 1 year, with strong momentum (+10.98% 1M) and a buy consensus, benefiting from data center and records management growth.",
      "drivers": [
        "+39.9% YTD",
        "+10.98% 1M",
        "buy consensus",
        "data center growth"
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
      "rank": 8,
      "ticker": "AMT",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "American Tower has a strong_buy consensus (score 1.5), +17.63% YTD, and is benefiting from a $525M DISH settlement and data center growth via CoreSite, with Deutsche Bank naming it top pick.",
      "drivers": [
        "strong_buy consensus",
        "DISH settlement catalyst",
        "data center growth",
        "lowest leverage 4.9x"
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
      "rank": 9,
      "ticker": "PANW",
      "signal": "strong_buy",
      "confidence": 0.82,
      "rationale": "Palo Alto Networks up 167% YTD, with BofA and Wells Fargo raising targets to $560 and $540, citing AI-driven cybersecurity spending boom.",
      "drivers": [
        "analyst upgrades",
        "AI cybersecurity tailwind",
        "record high",
        "strong YTD return"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": "buy",
      "momentum_score": 0.667,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 2
    },
    {
      "rank": 10,
      "ticker": "V",
      "signal": "strong_buy",
      "confidence": 0.82,
      "rationale": "Strong buy consensus (score 1.48), +25.92% YTD, +9.04% 1M, P/E 35.12, with recent dividend hike and $20.5B buyback signaling strong capital returns.",
      "drivers": [
        "strong_buy consensus",
        "25.92% YTD",
        "9.04% 1M momentum",
        "dividend hike and buybacks"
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
      "rank": 11,
      "ticker": "DG",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Dollar General was upgraded to Buy by Stifel with a $170 target (+21% upside), trades at a P/E of 17.46, and beat Q3 EPS estimates ($1.49 vs $1.42) with improving same-store sales trends.",
      "drivers": [
        "Stifel upgrade to Buy",
        "P/E 17.46",
        "EPS beat",
        "+7.27% 1M"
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
      "rank": 12,
      "ticker": "ECHO",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "ECHO has a very attractive P/E of 3.7, strong_buy consensus (score 1.4), and strong 1M momentum (+19.2%). The low valuation and analyst optimism provide a compelling risk/reward.",
      "drivers": [
        "P/E 3.7",
        "strong_buy consensus (score 1.4)",
        "+19.2% 1M momentum",
        "low valuation"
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
      "rank": 13,
      "ticker": "NEM",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Newmont trades at a P/E of 12.4, below its 5-year average of 16x, with a +12.7% 1M gain and a buy consensus; recent Q3 beat ($2.20 EPS vs $1.94 est) and strong free cash flow support the value case.",
      "drivers": [
        "P/E 12.4 below 5-yr avg",
        "Q3 EPS beat $0.26",
        "1M +12.7%",
        "buy consensus"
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
      "rank": 14,
      "ticker": "WMB",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "YTD +26.08%, 1M +15.31%, strong_buy consensus (score 1.4), catalyst from 2.5 GW Project Argo gas-fired power deal with 20-year contract [yahoo.com].",
      "drivers": [
        "Project Argo catalyst",
        "1M +15.31%",
        "strong_buy consensus",
        "dividend yield 2.98%"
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
      "rank": 15,
      "ticker": "CSCO",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Cisco +71.72% YTD, CFO highlighted AI networking demand and $100B+ equipment replacement cycle, with $9B AI revenue outlook for FY2027.",
      "drivers": [
        "AI networking demand",
        "equipment replacement cycle",
        "strong YTD",
        "low beta 1.014"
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
      "rank": 16,
      "ticker": "WELL",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Welltower has +41.13% YTD and +40% 1-year return, with a buy consensus and strong momentum (+7.46% 1M), driven by aging demographics and healthcare real estate demand.",
      "drivers": [
        "+41.13% YTD",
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
      "rank": 17,
      "ticker": "DHR",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Strong_buy analyst consensus (score 1.42), low beta of 0.796, and reasonable P/E of 39.49; up 7.45% in the past month and 4.06% YTD with solid fundamentals.",
      "drivers": [
        "strong_buy score 1.42",
        "P/E 39.49",
        "+7.45% 1M",
        "beta 0.796"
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
      "rank": 18,
      "ticker": "SBAC",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "SBA Communications has +9.29% 1M momentum and a buy consensus, with potential upside from SpaceX tower leasing talks and a reasonable P/E of 20.35.",
      "drivers": [
        "+9.29% 1M",
        "SpaceX catalyst",
        "buy consensus",
        "P/E 20.35"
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
      "rank": 19,
      "ticker": "IQV",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Strong_buy consensus (score 1.43) with 20.47% YTD return and 10.47% monthly momentum; P/E of 33.09 and beta of 1.167 indicate balanced growth and value.",
      "drivers": [
        "20.47% YTD",
        "+10.47% 1M",
        "strong_buy score 1.43",
        "P/E 33.09"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 6
    },
    {
      "rank": 20,
      "ticker": "TMO",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Strong_buy consensus (score 1.47) with 24.38% YTD gain, 7.35% monthly rise, and a stable P/E of 38.06; low beta of 0.841 provides defensive growth.",
      "drivers": [
        "24.38% YTD",
        "+7.35% 1M",
        "strong_buy score 1.47",
        "P/E 38.06"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "health-care",
      "from_group_name": "Health Care",
      "group_rank": 7
    },
    {
      "rank": 21,
      "ticker": "CVS",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Strong_buy consensus (score 1.46) with a P/E of only 9.19 and a 3.40% dividend yield; modest 3.06% YTD but recent weekly strength (+1.91%) offers value entry.",
      "drivers": [
        "strong_buy score 1.46",
        "P/E 9.19",
        "dividend yield 3.40%",
        "low beta 0.603"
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
      "rank": 22,
      "ticker": "BKR",
      "signal": "strong_buy",
      "confidence": 0.78,
      "rationale": "YTD +6.70%, 1W +9.67%, strong_buy consensus (score 1.5), P/E 16.52 reasonable for oil services, beta 1.095.",
      "drivers": [
        "strong_buy consensus",
        "1W +9.67%",
        "P/E 16.52",
        "oil services demand"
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
      "rank": 23,
      "ticker": "FTNT",
      "signal": "buy",
      "confidence": 0.78,
      "rationale": "Fortinet up 147% YTD with +57.78% 1M, benefiting from cybersecurity spending surge, though analyst consensus is hold (score 2.86).",
      "drivers": [
        "strong momentum",
        "cybersecurity demand",
        "record close",
        "high short interest 2.08%"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.589,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 3
    },
    {
      "rank": 24,
      "ticker": "GM",
      "signal": "buy",
      "confidence": 0.78,
      "rationale": "Strong +13.65% 1M and +10.35% 1W momentum, P/E 19.62, an_score 1.52 (buy), and positive sector sentiment from EU tariff relief hopes.",
      "drivers": [
        "+13.65% 1M momentum",
        "P/E 19.62",
        "Analyst score 1.52",
        "EU tariff relief hopes"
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
      "rank": 25,
      "ticker": "IBKR",
      "signal": "buy",
      "confidence": 0.78,
      "rationale": "Buy consensus (score 1.71), +28.15% YTD, +15.42% 1M, P/E 31.21, benefiting from rising trading volumes and interest income in a high-rate environment.",
      "drivers": [
        "buy consensus",
        "28.15% YTD",
        "15.42% 1M momentum",
        "high-rate beneficiary"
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
      "rank": 26,
      "ticker": "DVN",
      "signal": "strong_buy",
      "confidence": 0.77,
      "rationale": "YTD +20.02%, P/E 9.85, dividend 3.21%, strong_buy consensus (score 1.38), attractive valuation with capital discipline.",
      "drivers": [
        "strong_buy consensus",
        "P/E 9.85",
        "dividend 3.21%",
        "YTD +20.02%"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "energy",
      "from_group_name": "Energy",
      "group_rank": 4
    },
    {
      "rank": 27,
      "ticker": "BA",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "Strong_buy consensus, P/E 16.63, YTD -25.75% offers upside, +7.35% 1W.",
      "drivers": [
        "Strong_buy consensus",
        "Low P/E 16.63",
        "Defense recovery",
        "Recent 1W momentum"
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
      "rank": 28,
      "ticker": "APP",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "APP shows explosive 1M momentum (+42.3%) and a strong_buy consensus (score 1.5). Recent analyst upgrades (Needham raised target to $550) and strong advertising spend trends are key catalysts.",
      "drivers": [
        "+42.3% 1M momentum",
        "strong_buy consensus (score 1.5)",
        "analyst target raised to $550",
        "advertising spend tailwind"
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
      "rank": 29,
      "ticker": "CEG",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "CEG surged +17.74% in 1 month and +15.37% in 1 week on AI/nuclear demand, with a buy rating (an_score 1.77) and 20-year nuclear contracts with Amazon/Google.",
      "drivers": [
        "+17.74% 1M momentum",
        "buy consensus (an_score 1.77)",
        "nuclear/AI demand catalyst"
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
      "rank": 30,
      "ticker": "DASH",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "Strong_buy consensus (an_score 1.48), +14.66% 1M momentum, and a large addressable market in food delivery; P/E of 72.85 is elevated but justified by growth expectations.",
      "drivers": [
        "Strong_buy consensus",
        "+14.66% 1M momentum",
        "Large addressable market",
        "Analyst score 1.48"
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
      "rank": 31,
      "ticker": "AKAM",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Akamai +35.87% YTD, enterprise cloud expansion with AI workloads driving 34% cloud revenue growth, though high short interest 21.23% adds risk.",
      "drivers": [
        "enterprise cloud growth",
        "AI workload adoption",
        "strong 1M +39.28%",
        "high short interest"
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
      "ticker": "SLB",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "YTD +23.08%, 1W +10.55%, strong_buy consensus (score 1.5), P/E 21.48, global oil services leader benefiting from rig activity.",
      "drivers": [
        "strong_buy consensus",
        "1W +10.55%",
        "YTD +23.08%",
        "global oil services exposure"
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
      "rank": 33,
      "ticker": "CCI",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Crown Castle surged +11.26% in the past month and +7.2% YTD, with a buy consensus and direct exposure to SpaceX tower leasing talks, though debt is high at 6.5x.",
      "drivers": [
        "+11.26% 1M",
        "SpaceX catalyst",
        "buy consensus",
        "high debt 6.5x"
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
      "ticker": "DOC",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Healthpeak Properties has +35.59% YTD and +36% 1-year return, with strong momentum (+6.81% 1M) and a buy consensus, supported by healthcare real estate demand.",
      "drivers": [
        "+35.59% YTD",
        "buy consensus",
        "healthcare REIT",
        "low P/E 37.67"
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
      "rank": 35,
      "ticker": "F",
      "signal": "buy",
      "confidence": 0.72,
      "rationale": "Strong +12.32% 1M and +10.34% 1W momentum, 5.17% dividend yield, and a P/E that is not applicable (negative earnings) but supported by a buy rating (an_score 2.24).",
      "drivers": [
        "+12.32% 1M momentum",
        "5.17% dividend yield",
        "Buy rating",
        "Strong 1W momentum"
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
      "ticker": "PLTR",
      "signal": "buy",
      "confidence": 0.72,
      "rationale": "Palantir +15.40% YTD with +42.96% 1M, strong AI-driven government and commercial demand, though P/E 136 is elevated.",
      "drivers": [
        "AI demand",
        "strong 1M momentum",
        "government contracts",
        "high beta 1.637"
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
      "ticker": "VLO",
      "signal": "buy",
      "confidence": 0.72,
      "rationale": "YTD +128.25%, 1W +11.50%, P/E 8.21, low valuation despite massive rally, refining margins remain strong.",
      "drivers": [
        "YTD +128.25%",
        "P/E 8.21",
        "1W +11.50%",
        "refining margin tailwinds"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.512,
      "from_group": "energy",
      "from_group_name": "Energy",
      "group_rank": 6
    },
    {
      "rank": 38,
      "ticker": "CASY",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Casey's has surged +39.51% YTD with a +11.20% 1M gain, a buy analyst consensus, and a low beta of 0.585, though its P/E of 35.79 is elevated.",
      "drivers": [
        "+39.51% YTD",
        "+11.20% 1M",
        "buy consensus",
        "low beta 0.585"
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
      "rank": 39,
      "ticker": "FCX",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Freeport-McMoRan has rallied +10.4% in the past month and +6.2% in the past week, with a buy consensus (an_score 1.78) and P/E of 21.7, supported by copper demand and supply constraints.",
      "drivers": [
        "1M +10.4%",
        "1W +6.2%",
        "buy consensus",
        "copper demand tailwind"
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
      "rank": 40,
      "ticker": "HWM",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "Strong_buy (score 1.27), +19.39% YTD, +16.77% 1M, P/E 48.05.",
      "drivers": [
        "Strong_buy consensus",
        "16.77% 1M",
        "Aerospace components",
        "19% YTD"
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
      "rank": 41,
      "ticker": "NRG",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "NRG has a strong_buy rating (an_score 1.47) and +21.92% 1-month rebound, though Texas exposure and high beta (1.194) add risk; 2027 EPS guide of $8.05-$10.05 supports value.",
      "drivers": [
        "strong_buy consensus (an_score 1.47)",
        "+21.92% 1M momentum",
        "attractive 2027 EPS guide"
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
      "rank": 42,
      "ticker": "TKO",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "TKO has strong 1M momentum (+26.0%), a strong_buy consensus (score 1.5), and YTD gains of +8.6%. Despite a high P/E, the live events and media rights catalysts support the positive view.",
      "drivers": [
        "+26.0% 1M momentum",
        "strong_buy consensus (score 1.5)",
        "live events & media rights",
        "+8.6% YTD"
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
      "rank": 43,
      "ticker": "FOXA",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "FOXA has strong 1M momentum (+16.3%), a buy consensus (score 1.77), and a reasonable P/E of 15.3. The broadcasting sector benefits from political advertising and sports rights, with recent positive analyst coverage.",
      "drivers": [
        "+16.3% 1M momentum",
        "P/E 15.3",
        "buy consensus (score 1.77)",
        "political & sports advertising"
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
      "rank": 44,
      "ticker": "CVNA",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Exceptional +26.69% 1M momentum, an_score 1.96 (buy), but high beta (3.607) and short interest (13.38%) add risk; P/E 37.87 reflects growth expectations.",
      "drivers": [
        "+26.69% 1M momentum",
        "Buy rating",
        "High short interest 13.38%",
        "P/E 37.87"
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
      "rank": 45,
      "ticker": "BIIB",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Up 69.32% YTD and 19.39% in the last month, with a buy analyst consensus (score 1.78); P/E of 127.63 is stretched but momentum is strong and beta is only 0.076.",
      "drivers": [
        "+69.32% YTD",
        "+19.39% 1M",
        "analyst buy (1.78)",
        "beta 0.076"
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
      "rank": 46,
      "ticker": "NDAQ",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Buy consensus (score 1.78), +18.24% YTD, +10.46% 1M, P/E 30.67, benefiting from increased market volatility and exchange volumes.",
      "drivers": [
        "buy consensus",
        "18.24% YTD",
        "10.46% 1M momentum",
        "exchange volume growth"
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
      "rank": 47,
      "ticker": "PLD",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Prologis has +6.95% 1M momentum and a buy consensus (score 1.71), with a P/E of 28.36 and strong fundamentals in industrial/logistics real estate.",
      "drivers": [
        "+6.95% 1M",
        "buy consensus",
        "industrial REIT",
        "low short interest 2.16%"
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
      "rank": 48,
      "ticker": "CBRE",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "CBRE Group has +7.19% 1M momentum and a strong buy consensus (score 1.54), with a P/E of 28.99 and recovery in real estate services.",
      "drivers": [
        "+7.19% 1M",
        "strong buy consensus",
        "real estate services",
        "low short interest 2.03%"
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
      "rank": 49,
      "ticker": "ILMN",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Strong YTD return of 76.70% and 20.19% monthly gain; P/E of 40.93 is justified by growth, although beta of 1.465 indicates volatility; analyst consensus is buy (2.50).",
      "drivers": [
        "+76.70% YTD",
        "+20.19% 1M",
        "P/E 40.93",
        "beta 1.465"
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
      "rank": 50,
      "ticker": "NCLH",
      "signal": "buy",
      "confidence": 0.68,
      "rationale": "Strong +14.67% 1M momentum, P/E 10.63, and a buy rating (an_score 2.31); cruise demand tailwinds from record industry bookings, though short interest is high at 18.05%.",
      "drivers": [
        "+14.67% 1M momentum",
        "P/E 10.63",
        "Buy rating",
        "Cruise demand tailwinds"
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
      "ticker": "FFIV",
      "signal": "buy",
      "confidence": 0.68,
      "rationale": "F5 +73.76% YTD with +45.91% 1M, strong momentum from AI and cloud traffic growth, but analyst consensus is hold (score 2.77).",
      "drivers": [
        "AI traffic growth",
        "strong 1M momentum",
        "cloud demand",
        "low beta 1.086"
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
      "rank": 52,
      "ticker": "COP",
      "signal": "buy",
      "confidence": 0.68,
      "rationale": "YTD +49.14%, 1W +10.30%, P/E 13.95, strong production growth and capital discipline in E&P.",
      "drivers": [
        "YTD +49.14%",
        "1W +10.30%",
        "P/E 13.95",
        "E&P capital discipline"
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
      "rank": 53,
      "ticker": "DAL",
      "signal": "strong_buy",
      "confidence": 0.65,
      "rationale": "Strong_buy consensus, P/E 16.09, +19.78% YTD, dividend 1.07%.",
      "drivers": [
        "Strong_buy consensus",
        "Low P/E 16",
        "Travel recovery",
        "Dividend yield"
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
      "rank": 54,
      "ticker": "MOS",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Mosaic has surged +18.7% in the past month and +5.2% in the past week, with a buy consensus (an_score 2.5) and a 4.3% dividend yield; fertilizer demand and tight potash supply are catalysts.",
      "drivers": [
        "1M +18.7%",
        "1W +5.2%",
        "dividend yield 4.3%",
        "fertilizer demand"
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
      "rank": 55,
      "ticker": "PWR",
      "signal": "strong_buy",
      "confidence": 0.65,
      "rationale": "Strong_buy, +55.65% YTD, +17.42% 1M, infrastructure spending tailwind.",
      "drivers": [
        "Strong_buy consensus",
        "55.65% YTD",
        "Infrastructure",
        "17.42% 1M"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "industrials",
      "from_group_name": "Industrials",
      "group_rank": 6
    },
    {
      "rank": 56,
      "ticker": "RDDT",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "RDDT has strong 1M momentum (+32.4%) and 1W momentum (+17.6%), with a P/E of 23.2. Despite a -50.9% YTD decline, the recent rally and analyst upgrades (Truist target $174) suggest a turnaround.",
      "drivers": [
        "+32.4% 1M momentum",
        "+17.6% 1W momentum",
        "P/E 23.2",
        "analyst target $174"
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
      "rank": 57,
      "ticker": "PG",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Procter & Gamble has strong YTD performance (+25.13%), a buy consensus, a low beta of 0.334, and a 2.53% dividend yield, with positive 1M (+2.89%) and 1W (+1.41%) momentum.",
      "drivers": [
        "+25.13% YTD",
        "buy consensus",
        "low beta 0.334",
        "+2.89% 1M"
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
      "rank": 58,
      "ticker": "HOOD",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Buy consensus (score 1.65), -33.91% YTD but +20.23% 1M, P/E 34.59, with recent analyst price target cuts but strong net deposits and options volumes as catalysts.",
      "drivers": [
        "buy consensus",
        "20.23% 1M momentum",
        "strong net deposits",
        "options volume growth"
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
      "rank": 59,
      "ticker": "LITE",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Lumentum +70.27% YTD with +36.28% 1M, driven by optical components demand for AI data centers, though P/E is negative.",
      "drivers": [
        "optical components demand",
        "AI data centers",
        "strong 1M momentum",
        "high short interest 7.49%"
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
      "rank": 60,
      "ticker": "CVX",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "YTD +41.68%, 1W +8.84%, P/E 15.0, dividend 3.62%, integrated major with strong balance sheet and buybacks.",
      "drivers": [
        "YTD +41.68%",
        "dividend 3.62%",
        "P/E 15.0",
        "buyback program"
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
      "rank": 61,
      "ticker": "P",
      "signal": "buy",
      "confidence": 0.62,
      "rationale": "Everpure +101.92% YTD with +46.99% 1M, strong momentum from AI hardware demand, but P/E 150.74 is very high.",
      "drivers": [
        "AI hardware demand",
        "strong YTD return",
        "strong 1M momentum",
        "high beta 1.498"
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
      "rank": 62,
      "ticker": "CHTR",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "CHTR has strong 1M momentum (+36.0%) and a low P/E of 15.5. Recent analyst upgrades (Citigroup raised target to $212) and subscriber growth potential in broadband are positive catalysts.",
      "drivers": [
        "+36.0% 1M momentum",
        "P/E 15.5",
        "analyst target raised to $212",
        "broadband subscriber growth"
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
      "rank": 63,
      "ticker": "DLTR",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Dollar Tree has gained +19.27% YTD with a +6.34% 1M return, a P/E of 16.96, and a hold consensus; the discount retail environment remains supportive.",
      "drivers": [
        "+19.27% YTD",
        "+6.34% 1M",
        "P/E 16.96",
        "discount retail tailwind"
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
      "rank": 64,
      "ticker": "GE",
      "signal": "strong_buy",
      "confidence": 0.6,
      "rationale": "Strong_buy, +13.23% YTD, +12.18% 1M, P/E 39.91, aerospace leader.",
      "drivers": [
        "Strong_buy consensus",
        "Aerospace leader",
        "12.18% 1M",
        "Defense budget"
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
      "rank": 65,
      "ticker": "MLM",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Martin Marietta Materials has gained +9.8% in the past month, with a buy consensus (an_score 1.75) and a P/E of 41.1; infrastructure spending and aggregates pricing are key drivers.",
      "drivers": [
        "1M +9.8%",
        "buy consensus",
        "infrastructure spending",
        "aggregates pricing"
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
      "rank": 66,
      "ticker": "TSLA",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Strong +13.29% 1M and +6.99% 1W momentum, but P/E of 435.04 is extremely high; a California driverless testing permit application adds a catalyst, though regulatory risk remains.",
      "drivers": [
        "+13.29% 1M momentum",
        "Driverless testing catalyst",
        "High P/E 435.04",
        "Regulatory risk"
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
      "rank": 67,
      "ticker": "CSGP",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "CoStar Group has +8.29% 1M momentum and a buy consensus, despite a -52% YTD decline, with a high P/E of 77.05 but potential for turnaround in real estate data services.",
      "drivers": [
        "+8.29% 1M",
        "buy consensus",
        "data services",
        "high P/E 77.05"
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
      "rank": 68,
      "ticker": "SKYD",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "SKYD has strong 1M momentum (+39.4%) and 1W momentum (+11.4%), with a 2.37% dividend yield. Recent insider buying and analyst upgrades (Morgan Stanley Buy, $9 target) provide catalysts, though the P/E is negative.",
      "drivers": [
        "+39.4% 1M momentum",
        "insider buying",
        "analyst upgrade to Buy ($9 target)",
        "dividend yield 2.37%"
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
      "rank": 69,
      "ticker": "FOX",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "FOX has strong 1M momentum (+16.5%) and a low P/E of 13.6. The broadcasting sector benefits from political advertising and sports rights, with a positive YTD return of +1.8%.",
      "drivers": [
        "+16.5% 1M momentum",
        "P/E 13.6",
        "political & sports advertising",
        "+1.8% YTD"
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
      "rank": 70,
      "ticker": "EL",
      "signal": "buy",
      "confidence": 0.5,
      "rationale": "Est\u00e9e Lauder has a +4.10% 1M gain, a buy consensus, and a beta of 1.192, but a very high P/E of 104.33; the recent momentum and analyst support justify a cautious buy.",
      "drivers": [
        "+4.10% 1M",
        "buy consensus",
        "beta 1.192",
        "recovery potential"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-staples",
      "from_group_name": "Consumer Staples",
      "group_rank": 10
    }
  ],
  "momentum_picks": [],
  "previous_picks": [
    {
      "rank": 1,
      "ticker": "CCL",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "Record customer deposits of $7.7B, stock surged 6.5% on Dec. 18, dividend raised 33%, forward PE ~12, analyst buy [247wallst.com](https://247wallst.com/investing/2026/12/20/carnival-stock-jumps-6-5-as-customer-deposits-hit-a-record-7-7-billion/).",
      "drivers": [
        "Record deposits $7.7B",
        "Dividend raised 33%",
        "+6.5% 1D",
        "PE 12.9"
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
      "confidence": 0.9,
      "rationale": "RBC named META its best idea for 2027 citing Muse AI adoption and strong ad growth; stock up +8.29% YTD with +15.68% 1M momentum, P/E 24.31 and strong_buy consensus.",
      "drivers": [
        "+8% YTD",
        "+15.7% 1M",
        "strong_buy consensus",
        "RBC best idea 2027"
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
      "ticker": "NUE",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "+71% 1-yr return, P/E 17.0, strong_buy consensus (1.47), and analyst Timna Tanners reiterated Buy raising PT to $313 [stockanalysis.com](https://stockanalysis.com/analysts/timna-tanners/).",
      "drivers": [
        "+71% 1-yr return",
        "P/E 17.0",
        "strong_buy consensus",
        "analyst PT upgrade"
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
      "ticker": "TRGP",
      "signal": "strong_buy",
      "confidence": 0.9,
      "rationale": "Strongest analyst consensus (score 1.26), YTD +68.79%, 1M +5.34%, and 1W +5.10%, with Permian gas/NGL exposure benefiting from robust midstream demand.",
      "drivers": [
        "Analyst score 1.26 (strong_buy)",
        "YTD return +68.79%",
        "1M momentum +5.34%",
        "Low short interest 3.76%"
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
      "ticker": "AMT",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Strong momentum (+16.39% YTD, +7.27% 1M) with a strong_buy consensus (an_score 1.5) and analyst target ~$217.60 implying ~10% upside; AI/6G/satellite tailwinds and cheap Price/FFO of 18.05x vs 10Y mean of 22.49x.",
      "drivers": [
        "+16.39% YTD",
        "strong_buy consensus",
        "Price/FFO 18.05x vs 22.49x mean",
        "AI/6G/satellite tailwinds"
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
      "rank": 6,
      "ticker": "CASY",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Strong momentum with +42% 1-year return and +11% 1-month gain, supported by a buy analyst consensus (score 1.74) and a P/E of 36.6 reflecting premium growth expectations.",
      "drivers": [
        "+42% 1-year return",
        "+11% 1-month momentum",
        "buy analyst consensus",
        "strong YTD +40.8%"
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
      "ticker": "NRG",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "NRG has strong_buy consensus (an_score 1.47), a +14.40% 1M rebound, and a P/E of 18.73, with Q3 EPS of $4.68 beating estimates by $1.33 and revenue up 24% YoY.",
      "drivers": [
        "strong_buy consensus",
        "1M +14.40% momentum",
        "P/E 18.73",
        "Q3 earnings beat"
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
      "ticker": "PANW",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "PANW is up +164.6% YTD with a +43.4% 1-month surge, driven by BofA and Wells Fargo upgrades citing AI cybersecurity demand and a $560 target [schaeffersresearch.com](https://www.schaeffersresearch.com/content/news/2026/12/18/palo-alto-networks-stock-lifts-cybersecurity-sector-after-bull-notes).",
      "drivers": [
        "+164.6% YTD",
        "+43.4% 1M",
        "BofA/Wells Fargo upgrades",
        "AI cybersecurity catalyst"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": "buy",
      "momentum_score": 0.657,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 1
    },
    {
      "rank": 9,
      "ticker": "AMZN",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Strong buy consensus, YTD +14.54%, 1W +4.75%, PE 21.37, dominant broadline retailer with pricing power.",
      "drivers": [
        "Strong buy consensus",
        "YTD +14.54%",
        "1W +4.75%",
        "PE 21.37"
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
      "rank": 10,
      "ticker": "APP",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "BTIG reiterated Buy with $705 PT, analyst consensus strong_buy; despite -27% YTD, recent momentum is explosive (+25.79% 1M, +9.63% 1W) with P/E 30.32.",
      "drivers": [
        "+25.8% 1M",
        "+9.6% 1W",
        "strong_buy consensus",
        "$705 PT"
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
      "rank": 11,
      "ticker": "DVN",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Strong buy consensus (score 1.38) with attractive valuation (P/E 9.37) and solid yield (3.21%), while YTD is up +14.76% and 1D gained +2.63%.",
      "drivers": [
        "Analyst score 1.38 (strong_buy)",
        "P/E 9.37",
        "Div yield 3.21%",
        "1D gain +2.63%"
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
      "rank": 12,
      "ticker": "ECL",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "+16.3% YTD, +0.72% 1-month, strong_buy consensus (1.42), P/E 41.1 with steady momentum.",
      "drivers": [
        "+16.3% YTD",
        "strong_buy consensus",
        "P/E 41.1",
        "stable short-term"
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
      "rank": 13,
      "ticker": "IBKR",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "YTD +27.15%, 1M +6.64%, analyst buy (1.71); Q3 EPS beat, customer accounts +35%, dividend raised, AI trading platform launch [stocktitan.net].",
      "drivers": [
        "YTD +27.15%",
        "1M +6.64%",
        "analyst buy 1.71",
        "customer growth 35%"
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
      "rank": 14,
      "ticker": "VZ",
      "signal": "buy",
      "confidence": 0.85,
      "rationale": "Verizon offers strong value with +31.22% YTD, P/E 12.72, a 5.84% dividend yield, low beta 0.238, and buy analyst consensus.",
      "drivers": [
        "+31.2% YTD",
        "P/E 12.7",
        "5.8% div yield",
        "low beta 0.24"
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
      "rank": 15,
      "ticker": "WMB",
      "signal": "strong_buy",
      "confidence": 0.85,
      "rationale": "Strong buy consensus (score 1.40) with robust momentum: 1M +8.06%, 1W +5.06%, and YTD +23.51%. Midstream stability with 2.98% dividend yield.",
      "drivers": [
        "Analyst score 1.40 (strong_buy)",
        "1M momentum +8.06%",
        "YTD +23.51%",
        "Div yield 2.98%"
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
      "rank": 16,
      "ticker": "VST",
      "signal": "strong_buy",
      "confidence": 0.82,
      "rationale": "Vistra has strong_buy consensus (an_score 1.36), +11.37% 1M and +11.49% 1W momentum, a P/E of 18.31, and long-term nuclear deals with Amazon and Meta supporting growth.",
      "drivers": [
        "strong_buy consensus",
        "1M +11.37%",
        "P/E 18.31",
        "nuclear data center deals"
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
      "rank": 17,
      "ticker": "CCI",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Strong recent momentum (+8.60% 1M, +6.48% 1W) driven by SpaceX lease talks for 80,000 sites; analyst consensus buy with target ~$90, though debt risk (6.5x) tempers upside.",
      "drivers": [
        "+8.60% 1M",
        "SpaceX lease catalyst",
        "buy consensus",
        "4.82% dividend yield"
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
      "rank": 18,
      "ticker": "DLTR",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Solid YTD return of +22.9% with recent 1-month gain of +6.1% and 1-week gain of +2.2%, while P/E of 17.9 remains reasonable for a discount retailer.",
      "drivers": [
        "+22.9% YTD",
        "+6.1% 1-month gain",
        "P/E 17.9",
        "positive short-term momentum"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "consumer-staples",
      "from_group_name": "Consumer Staples",
      "group_rank": 2
    },
    {
      "rank": 19,
      "ticker": "FTNT",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "FTNT gained +139% YTD and +44% in 1M, with a +5.8% day on sector-wide cybersecurity strength from BofA coverage [schaeffersresearch.com](https://www.schaeffersresearch.com/content/news/2026/12/18/palo-alto-networks-stock-lifts-cybersecurity-sector-after-bull-notes).",
      "drivers": [
        "+139% YTD",
        "+44% 1M",
        "cybersecurity sector rally",
        "BofA coverage"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.555,
      "from_group": "technology",
      "from_group_name": "Technology",
      "group_rank": 2
    },
    {
      "rank": 20,
      "ticker": "DRI",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "YTD +37.57%, 1W +5.80%, 1D +5.99%, low beta 0.592, strong fundamentals in restaurants.",
      "drivers": [
        "YTD +37.57%",
        "1W +5.80%",
        "Low beta 0.592",
        "Analyst buy"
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
      "rank": 21,
      "ticker": "BKR",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Strong buy (score 1.50) with a catalyst from UBS upgrade and record IET backlog ($39.4B); 1D +3.19% and P/E 15.73, while 1Y return is modest +8% creating upside.",
      "drivers": [
        "Analyst score 1.50 (strong_buy)",
        "UBS upgrade catalyst",
        "Record IET backlog $39.4B",
        "1D +3.19%"
      ],
      "pre_momentum_label": "strong_buy",
      "post_momentum_label": "strong_buy",
      "momentum_label": null,
      "momentum_score": null,
      "from_group": "energy",
      "from_group_name": "Energy",
      "group_rank": 4
    },
    {
      "rank": 22,
      "ticker": "RCL",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "YTD +18.53%, +5.91% 1D on Carnival sympathy, PE 19.24, strong cruise demand and pricing power.",
      "drivers": [
        "YTD +18.53%",
        "+5.91% 1D",
        "PE 19.24",
        "Cruise sector surge"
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
      "rank": 23,
      "ticker": "SLB",
      "signal": "strong_buy",
      "confidence": 0.8,
      "rationale": "Strong buy consensus (score 1.50), YTD +19.41%, 1D +3.25%, and P/E 21.76; benefiting from global oilfield activity and recent positive price action.",
      "drivers": [
        "Analyst score 1.50 (strong_buy)",
        "YTD +19.41%",
        "1D +3.25%",
        "Beta 0.814"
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
      "rank": 24,
      "ticker": "STLD",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "+27.3% YTD, +2.46% 1-week, +4.49% 1-day, P/E 15.9, buy consensus (2.0), positive steel cycle.",
      "drivers": [
        "+27.3% YTD",
        "P/E 15.9",
        "strong recent 1D",
        "buy consensus"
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
      "rank": 25,
      "ticker": "NDAQ",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "YTD +17.08%, 1M +6.48%, analyst buy (1.78); benefits from extended trading hours and record volumes.",
      "drivers": [
        "YTD +17.08%",
        "1M +6.48%",
        "analyst buy 1.78",
        "extended trading catalyst"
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
      "rank": 26,
      "ticker": "KMI",
      "signal": "buy",
      "confidence": 0.8,
      "rationale": "Record backlog ($14.4B), 1M +3.73%, 1W +4.83%, and 3.74% dividend yield; 2027 guidance may be slightly below but long-term contracts provide visibility.",
      "drivers": [
        "Record backlog $14.4B",
        "1W +4.83%",
        "Div yield 3.74%",
        "YTD +22.79%"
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
      "rank": 27,
      "ticker": "SBAC",
      "signal": "buy",
      "confidence": 0.78,
      "rationale": "Cheapest tower REIT at 15.7x 2027 AFFO with strong 1M momentum (+8.53%) and SpaceX tailwind; analyst consensus buy with target ~$225, though debt (6.4x) and Brazil currency risk noted.",
      "drivers": [
        "15.7x 2027 AFFO",
        "+8.53% 1M",
        "SpaceX catalyst",
        "buy consensus"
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
      "rank": 28,
      "ticker": "HWM",
      "signal": "strong_buy",
      "confidence": 0.78,
      "rationale": "Strongest analyst consensus (strong_buy, score 1.27), YTD +17.50%, 1M +8.70%, P/E 47.2 justified by aerospace growth; low short interest 2.74% and beta 1.25.",
      "drivers": [
        "Top analyst consensus 1.27",
        "YTD +17.5%",
        "Aerospace growth theme",
        "Low short interest 2.74%"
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
      "rank": 29,
      "ticker": "CEG",
      "signal": "buy",
      "confidence": 0.76,
      "rationale": "Constellation Energy surged +21.13% in the past week on AI power demand hopes, has a buy consensus (an_score 1.77), and a P/E of 22.0 with 20-year nuclear contracts with Amazon and Google.",
      "drivers": [
        "1W +21.13% surge",
        "buy consensus",
        "P/E 22.0",
        "nuclear AI contracts"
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
      "rank": 30,
      "ticker": "BE",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Barclays upgrade to Overweight, PT $289, citing demand inflection; customer deposits surged from $78M to $661M. +144.99% YTD and +24.5% 1M, but high P/E 128 and beta 3.6 warrant caution.",
      "drivers": [
        "Barclays upgrade",
        "Customer deposits surge",
        "Strong YTD +145%",
        "Demand inflection catalyst"
      ],
      "pre_momentum_label": "buy",
      "post_momentum_label": "buy",
      "momentum_label": "buy",
      "momentum_score": 0.579,
      "from_group": "industrials",
      "from_group_name": "Industrials",
      "group_rank": 2
    },
    {
      "rank": 31,
      "ticker": "CSCO",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "CSCO is up +73% YTD with a +34.8% 1-month move, benefiting from networking demand and a +4.6% day as tech rotates into infrastructure plays [quantisnow.com](https://www.quantisnow.com/sector-performance/technology).",
      "drivers": [
        "+73% YTD",
        "+34.8% 1M",
        "networking demand",
        "low beta 1.01"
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
      "rank": 32,
      "ticker": "DG",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "YTD return of +8.4% with accelerating 1-month gain of +5.5% and 1-week gain of +2.1%, supported by a buy analyst consensus (score 2.25) and a low P/E of 18.3.",
      "drivers": [
        "+5.5% 1-month gain",
        "buy analyst consensus",
        "P/E 18.3",
        "low beta 0.17"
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
      "rank": 33,
      "ticker": "HUM",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Strong momentum with YTD +70.18%, 1M +11.92%, P/E 42.12, analyst buy (1.62), beta 0.64.",
      "drivers": [
        "YTD +70.18%",
        "1M +11.92%",
        "analyst buy 1.62",
        "low beta 0.64"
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
      "rank": 34,
      "ticker": "PLD",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Stable momentum (+4.18% YTD, +3.78% 1M) with strong buy consensus (an_score 1.71) and 19.1x 2027 FFO; data center and logistics demand supported by AI and e-commerce tailwinds.",
      "drivers": [
        "+4.18% YTD",
        "buy consensus",
        "19.1x 2027 FFO",
        "data center/logistics demand"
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
      "rank": 35,
      "ticker": "NCLH",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "+6.96% 1D, 1M +8.45%, cheap PE 10.78, benefits from record cruise demand despite high short interest.",
      "drivers": [
        "+6.96% 1D",
        "PE 10.78",
        "1M +8.45%",
        "Cruise tailwind"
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
      "ticker": "TKO",
      "signal": "strong_buy",
      "confidence": 0.75,
      "rationale": "BTIG reiterated Buy with $235 PT, strong_buy consensus; stock up +3.46% YTD with +12.38% 1M momentum despite high P/E 56.92.",
      "drivers": [
        "+12.4% 1M",
        "strong_buy consensus",
        "$235 PT",
        "analyst support"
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
      "ticker": "PSX",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "Low P/E 7.74, YTD +96%, 1W +4.25%, and analyst buy consensus (score 1.95); strong refining margins and shareholder returns.",
      "drivers": [
        "P/E 7.74",
        "YTD +96%",
        "1W +4.25%",
        "Analyst score 1.95"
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
      "rank": 38,
      "ticker": "CVX",
      "signal": "buy",
      "confidence": 0.75,
      "rationale": "P/E 14.73, yield 3.62%, YTD +36.40%, and low beta (0.486); integrated major with strong capital discipline and stable cash flows.",
      "drivers": [
        "P/E 14.73",
        "Div yield 3.62%",
        "Beta 0.486",
        "YTD +36.40%"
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
      "rank": 39,
      "ticker": "DOC",
      "signal": "buy",
      "confidence": 0.72,
      "rationale": "Exceptional YTD performance (+34.43%) with strong 1M momentum (+5.35%) and a 6.12% dividend yield; healthcare REIT demand supported by aging demographics.",
      "drivers": [
        "+34.43% YTD",
        "+5.35% 1M",
        "6.12% dividend yield",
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
      "rank": 40,
      "ticker": "BIIB",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "YTD +69.75%, 1M +18.83%, analyst buy (1.78), but P/E 129.32 is elevated; strong uptrend.",
      "drivers": [
        "YTD +69.75%",
        "1M +18.83%",
        "analyst buy 1.78",
        "low beta 0.076"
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
      "rank": 41,
      "ticker": "FFIV",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "FFIV surged +77.8% YTD and +41.4% in 1M, with a +2.7% day, as cybersecurity tailwinds lift application delivery and security [quantisnow.com](https://www.quantisnow.com/sector-performance/technology).",
      "drivers": [
        "+77.8% YTD",
        "+41.4% 1M",
        "cybersecurity tailwind",
        "strong momentum"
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
      "rank": 42,
      "ticker": "COHR",
      "signal": "strong_buy",
      "confidence": 0.7,
      "rationale": "COHR is up +58.9% YTD and +37.8% in 1M, with a +2.1% day, driven by photonics demand and analyst upgrades [quantisnow.com](https://www.quantisnow.com/sector-performance/technology).",
      "drivers": [
        "+58.9% YTD",
        "+37.8% 1M",
        "photonics demand",
        "strong_buy consensus"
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
      "rank": 43,
      "ticker": "DIS",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "Disney has steady +15.25% YTD, +6.34% 1M, P/E 22.46, and a buy consensus; benefits from strong content and parks recovery.",
      "drivers": [
        "+15.3% YTD",
        "+6.3% 1M",
        "buy consensus",
        "P/E 22.5"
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
      "rank": 44,
      "ticker": "GM",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "YTD +5.57%, 1M +3.85%, PE 18.62, analyst score 1.52 (near strong buy), solid auto demand.",
      "drivers": [
        "YTD +5.57%",
        "PE 18.62",
        "Analyst score 1.52",
        "Dividend 0.86%"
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
      "ticker": "T",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "AT&T is stable with +7.61% 1M, P/E 12.18, 4.88% dividend yield, low beta 0.461, and a buy consensus.",
      "drivers": [
        "+7.6% 1M",
        "P/E 12.2",
        "4.9% div yield",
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
      "rank": 46,
      "ticker": "MLM",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "+5.32% 1-month, buy consensus (1.75), analyst Timna Tanners reiterated Buy [stockanalysis.com](https://stockanalysis.com/analysts/timna-tanners/), P/E 40.7 reflects infrastructure demand.",
      "drivers": [
        "+5.32% 1-month",
        "buy consensus",
        "analyst reiteration",
        "infrastructure demand"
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
      "rank": 47,
      "ticker": "COP",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "P/E 13.68, YTD +42.66%, 1D +2.16%, and analyst buy rating (score 2.03); diversified E&P with solid production and low beta of 0.2.",
      "drivers": [
        "P/E 13.68",
        "YTD +42.66%",
        "Beta 0.2",
        "Analyst score 2.03"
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
      "rank": 48,
      "ticker": "NEM",
      "signal": "buy",
      "confidence": 0.7,
      "rationale": "P/E 12.3, +1.79% 1-month, +1.35% 1-day, buy consensus (1.6), gold as inflation hedge.",
      "drivers": [
        "P/E 12.3",
        "+1.79% 1-month",
        "buy consensus (1.6)",
        "gold hedge"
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
      "rank": 49,
      "ticker": "UDR",
      "signal": "buy",
      "confidence": 0.68,
      "rationale": "Solid YTD (+6.02%) with positive 1M momentum (+3.15%) and attractive P/E of 17.57; multi-family residential benefits from stable occupancy and rent growth.",
      "drivers": [
        "+6.02% YTD",
        "+3.15% 1M",
        "P/E 17.57",
        "multi-family demand"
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
      "rank": 50,
      "ticker": "GNRC",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Exceptional YTD +70.60%, 1M +13.24%, 1W +13.18%; no analyst rating but strong momentum; P/E 44.9 and beta 1.78 indicate high growth but elevated risk.",
      "drivers": [
        "YTD +70.6%",
        "1W momentum +13.2%",
        "High growth generator",
        "No analyst coverage"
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
      "rank": 51,
      "ticker": "P",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "P is up +99.5% YTD and +32.7% in 1M, with a +5.2% day, as hardware/peripherals play benefits from AI infrastructure buildout [quantisnow.com](https://www.quantisnow.com/sector-performance/technology).",
      "drivers": [
        "+99.5% YTD",
        "+32.7% 1M",
        "AI infrastructure",
        "strong momentum"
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
      "rank": 52,
      "ticker": "PLTR",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "PLTR gained +14.9% YTD and +30.4% in 1M, with a +4.9% day, as AI software demand and government contracts drive sentiment [quantisnow.com](https://www.quantisnow.com/sector-performance/technology).",
      "drivers": [
        "+30.4% 1M",
        "+4.9% day",
        "AI software demand",
        "government contracts"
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
      "rank": 53,
      "ticker": "PG",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "YTD return of +25.1% with a 1-month gain of +2.3% and 1-week gain of +0.7%, buy analyst consensus (score 2.0), P/E of 25.9, and a dividend yield of 2.5%.",
      "drivers": [
        "+25.1% YTD",
        "buy analyst consensus",
        "P/E 25.9",
        "dividend yield 2.5%"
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
      "rank": 54,
      "ticker": "VMRK",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Positive YTD (+9.08%) and 1M momentum (+3.46%) with low beta (0.465) and 4.24% dividend yield; multi-family residential exposure with stable fundamentals.",
      "drivers": [
        "+9.08% YTD",
        "+3.46% 1M",
        "low beta 0.465",
        "4.24% dividend yield"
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
      "ticker": "PCG",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "PG&E has a buy consensus (an_score 2.06), +7.37% 1M and +8.31% 1W momentum, a low P/E of 10.9, and a beta of 0.147, offering defensive value.",
      "drivers": [
        "buy consensus",
        "1M +7.37%",
        "P/E 10.9",
        "low beta 0.147"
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
      "rank": 56,
      "ticker": "DPZ",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "1M +4.74%, PE 19.92, analyst buy, resilient restaurant business with moderate leverage.",
      "drivers": [
        "1M +4.74%",
        "PE 19.92",
        "Analyst buy",
        "Dividend 2.2%"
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
      "rank": 57,
      "ticker": "HOOD",
      "signal": "buy",
      "confidence": 0.65,
      "rationale": "Analyst buy (1.65), 1W +8.95%, 1M +5.74%; YTD -35.33% but recent catalyst from 24-hour trading and record options contracts [stocktitan.net].",
      "drivers": [
        "1W +8.95%",
        "1M +5.74%",
        "analyst buy 1.65",
        "24-hour trading catalyst"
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
      "rank": 58,
      "ticker": "CBRE",
      "signal": "buy",
      "confidence": 0.62,
      "rationale": "Strong buy consensus (an_score 1.54) with recent 1M momentum (+3.18%); real estate services benefits from improving transaction volumes and commercial real estate recovery.",
      "drivers": [
        "strong buy consensus",
        "+3.18% 1M",
        "real estate services recovery"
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
      "rank": 59,
      "ticker": "AXON",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "Massive 1M +46.60% and 1W +11.86% rally despite Q3 miss; BofA maintains Buy with PT $630, P/E 133 high but software revenue grew 43% YoY. High risk/reward.",
      "drivers": [
        "1M rally +46.6%",
        "Software revenue growth 43%",
        "BofA Buy rating",
        "High P/E 133 risk"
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
      "rank": 60,
      "ticker": "CHTR",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "BofA raised PT to $220 on Cox broadband gains; +32.13% 1M surge, P/E 17.28, but high short interest 40.76% and hold consensus adds risk.",
      "drivers": [
        "+32.1% 1M",
        "BofA $220 PT",
        "P/E 17.3",
        "high short 40.8%"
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
      "ticker": "AKAM",
      "signal": "buy",
      "confidence": 0.6,
      "rationale": "AKAM is up +36.6% YTD and +30% in 1M, with a +6% day, after BofA resumed coverage with a Buy rating on cybersecurity and edge computing [quantisnow.com](https://www.quantisnow.com/sector-performance/technology).",
      "drivers": [
        "+36.6% YTD",
        "+30% 1M",
        "BofA Buy rating",
        "cybersecurity/edge"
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
      "rank": 62,
      "ticker": "EL",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "YTD return of +4.2% with a 1-month gain of +3.8% and 1-day gain of +2.4%, buy analyst consensus (score 2.23), though P/E of 105.5 is elevated.",
      "drivers": [
        "+3.8% 1-month gain",
        "buy analyst consensus",
        "recent positive momentum",
        "low beta 1.19"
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
      "rank": 63,
      "ticker": "RDDT",
      "signal": "buy",
      "confidence": 0.55,
      "rationale": "Reddit is off -53.09% YTD but shows strong recovery (+14.61% 1M, +13.78% 1W) with P/E 22.01 and buy consensus; risk remains high with short interest 15.47%.",
      "drivers": [
        "+14.6% 1M",
        "+13.8% 1W",
        "P/E 22.0",
        "buy consensus"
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
      "rank": 64,
      "ticker": "WDC",
      "signal": "buy",
      "confidence": 0.5,
      "rationale": "WDC is up +112.3% YTD and +26.8% in 1M, with a P/E of 13.4, riding the storage and HDD demand wave despite a -3.9% day pullback.",
      "drivers": [
        "+112.3% YTD",
        "P/E 13.4",
        "storage demand",
        "HDD cycle"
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
      "ticker": "MRNA",
      "signal": "buy",
      "confidence": 0.45,
      "rationale": "Extreme YTD +716%, 1M +22.34%, cancer vaccine and flu vaccine catalysts, but analyst hold (3.0) and negative P/E.",
      "drivers": [
        "YTD +716%",
        "1M +22.34%",
        "cancer vaccine catalyst",
        "high risk"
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
