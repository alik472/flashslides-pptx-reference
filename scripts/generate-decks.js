#!/usr/bin/env node
/**
 * Generates 5 polished, widescreen (16:9) editable .pptx templates and
 * companion .pdf slide decks for flashslides-pptx-reference, Scribd, and SlideShare.
 *
 * Uses pptxgenjs and pdfkit (resolved from ../flashslides_web/node_modules if not local).
 */

const fs = require("fs");
const path = require("path");
const { createRequire } = require("module");

const localRequire = createRequire(__filename);
function loadDep(name) {
  try {
    return localRequire(name);
  } catch {
    return require(path.resolve(__dirname, "../../flashslides_web/node_modules", name));
  }
}

const PptxGenJS = loadDep("pptxgenjs");
const PDFDocument = loadDep("pdfkit");

const DECKS_DIR = path.resolve(__dirname, "../decks");
const PDFS_DIR = path.resolve(__dirname, "../pdfs");
fs.mkdirSync(DECKS_DIR, { recursive: true });
fs.mkdirSync(PDFS_DIR, { recursive: true });

const DECKS = [
  {
    filename: "Seed-Startup-Pitch-Deck-Template-2026",
    title: "Seed Startup Pitch Deck Template (2026)",
    subtitle: "10-Slide Investor-Ready Narrative Framework — Editable PowerPoint & PDF",
    category: "STARTUP PITCH DECK",
    ctaLabel: "Generate a custom pitch deck with AI",
    ctaUrl: "https://flashslides.com/ai-pitch-deck-generator",
    theme: { bg: "0F172A", surface: "1E293B", accent: "F59E0B", accentSoft: "334155", text: "F8FAFC", muted: "94A3B8" },
    slides: [
      {
        tag: "01 / THE PROBLEM",
        title: "Quantify the Pain Worth Solving",
        lead: "Investors fund urgent, expensive bottlenecks — not nice-to-have conveniences.",
        bullets: [
          "State the exact persona experiencing the pain every week (e.g., RevOps leads, clinical coordinators).",
          "Quantify the status-quo cost in hours wasted, revenue leaked, or error rate per workflow.",
          "Show why existing spreadsheets, agencies, or legacy tools fail to close the gap.",
          "Anchor with one real customer quote or benchmark number."
        ],
        metrics: [
          { value: "12 hrs/wk", label: "Manual prep time lost" },
          { value: "$48K/yr", label: "Avg cost of status quo" },
          { value: "68%", label: "Teams still on spreadsheets" }
        ]
      },
      {
        tag: "02 / THE SOLUTION",
        title: "One Clear Workflow That Removes the Bottleneck",
        lead: "Explain what changes on Day 1 for the customer in plain, jargon-free language.",
        bullets: [
          "Show the 3-step before vs. after workflow in under 15 seconds.",
          "Highlight the core technical wedge (automation, proprietary data, API/MCP integration).",
          "Keep claims concrete: 'Turns 4-hour manual reports into 30-second editable outputs.'",
          "Avoid feature checklists — focus on the single outcome buyers actually pay for."
        ],
        metrics: [
          { value: "10x", label: "Faster turnaround" },
          { value: "< 5 min", label: "Time to first value" },
          { value: "0", label: "Manual formatting steps" }
        ]
      },
      {
        tag: "03 / MARKET SIZE",
        title: "Bottom-Up TAM, SAM & SOM",
        lead: "Skip top-down '$100B industry' slides — build credibility with bottom-up math.",
        bullets: [
          "TAM: Total target organizations globally × realistic annual contract value (ACV).",
          "SAM: Segment reachable with your current product, language, and compliance scope.",
          "SOM: 3-year realistic capture target tied directly to your go-to-market channel.",
          "Cite 1–2 verifiable sources (census counts, industry reports, or public SaaS filings)."
        ],
        metrics: [
          { value: "$6.4B", label: "TAM (Global bottom-up)" },
          { value: "$1.2B", label: "SAM (US & EU SMB/Mid)" },
          { value: "$45M", label: "SOM (3-yr target wedge)" }
        ]
      },
      {
        tag: "04 / PRODUCT",
        title: "Core Capabilities & Live Proof",
        lead: "Replace abstract claims with screenshots, live outputs, or a concise product walkthrough.",
        bullets: [
          "Input flexibility: ingest existing docs, URLs, transcripts, or API events cleanly.",
          "Core engine: deterministic validation paired with AI synthesis for reliable quality.",
          "Native export: deliver files in the format teams already work in (.pptx, .csv, .pdf, API).",
          "Enterprise readiness: SSO, audit logs, role-based access, and private workspaces."
        ]
      },
      {
        tag: "05 / TRACTION",
        title: "Proof That Customers Come Back & Pay",
        lead: "Velocity and retention beat vanity signups every time at Seed stage.",
        bullets: [
          "Lead with Monthly Recurring Revenue (MRR) or Net Revenue Retention (NRR) trajectory.",
          "Show cohort retention (Month 1 / Month 3 / Month 6) or weekly active team usage.",
          "Include 3 recognizable pilot logos or anonymized mid-market case studies.",
          "Call out organic acquisition share (SEO, word-of-mouth, product-led growth)."
        ],
        metrics: [
          { value: "$28K", label: "Current MRR (+22% MoM)" },
          { value: "118%", label: "Net Dollar Retention" },
          { value: "64%", label: "Organic / PLG signups" }
        ]
      },
      {
        tag: "06 / BUSINESS MODEL",
        title: "Pricing, Margins & Unit Economics",
        lead: "Show how pricing scales naturally with customer value and usage.",
        bullets: [
          "Clear tier ladder: self-serve starter pack, team subscription, and usage/API tier.",
          "Gross margin breakdown after LLM/compute/infrastructure costs (target 75–85%).",
          "Payback period and LTV:CAC based on actual blended acquisition spend.",
          "Expansion levers: additional seats, higher usage volume, and API automation."
        ],
        metrics: [
          { value: "82%", label: "Gross margin" },
          { value: "4.6x", label: "LTV : CAC ratio" },
          { value: "5.2 mo", label: "CAC payback period" }
        ]
      },
      {
        tag: "07 / COMPETITION",
        title: "Why Incumbents Miss This Wedge",
        lead: "Never claim 'no competitors' — map how you win on speed, depth, or distribution.",
        bullets: [
          "Legacy suites: bloated, manual, slow setup, priced for Fortune 500 procurement.",
          "Generic AI chat tools: unstructured text dumps requiring heavy manual reformatting.",
          "Point scripts/agencies: expensive per-project billing and zero self-serve repeatability.",
          "Our moat: domain-specific templates, structured exports, and workflow integrations."
        ]
      },
      {
        tag: "08 / GO-TO-MARKET",
        title: "Repeatable Acquisition Engine",
        lead: "Focus on 2 proven channels rather than a laundry list of 10 unproven tactics.",
        bullets: [
          "Programmatic & intent-driven SEO landing pages capturing high-intent workflow queries.",
          "Developer & AI ecosystem distribution (MCP server, REST API, GitHub/GitBook docs).",
          "Product-led sharing loops: exported artifacts and templates carry subtle attribution.",
          "Outbound pilot motion focused strictly on ICP accounts with verified trigger events."
        ]
      },
      {
        tag: "09 / THE ASK & MILESTONES",
        title: "Raising $1.5M Seed for 18 Months of Runway",
        lead: "Tie every dollar raised directly to the milestones required for a clean Series A.",
        bullets: [
          "Engineering & Product (55%): core engine reliability, integrations, and enterprise auth.",
          "Growth & Distribution (30%): high-intent SEO, content, and founding AE / PLG funnel.",
          "Operations & Compute (15%): SOC 2 readiness, cloud infrastructure, and legal.",
          "18-Month Target: $120K+ MRR, <3% monthly logo churn, and 300+ paying teams."
        ],
        metrics: [
          { value: "$1.5M", label: "Seed round target" },
          { value: "18 mo", label: "Planned runway" },
          { value: "$1.5M", label: "Series A ARR milestone" }
        ]
      }
    ]
  },
  {
    filename: "SaaS-Quarterly-Business-Review-QBR-Template",
    title: "SaaS Quarterly Business Review (QBR) Template",
    subtitle: "8-Slide Executive & Customer Success Deck — Editable PowerPoint & PDF",
    category: "EXECUTIVE QBR",
    ctaLabel: "Convert Word reports to QBR slides automatically",
    ctaUrl: "https://flashslides.com/word-to-powerpoint",
    theme: { bg: "0B1320", surface: "162235", accent: "10B981", accentSoft: "263854", text: "F8FAFC", muted: "94A3B8" },
    slides: [
      {
        tag: "01 / EXECUTIVE SUMMARY",
        title: "Quarter in Review: Wins, Misses & Focus",
        lead: "Give leadership the complete headline picture in the first 60 seconds.",
        bullets: [
          "Headline Win #1: Exceeded net new ARR target by 14% driven by mid-market expansion.",
          "Headline Win #2: Shipped v2 API & SSO, unlocking 4 enterprise renewals.",
          "Primary Miss: Self-serve trial-to-paid conversion dipped 1.2 pts after pricing test.",
          "Next-Quarter Priority: Fix onboarding drop-off and scale top 2 acquisition channels."
        ],
        metrics: [
          { value: "114%", label: "ARR plan attainment" },
          { value: "96.4%", label: "Gross logo retention" },
          { value: "99.97%", label: "Platform uptime" }
        ]
      },
      {
        tag: "02 / KPI SCORECARD",
        title: "Core SaaS Metrics vs. Plan",
        lead: "Compare actuals against quarterly plan and prior quarter for full context.",
        bullets: [
          "Net New ARR: $184K vs. $160K plan (+15% beat; expansion contributed 38%).",
          "Net Revenue Retention (NRR): 112% — healthy seat expansion in annual accounts.",
          "CAC Payback: 8.4 months (improved from 10.1 months via lower paid-search CPA).",
          "Burn Multiple: 0.9x — efficient growth with 22 months of cash runway remaining."
        ],
        metrics: [
          { value: "$184K", label: "Net New ARR" },
          { value: "112%", label: "Net Revenue Retention" },
          { value: "8.4 mo", label: "CAC Payback" }
        ]
      },
      {
        tag: "03 / PRODUCT & ENGINEERING",
        title: "Key Releases & Feature Adoption",
        lead: "Measure shipped work by customer adoption, not just tickets closed.",
        bullets: [
          "Launched automated DOCX/PDF report importer — adopted by 41% of active teams.",
          "Cut p95 API latency from 840ms to 290ms and eliminated OOM worker restarts.",
          "Published Streamable HTTP MCP server for Claude & Cursor enterprise developers.",
          "Deferred mobile offline mode to Q+1 to prioritize SOC 2 Type II audit controls."
        ]
      },
      {
        tag: "04 / CUSTOMER HEALTH",
        title: "Retention, NPS & Support Velocity",
        lead: "Spot renewal risk 90 days early before churn shows up in ARR.",
        bullets: [
          "Quarterly NPS rose from 46 to 54 across 180 surveyed power users.",
          "Median first-response time held at 19 minutes; 89% of tickets resolved in 1 touch.",
          "Top churn driver: single-seat teams that never invited a second collaborator.",
          "Action: Trigger guided team-invite checklist on Day 3 for every new workspace."
        ],
        metrics: [
          { value: "54", label: "Quarterly NPS (+8)" },
          { value: "19 min", label: "Median first response" },
          { value: "89%", label: "One-touch resolution" }
        ]
      },
      {
        tag: "05 / PIPELINE & FORECAST",
        title: "Next-Quarter Revenue Coverage",
        lead: "Validate whether qualified pipeline supports next quarter's commit.",
        bullets: [
          "Open qualified pipeline: $620K (3.4x coverage against $180K new ARR target).",
          "Win rate on product-qualified leads (PQLs): 31% vs. 11% on cold outbound.",
          "Average sales cycle shortened from 38 days to 27 days with self-serve sandbox.",
          "Expansion pipeline: $95K in scheduled annual renewals with seat upgrades."
        ]
      },
      {
        tag: "06 / RISKS & MITIGATIONS",
        title: "Top Operational Risks & Owners",
        lead: "Surface blockers early with explicit mitigation steps and deadlines.",
        bullets: [
          "Risk: Over-reliance on one search channel -> Diversify into docs, YouTube & partnerships.",
          "Risk: Long-document import timeouts -> Upgrade DB column limits & async queue workers.",
          "Risk: Key enterprise renewal at risk -> Executive sponsor check-in scheduled Week 2.",
          "Risk: Rising AI inference costs -> Route routine tasks to fast tier & cache outputs."
        ]
      },
      {
        tag: "07 / NEXT QUARTER OKRS",
        title: "Focused Objectives & Ownership",
        lead: "Limit company-level OKRs to 3 clear bets everyone can memorize.",
        bullets: [
          "O1 (Growth): Reach $220K Net New ARR with >=50% sourced via organic/PLG channels.",
          "O2 (Activation): Raise Day-7 workspace activation from 34% to 48% via templates.",
          "O3 (Reliability): Maintain <0.2% job failure rate and complete SOC 2 Type II audit.",
          "Cadence: Bi-weekly KPI scorecard review every second Tuesday; owners assigned."
        ]
      }
    ]
  },
  {
    filename: "YouTube-Lecture-to-PowerPoint-Workflow-Guide",
    title: "How to Convert a YouTube Video to PowerPoint",
    subtitle: "Practical 7-Slide Workflow Guide for Lectures, Keynotes & Tutorials (2026)",
    category: "YOUTUBE TO PPT GUIDE",
    ctaLabel: "Try the free YouTube to PPT Converter live",
    ctaUrl: "https://flashslides.com/youtube-to-ppt",
    theme: { bg: "121024", surface: "1E1B3A", accent: "FB923C", accentSoft: "312B59", text: "F8FAFC", muted: "A5B4FC" },
    slides: [
      {
        tag: "01 / WHY CONVERT VIDEO TO SLIDES",
        title: "Turn 45-Minute Videos Into 5-Minute Decks",
        lead: "Videos are great for depth, but hard to skim, revise, or present to a team.",
        bullets: [
          "Students can turn recorded university lectures into concise exam revision decks.",
          "Trainers and managers can repurpose webinars into internal onboarding slides.",
          "Researchers can distill panel talks and interviews into shareable executive briefs.",
          "Creators can turn their own YouTube videos into LinkedIn/SlideShare carousels."
        ],
        metrics: [
          { value: "45 min", label: "Typical lecture length" },
          { value: "~30 sec", label: "AI deck generation time" },
          { value: "100%", label: "Editable .pptx slides" }
        ]
      },
      {
        tag: "02 / HOW IT WORKS",
        title: "3-Step Transcript-to-PPTX Pipeline",
        lead: "Modern converters extract spoken transcripts rather than taking blurry screenshots.",
        bullets: [
          "Step 1 — Paste any public YouTube URL (watch, youtu.be, Shorts, or Live with captions).",
          "Step 2 — Choose slide count (5 slides for a quick summary, 10–20 for full lectures).",
          "Step 3 — AI removes filler words, groups core ideas into slides, and generates visuals.",
          "Step 4 — Export a standard .pptx file editable in PowerPoint, Google Slides, or Keynote."
        ]
      },
      {
        tag: "03 / CHOOSING GOOD SOURCE VIDEOS",
        title: "Which YouTube Videos Convert Best?",
        lead: "Transcript quality directly determines slide accuracy — verify before converting.",
        bullets: [
          "Best fit: Structured lectures, explainers, tutorials, keynotes, and podcast interviews.",
          "Required: Public visibility and available captions (manual or auto-generated).",
          "Supports multilingual transcripts (English, Spanish, French, Vietnamese, Hindi, Arabic, etc.).",
          "Poor fit: Music videos, silent demos, or private/restricted videos without captions."
        ]
      },
      {
        tag: "04 / SLIDE COUNT FORMULA",
        title: "Picking the Right Number of Slides",
        lead: "Avoid cramming an hour-long talk into 3 slides or stretching a 4-minute clip into 20.",
        bullets: [
          "3–8 minute explainer video -> 5 slides (intro, 3 core takeaways, summary).",
          "10–25 minute tutorial or conference talk -> 8–10 slides (section-by-section breakdown).",
          "30–60+ minute university lecture -> 12–20 slides (definitions, frameworks, examples).",
          "Pro tip: Start with 5–8 slides to verify structure, then expand detailed sections."
        ],
        metrics: [
          { value: "5 slides", label: "Under 8 min video" },
          { value: "8-10", label: "10-25 min talk" },
          { value: "12-20", label: "Full 1-hr lecture" }
        ]
      },
      {
        tag: "05 / QUALITY CHECKLIST",
        title: "5-Minute Post-Export Polish in PowerPoint",
        lead: "Treat AI slides as an 85%-complete first draft — polish the final 15% before presenting.",
        bullets: [
          "Verify proper nouns, technical acronyms, dates, and quoted statistics against the video.",
          "Add the original YouTube URL, speaker name, and timestamps for proper attribution.",
          "Drop in 1–2 exact charts or code snippets if the video showed visual diagrams.",
          "Apply your school or company PowerPoint master theme in two clicks."
        ]
      },
      {
        tag: "06 / AUTOMATION & API",
        title: "Batch-Convert YouTube Links via REST API or MCP",
        lead: "Developers and AI agents can trigger YouTube-to-PPT conversions automatically.",
        bullets: [
          "REST endpoint: POST https://flashslides.com/api/v1/presentations with {\"url\": \"...\"}.",
          "MCP server: Connect Claude Code or Cursor to https://flashslides.com/mcp.",
          "Download directly as .pptx, .pdf, or .docx once status reaches 'completed'.",
          "Free daily allowance: 1 free presentation per day (up to 5 slides, no credit card)."
        ]
      }
    ]
  },
  {
    filename: "AI-Agent-MCP-PowerPoint-Automation-Reference",
    title: "AI Agent & MCP PowerPoint Automation Reference",
    subtitle: "Generate Editable .pptx Decks from Claude Code, Cursor & REST API (2026)",
    category: "DEVELOPER / MCP REFERENCE",
    ctaLabel: "Read full API & MCP documentation",
    ctaUrl: "https://flashslides.com/developers",
    theme: { bg: "090D16", surface: "131B2E", accent: "38BDF8", accentSoft: "1E293B", text: "F8FAFC", muted: "94A3B8" },
    slides: [
      {
        tag: "01 / THE DEVELOPER PROBLEM",
        title: "Why Programmatic PowerPoint Generation Is Painful",
        lead: "AI coding agents write great Markdown, but stakeholders still ask for .pptx files.",
        bullets: [
          "Hand-coding OOXML coordinates with pptxgenjs/python-pptx breaks easily on long text.",
          "Generating visuals, uploading assets, and formatting layouts takes hours of glue code.",
          "Converting YouTube talks, PDFs, or web pages requires separate scraping pipelines.",
          "A hosted REST API + Streamable HTTP MCP server offloads the entire deck pipeline."
        ],
        metrics: [
          { value: "1 URL", label: "https://flashslides.com/mcp" },
          { value: "5 tools", label: "End-to-end MCP lifecycle" },
          { value: "60 req/m", label: "Shared API + MCP quota" }
        ]
      },
      {
        tag: "02 / STREAMABLE HTTP MCP",
        title: "Connect Claude Code & Cursor in 30 Seconds",
        lead: "No local Docker container or Python environment required — pure remote Streamable HTTP.",
        bullets: [
          "Claude Code: claude mcp add --transport http flashslides https://flashslides.com/mcp",
          "Pass Authorization: Bearer fs_live_your_key_here as the request header.",
          "Cursor: Add URL + Authorization header to ~/.cursor/mcp.json.",
          "Claude Desktop: Bridge via npx -y mcp-remote with your Bearer token env var."
        ]
      },
      {
        tag: "03 / MCP TOOL SURFACE",
        title: "5 Composable Tools for Autonomous Agents",
        lead: "Agents can check quota, start jobs, poll completion, and return signed download URLs.",
        bullets: [
          "get_account — Inspect remaining credits and daily free generation availability.",
          "create_presentation — Accepts topic or url (web/YouTube), slides_count (1–50), visibility.",
          "get_presentation — Polls status (generating | completed | failed) and returns slide JSON.",
          "export_presentation — Returns a 1-hour signed download URL for pptx, pdf, or docx."
        ]
      },
      {
        tag: "04 / REST API WORKFLOW",
        title: "Async Job Pattern for Backend Pipelines",
        lead: "Clean REST conventions fit seamlessly into cron jobs, webhooks, and SaaS workflows.",
        bullets: [
          "POST /api/v1/presentations -> returns HTTP 202 Accepted with presentation slug.",
          "GET /api/v1/presentations/:slug -> poll every 3–5s until status === 'completed'.",
          "GET /api/v1/presentations/:slug/export/pptx -> streams binary OOXML .pptx file.",
          "Automatic credit refund if upstream extraction or generation fails."
        ]
      },
      {
        tag: "05 / HIGH-VALUE AUTOMATION USE CASES",
        title: "Where Teams Deploy Automated Slide Generation",
        lead: "Connect existing data sources directly to slide deliverables.",
        bullets: [
          "Sales engineering: Auto-draft tailored discovery or QBR decks from CRM notes.",
          "Research & analysts: Convert daily YouTube briefings and whitepapers into decks.",
          "Developer relations: Turn technical RFCs and changelogs into release presentations.",
          "Education platforms: Generate companion study decks from course transcripts."
        ]
      },
      {
        tag: "06 / GUARDRAILS & PRICING",
        title: "Predictable Pay-As-You-Go Credit Model",
        lead: "No forced monthly subscriptions — credits never expire and failures auto-refund.",
        bullets: [
          "Free daily tier: 1 generation/day up to 5 slides — ideal for testing integrations.",
          "Paid packs: 1 credit per slide (e.g., $9.99 for 100 slides; $0.08–$0.10/slide).",
          "Private visibility flag keeps internal company decks out of public archives.",
          "Full reference & JSON manifest: github.com/alik472/flashslides-pptx-reference"
        ]
      }
    ]
  },
  {
    filename: "Product-Launch-Go-To-Market-Deck-Template",
    title: "Product Launch Go-To-Market (GTM) Deck Template",
    subtitle: "8-Slide B2B & SaaS Launch Alignment Blueprint — Editable PowerPoint & PDF",
    category: "PRODUCT LAUNCH GTM",
    ctaLabel: "Create your launch deck in seconds with AI",
    ctaUrl: "https://flashslides.com/",
    theme: { bg: "130F21", surface: "211A38", accent: "A78BFA", accentSoft: "342957", text: "F8FAFC", muted: "C4B5FD" },
    slides: [
      {
        tag: "01 / LAUNCH OVERVIEW",
        title: "What We Are Shipping & Why Now",
        lead: "Align product, engineering, marketing, and support around one crisp launch thesis.",
        bullets: [
          "Release name, target GA date, and launch tier (Tier 1 Major / Tier 2 Feature / Tier 3 Beta).",
          "The single customer pain point eliminated by this release.",
          "Target business outcome: activation lift, new expansion tier, or retention improvement.",
          "Explicit non-goals so scope stays locked during the final two weeks."
        ],
        metrics: [
          { value: "Tier 1", label: "Launch classification" },
          { value: "T-14d", label: "Beta freeze milestone" },
          { value: "+15%", label: "Target activation lift" }
        ]
      },
      {
        tag: "02 / TARGET ICP",
        title: "Ideal Customer Profile & Buying Triggers",
        lead: "Great launches speak directly to one specific buyer — not 'everyone with a laptop.'",
        bullets: [
          "Primary user persona: daily workflow, tools used, and top recurring frustration.",
          "Economic buyer: budget threshold, approval path, and ROI metric they care about.",
          "Trigger moment: exact event that makes them search for a solution today.",
          "Disqualifiers: segments we deliberately do not optimize messaging or pricing for."
        ]
      },
      {
        tag: "03 / POSITIONING & MESSAGING",
        title: "Value Proposition & Proof Pillars",
        lead: "Every landing page, email, and demo script pulls from the same 3 proof pillars.",
        bullets: [
          "One-line headline: [Actionable outcome] for [ICP] without [status-quo friction].",
          "Pillar 1 (Speed): Quantified time saved in first session.",
          "Pillar 2 (Quality): Concrete deliverable preview or benchmark comparison.",
          "Pillar 3 (Trust): Privacy, editability, transparent pricing, or live customer quote."
        ]
      },
      {
        tag: "04 / PACKAGING & PRICING",
        title: "Free Hook vs. Paid Upgrade Trigger",
        lead: "Make the free tier genuinely useful while keeping the upgrade trigger crystal clear.",
        bullets: [
          "Free tier: Fast aha-moment with zero credit card friction.",
          "Paid trigger: Higher output volume, longer formats, private workspaces, or API access.",
          "Entry price point matched to target geography and self-serve credit card comfort.",
          "Billing QA: Test checkout, webhooks, receipts, and refunds end-to-end before launch."
        ]
      },
      {
        tag: "05 / DISTRIBUTION CHANNELS",
        title: "Launch Week & Evergreen Channels",
        lead: "Pair a Day-1 spike with compounding evergreen channels that keep bringing traffic.",
        bullets: [
          "Owned: Product changelog, in-app announcement banner, and segmented email blast.",
          "Search & Docs: Dedicated intent landing pages, GitHub/GitBook reference, and IndexNow.",
          "Visual & Native: 60-second YouTube walkthrough, Scribd/SlideShare sample decks.",
          "Community: Genuine maker posts on Product Hunt, Hacker News, or relevant subreddits."
        ]
      },
      {
        tag: "06 / LAUNCH TIMELINE",
        title: "Execution Cadence (T-14 to T+30)",
        lead: "Prevent launch-day scrambles with clear freeze dates and post-launch follow-ups.",
        bullets: [
          "T-14: Private beta with 10 design partners; fix top 3 friction bugs.",
          "T-7: Freeze copy, screenshots, demo video, pricing page, and analytics goals.",
          "Launch Day (T-0): Ship release, monitor error logs, respond to every user comment.",
          "T+7 to T+30: Publish customer case study, review funnel drop-offs, iterate onboarding."
        ]
      },
      {
        tag: "07 / INSTRUMENTATION & SUCCESS METRICS",
        title: "How We Judge Launch Success at Day 30",
        lead: "Track full-funnel events from first landing click to paid conversion.",
        bullets: [
          "Acquisition: Qualified visitors by channel and non-brand search impressions.",
          "Activation: % of signups completing their first core workflow within 24 hours.",
          "Reliability: Job completion rate (>95%) and zero unhandled 5xx spikes.",
          "Revenue: Trial-to-paid conversion rate and 30-day repeat usage."
        ],
        metrics: [
          { value: ">95%", label: "Job success target" },
          { value: "45%", label: "Day-1 activation goal" },
          { value: "3-5%", label: "Paid conversion target" }
        ]
      }
    ]
  }
];

