// ═══════════════════════════════════════════════════════════════
//  SIYADA x Al Nafidha — Partnership Metadata & Reference Data
// ═══════════════════════════════════════════════════════════════

export const SUCCESS_STORIES = [
  { customer: "Ma'aden", country: "Saudi Arabia", industry: "Mining", solution: "Microsoft 365 Copilot for productivity", impact: "Saved up to 2,200 hours monthly across the organization." },
  { customer: "Petrobras", country: "Brazil", industry: "Energy", solution: "Azure OpenAI for 'Chat Petrobras'", impact: "Streamlined workflows and summarized reports for 110,000 employees." },
  { customer: "Barclays", country: "UK", industry: "Banking", solution: "Copilot Studio agent for 100,000 employees", impact: "Single agent for HR, compliance, and portal access across the entire bank." },
  { customer: "BOQ Group", country: "Australia", industry: "Banking", solution: "Microsoft 365 Copilot", impact: "Business risk reviews from 3 weeks to 1 day. 70% of employees save 30-60 min/day." },
  { customer: "Commercial Bank of Dubai", country: "UAE", industry: "Banking", solution: "Microsoft 365 Copilot", impact: "Saved 39,000 hours annually." },
  { customer: "EchoStar", country: "USA", industry: "Telecom", solution: "Azure AI Foundry \u2014 12 production apps", impact: "Projected to save 35,000 work hours. 25%+ productivity boost." },
  { customer: "BKW", country: "Switzerland", industry: "Energy", solution: "Azure AI Foundry + Azure OpenAI ('Edison')", impact: "50% faster media inquiry processing. 40+ use cases documented in 2 months." },
  { customer: "Access Holdings", country: "Nigeria", industry: "Banking", solution: "Microsoft 365 Copilot", impact: "Code writing: 8 hours to 2 hours. Chatbot launch: 3 months to 10 days." },
  { customer: "Bank CenterCredit", country: "Kazakhstan", industry: "Banking", solution: "Microsoft Fabric + Power BI", impact: "40% fewer report errors. 800 hours/month saved. Decision-making 50% faster." },
  { customer: "Physics Wallah", country: "India", industry: "Education", solution: "RAG + Azure OpenAI ('Gyan Guru')", impact: "Hyper-personalized AI study companion for millions of students." },
  { customer: "Brisbane Catholic Education", country: "Australia", industry: "Education", solution: "Copilot Studio", impact: "Educators saved an average of 9.3 hours per week." },
  { customer: "BlackRock", country: "USA", industry: "Finance", solution: "24,000 Microsoft 365 Copilot licenses", impact: "Full organizational deployment for the world's largest asset manager." },
  { customer: "Microsoft", country: "USA", industry: "Technology", solution: "Microsoft 365 Copilot", impact: "Deployed to 300,000+ employees and vendors internally." }
];

export const TIERS = [
  { id: "whitelabel", name: "White-Label", icon: "\u{1F3EA}", color: "#3b82f6", tagline: "Your brand. Our engine.", desc: "Al Nafidha takes SIYADA products to market under their own brand. Custom domain, Arabic branding. Deploys on Azure tenants they already manage. SIYADA provides platform, hosting, updates, L2/L3 support.", model: "Wholesale per-seat or per-transaction licensing. Al Nafidha sets retail price. Annual platform fee for hosting and updates.", value: "Sell a proven AI product on day one. Recurring SaaS margins on top of existing license relationships." },
  { id: "cosell", name: "Co-Sell", icon: "\u{1F91D}", color: "#10b981", tagline: "Together on the deal.", desc: "Joint go-to-market on enterprise and government deals. Al Nafidha brings the relationship and Microsoft credibility. SIYADA brings the AI demo, architecture, and delivery. Both logos on the proposal.", model: "Revenue share per deal (60/40 or 70/30 depending on delivery weight). Defined at deal registration.", value: "Transforms from license reseller to AI transformation partner. 5\u201310x deal sizes vs license-only." },
  { id: "coconceive", name: "Co-Conceive", icon: "\u{1F4A1}", color: "#f59e0b", tagline: "You know the pain. We build the cure.", desc: "Joint product ideation. Al Nafidha brings market intelligence from their customer conversations. SIYADA brings AI feasibility and rapid prototyping. Together they validate new product concepts before committing to build.", model: "Shared conception costs. Ownership and revenue defined per-product before build phase.", value: "Products built from real market demand with a guaranteed distribution channel." },
  { id: "cobuild", name: "Co-Build & Co-Own", icon: "\u{1F3D7}\uFE0F", color: "#a855f7", tagline: "Shared investment. Shared upside.", desc: "Full joint venture. Both invest \u2014 SIYADA in engineering + AI, Al Nafidha in market access + domain expertise. Shared IP via Product Partnership Agreement. Revenue split matches investment.", model: "Co-ownership (typically 50/50). Shared development costs. Joint product governance board.", value: "Equity-level upside on AI products. Builds Al Nafidha\u2019s own product portfolio." }
];

