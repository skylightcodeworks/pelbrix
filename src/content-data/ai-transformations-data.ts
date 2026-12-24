export interface TransformationTrack {
    id: string;
    code: string;
    badge: string;
    title: string;
    summary: string;
    evalFirst: string;
    guardrails: string[];
    week6Outcome: string;
    stack: string[];
  }
  
  export const TRANSFORMATION_TRACKS: TransformationTrack[] = [
    {
      id: "rag-search",
      code: "01",
      badge: "Retrieval",
      title: "Grounded search & internal knowledge assistants",
      summary:
        "Turn SOPs, tickets, and specs into cited answers without inventing policies or leaking permissions.",
      evalFirst:
        "Golden Q&A set + citation accuracy & refusal rate measured before any UI rollout.",
      guardrails: [
        "Document-level ACL filtering before retrieval",
        "Mandatory source spans with fallback to 'insufficient context'",
        "Token & latency budgets enforced per route",
      ],
      week6Outcome:
        "Indexed corpus, eval harness in CI, and an internal pilot with trace logs.",
      stack: ["pgvector", "Chunking", "Reranking", "Eval Harnesses", "Traces"],
    },
    {
      id: "workflow-agents",
      code: "02",
      badge: "Agents",
      title: "Bounded workflow automation with human approval",
      summary:
        "Automate triage, drafting, and reconciliation across existing tools while keeping side effects behind sign-off.",
      evalFirst:
        "Replay harness on historical tickets measuring precision, escalation rate, and cost per run.",
      guardrails: [
        "Idempotent tool calls & schema-validated outputs",
        "Human approval gate on writes, refunds, and external sends",
        "Loop caps, dead-letter queues, and replayable audit trails",
      ],
      week6Outcome:
        "One high-volume workflow running in shadow/assisted mode with live metrics.",
      stack: ["Tool Schemas", "Queues", "Audit Logs", "Escalation UI"],
    },
    {
      id: "data-ml",
      code: "03",
      badge: "Data & ML",
      title: "Forecasting, classification & model operations",
      summary:
        "Replace fragile notebooks and spreadsheets with versioned pipelines, drift checks, and rollback paths.",
      evalFirst:
        "Time-split backtests and baseline comparisons against current heuristics.",
      guardrails: [
        "Point-in-time feature parity between training and serving",
        "Data-schema & drift alerts before silent degradation",
        "Pinned model versions with instant fallback",
      ],
      week6Outcome:
        "Automated ingestion, baseline model in staging/prod, and handover runbook.",
      stack: ["Python", "SQL", "Backtests", "Drift Alerts", "Runbooks"],
    },
  ];
  
  export const READINESS_CHECKS = [
    {
      code: "A",
      title: "Baseline metric exists",
      detail: "You can name the current error rate, handle time, or manual hours spent.",
    },
    {
      code: "B",
      title: "Source of truth is reachable",
      detail: "Docs, schemas, and permissions are clear enough to test without guesswork.",
    },
    {
      code: "C",
      title: "Failure mode is defined",
      detail: "Everyone agrees what happens on a low-confidence answer or bad payload.",
    },
    {
      code: "D",
      title: "Owner stays after handover",
      detail: "An internal engineer can read the eval report, traces, and rollback steps.",
    },
  ] as const;