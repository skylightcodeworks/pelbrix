export interface OrbitalBeat {
    id: string;
    eyebrow: string;
    title: string;
    description: string;
  }
  
  export const orbitalBeats: OrbitalBeat[] = [
    {
      id: "day-1",
      eyebrow: "DAY 1",
      title: "The call",
      description:
        "Thirty minutes on the real problem, constraints, and existing codebase.",
    },
    {
      id: "day-2",
      eyebrow: "DAY 2",
      title: "Architecture check",
      description:
        "Mapping data boundaries, failure modes, and senior ownership before quoting.",
    },
    {
      id: "day-3",
      eyebrow: "DAY 3",
      title: "The scope",
      description:
        "A two-page SOW: what is in, what is out, what it costs. Before you pay anything.",
    },
    {
      id: "day-4",
      eyebrow: "DAY 4",
      title: "Agentic kickoff",
      description:
        "Repos, eval harnesses, and telemetry wired so week-one progress is verifiable.",
    },
    {
      id: "day-5",
      eyebrow: "DAY 5",
      title: "Measured ship",
      description:
        "Production rollout with before/after numbers instead of slide decks.",
    },
  ];