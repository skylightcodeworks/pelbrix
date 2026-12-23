export interface HeroMetric {
    label: string;
    href?: string;
  }
  
  export interface ServiceModule {
    code: string;
    title: string;
    tag: string;
    description: string;
    deliverable: string;
  }
  
  export const pelbrixHeroMeta = {
    metrics: [
      { label: "3 days to a written scope" },
      { label: "Week 6 first release live" },
      { label: "Senior-led teams" },
    ] satisfies HeroMetric[],
    origins:
      "PELBRIX TECHNOLOGIES · WYOMING, USA · DELIVERY CENTRE: LAHORE, PAKISTAN",
    scrollCue: "SCROLL ↓ THE ENGAGEMENT, IN FIVE BEATS",
    scrollTarget: "#services",
  } as const;
  
  export const pelbrixServices = {
    kicker: "CAPABILITIES // 01–06",
    heading: "Numbered delivery modules.",
    description:
      "Each engagement maps to a concrete artifact, owner, and verification check—no open-ended retainers.",
    outputLabel: "Output",
    ctaHref: "#audit",
    items: [
      {
        code: "01",
        title: "AI Systems & Agents",
        tag: "Production RAG",
        description:
          "Tool-calling workflows, retrieval pipelines, and automated evals with latency and hallucination guardrails.",
        deliverable: "Eval suite + deployed API",
      },
      {
        code: "02",
        title: "Core Software Builds",
        tag: "App Router",
        description:
          "Full-stack Next.js platforms, typed contracts, and role-based systems engineered for multi-year scale.",
        deliverable: "Production repo + CI gates",
      },
      {
        code: "03",
        title: "Diagnostic Audits",
        tag: "72-Hour SLA",
        description:
          "Deep-dive reviews of bottlenecks, database locks, cloud spend, and architecture risks with prioritized fixes.",
        deliverable: "Scored teardown + action plan",
      },
      {
        code: "04",
        title: "Design Systems",
        tag: "Single Source",
        description:
          "Tokenized CSS architectures, accessible primitives, and documentation that keep squads visually aligned.",
        deliverable: "Token layer + UI kit",
      },
      {
        code: "05",
        title: "Data & Telemetry",
        tag: "Observability",
        description:
          "Event schemas, audit trails, and real-time readiness dashboards so product decisions rely on proof.",
        deliverable: "Warehouse + live monitors",
      },
      {
        code: "06",
        title: "Legacy Modernization",
        tag: "Zero-Downtime",
        description:
          "Strangler-fig migrations from fragile monoliths to modular services without pausing customer traffic.",
        deliverable: "Phased cutover + rollback plan",
      },
    ] satisfies ServiceModule[],
  } as const;