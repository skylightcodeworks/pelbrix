export const pelbrixAudit = {
    kicker: "AUDIT INTAKE // 72-HOUR SLA",
    heading: "Request a technical or AI audit.",
    description:
      "Share your current bottleneck and target window. A lead engineer replies with a concrete diagnostic plan.",
    fields: {
      nameLabel: "Name",
      namePlaceholder: "Tariq Mahmood",
      emailLabel: "Work email",
      emailPlaceholder: "tariq@company.com",
      trackLabel: "Primary focus",
      notesLabel: "System context & target outcome",
      notesPlaceholder: "Stack, latency/eval target, or migration constraint...",
    },
    tracks: [
      "Custom Software Build",
      "AI Transformation (6-Week)",
      "Agentic Flow Pipeline",
      "Diagnostic Audit",
    ],
    submitLabel: "SUBMIT AUDIT REQUEST",
    submittedMessage:
      "Request logged locally. Attach repo/spec details on the kickoff thread.",
  } as const;