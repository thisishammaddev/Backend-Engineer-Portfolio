export const personalInfo = {
  name: "Hammad Ehsan Ullah",
  shortName: "Hammad",
  title: "Full Stack AI Engineer",
  subtitle: "Backend & AI Systems Architect",
  location: "Lahore, Pakistan · 100% Remote",
  email: "iamhammaddev03@gmail.com",
  phone: "+92 309 1860907",
  rate: "$12/hr",
  availability: "Available immediately",
  github: "https://github.com/thisishammaddev",
  linkedin: "https://www.linkedin.com/in/iamhammaddevx",
  kaggle: "https://www.kaggle.com/ahmeddevx",
};

export const metrics = [
  { value: "4+", label: "Years shipping production systems" },
  { value: "55+", label: "Projects delivered, 5-star record" },
  { value: "~250ms", label: "Real-time voice AI latency (CopilotMeet)" },
  { value: "110s → 10s", label: "Ambulance wait cut in TrafficMind" },
];

export const marqueeItems = [
  "Multi-Agent Systems", "LangGraph", "FastAPI", "Node.js", "TypeScript",
  "Next.js", "RAG Pipelines", "Real-Time Voice AI", "PostgreSQL", "Docker",
  "AWS", "MCP Servers", "LangSmith", "Solidity", "WebSockets", "Kubernetes",
];

export const about = {
  paragraphs: [
    "I'm Hammad, a Full Stack AI Engineer who builds the systems behind AI products — multi-agent workflows, real-time voice pipelines, and the backends that keep them fast, observable, and reliable in production.",
    "My flagship, IssueToPR AI, runs a 6-agent team that turns a GitHub bug issue into a tested, human-approved pull request. Around it: an AI Solidity scanner used by Web3 teams, a ~250ms real-time AI interview copilot, an autonomous traffic system that cut ambulance wait from 110s to 10s, and a municipal response platform with live pothole detection.",
    "I work 100% remotely with founders and product teams worldwide — currently Backend Engineer at Diamond Bayou, Team Lead at CodeBuddy, and Lead Developer at islooloop — and I also evaluate and rank LLM responses and work on SFT/RLHF training data.",
  ],
  highlights: [
    "Multi-agent architecture: LangGraph, MCP servers, LangSmith tracing",
    "Real-time AI: Deepgram voice pipelines, WebSockets, sub-second latency",
    "Production backends: FastAPI, Node.js, PostgreSQL, Redis, Docker, AWS",
    "AI training: LLM response evaluation/ranking, SFT & RLHF experience",
  ],
};

export const experience = [
  {
    role: "Backend Engineer",
    company: "Diamond Bayou",
    period: "Jan 2026 — Present",
    type: "Remote",
    points: [
      "Backend systems for production products — APIs, data layers, and service reliability.",
      "Working across the stack where needed: TypeScript services, PostgreSQL, deployment pipelines.",
    ],
  },
  {
    role: "Team Lead",
    company: "CodeBuddy",
    period: "May 2026 — Present",
    type: "Remote",
    points: [
      "Leading delivery for a development team: architecture decisions, code review, and shipping cadence.",
    ],
  },
  {
    role: "Lead Developer",
    company: "islooloop",
    period: "May 2026 — Present",
    type: "Remote",
    points: [
      "Owning technical direction and core development for the product, including its live server infrastructure.",
    ],
  },
  {
    role: "Founder",
    company: "VulnGuard AI",
    period: "Mar 2025 — Present",
    type: "Product",
    points: [
      "Built and run an AI-powered Solidity vulnerability scanner (thevulnguardai.tech) giving instant audit reports to Web3 teams.",
    ],
  },
  {
    role: "Technical QA Specialist (Contract)",
    company: "Call Confident LLC · AIDialer",
    period: "Dec 2026",
    type: "Contract · Remote",
    points: [
      "Voice-AI platform QA: 38 bugs documented on day one across call flows, voice quality, and safety checks (do-not-contact, consent, scheduling rules).",
      "Structured test plans and reproducible bug reports for a production AI dialer.",
    ],
  },
  {
    role: "Freelance Full Stack AI Engineer",
    company: "Clients worldwide",
    period: "Mar 2022 — Present",
    type: "Freelance · Remote",
    points: [
      "55+ projects delivered with a 5-star record: AI SaaS, automation pipelines, trading systems, scraping infrastructure, and client websites.",
      "Direct clients across the US, Europe, and beyond — from MVP to production deployment.",
    ],
  },
];

