export function toSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export type MegaMenuSvgKey =
  | "custom-software"
  | "team-augmentation"
  | "data-engineering"
  | "ai-ml"
  | "cloud-devops"
  | "legacy-modernisation"
  | "mobile"
  | "qa-automation"
  | "fintech"
  | "retail"
  | "healthcare"
  | "logistics"
  | "iot"
  | "saas"
  | "work"
  | "approach"
  | "notes"
  | "working-with-us"
  | "for-agencies"
  | "join"
  | "why-not-hire";

export interface MegaMenuEntry {
  code: string;
  title: string;
  description: string;
  href: string;
  badge: string;
  svgKey: MegaMenuSvgKey;
  svgDataUri: string;
}

export interface MegaMenuConfig {
  id: "services" | "industries" | "company";
  label: string;
  href: string;
  layout: "grid" | "compact";
  items: MegaMenuEntry[];
  footerLabel: string;
  footerHref: string;
}

const makePreviewSvg = (label: string, accent: string, code: string) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 320" width="640" height="320">
    <defs>
      <pattern id="g" width="24" height="24" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1" fill="#DCE6F2" fill-opacity="0.2"/>
      </pattern>
      <linearGradient id="glow" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${accent}" stop-opacity="0.32"/>
        <stop offset="100%" stop-color="#080B12" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <rect width="640" height="320" fill="#080B12"/>
    <rect width="640" height="320" fill="url(#g)"/>
    <rect width="640" height="320" fill="url(#glow)"/>
    <rect x="36" y="36" width="568" height="248" rx="12" fill="#0D121E" fill-opacity="0.86" stroke="${accent}" stroke-opacity="0.55"/>
    <text x="64" y="92" fill="#DCE6F2" font-family="monospace" font-size="18" letter-spacing="4">${code} // PELBRIX</text>
    <text x="64" y="166" fill="#F8FAFC" font-family="system-ui, sans-serif" font-size="34" font-weight="700">${label}</text>
    <line x1="64" y1="208" x2="360" y2="208" stroke="${accent}" stroke-width="3" stroke-linecap="round"/>
    <circle cx="520" cy="160" r="54" fill="none" stroke="${accent}" stroke-opacity="0.45" stroke-dasharray="6 6"/>
    <circle cx="520" cy="160" r="22" fill="${accent}" fill-opacity="0.32"/>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

export const pelbrixBrand = {
  name: "Pelbrix",
  suffix: "TECHNOLOGIES",
  version: "v2.1",
  ctaLabel: "BOOK A CONSULT",
  ctaHref: "/marketings/audits",
} as const;

export const pelbrixNavLinks = [
  { label: "SERVICES", href: "/#services", hasDropdown: true },
  { label: "INDUSTRIES", href: "/#industries", hasDropdown: true },
  { label: "AI TRANSFORMATION", href: "/marketings/ai-transformations", hasDropdown: false },
  { label: "AGENTIC FLOW", href: "/marketings/agentic-flow", hasDropdown: false },
  { label: "COMPANY", href: "/marketings/company", hasDropdown: true },
] as const;

export const pelbrixMegaMenus: Record<
  "services" | "industries" | "company",
  MegaMenuConfig
