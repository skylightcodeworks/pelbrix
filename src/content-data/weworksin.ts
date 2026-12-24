export interface WhyPelbrixPillar {
    code: string;
    title: string;
    description: string;
  }
  
  export const workInRowTop: string[] = [
    "EVALUATION HARNESSES",
    "PLATFORM & CI",
    "OBSERVABILITY",
    "PAYMENTS",
    "AUTH & SSO",
    "SEARCH",
    "MIGRATIONS",
    "BACKEND SERVICES",
    "FRONTEND",
    "DATA PIPELINES",
    "WAREHOUSING",
    "RETRIEVAL",
  ];
  
  export const workInRowBottom: string[] = [
    "ON-CALL RUNBOOKS",
    "DATA QUALITY",
    "INTEGRATIONS",
    "ACCESS CONTROL",
    "LOAD & SCALE",
    "EVENT STREAMING",
    "BATCH → INCREMENTAL",
    "API DESIGN",
    "MOBILE",
    "REPORTING",
    "MODEL SERVING",
    "COST CONTROL",
  ];
  
  export const whyPelbrixPillars: WhyPelbrixPillar[] = [
    {
      code: "01",
      title: "Scope before money",
      description:
        "A written SOW three days after the call, before you pay.",
    },
    {
      code: "02",
      title: "Senior-led",
      description:
        "A senior leads every engagement and reviews every change; the rest of the team fits the work and the budget.",
    },
    {
      code: "03",
      title: "Agentic delivery",
      description:
        "Our own SDLC on agentic workflows: planning, review, tests and docs automated, a person in the loop when it matters.",
    },
    {
      code: "04",
      title: "Easy to leave",
      description:
        "Thirty days' notice, either side, no argument.",
    },
    {
      code: "05",
      title: "Measured",
      description:
        "We measure it before we claim it improved.",
    },
  ];