async function buildPptx(deck) {
  const pptx = new PptxGenJS();
  pptx.layout = "LAYOUT_WIDE"; // 13.333 x 7.5 in
  pptx.author = "FlashSlides (https://flashslides.com)";
  pptx.company = "FlashSlides";
  pptx.subject = deck.subtitle;
  pptx.title = deck.title;

  const { bg, surface, accent, accentSoft, text, muted } = deck.theme;
  const totalSlides = deck.slides.length + 2;

  // --- COVER SLIDE ---
  const cover = pptx.addSlide();
  cover.background = { color: bg };
  // Top accent bar
  cover.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 13.333, h: 0.14, fill: { color: accent }, line: { type: "none" } });
  // Left decorative bar
  cover.addShape(pptx.ShapeType.rect, { x: 0.8, y: 1.55, w: 0.12, h: 3.6, fill: { color: accent }, line: { type: "none" } });
  // Category pill
  cover.addText(deck.category, {
    x: 1.15, y: 1.55, w: 5.5, h: 0.4,
    fontSize: 12, bold: true, color: accent, charSpacing: 2.5, fontFace: "Helvetica Neue"
  });
  // Main Title
  cover.addText(deck.title, {
    x: 1.15, y: 2.05, w: 11.2, h: 1.8,
    fontSize: 40, bold: true, color: text, fontFace: "Helvetica Neue", valign: "top"
  });
  // Subtitle
  cover.addText(deck.subtitle, {
    x: 1.15, y: 3.95, w: 10.6, h: 0.9,
    fontSize: 18, color: muted, fontFace: "Helvetica Neue", valign: "top"
  });
  // Bottom attribution box
  cover.addShape(pptx.ShapeType.roundRect, {
    x: 0.8, y: 5.85, w: 11.73, h: 0.9, rectRadius: 0.08,
    fill: { color: surface }, line: { color: accentSoft, pt: 1 }
  });
  cover.addText(`${deck.ctaLabel}:`, {
    x: 1.1, y: 6.08, w: 4.9, h: 0.45,
    fontSize: 13, bold: true, color: text, fontFace: "Helvetica Neue", valign: "middle"
  });
  cover.addText(deck.ctaUrl, {
    x: 6.0, y: 6.08, w: 6.2, h: 0.45,
    fontSize: 13, bold: true, color: accent, fontFace: "Helvetica Neue", align: "right", valign: "middle",
    hyperlink: { url: deck.ctaUrl }
  });

  // --- CONTENT SLIDES ---
  deck.slides.forEach((s, idx) => {
    const slide = pptx.addSlide();
    slide.background = { color: bg };
    slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 13.333, h: 0.08, fill: { color: accent }, line: { type: "none" } });

    slide.addText(s.tag, {
      x: 0.75, y: 0.42, w: 6, h: 0.32,
      fontSize: 11, bold: true, color: accent, charSpacing: 2, fontFace: "Helvetica Neue"
    });
    slide.addText(`${idx + 2} / ${totalSlides}`, {
      x: 11.2, y: 0.42, w: 1.4, h: 0.32,
      fontSize: 11, color: muted, align: "right", fontFace: "Helvetica Neue"
    });

    slide.addText(s.title, {
      x: 0.75, y: 0.78, w: 11.8, h: 0.72,
      fontSize: 28, bold: true, color: text, fontFace: "Helvetica Neue"
    });
    slide.addText(s.lead, {
      x: 0.75, y: 1.52, w: 11.8, h: 0.48,
      fontSize: 14, italic: true, color: muted, fontFace: "Helvetica Neue"
    });

    const hasMetrics = Array.isArray(s.metrics) && s.metrics.length > 0;
    const bulletBoxH = hasMetrics ? 3.25 : 4.55;

    // Content card
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.75, y: 2.15, w: 11.83, h: bulletBoxH, rectRadius: 0.08,
      fill: { color: surface }, line: { color: accentSoft, pt: 1 }
    });

    const bulletItems = s.bullets.map((b) => ({
      text: b,
      options: { bullet: { code: "25B8", color: accent }, paraSpaceAfter: 12, breakLine: true }
    }));
    slide.addText(bulletItems, {
      x: 1.05, y: 2.38, w: 11.2, h: bulletBoxH - 0.4,
      fontSize: 15.5, color: text, fontFace: "Helvetica Neue", valign: "top", lineSpacingMultiple: 1.25
    });

    if (hasMetrics) {
      const cardW = 3.74;
      const gap = 0.3;
      s.metrics.slice(0, 3).forEach((m, mi) => {
        const cx = 0.75 + mi * (cardW + gap);
        slide.addShape(pptx.ShapeType.roundRect, {
          x: cx, y: 5.62, w: cardW, h: 1.12, rectRadius: 0.08,
          fill: { color: surface }, line: { color: accent, pt: 1.2 }
        });
        slide.addText(m.value, {
          x: cx + 0.18, y: 5.72, w: cardW - 0.36, h: 0.5,
          fontSize: 24, bold: true, color: accent, fontFace: "Helvetica Neue"
        });
        slide.addText(m.label, {
          x: cx + 0.18, y: 6.26, w: cardW - 0.36, h: 0.36,
          fontSize: 11.5, color: muted, fontFace: "Helvetica Neue"
        });
      });
    }

    // Discreet footer link
    slide.addText(`FlashSlides Editable Template · ${deck.ctaUrl}`, {
      x: 0.75, y: 7.05, w: 11.83, h: 0.28,
      fontSize: 9.5, color: muted, align: "right", fontFace: "Helvetica Neue",
      hyperlink: { url: deck.ctaUrl }
    });
  });

  // --- CLOSING CTA SLIDE ---
  const end = pptx.addSlide();
  end.background = { color: bg };
  end.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 13.333, h: 0.14, fill: { color: accent }, line: { type: "none" } });
  end.addText("GENERATE YOUR OWN EDITABLE DECK IN 30 SECONDS", {
    x: 1.0, y: 1.75, w: 11.33, h: 0.4,
    fontSize: 12, bold: true, color: accent, align: "center", charSpacing: 2.5, fontFace: "Helvetica Neue"
  });
  end.addText(deck.ctaLabel, {
    x: 1.0, y: 2.28, w: 11.33, h: 1.1,
    fontSize: 34, bold: true, color: text, align: "center", fontFace: "Helvetica Neue"
  });
  end.addText("Convert any topic, YouTube video, Word (.docx) document, or PDF into an editable PowerPoint (.pptx) presentation with AI visuals — 1 free deck daily, plus REST API & MCP server.", {
    x: 1.6, y: 3.5, w: 10.13, h: 0.9,
    fontSize: 16, color: muted, align: "center", fontFace: "Helvetica Neue"
  });
  end.addShape(pptx.ShapeType.roundRect, {
    x: 3.4, y: 4.75, w: 6.53, h: 0.85, rectRadius: 0.1,
    fill: { color: accent }, line: { type: "none" }
  });
  end.addText(deck.ctaUrl, {
    x: 3.4, y: 4.82, w: 6.53, h: 0.7,
    fontSize: 16, bold: true, color: bg, align: "center", valign: "middle", fontFace: "Helvetica Neue",
    hyperlink: { url: deck.ctaUrl }
  });
  end.addText("Open Reference & Templates: https://github.com/alik472/flashslides-pptx-reference", {
    x: 1.0, y: 6.2, w: 11.33, h: 0.4,
    fontSize: 12, color: muted, align: "center", fontFace: "Helvetica Neue",
    hyperlink: { url: "https://github.com/alik472/flashslides-pptx-reference" }
  });

  const outPath = path.join(DECKS_DIR, `${deck.filename}.pptx`);
  await pptx.writeFile({ fileName: outPath });
  return outPath;
}

