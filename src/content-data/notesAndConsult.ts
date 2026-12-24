export interface PelbrixNoteItem {
    id: string;
    code: string;
    tag: string;
    date: string;
    title: string;
    excerpt: string;
    href: string;
    featured?: boolean;
  }
  
  export const notesSectionHeader = {
    eyebrow: "NOTES",
    headline: "Things we would say on the call anyway.",
    subheadline: "Short and opinionated, written by the people doing the work.",
    metaRight: "2 NOTES · NO NEWSLETTER, NO POP-UP",
    allNotesLabel: "ALL NOTES",
    allNotesHref: "/notes",
  };
  
  export const pelbrixNotes: PelbrixNoteItem[] = [
    {
      id: "agents-not-superintelligence",
      code: "01",
      tag: "LATEST · DELIVERY",
      date: "16 SEPTEMBER 2026",
      title: "Superintelligence is not on your roadmap. Agents are.",
      excerpt:
        "The word is everywhere this month. Here is what it changes for a sixty-person engineering team: nothing, and one thing.",
      href: "/notes/agents-not-superintelligence",
      featured: true,
    },
    {
      id: "sow-is-sales-pitch",
      code: "02",
      tag: "SCOPE",
      date: "22 JULY 2026",
      title: "The SOW is the sales pitch.",
      excerpt:
        "Why we scope real milestones and failure modes before asking for a retainer.",
      href: "/notes/sow-is-sales-pitch",
    },
  ];
  
  export const consultOrbitalCopy = {
    headlineLine1: "Thirty minutes, and you will",
    headlineLine2: "know whether we can help.",
    subcopy:
      "Bring the problem, not a brief. If it is outside what we do well, we will say which of our contacts to call instead.",
    primaryCtaLabel: "BOOK A CONSULT",
    primaryCtaHref: "/marketings/audits",
    secondaryCtaLabel: "SEE OUR WORK",
    secondaryCtaHref: "#work",
    emailNote: "Or email hello@pelbrix.com · reply within one working day.",
  };