export interface ComparisonRow {
    dimension: string;
    inHouseHire: string;
    pelbrix: string;
  }
  
  export const APPROACH_PILLARS = [
    {
      code: "01",
      title: "Senior-led from day one",
      detail: "A principal or staff engineer owns architecture, trade-offs, and PR reviews.",
    },
    {
      code: "02",
      title: "Bounded increments",
      detail: "Two-page SOW in 3 days; measurable software in your environment by Week 6.",
    },
    {
      code: "03",
      title: "Your repos, your runbooks",
      detail: "No proprietary lock-in. Docs, tests, and handover notes stay in your workspace.",
    },
  ] as const;
  
  export const COMPANY_NOTES = [
    {
      tag: "Scope",
      title: "A good SOW says no twice as often as it says yes.",
      body: "Naming what is out of scope before Day 10 prevents month-two rewrites.",
    },
    {
      tag: "AI Delivery",
      title: "Agents speed up drafts; humans carry the blast radius.",
      body: "Automated checks help, but merge authority and accountability stay with people.",
    },
  ] as const;
  
  export const GOVERNANCE_ITEMS = [
    { label: "IP & Code", value: "100% client-owned upon payment; no retained templates." },
    { label: "Security & Access", value: "Least-privilege IAM, SSO/MFA, zero prod secrets in prompts." },
    { label: "Contracts", value: "Clear MSA + per-increment SOW or monthly embedded terms." },
    { label: "Exit", value: "30-day notice on embedded tracks with structured handover." },
  ] as const;
  
  export const AGENCY_BENEFITS = [
    "White-label delivery under your brand and client rituals",
    "Overflow capacity for fixed-date launches without permanent headcount",
    "Senior architecture reviews before your team presents to stakeholders",
  ] as const;
  
  export const JOIN_PRINCIPLES = [
    "Ship small, verifiable changes instead of week-long dark branches",
    "Write the runbook while the failure mode is still fresh",
    "Async-first clarity with overlap windows for real decisions",
  ] as const;
  
  export const HIRE_VS_PELBRIX: ComparisonRow[] = [
    {
      dimension: "Time to first commit",
      inHouseHire: "6–12+ weeks (sourcing, loops, notice)",
      pelbrix: "Up to ~10 days with pre-vetted engineers",
    },
    {
      dimension: "Fixed-date spike",
      inHouseHire: "Hard to unwind after the launch passes",
      pelbrix: "Scale down or hand over cleanly",
    },
    {
      dimension: "Cross-stack coverage",
      inHouseHire: "Usually 1–2 specialties per hire",
      pelbrix: "Backend, AI/data, QA, and infra on demand",
    },
    {
      dimension: "Management overhead",
      inHouseHire: "Recruiting, onboarding, benefits, retention",
      pelbrix: "Direct standup integration; we handle HR ops",
    },
  ];