import { pelbrixMegaMenus, toSlug } from "@/content-data/pelbrix";

export interface ServiceDetailSpec {
  slug: string;
  engagementModel: string;
  turnaround: string;
  goodFor: string[];
  deliverables: { title: string; detail: string; status: string }[];
  stack: string[];
  cadence: { day: string; label: string; note: string }[];
  telemetry: { label: string; value: string; flag: string }[];
  faqs: { q: string; a: string }[];
}

const DEFAULT_SPEC: Omit<ServiceDetailSpec, "slug"> = {
  engagementModel: "Fixed-scope increments or embedded senior pod",
  turnaround: "3 days to written SOW · Week 6 first release",
  goodFor: [
    "Shipping a high-stakes capability without bloating headcount",
    "Replacing fragile scripts or manual handoffs with observable systems",
    "Teams that want runbooks, tests, and clean ownership at handover",
  ],
  deliverables: [
    {
      title: "Architecture & scope memo",
      detail: "Boundaries, data contracts, failure modes, and cost targets.",
      status: "GATE 01",
    },
    {
      title: "Production slice in your cloud",
      detail: "CI checks, auth/RBAC, telemetry, and rollback path wired.",
      status: "GATE 02",
    },
    {
      title: "Verification & handover pack",
      detail: "Automated tests, eval/load notes, and on-call runbook.",
      status: "GATE 03",
    },
  ],
  stack: ["TypeScript", "Next.js", "Python", "PostgreSQL", "Docker", "CI/CD"],
  cadence: [
    { day: "Day 0", label: "Call", note: "Honest fit check & rough range." },
    { day: "Day 3", label: "SOW", note: "In-scope, out-of-scope, fixed price." },
    { day: "Day 10", label: "Kickoff", note: "Repos, standup, first commit." },
    { day: "Week 6", label: "Release", note: "Measured increment live." },
  ],
  telemetry: [
    { label: "Review gate", value: "Human-signed", flag: "0 auto-merges" },
    { label: "Release cadence", value: "Fortnightly", flag: "Measured" },
    { label: "Exit terms", value: "Clean handover", flag: "Runbook included" },
  ],
  faqs: [
    {
      q: "Can we start with a narrow slice before committing long term?",
      a: "Yes. Every engagement is structured around a concrete first increment with clear acceptance checks.",
    },
    {
      q: "Who owns the IP, repos, and cloud billing?",
      a: "You do from day one—work happens in your environment under documented access controls.",
    },
  ],
};

const OVERRIDES: Record<string, Partial<ServiceDetailSpec>> = {
  "custom-software": {
    engagementModel: "Built · fixed scope per increment",
    stack: ["Next.js", "TypeScript", "Node.js", "FastAPI", "PostgreSQL", "Redis"],
  },
  "team-augmentation": {
    engagementModel: "Embedded · monthly per engineer",
    turnaround: "Named engineers in your standup · 10-day replacement clause",
    stack: ["React", "Next.js", ".NET", "Python", "Playwright", "AWS"],
  },
  "data-engineering-and-analytics": {
    engagementModel: "Data & AI · project or retained",
    stack: ["Python", "SQL", "dbt", "PostgreSQL", "Warehouse", "BI"],
  },
  "ai-and-machine-learning": {
    engagementModel: "Data & AI · eval-first delivery",
    stack: ["Python", "RAG", "pgvector", "Eval Harnesses", "OpenAI / Anthropic", "Observability"],
  },
  "cloud-and-devops": {
    engagementModel: "Embedded or Built · infra as code",
    stack: ["Terraform", "Docker", "Kubernetes", "AWS", "GitHub Actions", "OpenTelemetry"],
  },
  "legacy-modernisation": {
    engagementModel: "Built · strangler-pattern migration",
    stack: ["Strangler Facade", "Shadow Traffic", "TypeScript", "SQL", "Queues"],
  },
  mobile: {
    engagementModel: "Built · release-train ready",
    stack: ["React Native", "Expo", "Kotlin", "Swift", "Offline Sync", "Crash Telemetry"],
  },
  "qa-and-test-automation": {
    engagementModel: "Embedded · CI gate hardening",
    stack: ["Playwright", "pytest", "Vitest", "k6", "Contract Tests", "CI Gates"],
  },
};

export function getServiceDetailSpec(title: string): ServiceDetailSpec {
  const slug = toSlug(title);
  const override = OVERRIDES[slug] ?? {};
  return {
    ...DEFAULT_SPEC,
    ...override,
    slug,
    goodFor: override.goodFor ?? DEFAULT_SPEC.goodFor,
    deliverables: override.deliverables ?? DEFAULT_SPEC.deliverables,
    stack: override.stack ?? DEFAULT_SPEC.stack,
    cadence: override.cadence ?? DEFAULT_SPEC.cadence,
    telemetry: override.telemetry ?? DEFAULT_SPEC.telemetry,
    faqs: override.faqs ?? DEFAULT_SPEC.faqs,
  };
}

export function getRelatedServices(currentSlug: string) {
  return pelbrixMegaMenus.services.items
    .filter((item) => toSlug(item.title) !== currentSlug)
    .slice(0, 3);
}