const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&q=80&w=1200`;

export const projects = [
  {
    id: 1, title: "IssueToPR AI (PatchLoop)", category: "AI Agents", badge: "Flagship · Live",
    tagline: "6-agent AI dev team: GitHub issue → tested, human-approved PR",
    solution: "LangGraph + FastAPI + Next.js system where six agents — Issue Analyst, Planner, Code Investigator, Developer, Tester, Code Reviewer — analyze a bug, write the fix, run tests, and review their own work. A human approves before any PR is created; the AI never merges its own code. Works on your repos and any public repo via automatic fork flow.",
    outcome: "Live with real PRs · custom MCP (8 tools) + Render MCP · 6-layer guardrails · full LangSmith tracing",
    tech: ["LangGraph", "FastAPI", "Next.js", "MCP", "SQLite", "Guardrails", "LangSmith"],
    image: img("photo-1555066931-4365d14bab8c"),
    liveUrl: "https://patchloop-web.netlify.app",
    repoUrl: "https://github.com/thisishammaddev/patchloop-ai",
  },
  {
    id: 2, title: "VulnGuard AI", category: "Web3", badge: "Live Product",
    tagline: "AI Solidity smart-contract vulnerability scanner",
    solution: "Instant AI-powered audit reports for Solidity contracts — vulnerability detection and security analysis that makes audits accessible to Web3 teams without the weeks-long wait.",
    outcome: "Live product at thevulnguardai.tech",
    tech: ["Next.js", "TypeScript", "Claude API", "PostgreSQL"],
    image: img("photo-1639762681485-074b7f938ba0"),
    liveUrl: "https://thevulnguardai.tech",
  },
  {
    id: 3, title: "CopilotMeet", category: "AI SaaS", badge: "~250ms latency",
    tagline: "Real-time AI interview copilot",
    solution: "Listens to a live technical interview with Deepgram speech-to-text, retrieves context from an in-memory vector RAG, and streams AI answers back in about 250 milliseconds. Multi-tenant SaaS with auth and billing.",
    outcome: "~250ms end-to-end response latency",
    tech: ["Next.js", "TypeScript", "Deepgram", "Groq / Claude", "RAG"],
    image: img("photo-1516321318423-f06f85e504b3"),
  },
  {
    id: 4, title: "TrafficMind", category: "AI Agents", badge: "110s → 10s",
    tagline: "Autonomous multi-agent traffic control",
    solution: "LangGraph agents coordinate signals in a SUMO simulation with emergency-vehicle priority. Ships with an MCP server (7 tools) and LangSmith tracing over the live backend; 41 backend tests passing.",
    outcome: "Ambulance wait cut from 110s to 10s in simulation",
    tech: ["LangGraph", "FastAPI", "React", "SUMO/TraCI", "MCP", "LangSmith"],
    image: img("photo-1449824913935-59a10b8d2000"),
    liveUrl: "https://trafficmind-five.vercel.app",
    repoUrl: "https://github.com/thisishammaddev/TrafficMind",
  },
  {
    id: 5, title: "SMRS — Smart Municipal Response System", category: "AI/ML", badge: "Live Backend + Dashboard",
    tagline: "Municipal operations platform with YOLOv8 pothole detection",
    solution: "Final Year Project prototype for one municipal office across 3 zones: smart-bin telemetry, complaint-to-job workflow, contractor scorecards, and YOLOv8 pothole detection. I own the infrastructure, backend (46 endpoints), and officer dashboard — both live.",
    outcome: "Pothole model AP50 0.564 · Milestone 1 passed",
    tech: ["Node.js", "Prisma", "MySQL", "Socket.IO", "YOLOv8", "ONNX"],
    image: img("photo-1477959858617-67f85cf4f1df"),
    liveUrl: "https://smrs-dash.duckdns.org",
  },
  {
    id: 6, title: "ReliefNet", category: "AI Agents",
    tagline: "Multi-agent disaster response simulation",
    solution: "Agents coordinate disaster-response decisions over a FastAPI backend with free-tier LLM routing (Gemini / OpenRouter) and a live Vercel frontend.",
    outcome: "Deployed end-to-end: Render backend + Vercel frontend",
    tech: ["Python", "FastAPI", "Gemini", "OpenRouter", "React"],
    image: img("photo-1469571486292-0ba58a3f068b"),
    liveUrl: "https://reliefnet-pi.vercel.app",
    repoUrl: "https://github.com/thisishammaddev/ReliefNet",
  },
  {
    id: 7, title: "IAAH — I Am Always Here", category: "AI SaaS",
    tagline: "AI avatar legacy & family memorial platform",
    solution: "Privacy-first platform preserving life stories: memory uploads, family tree, world-events timeline, an encrypted vault with audit logging, and an AI avatar trained on a person's own memories that answers in their voice.",
    outcome: "Live at iamalwayshere.com",
    tech: ["Full-Stack", "LLM Avatar", "Knowledge Indexing", "Encryption"],
    image: img("photo-1511895426328-dc8714191300"),
    liveUrl: "https://iamalwayshere.com",
  },
  {
    id: 8, title: "Real Estate Public Notice Intelligence", category: "Automation",
    tagline: "Foreclosure & tax-sale notice pipeline (GA / NC)",
    solution: "Playwright pipeline that collects public real-estate notices from Georgia and North Carolina portals, extracts structured data with regex + LLM parsing, enriches owner/valuation data, and exports consolidated reports.",
    outcome: "Raw legal notice → enriched, exportable lead data across two states",
    tech: ["Python", "Playwright", "OpenAI API", "MySQL"],
    image: img("photo-1560518883-ce09059eeffa"),
  },
  {
    id: 9, title: "Overnight Mountings Scraper", category: "Automation",
    tagline: "E-commerce media refresh across 7,223 product families",
    solution: "Family-based Playwright/Chromium scraper refreshing image and video URLs in a client's master Excel workbook, treating source files as read-only so catalog data can never be overwritten.",
    outcome: "7,223 product families refreshed, zero source-data loss",
    tech: ["Python", "Playwright", "Chromium", "Excel Automation"],
    image: img("photo-1581092160562-40aa08e78837"),
  },
  {
    id: 10, title: "Automated Journal Production System", category: "Automation",
    tagline: "Manuscript → PDF, HTML & JATS XML pipeline",
    solution: "Academic publishing pipeline that turns raw manuscripts into publication-ready PDF, HTML, and JATS XML with full OJS compatibility — eliminating manual typesetting for a publisher client.",
    outcome: "Manual typesetting eliminated; OJS-ready output",
    tech: ["Python", "LaTeX", "JATS XML", "OJS"],
    image: img("photo-1455390582262-044cdead277a"),
  },
  {
    id: 11, title: "Forex Trading Bot & Market Analytics", category: "Automation",
    tagline: "Strategy engine with backtesting and loss recovery",
    solution: "Real-time market analytics and automated trading system: hybrid grid strategy, async order management, virtual grid logic, settings persistence, and extensive backtesting across many strategies. Built through 22+ iterative versions for a client.",
    outcome: "Delivered v13 → v22.5 for live client use",
    tech: ["Python", "FastAPI", "MT5 / MQL", "Async Engine"],
    image: img("photo-1642790106117-e829e14a795f"),
  },
  {
    id: 12, title: "Orbit Controls", category: "Client Work", badge: "Live Client Site",
    tagline: "Industrial control-panel manufacturer website (USA)",
    solution: "Premium animated marketing site for a US OEM panel manufacturer — UL 508A trust signals, cinematic scroll reveals, blueprint hero visuals, and a full quote-request flow with SEO and accessible markup.",
    outcome: "Live production site for a US industrial client",
    tech: ["React", "TypeScript", "Vite", "Tailwind", "Framer Motion"],
    image: img("photo-1581091226825-a6a2a5aee158"),
    liveUrl: "https://www.optimizecontrols.com",
    repoUrl: "https://github.com/thisishammaddev/Orbit-Controls",
  },
  {
    id: 13, title: "WorkFromLogger", category: "SaaS & Platforms",
    tagline: "Multi-tenant time tracking & productivity platform",
    solution: "Enterprise-grade time tracking with strict role-based tenant isolation, real-time observability, and audit-ready billing.",
    outcome: "Multi-tenant SaaS with RBAC isolation",
    tech: ["JavaScript", "Node.js", "RBAC", "Real-Time"],
    image: img("photo-1501139083538-0139583c060f"),
  },
  {
    id: 14, title: "REChain", category: "AI SaaS",
    tagline: "AI-powered full-stack real estate platform",
    solution: "Production-ready real estate platform with AI property search, admin dashboard, and automated listing scraping.",
    outcome: "Open-source on GitHub",
    tech: ["TypeScript", "Next.js", "AI Search", "Scraping"],
    image: img("photo-1560518883-ce09059eeffa"),
    repoUrl: "https://github.com/thisishammaddev/REChain-AI-Powered-Full-Stack-Real-Estate-Platform",
  },
  {
    id: 15, title: "VisaHub", category: "SaaS & Platforms",
    tagline: "Visa compare, apply & track for 150+ countries",
    solution: "Modern visa application platform covering 150+ countries with comparison, application, and tracking flows.",
    outcome: "Open-source on GitHub",
    tech: ["TypeScript", "Next.js", "Tailwind"],
    image: img("photo-1436491865332-7a61a109cc05"),
    repoUrl: "https://github.com/thisishammaddev/VisaHub",
  },
  {
    id: 16, title: "VoiceVerse AI Studio", category: "AI/ML",
    tagline: "All-in-one AI voice studio desktop app",
    solution: "ElevenLabs-inspired desktop voice studio built with PyQt5 — text-to-speech and voice tooling in a native app.",
    outcome: "Open-source on GitHub",
    tech: ["Python", "PyQt5", "TTS", "Voice AI"],
    image: img("photo-1478737270239-2f02b77fc618"),
    repoUrl: "https://github.com/thisishammaddev/VoiceVerse-AI-Studio",
  },
  {
    id: 17, title: "Classroom Behavior Recognition", category: "AI/ML",
    tagline: "CNN + Vision Transformer behavior detection",
    solution: "Real-time detection of five student behaviors from images with out-of-distribution rejection and a clean web interface.",
    outcome: "Open-source on GitHub",
    tech: ["Python", "CNN", "Vision Transformer", "PyTorch"],
    image: img("photo-1509062522246-3755977927d7"),
    repoUrl: "https://github.com/thisishammaddev/AI-powered-classroom-monitoring-using-CNN-Vision-Transformer",
  },
  {
    id: 18, title: "Rajput Gas Management System", category: "SaaS & Platforms",
    tagline: "Gas cylinder sales & inventory desktop system",
    solution: "Desktop application managing gas cylinder sales, inventory, and operations with a PostgreSQL backend.",
    outcome: "Open-source on GitHub",
    tech: ["Python", "PySide6 / Qt", "PostgreSQL"],
    image: img("photo-1587293852726-70cdb56c2866"),
    repoUrl: "https://github.com/thisishammaddev/Rajput-Gas-Management-System",
  },
  {
    id: 19, title: "Blockchain Cloud File Sharing", category: "Web3",
    tagline: "IPFS file references with wallet-based access grants",
    solution: "Solidity contract managing IPFS file references and wallet-based access control, with a React frontend.",
    outcome: "Open-source on GitHub",
    tech: ["Solidity", "IPFS", "React", "Web3"],
    image: img("photo-1639762681057-408e52192e55"),
    repoUrl: "https://github.com/thisishammaddev/Blockchain-Cloud-File-Sharing",
  },
  {
    id: 20, title: "Agentplace Store API", category: "SaaS & Platforms",
    tagline: "Production REST API for an AI-agent marketplace",
    solution: "FastAPI store API built as a evaluated test task and deployed live — clean architecture, documented endpoints, agent-ready.",
    outcome: "Live API on Render",
    tech: ["Python", "FastAPI", "REST", "Render"],
    image: img("photo-1558494949-ef010cbdcc31"),
    liveUrl: "https://agentplace-store-api-zerd.onrender.com",
    repoUrl: "https://github.com/thisishammaddev/agentplace-store-api",
  },
  {
    id: 21, title: "Route Fuel Optimizer API", category: "Automation",
    tagline: "One-call trip fuel-stop optimization",
    solution: "Django API that plans optimal fuel stops for a route with a single OSRM call — Dallas→Chicago solved as 966.45 mi, 3 stops, $275.00, with 10/10 tests passing.",
    outcome: "10/10 tests · single OSRM call per trip",
    tech: ["Python", "Django", "OSRM", "REST"],
    image: img("photo-1449965408869-eaa3f722e40d"),
    repoUrl: "https://github.com/thisishammaddev/route-fuel-optimizer-api",
  },
  {
    id: 22, title: "Document Similarity Detector", category: "AI/ML",
    tagline: "TF-IDF document comparison for TXT, PDF & DOCX",
    solution: "Flask app comparing documents with TF-IDF cosine similarity and storing analysis reports in SQLite.",
    outcome: "Open-source on GitHub",
    tech: ["Python", "Flask", "TF-IDF", "SQLite"],
    image: img("photo-1457369804613-52c61a468e7d"),
    repoUrl: "https://github.com/thisishammaddev/document-similarity-detector",
  },
];

export const skillGroups = [
  { title: "AI & Agents", items: ["LangGraph", "LangChain", "Multi-Agent Systems", "MCP Servers", "RAG / Pinecone", "Claude · OpenAI · Groq · Gemini", "LangSmith", "SFT / RLHF", "LLM Evaluation"] },
  { title: "Backend", items: ["Python / FastAPI", "Node.js / Express", "TypeScript", "REST · GraphQL · gRPC", "WebSockets", ".NET / C#", "Redis"] },
  { title: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"] },
  { title: "Data", items: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Elasticsearch", "Supabase"] },
  { title: "DevOps & Cloud", items: ["Docker", "Kubernetes", "AWS", "GCP", "Terraform", "Jenkins / GitLab CI", "Prometheus / Grafana", "Vercel / Render"] },
  { title: "Real-Time & Web3", items: ["Deepgram Voice AI", "Socket.IO", "Solidity", "Smart Contract Security", "Web3 / dApps"] },
];

export const services = [
  { title: "AI Agent Systems", description: "Multi-agent workflows that do real work — investigate, act, verify — with human approval where it matters and full tracing.", points: ["LangGraph orchestration", "MCP tool servers", "Human-in-the-loop design"] },
  { title: "Backend & APIs", description: "Fast, observable backends: FastAPI and Node.js services, clean data models, queues, and real-time channels.", points: ["REST / GraphQL / WebSockets", "PostgreSQL · Redis", "Auth, billing, multi-tenancy"] },
  { title: "AI SaaS Products", description: "From MVP to production: LLM features, RAG search, voice AI, and the product shell around them.", points: ["RAG & vector search", "Real-time voice AI", "Usage metering & billing"] },
  { title: "Automation & Data Pipelines", description: "Scraping, enrichment, and document pipelines that turn messy public data into structured, exportable results.", points: ["Playwright pipelines", "LLM-assisted parsing", "Scheduled, monitored jobs"] },
  { title: "Web3 & Contract Security", description: "AI-assisted Solidity auditing and Web3 product tooling, from the team behind VulnGuard AI.", points: ["Vulnerability scanning", "Audit report generation", "dApp backends"] },
  { title: "QA & AI Evaluation", description: "Structured QA for AI products and LLM response evaluation/ranking with SFT/RLHF training-data experience.", points: ["Voice-AI test plans", "Response ranking", "Reproducible bug reports"] },
];

export const competitions = [
  {
    title: "Novartis Breast Cancer Progression Prediction",
    org: "Kaggle Competition · In Progress",
    detail: "Day-99 landmark survival ranking with domain-stratified Harrell's C-index. Iterating daily: feature engineering, Cox models, and patient-history features.",
    stat: "0.68", statLabel: "verified public score, improving",
  },
  {
    title: "AI Training & Evaluation",
    org: "LLM Response Ranking · SFT / RLHF",
    detail: "Hands-on experience evaluating and ranking LLM responses and working on supervised fine-tuning and RLHF training data.",
    stat: "Yes", statLabel: "evaluation + SFT/RLHF experience",
  },
];

export const certifications = [
  { title: "Top 10% TensorFlow Coder", org: "Credmark · July 2026" },
  { title: "Top 30% Python Coder", org: "Credmark · July 2026" },
  { title: "Forward Program — Core Skills", org: "McKinsey.org · July 2026" },
  { title: "B.S. Computer Science", org: "UET Lahore · 2023 — Present" },
];

export const testimonials = [
  { name: "Muhammad Sharique", role: "Telecommunication Officer, Germany", text: "Hammad built CopilotMeet with strong technical execution and clear communication. The real-time AI interview experience was delivered with care and professionalism." },
  { name: "Nicholas O.", role: "CEO & Founder, TechStart Inc, USA", text: "Hammad delivered our SaaS MVP in record time without cutting corners. His code quality and communication were exceptional. We've since hired him for three more projects." },
  { name: "Saikat G.", role: "Founder & CTO, New Zealand", text: "Working with Hammad was seamless. He understood our complex data pipeline requirements and built a solution that scaled beautifully. Highly technical and reliable." },
  { name: "Harris Yaqoob", role: "Founder, Digital Solutions, France", text: "Outstanding developer! Hammad built our entire SaaS platform from scratch. His ability to understand business requirements and translate them into elegant code is impressive." },
  { name: "Jason F.", role: "VP Engineering, CloudTech Systems, USA", text: "Hammad delivered a complex real-time system with clean architecture and excellent documentation. Highly recommended!" },
  { name: "Saurav G.", role: "CTO, HR Solutions Co, USA", text: "His ML expertise and ability to deliver production-ready code is outstanding. A reliable partner for AI features." },
];

export const process = [
  { title: "Understand", description: "Your goal, users, and constraints first. I ask the questions that prevent expensive rewrites later." },
  { title: "Plan the smallest win", description: "A small paid trial or first milestone with a clear outcome — you see real progress before committing." },
  { title: "Build in the open", description: "Weekly demos, clean commits, and honest status. You always know what is done, blocked, or next." },
  { title: "Ship & support", description: "Production deployment with monitoring. I stay available after launch for fixes and iteration." },
];

export const contact = {
  email: "iamhammaddev03@gmail.com",
  phone: "+92 309 1860907",
  social: [
    { platform: "GitHub", url: "https://github.com/thisishammaddev" },
    { platform: "LinkedIn", url: "https://www.linkedin.com/in/iamhammaddevx" },
    { platform: "Upwork", url: "https://www.upwork.com/freelancers/~015f36a0fd4944aca1" },
    { platform: "Kaggle", url: "https://www.kaggle.com/ahmeddevx" },
  ],
};
