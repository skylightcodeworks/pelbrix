export type TrackKey = "core" | "ai-transformation" | "agentic-flow";

export interface TrackHeroConfig {
  id: TrackKey;
  navLabel: string;
  href: string;
  kicker: string;
  headlineLines: readonly string[];
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}

export const pelbrixTracks: Record<TrackKey, TrackHeroConfig> = {
  core: {
    id: "core",
    navLabel: "HOME",
    href: "#top",
    kicker: "CUSTOM SOFTWARE & AI DEVELOPMENT PARTNER",
    headlineLines: ["You think it.", "We finish it."],
    description:
      "We scope, build and run software and AI products end to end, or put engineers inside the team you already have.",
    primaryCta: { label: "BOOK A CONSULT", href: "#audit" },
    secondaryCta: { label: "SEE OUR WORK", href: "#services" },
  },
  "ai-transformation": {
    id: "ai-transformation",
    navLabel: "AI TRANSFORMATION",
    href: "#ai-transformation",
    kicker: "AI TRANSFORMATION FOR ENGINEERING TEAMS · SIX WEEKS",
    headlineLines: [
      "Your team, shipping with",
      "agents.",
      "Measured by Friday.",
    ],
    description:
      "Not a transformation programme. One repository, a baseline taken in week one, our delivery pipeline installed inside your conventions, your team running it, and the same numbers measured after.",
    primaryCta: { label: "BOOK A CONSULT", href: "#audit" },
    secondaryCta: { label: "SEE OUR WORK", href: "#services" },
  },
  "agentic-flow": {
    id: "agentic-flow",
    navLabel: "AGENTIC FLOW",
    href: "#agentic-flow",
    kicker: "AGENTIC DELIVERY PIPELINE · DETERMINISTIC GATES",
    headlineLines: [
      "Scoped specs in.",
      "Verified PRs out.",
      "Audit trail intact.",
    ],
    description:
      "Structured agent workflows wired into your tests, typechecks, and release telemetry—so speed never bypasses review or ownership.",
    primaryCta: { label: "BOOK A CONSULT", href: "#audit" },
    secondaryCta: { label: "SEE OUR WORK", href: "#services" },
  },
};