> = {
  services: {
    id: "services",
    label: "SERVICES",
    href: "/#services",
    layout: "grid",
    footerLabel: "ALL EIGHT, AND THE THREE WAYS WE WORK →",
    footerHref: "/#services",
    items: [
      {
        code: "01",
        title: "Custom software",
        description: "Products built end to end",
        href: `/marketings/services/${toSlug("Custom software")}`,
        badge: "Engineering",
        svgKey: "custom-software",
        svgDataUri: makePreviewSvg("Custom software", "#60A5FA", "01"),
      },
      {
        code: "02",
        title: "Team augmentation",
        description: "Engineers inside your team",
        href: `/marketings/services/${toSlug("Team augmentation")}`,
        badge: "Embedded",
        svgKey: "team-augmentation",
        svgDataUri: makePreviewSvg("Team augmentation", "#A78BFA", "02"),
      },
      {
        code: "03",
        title: "Data engineering & analytics",
        description: "Pipelines and reporting people stop arguing with",
        href: `/marketings/services/${toSlug("Data engineering & analytics")}`,
        badge: "Data",
        svgKey: "data-engineering",
        svgDataUri: makePreviewSvg("Data & analytics", "#22D3EE", "03"),
      },
      {
        code: "04",
        title: "AI & machine learning",
        description: "Features that have to be right, not impressive",
        href: `/marketings/services/${toSlug("AI & machine learning")}`,
        badge: "AI Systems",
        svgKey: "ai-ml",
        svgDataUri: makePreviewSvg("AI & ML", "#60A5FA", "04"),
      },
      {
        code: "05",
        title: "Cloud & DevOps",
        description: "Deploys that are boring",
        href: `/marketings/services/${toSlug("Cloud & DevOps")}`,
        badge: "Infra",
        svgKey: "cloud-devops",
        svgDataUri: makePreviewSvg("Cloud & DevOps", "#A78BFA", "05"),
      },
      {
        code: "06",
        title: "Legacy modernisation",
        description: "Rebuilds the in-house team can run",
        href: `/marketings/services/${toSlug("Legacy modernisation")}`,
        badge: "Migration",
        svgKey: "legacy-modernisation",
        svgDataUri: makePreviewSvg("Modernisation", "#22D3EE", "06"),
      },
      {
        code: "07",
        title: "Mobile",
        description: "iOS and Android without two teams",
        href: `/marketings/services/${toSlug("Mobile")}`,
        badge: "Apps",
        svgKey: "mobile",
        svgDataUri: makePreviewSvg("Mobile", "#60A5FA", "07"),
      },
      {
        code: "08",
        title: "QA & test automation",
        description: "Suites that make deploys boring",
        href: `/marketings/services/${toSlug("QA & test automation")}`,
        badge: "Quality",
        svgKey: "qa-automation",
        svgDataUri: makePreviewSvg("QA & automation", "#A78BFA", "08"),
      },
    ],
  },
  industries: {
    id: "industries",
    label: "INDUSTRIES",
    href: "/#industries",
    layout: "compact",
    footerLabel: "ALL SIX →",
    footerHref: "/#industries",
    items: [
      {
        code: "01",
        title: "Fintech & payments",
        description: "150+ merchants, four months after launch",
        href: `/marketings/industries/${toSlug("Fintech & payments")}`,
        badge: "Fintech",
        svgKey: "fintech",
        svgDataUri: makePreviewSvg("Fintech", "#60A5FA", "01"),
      },
      {
        code: "02",
        title: "Retail & e-commerce",
        description: "5x repeat transactions, enterprise loyalty",
        href: `/marketings/industries/${toSlug("Retail & e-commerce")}`,
        badge: "Commerce",
        svgKey: "retail",
        svgDataUri: makePreviewSvg("Retail", "#A78BFA", "02"),
      },
      {
        code: "03",
        title: "Healthcare & life sciences",
        description: "60% less analysis time on preclinical data",
        href: `/marketings/industries/${toSlug("Healthcare & life sciences")}`,
        badge: "Life Sciences",
        svgKey: "healthcare",
        svgDataUri: makePreviewSvg("Healthcare", "#22D3EE", "03"),
      },
      {
        code: "04",
        title: "Logistics, travel & marketplaces",
        description: "Real-time load status and assignments over WebSockets",
        href: `/marketings/industries/${toSlug("Logistics, travel & marketplaces")}`,
        badge: "Realtime",
        svgKey: "logistics",
        svgDataUri: makePreviewSvg("Logistics", "#60A5FA", "04"),
      },
      {
        code: "05",
        title: "IoT, signage & the built environment",
        description: "200+ buildings on one telemetry platform",
        href: `/marketings/industries/${toSlug("IoT, signage & the built environment")}`,
        badge: "Telemetry",
        svgKey: "iot",
        svgDataUri: makePreviewSvg("IoT & Spaces", "#A78BFA", "05"),
      },
      {
        code: "06",
        title: "SaaS, platforms & AI products",
        description: "10 engineers on the agentic delivery path",
        href: `/marketings/industries/${toSlug("SaaS, platforms & AI products")}`,
        badge: "Agentic",
        svgKey: "saas",
        svgDataUri: makePreviewSvg("SaaS & AI", "#22D3EE", "06"),
      },
    ],
  },
  company: {
    id: "company",
    label: "COMPANY",
    href: "/marketings/company",
    layout: "compact",
    footerLabel: "SEE DELIVERY CADENCE (DAY 0 → WEEK 6) →",
    footerHref: "/marketings/agentic-flow",
    items: [
      {
        code: "01",
        title: "Work",
        description: "32 case notes, client names withheld",
        href: "/marketings/works",
        badge: "Case Notes",
        svgKey: "work",
        svgDataUri: makePreviewSvg("Work", "#60A5FA", "01"),
      },
      {
        code: "02",
        title: "Approach",
        description: "How we staff, run and measure an account",
        href: "/marketings/company#approach",
        badge: "Cadence",
        svgKey: "approach",
        svgDataUri: makePreviewSvg("Approach", "#A78BFA", "02"),
      },
      {
        code: "03",
        title: "Notes",
        description: "Things we would say on the call anyway",
        href: "/marketings/company#notes",
        badge: "Field Notes",
        svgKey: "notes",
        svgDataUri: makePreviewSvg("Notes", "#22D3EE", "03"),
      },
      {
        code: "04",
        title: "Working with us",
        description: "Contracts, IP, data, security, invoicing",
        href: "/marketings/company#working-with-us",
        badge: "Governance",
        svgKey: "working-with-us",
        svgDataUri: makePreviewSvg("Governance", "#60A5FA", "04"),
      },
      {
        code: "05",
        title: "For agencies",
        description: "White-label delivery under your brand",
        href: "/marketings/company#for-agencies",
        badge: "Partners",
        svgKey: "for-agencies",
        svgDataUri: makePreviewSvg("Agencies", "#A78BFA", "05"),
      },
      {
        code: "06",
        title: "Join",
        description: "Senior-led, and what that means",
        href: "/marketings/company#join",
        badge: "Careers",
        svgKey: "join",
        svgDataUri: makePreviewSvg("Join", "#22D3EE", "06"),
      },
      {
        code: "07",
        title: "Why not just hire?",
        description: "The honest table",
        href: "/marketings/company#why-not-hire",
        badge: "Comparison",
        svgKey: "why-not-hire",
        svgDataUri: makePreviewSvg("Comparison", "#60A5FA", "07"),
      },
    ],
  },
};