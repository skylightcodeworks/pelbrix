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
  imageSrc: string;
  imageAlt: string;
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
  {
    label: "AI TRANSFORMATION",
    href: "/marketings/ai-transformations",
    hasDropdown: false,
  },
  {
    label: "AGENTIC FLOW",
    href: "/marketings/agentic-flow",
    hasDropdown: false,
  },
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
        imageSrc: "/images/mega-menu/services/custom.jpg",
        imageAlt: "Custom software architecture preview",
      },
      {
        code: "02",
        title: "Team augmentation",
        description: "Engineers inside your team",
        href: `/marketings/services/${toSlug("Team augmentation")}`,
        badge: "Embedded",
        svgKey: "team-augmentation",
        imageSrc: "/images/mega-menu/services/team-augmentation.jpg",
        imageAlt: "Embedded engineering team preview",
      },
      {
        code: "03",
        title: "Data engineering & analytics",
        description: "Pipelines and reporting people stop arguing with",
        href: `/marketings/services/${toSlug("Data engineering & analytics")}`,
        badge: "Data",
        svgKey: "data-engineering",
        imageSrc: "/images/mega-menu/services/data-engineering.jpg",
        imageAlt: "Data engineering pipelines preview",
      },
      {
        code: "04",
        title: "AI & machine learning",
        description: "Features that have to be right, not impressive",
        href: `/marketings/services/${toSlug("AI & machine learning")}`,
        badge: "AI Systems",
        svgKey: "ai-ml",
        imageSrc: "/images/mega-menu/services/ai-ml.jpg",
        imageAlt: "AI and machine learning systems preview",
      },
      {
        code: "05",
        title: "Cloud & DevOps",
        description: "Deploys that are boring",
        href: `/marketings/services/${toSlug("Cloud & DevOps")}`,
        badge: "Infra",
        svgKey: "cloud-devops",
        imageSrc: "/images/mega-menu/services/cloud-devops.jpg",
        imageAlt: "Cloud and DevOps infrastructure preview",
      },
      {
        code: "06",
        title: "Legacy modernisation",
        description: "Rebuilds the in-house team can run",
        href: `/marketings/services/${toSlug("Legacy modernisation")}`,
        badge: "Migration",
        svgKey: "legacy-modernisation",
        imageSrc: "/images/mega-menu/services/legacy-modin.jpg",
        imageAlt: "Legacy system modernisation preview",
      },
      {
        code: "07",
        title: "Mobile",
        description: "iOS and Android without two teams",
        href: `/marketings/services/${toSlug("Mobile")}`,
        badge: "Apps",
        svgKey: "mobile",
        imageSrc: "/images/mega-menu/services/mobile.jpg",
        imageAlt: "Mobile app engineering preview",
      },
      {
        code: "08",
        title: "QA & test automation",
        description: "Suites that make deploys boring",
        href: `/marketings/services/${toSlug("QA & test automation")}`,
        badge: "Quality",
        svgKey: "qa-automation",
        imageSrc: "/images/mega-menu/services/qa-automation.jpg",
        imageAlt: "QA and test automation preview",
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
        imageSrc: "/images/mega-menu/industries/fintech.jpg",
        imageAlt: "Fintech and payments preview",
      },
      {
        code: "02",
        title: "Retail & e-commerce",
        description: "5x repeat transactions, enterprise loyalty",
        href: `/marketings/industries/${toSlug("Retail & e-commerce")}`,
        badge: "Commerce",
        svgKey: "retail",
        imageSrc: "/images/mega-menu/industries/retail.jpg",
        imageAlt: "Retail and e-commerce preview",
      },
      {
        code: "03",
        title: "Healthcare & life sciences",
        description: "60% less analysis time on preclinical data",
        href: `/marketings/industries/${toSlug("Healthcare & life sciences")}`,
        badge: "Life Sciences",
        svgKey: "healthcare",
        imageSrc: "/images/mega-menu/industries/healthcare.jpg",
        imageAlt: "Healthcare and life sciences preview",
      },
      {
        code: "04",
        title: "Logistics, travel & marketplaces",
        description: "Real-time load status and assignments over WebSockets",
        href: `/marketings/industries/${toSlug("Logistics, travel & marketplaces")}`,
        badge: "Realtime",
        svgKey: "logistics",
        imageSrc: "/images/mega-menu/industries/logistics.jpg",
        imageAlt: "Logistics and marketplaces preview",
      },
      {
        code: "05",
        title: "IoT, signage & the built environment",
        description: "200+ buildings on one telemetry platform",
        href: `/marketings/industries/${toSlug("IoT, signage & the built environment")}`,
        badge: "Telemetry",
        svgKey: "iot",
        imageSrc: "/images/mega-menu/industries/iot.jpg",
        imageAlt: "IoT and built environment preview",
      },
      {
        code: "06",
        title: "SaaS, platforms & AI products",
        description: "10 engineers on the agentic delivery path",
        href: `/marketings/industries/${toSlug("SaaS, platforms & AI products")}`,
        badge: "Agentic",
        svgKey: "saas",
        imageSrc: "/images/mega-menu/industries/saas.jpg",
        imageAlt: "SaaS and AI platforms preview",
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
        imageSrc: "/images/mega-menu/company/work.jpg",
        imageAlt: "Case notes preview",
      },
      {
        code: "02",
        title: "Approach",
        description: "How we staff, run and measure an account",
        href: "/marketings/company#approach",
        badge: "Cadence",
        svgKey: "approach",
        imageSrc: "/images/mega-menu/company/approach.jpg",
        imageAlt: "Delivery approach preview",
      },
      {
        code: "03",
        title: "Notes",
        description: "Things we would say on the call anyway",
        href: "/marketings/company#notes",
        badge: "Field Notes",
        svgKey: "notes",
        imageSrc: "/images/mega-menu/company/notes.jpg",
        imageAlt: "Engineering notes preview",
      },
      {
        code: "04",
        title: "Working with us",
        description: "Contracts, IP, data, security, invoicing",
        href: "/marketings/company#working-with-us",
        badge: "Governance",
        svgKey: "working-with-us",
        imageSrc: "/images/mega-menu/company/working-with-us.jpg",
        imageAlt: "Governance and contracts preview",
      },
      {
        code: "05",
        title: "For agencies",
        description: "White-label delivery under your brand",
        href: "/marketings/company#for-agencies",
        badge: "Partners",
        svgKey: "for-agencies",
        imageSrc: "/images/mega-menu/company/for-agencies.jpg",
        imageAlt: "Agency partner delivery preview",
      },
      {
        code: "06",
        title: "Join",
        description: "Senior-led, and what that means",
        href: "/marketings/company#join",
        badge: "Careers",
        svgKey: "join",
        imageSrc: "/images/mega-menu/company/join.jpg",
        imageAlt: "Careers at Pelbrix preview",
      },
      {
        code: "07",
        title: "Why not just hire?",
        description: "The honest table",
        href: "/marketings/company#why-not-hire",
        badge: "Comparison",
        svgKey: "why-not-hire",
        imageSrc: "/images/mega-menu/company/why-not-hire.jpg",
        imageAlt: "Hiring comparison preview",
      },
    ],
  },
};