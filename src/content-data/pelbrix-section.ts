import { pelbrixMegaMenus, toSlug } from "@/content-data/pelbrix";

export const CADENCE_STEPS = [
  { step: "Day 0", title: "The call", detail: "Honest fit check and rough cost range on the call." },
  { step: "Day 3", title: "The scope", detail: "Two-page SOW: in, out, and price before you pay." },
  { step: "Day 10", title: "People in", detail: "Named engineers in your standup, repo, and first commit." },
  { step: "Week 6", title: "First increment live", detail: "Measured working software in your environment." },
  { step: "Fortnightly", title: "The review", detail: "Shipped, slipped, cost vs. plan — continue or hand over." },
] as const;

export const AGENT_GATES = [
  { code: "01", name: "Plan", rule: "Scope & acceptance checks signed" },
  { code: "02", name: "Stories", rule: "Bounded tickets with test criteria" },
  { code: "03", name: "Build", rule: "Implemented in branch with telemetry" },
  { code: "04", name: "Review", rule: "Automated checks + senior sign-off" },
  { code: "05", name: "Document", rule: "README, ADR, and runbook updated" },
  { code: "06", name: "Escalate", rule: "One clear question to a human; never auto-merges" },
] as const;

export const WORK_NOTES = [
  {
    id: "01",
    domain: "Payments",
    title: "Embedded payments and stored-value wallet platform",
    metric: "150+ merchants · 100K+ txns",
    problem: "Onboarding could not depend on a manual review queue.",
    outcome: "Self-serve KYC, wallets, subscriptions, and fraud checks launched in 4 months.",
    stack: ["KYC Automation", "PCI-DSS", "Wallets", "Webhooks"],
  },
  {
    id: "02",
    domain: "Retail",
    title: "Loyalty and retention engine for enterprise retailers",
    metric: "5x repeat transactions",
    problem: "Repeat-purchase incentives were losing margin to reward fraud.",
    outcome: "Tiered rules, anomaly guardrails, and multi-region rollout.",
    stack: ["Loyalty Rules", "Fraud Guard", "Event Bus"],
  },
  {
    id: "03",
    domain: "Healthcare",
    title: "Preclinical research portal for global labs",
    metric: "60% less analysis time",
    problem: "Fragmented lab formats blocked cross-site comparison.",
    outcome: "Harmonized ETL, evaluation-backed ML models, and live views.",
    stack: ["ETL", "Python", "Evaluation Gates", "Dashboards"],
  },
  {
    id: "04",
    domain: "AI & Delivery",
    title: "Agentic software-delivery pipeline",
    metric: "10 engineers on path",
    problem: "Faster shipping without losing reviews, tests, or docs.",
    outcome: "Guarded PR generation, test harnesses, and human merge gates.",
    stack: ["MCP", "CI Gates", "Runbooks", "Telemetry"],
  },
  {
    id: "05",
    domain: "IoT",
    title: "Real-time operational intelligence for 200+ buildings",
    metric: "200+ buildings live",
    problem: "Operators needed live telemetry instead of monthly PDFs.",
    outcome: "Streaming ingestion, alert thresholds, and fleet visibility.",
    stack: ["MQTT", "Time-Series", "Alerting"],
  },
] as const;

export const PRODUCTION_STACK_GROUPS = [
  {
    label: "App & APIs",
    items: ["Next.js", "React", "TypeScript", "Node.js", "FastAPI", ".NET", "PostgreSQL", "Redis"],
  },
  {
    label: "Data & AI",
    items: ["ETL Pipelines", "pgvector", "Eval Harnesses", "Citations", "Cost Budgets", "Observability"],
  },
  {
    label: "Delivery & Infra",
    items: ["Docker", "Kubernetes", "Terraform", "CI/CD", "Playwright", "k6", "On-Call Runbooks"],
  },
] as const;

export const WHY_PELBRIX = [
  { code: "01", title: "Scope before money", body: "Written SOW in 3 days before commitment." },
  { code: "02", title: "Senior-led", body: "Senior engineers own architecture and code review." },
  { code: "03", title: "Guarded agentic SDLC", body: "Automation drafts; humans approve every merge." },
  { code: "04", title: "Easy to leave", body: "Clean handover, runbooks, and 30-day exit clarity." },
  { code: "05", title: "Measured", body: "Baselines and post-release checks before any claim." },
] as const;

export const FIELD_NOTES = [
  {
    tag: "Delivery",
    date: "Sep 2026",
    title: "Agents change throughput only when review gates stay strict.",
    summary: "Keep diffs small, lock test harnesses in CI, and never outsource accountability.",
  },
  {
    tag: "Scope",
    date: "Jul 2026",
    title: "The two-page SOW is the most honest sales pitch.",
    summary: "Naming what is out of scope early prevents month-two rewrites.",
  },
] as const;

export const SERVICE_INDEX = pelbrixMegaMenus.services.items.map((item) => ({
  ...item,
  slug: toSlug(item.title),
}));