export const GOVERNANCE = [
  { title: "Preferred Partner", icon: "\u2B50", color: "#f59e0b", items: ["SIYADA is Al Nafidha\u2019s preferred AI technology partner", "First right of refusal on all AI / Agentic AI / Blockchain opportunities", "30-day exclusivity window to assess any new opportunity", "Non-exclusive: Al Nafidha retains right to work with others if SIYADA declines"] },
  { title: "Deal Registration", icon: "\u{1F4DD}", color: "#3b82f6", items: ["Al Nafidha registers opportunities via shared tracker", "SIYADA provides technical assessment within 5 business days", "Joint Go/No-Go within 10 business days", "Registered deals protected for 90 days"] },
  { title: "IP & Ownership", icon: "\u{1F6E1}\uFE0F", color: "#a855f7", items: ["White-label: SIYADA retains IP, Al Nafidha gets perpetual resale license", "Co-Sell: existing IP stays with originator", "Co-Build: joint IP per Product Partnership Agreement", "Pre-existing IP always retained by original owner"] },
  { title: "Financial Terms", icon: "\u{1F4B0}", color: "#ec4899", items: ["White-label: wholesale per-seat/per-transaction", "Co-Sell: revenue share (60/40 to 70/30) per-deal", "Co-Build: cost + revenue split matches ownership", "Net 30 project work, monthly SaaS licensing"] },
  { title: "Quality & Support", icon: "\u2705", color: "#10b981", items: ["SLA-backed uptime: 99.5%+ for white-label products", "SIYADA L2/L3 behind Al Nafidha\u2019s L1 customer layer", "Quarterly business reviews: pipeline + performance", "Joint escalation matrix for critical issues"] },
  { title: "Agreement Terms", icon: "\u{1F4C5}", color: "#0891b2", items: ["2-year initial term + automatic annual renewal", "90-day written notice for termination", "Annual review: pricing, catalog, performance targets", "Saudi Arabian law \u00B7 Arbitration in Riyadh"] }
];

export const NEXT_STEPS = [
  { step: "1", title: "Strategic Alignment Workshop", desc: "Half-day: review the 133-product catalog together, map Al Nafidha\u2019s top 10 accounts to matching AI opportunities, identify first 3 products to take to market.", when: "This month", color: "#3b82f6" },
  { step: "2", title: "Framework Agreement", desc: "Formalize preferred partner status, tiers, IP, deal registration, financials. SIYADA prepares the template. Review, negotiate, sign.", when: "Within 2 weeks", color: "#10b981" },
  { step: "3", title: "First Product White-Label", desc: "Pick the highest-demand, lowest-complexity product. White-label under Al Nafidha brand. Sales kit ready.", when: "Within 4 weeks", color: "#a855f7" },
  { step: "4", title: "Pipeline Activation", desc: "Register first 5 deals. Co-sell the first enterprise opportunity. Run first co-conception workshop for a new product idea from Al Nafidha\u2019s client feedback.", when: "Month 2", color: "#f59e0b" },
  { step: "5", title: "Scale", desc: "Launch 2nd and 3rd products. First blockchain pilot. First co-build based on market feedback. Quarterly review to evolve tiers and expand catalog.", when: "Quarter 2", color: "#ec4899" }
];

export const DEAL_FLOW = [
  { label: "Al Nafidha Identifies", icon: "\u{1F50D}", color: "#3b82f6", sub: "Pain or RFP" },
  { label: "Joint Qualify", icon: "\u{1F3AF}", color: "#10b981", sub: "Match to catalog" },
  { label: "SIYADA Demos", icon: "\u{1F4BB}", color: "#a855f7", sub: "Architecture + POC" },
  { label: "Al Nafidha Proposes", icon: "\u{1F4C4}", color: "#f59e0b", sub: "Commercial wrap" },
  { label: "SIYADA Delivers", icon: "\u{1F680}", color: "#ec4899", sub: "Build + deploy" }
];

export const PARTNERSHIP_SNAPSHOT = [
  { label: "Structure", value: "Preferred AI + Blockchain Partner" },
  { label: "Duration", value: "2 years + auto-renew" },
  { label: "Exclusivity", value: "First right of refusal (30 days)" },
  { label: "Products", value: "133+ across 16 categories" },
  { label: "Tiers", value: "Resale \u2192 Co-Sell \u2192 Co-Conceive \u2192 Co-Own" },
  { label: "Sales", value: "Al Nafidha sells, SIYADA builds" },
  { label: "Markets", value: "Government \u00B7 Enterprise \u00B7 SME" },
  { label: "Foundation", value: "Azure + Open Source + Blockchain" },
  { label: "Law", value: "Saudi law \u00B7 Riyadh arbitration" }
];
