// Project list for the portfolio. Edit by hand; `node scripts/sync.mjs` refreshes
// language / last-push / stars for the public repos from the GitHub API.
// status: "public" links the repo; "private" shows the card without a code link.
// `projects` are software. `hardware` builds use the same fields plus optional
// `image` (path or URL) and `link` (write-up / video); `repo` is optional.
// `prints` (3D prints) use the same fields as `hardware`.
window.PORTFOLIO = {
  "owner": "KrazySnipeOof",
  "name": "Kenny",
  "tagline": "Quantitative research, AI agents, and data science for agriculture",
  "hardware": [],
  "prints": [],
  "projects": [
    {
      "repo": "AgentOS",
      "title": "S.E.E.L.E (AgentOS)",
      "category": "AI agents",
      "status": "private",
      "featured": true,
      "language": "JavaScript",
      "pushed": "2026-08-22",
      "summary": "A personal operating system for three AI agents (Claude Code, Hermes, OpenClaw) built on an Obsidian vault. Agents share skills, hand tickets to each other, log every run, and a nightly loop reviews run notes to rewrite its own skills. Includes a knowledge graph of the vault and a local web dashboard that launches and monitors every project on this page.",
      "tags": [
        "multi-agent",
        "knowledge graph",
        "Node.js",
        "PowerShell",
        "automation"
      ]
    },
    {
      "repo": "quant-crypto-firm",
      "title": "Quantitative Crypto Firm",
      "category": "Quantitative trading",
      "status": "private",
      "featured": true,
      "language": "Python",
      "pushed": "2026-11-30",
      "summary": "Crypto barrier-challenge research: regime detection, Monte Carlo barrier-crossing probabilities, and a walk-forward optimization loop that freezes candidates and scores them only on data that arrives after the freeze.",
      "tags": [
        "Monte Carlo",
        "walk-forward",
        "order flow",
        "backtesting"
      ]
    },
    {
      "repo": "AI-memes-strat",
      "title": "Memecoin NERV",
      "category": "Quantitative trading",
      "status": "public",
      "featured": true,
      "language": "Python",
      "pushed": "2026-08-25",
      "summary": "Solana memecoin trading strategy with a live paper-trading dashboard (NERV). Nightly automated research runs sweeps and Monte Carlo on a separate branch without touching the live trial.",
      "tags": [
        "Solana",
        "paper trading",
        "dashboard"
      ],
      "stars": 0
    },
    {
      "repo": "Gods-Mercy",
      "title": "God's Mercy: Maize Genomic Prediction",
      "category": "Data science",
      "status": "public",
      "featured": true,
      "language": "HTML",
      "pushed": "2026-03-29",
      "summary": "ARD 2026 Maize Hackathon. Predicts yield, plant height and moisture from SNP markers with GBLUP and ridge regression on multi-environment trial data (2001–2008).",
      "tags": [
        "genomics",
        "GBLUP",
        "ridge regression",
        "hackathon"
      ],
      "stars": 0
    },
    {
      "repo": "farm-photo-outliner",
      "title": "Sweet Potato Root Segmentation",
      "category": "Data science",
      "status": "public",
      "language": "Jupyter Notebook",
      "pushed": "2026-02-09",
      "summary": "YOLOv8 detection and instance-segmentation pipeline for sweet potato roots (agricultural AI research): soil-background preprocessing, root count and area metrics, and active learning that flags low-confidence predictions for re-annotation.",
      "tags": [
        "YOLOv8",
        "computer vision",
        "agriculture"
      ],
      "stars": 0
    },
    {
      "repo": "sweetpotato-lmm-anova",
      "title": "Sweet Potato LMM / ANOVA",
      "category": "Data science",
      "status": "private",
      "language": "Jupyter Notebook",
      "pushed": "2026-07-13",
      "summary": "Bayesian (Bambi / PyMC) and frequentist (statsmodels) linear mixed models and ANOVA pipelines for sweet potato plant-trait analysis.",
      "tags": [
        "Bayesian",
        "PyMC",
        "mixed models"
      ]
    },
    {
      "repo": "youtube-to-textbook",
      "title": "YouTube → LaTeX Textbook",
      "category": "AI tools",
      "status": "private",
      "featured": true,
      "language": "Python",
      "pushed": "2026-07-25",
      "summary": "Local FastAPI app that turns a YouTube video or playlist into an Overleaf-ready LaTeX textbook PDF with real extracted figures. Claude picks which frames are figures and writes the prose; download, frame extraction and compile are plain code.",
      "tags": [
        "FastAPI",
        "LaTeX",
        "Claude API",
        "video"
      ]
    },
    {
      "repo": "youtube-knowledge",
      "title": "YouTube Knowledge",
      "category": "AI tools",
      "status": "public",
      "language": "Python",
      "pushed": "2026-07-04",
      "summary": "Mines YouTube video descriptions for useful links, filters out sponsor and social junk, and ranks links by how many independent videos and channels cite them, into a browsable page.",
      "tags": [
        "yt-dlp",
        "scraping",
        "ranking"
      ],
      "stars": 0
    },
    {
      "repo": "youtube-to-pdf-slides",
      "title": "YouTube to PDF Slides",
      "category": "AI tools",
      "status": "public",
      "language": "TypeScript",
      "pushed": "2026-05-17",
      "summary": "Turns lecture videos into a PDF of their slides.",
      "tags": [
        "TypeScript",
        "video"
      ],
      "stars": 0
    },
    {
      "repo": "youtube-image-sampler",
      "title": "YouTube Image Sampler",
      "category": "AI tools",
      "status": "public",
      "language": "TypeScript",
      "pushed": "2026-05-15",
      "summary": "Samples frames from YouTube videos as images.",
      "tags": [
        "TypeScript",
        "video"
      ],
      "stars": 0
    },
    {
      "repo": "Perplexity_computer_crypto",
      "title": "Autonomous SMC Scalping System",
      "category": "Quantitative trading",
      "status": "public",
      "language": "Python",
      "pushed": "2026-04-22",
      "summary": "Multi-asset Smart-Money-Concepts scalping engine converted from a PineScript stack to Python: backtest grid over 6 years of 1-minute data, Monte Carlo, a Streamlit console, and a live path that reuses the backtest's signal engine.",
      "tags": [
        "Streamlit",
        "Monte Carlo",
        "PineScript → Python"
      ],
      "stars": 0
    },
    {
      "repo": "Crypto-Strategy-tester",
      "title": "Crypto Strategy Monte Carlo",
      "category": "Quantitative trading",
      "status": "public",
      "language": "Jupyter Notebook",
      "pushed": "2025-12-20",
      "summary": "Notebook for backtesting multi-timeframe crypto strategies (4H session bias + 5m structure shifts) on BTC, ETH and SOL minute data with Monte Carlo simulation.",
      "tags": [
        "backtesting",
        "Monte Carlo",
        "pandas"
      ],
      "stars": 0
    },
    {
      "repo": "Crypto-Strategy-Tester-v2",
      "title": "Crypto Strategy Tester v2",
      "category": "Quantitative trading",
      "status": "public",
      "language": "HTML",
      "pushed": "2026-06-19",
      "summary": "Second version of the strategy tester with a browser front end.",
      "tags": [
        "backtesting"
      ],
      "stars": 0
    },
    {
      "repo": "Quantconnect-strategies",
      "title": "QuantConnect Strategies",
      "category": "Quantitative trading",
      "status": "public",
      "language": "Python",
      "pushed": "2026-04-26",
      "summary": "Algorithmic strategies written for the QuantConnect LEAN engine.",
      "tags": [
        "QuantConnect",
        "LEAN"
      ],
      "stars": 0
    },
    {
      "repo": "MEXC-data",
      "title": "MEXC Memecoin Data",
      "category": "Quantitative trading",
      "status": "public",
      "language": "Python",
      "pushed": "2026-06-21",
      "summary": "Historical 1-minute OHLCV data for memecoins tradable on MEXC spot, with the collector that builds it.",
      "tags": [
        "dataset",
        "OHLCV"
      ],
      "stars": 0
    },
    {
      "repo": "pre-leetcode",
      "title": "Pre-LeetCode",
      "category": "Apps",
      "status": "private",
      "language": "Python",
      "pushed": "2026-11-04",
      "summary": "Python and C++ practice challenges with a local practice app that runs and checks solutions.",
      "tags": [
        "education",
        "C++",
        "Python"
      ]
    },
    {
      "repo": "life-organizer",
      "title": "Life Organizer",
      "category": "Apps",
      "status": "private",
      "language": "HTML",
      "pushed": "2026-11-01",
      "summary": "To-do list and calendar that runs on a home PC and installs like an app on a phone over a private Tailscale network.",
      "tags": [
        "PWA",
        "self-hosted"
      ]
    },
    {
      "repo": "krazy-quant-learn",
      "title": "Quantitative Learning Platform",
      "category": "Apps",
      "status": "private",
      "language": "Python",
      "pushed": "2026-07-04",
      "summary": "Self-hosted learning platform covering the math, statistics, coding and finance curriculum for quantitative development.",
      "tags": [
        "education",
        "quantitative"
      ]
    },
    {
      "repo": "Rising-Roots",
      "title": "Rising Roots",
      "category": "Apps",
      "status": "public",
      "language": "Dart",
      "pushed": "2025-11-16",
      "summary": "Hackathon project: a regenerative-farming app with soil-vitality dashboards, a blueprint library per biome, and a commons marketplace.",
      "tags": [
        "Flutter",
        "hackathon",
        "agriculture"
      ],
      "stars": 0
    },
    {
      "repo": "Dawning-Harvest",
      "title": "Dawning Harvest",
      "category": "Apps",
      "status": "public",
      "language": "HTML",
      "pushed": "2025-10-06",
      "summary": "Flutter app for a farming community (in progress), with a web build.",
      "tags": [
        "Flutter",
        "web"
      ],
      "stars": 1
    }
  ]
};
