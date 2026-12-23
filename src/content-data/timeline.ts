export interface TimelineBeat {
    step: string;
    window: string;
    title: string;
    summary: string;
    artifact: string;
  }
  
  export const pelbrixTimeline = {
    kicker: "DELIVERY CADENCE // FIVE BEATS",
    heading: "From first call to production telemetry.",
    beats: [
      {
        step: "01",
        window: "DAY 0",
        title: "Intake & repo access",
        summary: "Architecture context, constraints, and success metrics locked in one brief.",
        artifact: "Scope brief",
      },
      {
        step: "02",
        window: "DAY 3",
        title: "Written diagnostic & plan",
        summary: "Bottlenecks, risks, and sprint milestones delivered before build starts.",
        artifact: "Fixed-cadence roadmap",
      },
      {
        step: "03",
        window: "WEEK 2",
        title: "Core slice & eval gates",
        summary: "End-to-end vertical path wired with CI checks and baseline telemetry.",
        artifact: "Staging build",
      },
      {
        step: "04",
        window: "WEEK 6",
        title: "First release live",
        summary: "Production rollout with rollback guards and owner runbooks.",
        artifact: "Live release",
      },
      {
        step: "05",
        window: "ONGOING",
        title: "Handoff or embedded squad",
        summary: "Clean handover to your team or senior-led iteration on agreed KPIs.",
        artifact: "Telemetry log",
      },
    ] satisfies TimelineBeat[],
  } as const;