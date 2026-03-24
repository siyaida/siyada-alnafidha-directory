// ═══════════════════════════════════════════════════════════════
//  SIYADA x Al Nafidha — Featured Products (18 flagship products)
//  Migrated from the original ecosystem webapp
// ═══════════════════════════════════════════════════════════════

export const FEATURED_PRODUCTS = [
  // ─── Original category: agents ───────────────────────────────

  { id: "f-invoice", category: "docintel", name: "Invoice Processing Agent", icon: "🧾", color: "#f59e0b", complexity: "Low",
    n8nVersion: "OCR → extract fields → update Google Sheet → send Slack notification",
    realVersion: "Reads Arabic/English invoices, 3-way matches against PO + delivery receipt, flags discrepancies with explanations, auto-routes approval by amount threshold, posts to ERP with correct GL codes. Real UI. Real audit trail. Handles the 80% that\u2019s routine, escalates the 20% that isn\u2019t.",
    painPoint: "\"We have 3 people whose entire job is matching invoices to POs in Excel.\"",
    buyerPersona: "Any company processing 500+ invoices/month",
    effort: "4–6 weeks", markets: ["Enterprise", "SME"], isFeatured: true },

  { id: "f-email-triage", category: "automation", name: "Email Triage & Response Agent", icon: "📧", color: "#3b82f6", complexity: "Low",
    n8nVersion: "Filter by keyword → label → forward to folder → auto-reply template",
    realVersion: "AI reads every email, understands intent (not just keywords), drafts contextual responses in Arabic/English, routes to the right person, follows up if no reply after 3 days. CEO gets 200 emails/day, actually needs to act on 15. This finds the 15.",
    painPoint: "\"I spend 2 hours every morning just sorting email before I can start real work.\"",
    buyerPersona: "Any executive or team handling 100+ emails/day",
    effort: "3–4 weeks", markets: ["Enterprise", "SME"], isFeatured: true },

  { id: "f-meeting-action", category: "automation", name: "Meeting → Action Agent", icon: "🎙️", color: "#10b981", complexity: "Low–Medium",
    n8nVersion: "Record → transcribe → dump text into Google Doc → send link",
    realVersion: "Extracts decisions (not transcriptions), identifies who committed to what by when, pushes tasks to Planner/Asana/Trello with deadlines, sends reminders before due dates, generates weekly completion rates per team. Managers see who delivers and who doesn\u2019t.",
    painPoint: "\"We have 40 meetings a week. Decisions evaporate. Nobody follows up.\"",
    buyerPersona: "Any organization with 50+ meetings/week",
    effort: "4–6 weeks", markets: ["Enterprise", "Government"], isFeatured: true },

  { id: "f-doc-gen", category: "content", name: "Document Generation Agent", icon: "📄", color: "#ef4444", complexity: "Low",
    n8nVersion: "Trigger → fill Word/PDF template with merge fields → email attachment",
    realVersion: "Generates contracts, proposals, reports, official letters from data + context. Knows Saudi formats. Knows Arabic legal phrasing. Knows your templates and tone. One prompt → full document ready for review. Handles multi-party contracts with different clause libraries per counterparty type.",
    painPoint: "\"Our legal team spends 60% of their time drafting documents that are 90% identical.\"",
    buyerPersona: "Legal departments, government offices, any team producing 50+ documents/month",
    effort: "3–4 weeks", markets: ["Enterprise", "Government", "SME"], isFeatured: true },

  { id: "f-customer-ai", category: "chatbots", name: "Customer Support Agent", icon: "💬", color: "#ec4899", complexity: "Medium",
    n8nVersion: "New ticket → keyword match → auto-reply canned response → assign to human",
    realVersion: "Saudi dialect Arabic (not just MSA), multi-channel (WhatsApp, email, web, voice). Actually resolves queries by looking up order status, account info, FAQs, past tickets. Escalates with full context and suggested resolution when it can\u2019t. Learns from every interaction. Gets smarter every week.",
    painPoint: "\"We have 80 agents handling 5,000 calls/day. 70% are the same 10 questions.\"",
    buyerPersona: "Telecom, banking, utilities, e-commerce — anyone with a call center",
    effort: "6–8 weeks", markets: ["Enterprise"], isFeatured: true },

  { id: "f-lead-agent", category: "agents", name: "Lead Enrichment & Outreach Agent", icon: "🎯", color: "#8b5cf6", complexity: "Low",
    n8nVersion: "New lead in CRM → scrape website → update fields → add to email sequence",
    realVersion: "Researches the company (CR number, sector, headcount, recent news, social media activity), scores fit against your ICP, drafts personalized Arabic/English outreach (not templates), updates CRM, sends follow-ups with different angles if no reply, alerts sales when lead engages.",
    painPoint: "\"Our sales team spends half their day researching leads instead of talking to them.\"",
    buyerPersona: "Any B2B company with a sales team",
    effort: "3–4 weeks", markets: ["Enterprise", "SME"], isFeatured: true },

  // ─── Original category: intel ────────────────────────────────

  { id: "f-knowledge", category: "rag", name: "Enterprise Knowledge Brain", icon: "📚", color: "#a855f7", complexity: "Medium",
    n8nVersion: "N/A — n8n can\u2019t do this. People just ask Ahmed who\u2019s been here 15 years.",
    realVersion: "AI reads everything — documents, emails, meeting notes, policies, spreadsheets. Lets anyone ask in Arabic: \u201cWhat was our payment term with supplier X?\u201d \u201cWhat\u2019s our travel policy during Hajj?\u201d \u201cWho approved the IT budget last year?\u201d Replaces the \u2018ask Ahmed\u2019 problem. Works across file shares, SharePoint, email archives.",
    painPoint: "\"We have 50,000 files. Nobody knows where anything is. When Ahmed retires, we\u2019re done.\"",
    buyerPersona: "Every enterprise with 200+ employees",
    effort: "6–8 weeks", markets: ["Enterprise", "Government"], isFeatured: true },

  { id: "f-contracts", category: "docintel", name: "Contract Intelligence", icon: "🔍", color: "#0891b2", complexity: "Medium",
    n8nVersion: "Calendar reminder when contract expires. That\u2019s it.",
    realVersion: "Reads all active contracts, extracts key terms (payment, liability, termination, exclusivity), flags risk clauses (unlimited liability, auto-renewal traps, penalty triggers), compares against your standard templates, tracks expirations, sends alerts with context: \u201cThis auto-renews in 14 days with a 30-day penalty window — the liability cap is missing.\u201d",
    painPoint: "\"We have 2,000 active contracts. We missed 3 auto-renewals last quarter — cost us SAR 2M.\"",
    buyerPersona: "Any enterprise with 500+ active contracts",
    effort: "6–8 weeks", markets: ["Enterprise", "Government"], isFeatured: true },

  { id: "f-arabic-ocr", category: "docintel", name: "Arabic Document Processing Engine", icon: "📃", color: "#6366f1", complexity: "Low",
    n8nVersion: "Upload → basic OCR → dump text. No understanding.",
    realVersion: "OCR + classify + extract from any Arabic business document. Government letters, commercial registrations, financial statements, legal filings. Understands Saudi document formats and layouts. This is a PLATFORM — powers the invoice agent, correspondence system, records digitization. One investment, reused across 5+ products.",
    painPoint: "\"We receive 200 documents a week in Arabic. Someone manually types the data into our system.\"",
    buyerPersona: "Any organization processing Arabic documents at volume",
    effort: "4–6 weeks", markets: ["Enterprise", "Government", "SME"], isFeatured: true },

  { id: "f-reporting", category: "analytics", name: "Smart Reporting Agent", icon: "📊", color: "#84cc16", complexity: "Low",
    n8nVersion: "Pull data from API → format in Google Sheet → email as PDF on schedule",
    realVersion: "Connects to ERP, CRM, databases, spreadsheets. Generates formatted Arabic/English management reports on schedule or on-demand. \u201cSend me the weekly sales report\u201d → done. \u201cCompare this quarter vs last quarter with commentary\u201d → done. Evolves from static reports to interactive briefings with drill-down.",
    painPoint: "\"I spend 2 days every month compiling a board report from 6 different systems.\"",
    buyerPersona: "Every manager in every company",
    effort: "3–4 weeks", markets: ["Enterprise", "Government", "SME"], isFeatured: true },

  // ─── Original category: gov ──────────────────────────────────

  { id: "f-murasal", category: "automation", name: "Mur\u0101sal\u0101t (\u0645\u0631\u0627\u0633\u0644\u0627\u062a)", icon: "📨", color: "#6366f1", complexity: "Medium",
    n8nVersion: "N/A — government correspondence is still paper and legacy systems from 2005.",
    realVersion: "Digitizes the entire correspondence lifecycle: receive, AI-classify (topic, urgency, department), route to the right person, draft AI-suggested responses in formal Arabic, track response deadlines, archive with full audit trail. Nafath authentication for inter-ministry comms. Replaces systems that haven\u2019t been updated in 20 years.",
    painPoint: "\"We receive 300 letters a week. Nobody knows which ones are urgent. Responses take 3 weeks.\"",
    buyerPersona: "Every ministry, authority, municipality in Saudi Arabia",
    effort: "8–10 weeks", markets: ["Government"], isFeatured: true },

  { id: "f-procurement", category: "agents", name: "Procurement Intelligence", icon: "📋", color: "#ef4444", complexity: "Medium",
    n8nVersion: "Spreadsheet tracker with manual data entry and email reminders.",
    realVersion: "Phase 1: AI reads RFP/RFQ documents, auto-extracts requirements, matches against company capabilities, generates draft responses. Phase 2: vendor scoring, compliance tracking (Etimad integration), spend analytics. Phase 3: predictive procurement — AI anticipates needs based on historical patterns and budget cycles.",
    painPoint: "\"We respond to 20 RFPs a month. Each takes a team of 4 people a full week. We win 15%.\"",
    buyerPersona: "Government procurement offices, enterprise purchasing departments",
    effort: "8–12 weeks (phased)", markets: ["Government", "Enterprise"], isFeatured: true },

  { id: "f-citizen", category: "chatbots", name: "Citizen Request Agent", icon: "🗣️", color: "#10b981", complexity: "Low–Medium",
    n8nVersion: "Google Form → add to spreadsheet → email to department inbox.",
    realVersion: "Citizens submit via WhatsApp, web portal, or app. AI triages (complaint vs request vs inquiry vs escalation), classifies by department and urgency, auto-responds to common queries with real answers, routes complex cases to the correct department with context, tracks SLA per request type, generates performance dashboards for municipality leadership.",
    painPoint: "\"We get 2,000 citizen requests a week. Most sit in an inbox for 10 days before anyone looks at them.\"",
    buyerPersona: "Municipalities, government service centers, authorities",
    effort: "6–8 weeks", markets: ["Government"], isFeatured: true },

  { id: "f-records", category: "docintel", name: "Records Digitization Service", icon: "🗄️", color: "#f59e0b", complexity: "Low",
    n8nVersion: "N/A — you can\u2019t n8n a warehouse full of paper.",
    realVersion: "Bulk scan → Arabic OCR → auto-classify (letter, decree, contract, memo) → extract metadata (date, sender, subject, reference number) → searchable digital archive. Uses the Arabic Document Processing Engine as its foundation. Not agentic — just a high-volume service play. But every government entity has warehouses of paper archives.",
    painPoint: "\"We have 30 years of paper records in a warehouse. When we need something, it takes 2 weeks to find it.\"",
    buyerPersona: "Every government entity sitting on physical archives",
    effort: "4 weeks setup + ongoing volume", markets: ["Government"], isFeatured: true },

  // ─── Original category: blockchain ───────────────────────────

  { id: "f-doc-chain", category: "blockchain", name: "Document Authenticity Chain", icon: "🔒", color: "#0891b2", complexity: "Low",
    n8nVersion: "N/A — blockchain isn\u2019t a workflow, it\u2019s an infrastructure layer.",
    realVersion: "Hash any official document onto blockchain. QR code printed on the document. Anyone, anywhere scans the QR → instantly verifies the document is authentic and untampered. Government certificates, corporate board resolutions, academic degrees, employment letters, commercial registrations. Simple: hash + store + verify page. Pairs with every document product in this catalog and with Nafath for signer identity.",
    painPoint: "\"A bank asked us to verify a commercial registration. It took 5 days and 3 phone calls. Then they asked for another one.\"",
    buyerPersona: "Any organization issuing official documents: government, universities, corporates",
    effort: "3–4 weeks", markets: ["Government", "Enterprise"], isFeatured: true },

  { id: "f-tokenization", category: "blockchain", name: "Asset Tokenization Platform", icon: "🏦", color: "#3b82f6", complexity: "Medium",
    n8nVersion: "N/A — you can\u2019t tokenize assets with a workflow tool.",
    realVersion: "Fractional ownership of real-world assets on blockchain. Three killer use cases for Saudi: (1) Real estate tokenization — divide a SAR 50M commercial property into 10,000 tokens, let investors buy fractions from SAR 5,000. (2) Private equity tokenization — unlock liquidity for SME shares that are currently illiquid. (3) Commodity-backed tokens — gold, oil, dates inventory represented as tradeable digital assets. All compliant with CMA sandbox regulations.",
    painPoint: "\"I own 15% of a SAR 200M building. I can\u2019t sell my share without selling the whole building. My capital is locked for years.\"",
    buyerPersona: "Real estate developers, family offices, investment funds, commodity traders, SMEs seeking liquidity",
    effort: "10–12 weeks", markets: ["Enterprise", "Government"], isFeatured: true },

  { id: "f-supply-chain", category: "blockchain", name: "Supply Chain Provenance", icon: "📦", color: "#f97316", complexity: "Medium",
    n8nVersion: "N/A",
    realVersion: "Track origin and journey of goods on blockchain. Three killer verticals: (1) Halal certification chain — farm to shelf, every step verified. (2) Pharmaceutical tracking — anti-counterfeit, batch traceability, recall management. (3) Import origin verification for ZATCA customs. Simple flow: tag at source → scan at each checkpoint → log on chain → consumer/regulator verifies.",
    painPoint: "\"We had a Halal certification fraud scandal. We couldn\u2019t trace where the product actually came from.\"",
    buyerPersona: "SFDA (food/pharma), ZATCA (customs), importers, retailers, logistics companies",
    effort: "8–10 weeks", markets: ["Enterprise", "Government"], isFeatured: true },

  { id: "f-smart-procurement", category: "blockchain", name: "Smart Procurement Contracts", icon: "⚖️", color: "#a855f7", complexity: "Medium",
    n8nVersion: "N/A",
    realVersion: "Government procurement on blockchain: tamper-proof bid submission (no one can change their bid after deadline), automated escrow (funds locked at award), milestone-based payment release via smart contracts (contractor proves delivery → payment auto-releases). Full transparency audit trail. Anti-corruption alignment with Vision 2030 goals.",
    painPoint: "\"Procurement disputes cost us SAR 50M last year. Both sides claimed different terms were agreed.\"",
    buyerPersona: "Government procurement, large enterprise purchasing",
    effort: "10–12 weeks", markets: ["Government", "Enterprise"], isFeatured: true },

  // ─── Original category: cloud ────────────────────────────────

  { id: "f-cloud-cost", category: "cloud", name: "Cloud Cost Intelligence", icon: "💰", color: "#10b981", complexity: "Low",
    n8nVersion: "Azure cost alert → email when budget threshold hit. Reactive, not intelligent.",
    realVersion: "AI continuously monitors Azure consumption, identifies idle resources, detects spending anomalies (\u201cStorage costs jumped 340% on Tuesday\u201d), recommends right-sizing, projects future costs based on usage trends. Generates weekly executive report: \u201cYou\u2019re spending SAR 45K/month. You can save SAR 14K by shutting 3 idle VMs, moving 2 databases to reserved capacity, and switching batch jobs to spot instances.\u201d Door opener product.",
    painPoint: "\"Our Azure bill is SAR 200K/month and nobody can tell me if we\u2019re getting value.\"",
    buyerPersona: "Every Azure customer Al Nafidha manages",
    effort: "4–6 weeks", markets: ["Enterprise", "Government", "SME"], isFeatured: true }
];
