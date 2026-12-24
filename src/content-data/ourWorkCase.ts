export type WorkCategory =
  | "ALL"
  | "PAYMENTS"
  | "RETAIL & E-COMMERCE"
  | "HEALTHCARE & DATA"
  | "AI & DELIVERY"
  | "IOT & PLATFORMS";

export interface WorkCaseStudy {
  code: string;
  title: string;
  category: Exclude<WorkCategory, "ALL">;
  domainTag: string;
  metric: string;
  engagement: string;
  summary: string;
  stack: string[];
  measured: {
    headlineValue: string;
    caption: string;
    beforeLabel: string;
    afterLabel: string;
    beforeHeight: number;
    afterHeight: number;
  };
}

export const workCategories: Exclude<WorkCategory, "ALL">[] = [
  "PAYMENTS",
  "RETAIL & E-COMMERCE",
  "HEALTHCARE & DATA",
  "AI & DELIVERY",
  "IOT & PLATFORMS",
];

export const workCaseStudies: WorkCaseStudy[] = [
  {
    code: "01",
    title: "Embedded payments and stored-value wallet platform",
    category: "PAYMENTS",
    domainTag: "FINTECH · PAYMENTS",
    metric: "150+ merchants and 100K+ transactions",
    engagement: "BUILT · PRODUCT-LED",
    summary:
      "Idempotent ledger transfers, merchant settlement jobs, and webhook reconciliation with zero double-spends during peak checkout bursts.",
    stack: ["TypeScript", "PostgreSQL", "Idempotency Keys", "Webhooks"],
    measured: {
      headlineValue: "150+",
      caption: "merchants and 100K+ transactions, four months after launch",
      beforeLabel: "LAUNCH",
      afterLabel: "MONTH 4",
      beforeHeight: 8,
      afterHeight: 92,
    },
  },
  {
    code: "02",
    title: "Loyalty and retention engine for enterprise retailers",
    category: "RETAIL & E-COMMERCE",
    domainTag: "RETAIL · LOYALTY",
    metric: "5× repeat transactions across enterprise loyalty programmes",
    engagement: "BUILT",
    summary:
      "Real-time points accrual, tier rules, and POS coupon validation built to stay fast across multi-region store launches.",
    stack: ["Next.js", "Redis", "Event Queue", "PostgreSQL"],
    measured: {
      headlineValue: "5×",
      caption: "repeat transactions across enterprise loyalty cohorts after rollout",
      beforeLabel: "BASELINE",
      afterLabel: "POST-ROLLOUT",
      beforeHeight: 18,
      afterHeight: 90,
    },
  },
  {
    code: "03",
    title: "Multi-storefront checkout and inventory sync",
    category: "RETAIL & E-COMMERCE",
    domainTag: "COMMERCE · SYNC",
    metric: "99.98% stock accuracy during flash drops",
    engagement: "BUILT · FIXED SCOPE",
    summary:
      "Replaced polling scripts with atomic reservations and dead-letter retries so oversells stopped before fulfillment.",
    stack: ["Node.js", "Kafka", "Docker", "Observability"],
    measured: {
      headlineValue: "99.98%",
      caption: "inventory accuracy sustained during peak flash drops",
      beforeLabel: "LEGACY",
      afterLabel: "LIVE SYNC",
      beforeHeight: 42,
      afterHeight: 96,
    },
  },
  {
    code: "04",
    title: "Catalog search and merchandising rules service",
    category: "RETAIL & E-COMMERCE",
    domainTag: "RETAIL · SEARCH",
    metric: "-42% p95 query latency across 2M SKUs",
    engagement: "EMBEDDED",
    summary:
      "Faceted indexing pipelines, synonym evaluation sets, and instant rollback controls for merchandising teams.",
    stack: ["Search Index", "TypeScript", "CI Evals", "Telemetry"],
    measured: {
      headlineValue: "-42%",
      caption: "p95 search latency across 2M indexed SKUs in production",
      beforeLabel: "BEFORE",
      afterLabel: "AFTER",
      beforeHeight: 88,
      afterHeight: 48,
    },
  },
  {
    code: "05",
    title: "Subscription billing and dunning recovery flow",
    category: "RETAIL & E-COMMERCE",
    domainTag: "BILLING · RETENTION",
    metric: "+18% recovered failed renewals",
    engagement: "BUILT",
    summary:
      "Smart retry schedules, proration previews, and audit-ready invoice exports without manual finance scripts.",
    stack: ["Stripe Webhooks", "Workers", "PostgreSQL", "Audit Log"],
    measured: {
      headlineValue: "+18%",
      caption: "recovered failed renewals within one billing cycle",
      beforeLabel: "PRIOR",
      afterLabel: "CURRENT",
      beforeHeight: 28,
      afterHeight: 78,
    },
  },
  {
    code: "06",
    title: "Clinical telemetry warehouse and cohort lineage",
    category: "HEALTHCARE & DATA",
    domainTag: "HEALTH · ANALYTICS",
    metric: "14× faster daily cohort refreshes",
    engagement: "DATA & AI",
    summary:
      "Versioned transformations, schema freshness gates, and de-identified marts that analysts and compliance both trust.",
    stack: ["dbt", "Warehouse SQL", "Freshness CI", "Python"],
    measured: {
      headlineValue: "14×",
      caption: "faster daily cohort refreshes with automated lineage gates",
      beforeLabel: "BATCH v1",
      afterLabel: "WAREHOUSE",
      beforeHeight: 14,
      afterHeight: 94,
    },
  },
  {
    code: "07",
    title: "Dispatch routing and SLA copilot with citations",
    category: "AI & DELIVERY",
    domainTag: "OPS · AI WORKFLOW",
    metric: "60% faster exception triage",
    engagement: "DATA & AI · RETAINED",
    summary:
      "Grounded retrieval over live tickets and SOPs with human-in-the-loop approval before any customer message goes out.",
    stack: ["Evals Harness", "Structured Outputs", "Audit Trail", "Redis"],
    measured: {
      headlineValue: "60%",
      caption: "faster exception triage with grounded citation checks",
      beforeLabel: "MANUAL",
      afterLabel: "COPILOT",
      beforeHeight: 82,
      afterHeight: 34,
    },
  },
  {
    code: "08",
    title: "Fleet gateway ingestion and OTA rollout guardrails",
    category: "IOT & PLATFORMS",
    domainTag: "EDGE · PLATFORMS",
    metric: "Zero bricked devices across 3 rollouts",
    engagement: "EMBEDDED OR BUILT",
    summary:
      "Canary firmware cohorts, offline-first sync queues, and automatic health halts when crash rates spike.",
    stack: ["MQTT", "Telemetry", "Canary Gates", "Terraform"],
    measured: {
      headlineValue: "0",
      caption: "bricked devices across three production OTA rollouts",
      beforeLabel: "CANARY",
      afterLabel: "FLEET",
      beforeHeight: 22,
      afterHeight: 95,
    },
  },
];