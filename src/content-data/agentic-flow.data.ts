export interface AgentGateSpec {
    code: string;
    name: string;
    role: string;
    input: string;
    output: string;
    guardrail: string;
    humanSignOff: string;
    logSample: string;
  }
  
  export const AGENT_FLOW_GATES: AgentGateSpec[] = [
    {
      code: "01",
      name: "Plan",
      role: "Scope & Architecture Agent",
      input: "Two-page SOW, repo constraints, target SLA",
      output: "Bounded architecture brief + non-goals list",
      guardrail: "Blocks ambiguous schema changes without a migration note",
      humanSignOff: "Tech lead approves boundaries before ticket fan-out",
      logSample: "gate/01 › plan signed by staff-architect (scope locked)",
    },
    {
      code: "02",
      name: "Stories",
      role: "Decomposition Agent",
      input: "Signed plan & acceptance criteria",
      output: "Small vertical slices with explicit test cases",
      guardrail: "Rejects multi-concern stories that cannot be verified in CI",
      humanSignOff: "Product owner confirms priority & edge cases",
      logSample: "gate/02 › STORY-142 queued with 6 acceptance checks",
    },
    {
      code: "03",
      name: "Build",
      role: "Implementation Agent",
      input: "STORY-142 + existing repo patterns",
      output: "Scoped diff, types, and unit/integration tests",
      guardrail: "Sandboxed execution; secrets and prod credentials excluded",
      humanSignOff: "CI must pass lint, typecheck, and targeted suites",
      logSample: "gate/03 › branch feat/story-142 built (0 type errors)",
    },
    {
      code: "04",
      name: "Review",
      role: "Critique & Security Agent",
      input: "PR diff, security rules, regression baseline",
      output: "Risk notes, auth/query checks, test coverage report",
      guardrail: "Flags unguarded endpoints, N+1 queries, and missing rollbacks",
      humanSignOff: "Senior engineer signs merge approval — agents never merge",
      logSample: "gate/04 › merge approved by senior-reviewer on main",
    },
    {
      code: "05",
      name: "Document",
      role: "Docs & Runbook Agent",
      input: "Merged PR, API changes, config deltas",
      output: "Updated README, ADR entry, and rollback steps",
      guardrail: "Fails check if public contract changes lack docs",
      humanSignOff: "Maintainer verifies handover clarity",
      logSample: "gate/05 › runbook & env matrix synced",
    },
    {
      code: "06",
      name: "Escalate",
      role: "Triage & Guardrail Router",
      input: "Ambiguous trade-off, flaky gate, or policy conflict",
      output: "Single concise question with options A/B + blast radius",
      guardrail: "Halts autonomous progression until a human answers",
      humanSignOff: "Direct decision logged in thread; pipeline resumes",
      logSample: "gate/06 › 1 question sent to lead · resolved in 11m",
    },
  ];
  
  export const CADENCE_BEATS = [
    { day: "Day 0", label: "Call", note: "Honest fit check & rough range." },
    { day: "Day 3", label: "SOW", note: "In, out, and fixed increment cost." },
    { day: "Day 10", label: "Kickoff", note: "Repos, standup, first commit." },
    { day: "Week 6", label: "Release", note: "Measured increment in your cloud." },
    { day: "Fortnightly", label: "Review", note: "Continue, adjust, or hand over." },
  ] as const;