function buildPdf(deck) {
  return new Promise((resolve, reject) => {
    const outPath = path.join(PDFS_DIR, `${deck.filename}.pdf`);
    const doc = new PDFDocument({
      size: [960, 540], // 16:9 landscape
      margin: 0,
      info: {
        Title: deck.title,
        Author: "FlashSlides (https://flashslides.com)",
        Subject: deck.subtitle,
        Keywords: "PowerPoint, PPTX, AI Presentation, FlashSlides, Template"
      }
    });
    const stream = fs.createWriteStream(outPath);
    doc.pipe(stream);

    const c = (hex) => `#${hex}`;
    const { bg, surface, accent, accentSoft, text, muted } = deck.theme;
    const totalSlides = deck.slides.length + 2;

    // Cover
    doc.rect(0, 0, 960, 540).fill(c(bg));
    doc.rect(0, 0, 960, 10).fill(c(accent));
    doc.rect(58, 112, 8, 255).fill(c(accent));
    doc.font("Helvetica-Bold").fontSize(11).fillColor(c(accent)).text(deck.category, 84, 112, { characterSpacing: 2 });
    doc.font("Helvetica-Bold").fontSize(34).fillColor(c(text)).text(deck.title, 84, 145, { width: 800 });
    doc.font("Helvetica").fontSize(16).fillColor(c(muted)).text(deck.subtitle, 84, 285, { width: 760 });
    doc.roundedRect(58, 420, 844, 64, 8).fillAndStroke(c(surface), c(accentSoft));
    doc.font("Helvetica-Bold").fontSize(12).fillColor(c(text)).text(`${deck.ctaLabel}:`, 80, 444, { width: 380 });
    doc.font("Helvetica-Bold").fontSize(12).fillColor(c(accent)).text(deck.ctaUrl, 450, 444, { width: 430, align: "right", link: deck.ctaUrl });

    // Content slides
    deck.slides.forEach((s, idx) => {
      doc.addPage({ size: [960, 540], margin: 0 });
      doc.rect(0, 0, 960, 540).fill(c(bg));
      doc.rect(0, 0, 960, 6).fill(c(accent));

      doc.font("Helvetica-Bold").fontSize(10).fillColor(c(accent)).text(s.tag, 54, 30, { characterSpacing: 1.5 });
      doc.font("Helvetica").fontSize(10).fillColor(c(muted)).text(`${idx + 2} / ${totalSlides}`, 800, 30, { width: 106, align: "right" });
      doc.font("Helvetica-Bold").fontSize(24).fillColor(c(text)).text(s.title, 54, 54, { width: 852 });
      doc.font("Helvetica-Oblique").fontSize(13).fillColor(c(muted)).text(s.lead, 54, 102, { width: 852 });

      const hasMetrics = Array.isArray(s.metrics) && s.metrics.length > 0;
      const boxH = hasMetrics ? 236 : 336;
      doc.roundedRect(54, 148, 852, boxH, 8).fillAndStroke(c(surface), c(accentSoft));

      let y = 170;
      s.bullets.forEach((b) => {
        doc.circle(78, y + 7, 3.2).fill(c(accent));
        doc.font("Helvetica").fontSize(13.5).fillColor(c(text)).text(b, 94, y, { width: 785, lineGap: 4 });
        y = doc.y + 14;
      });

      if (hasMetrics) {
        const cardW = 270;
        const gap = 21;
        s.metrics.slice(0, 3).forEach((m, mi) => {
          const cx = 54 + mi * (cardW + gap);
          doc.roundedRect(cx, 404, cardW, 82, 8).fillAndStroke(c(surface), c(accent));
          doc.font("Helvetica-Bold").fontSize(21).fillColor(c(accent)).text(m.value, cx + 16, 418, { width: cardW - 32 });
          doc.font("Helvetica").fontSize(11).fillColor(c(muted)).text(m.label, cx + 16, 452, { width: cardW - 32 });
        });
      }

      doc.font("Helvetica").fontSize(9).fillColor(c(muted)).text(`FlashSlides Editable Template · ${deck.ctaUrl}`, 54, 508, { width: 852, align: "right", link: deck.ctaUrl });
    });

    // Closing slide
    doc.addPage({ size: [960, 540], margin: 0 });
    doc.rect(0, 0, 960, 540).fill(c(bg));
    doc.rect(0, 0, 960, 10).fill(c(accent));
    doc.font("Helvetica-Bold").fontSize(11).fillColor(c(accent)).text("GENERATE YOUR OWN EDITABLE DECK IN 30 SECONDS", 72, 128, { width: 816, align: "center", characterSpacing: 2 });
    doc.font("Helvetica-Bold").fontSize(30).fillColor(c(text)).text(deck.ctaLabel, 72, 166, { width: 816, align: "center" });
    doc.font("Helvetica").fontSize(14).fillColor(c(muted)).text(
      "Convert any topic, YouTube video, Word (.docx) document, or PDF into an editable PowerPoint (.pptx) presentation with AI visuals — 1 free deck daily, plus REST API & MCP server.",
      115, 245, { width: 730, align: "center", lineGap: 4 }
    );
    doc.roundedRect(245, 342, 470, 62, 8).fill(c(accent));
    doc.font("Helvetica-Bold").fontSize(15).fillColor(c(bg)).text(deck.ctaUrl, 245, 364, { width: 470, align: "center", link: deck.ctaUrl });
    doc.font("Helvetica").fontSize(11).fillColor(c(muted)).text(
      "Open Reference & Templates: https://github.com/alik472/flashslides-pptx-reference",
      72, 448, { width: 816, align: "center", link: "https://github.com/alik472/flashslides-pptx-reference" }
    );

    doc.end();
    stream.on("finish", () => resolve(outPath));
    stream.on("error", reject);
  });
}

(async () => {
  for (const deck of DECKS) {
    const pptxPath = await buildPptx(deck);
    const pdfPath = await buildPdf(deck);
    console.log(`Generated: ${path.basename(pptxPath)} (${fs.statSync(pptxPath).size} B) & ${path.basename(pdfPath)} (${fs.statSync(pdfPath).size} B)`);
  }
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
