import { pelbrixMegaMenus } from "./pelbrix";

export interface FooterLinkItem {
  label: string;
  href: string;
}

export interface FooterColumnData {
  key: "services" | "industries" | "company" | "start";
  title: string;
  items: FooterLinkItem[];
}

export interface PelbrixFooterContent {
  brand: {
    name: string;
    suffix: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
  };
  columns: FooterColumnData[];
  legal: {
    locations: string;
    copyrightYear: string;
    domainLabel: string;
    domainHref: string;
    email: string;
    cookieButtonLabel: string;
  };
}

const serviceItems: FooterLinkItem[] = pelbrixMegaMenus.services.items.map(
  (item) => ({
    label: item.title,
    href: item.href,
  })
);

const industryItems: FooterLinkItem[] = pelbrixMegaMenus.industries.items.map(
  (item) => ({
    label: item.title,
    href: item.href,
  })
);

export const pelbrixFooterContent: PelbrixFooterContent = {
  brand: {
    name: "Pelbrix",
    suffix: "TECHNOLOGIES",
    description:
      "We scope, build and run software and AI products end to end, or put engineers inside the team you already have.",
    ctaLabel: "BOOK A CONSULT",
    ctaHref: "/marketings/audits",
  },
  columns: [
    {
      key: "services",
      title: "SERVICES",
      items: serviceItems,
    },
    {
      key: "industries",
      title: "INDUSTRIES",
      items: industryItems,
    },
    {
      key: "company",
      title: "COMPANY",
      items: [
        { label: "Approach", href: "/#approach" },
        { label: "Work", href: "/#work" },
        { label: "Notes", href: "/#notes" },
        { label: "AI transformation", href: "/?track=ai-transformation" },
        { label: "Agentic flow", href: "/?track=agentic-flow" },
        { label: "For agencies", href: "/#agencies" },
        { label: "Join", href: "/#careers" },
        { label: "Working with us", href: "/#timeline" },
      ],
    },
    {
      key: "start",
      title: "START",
      items: [
        { label: "Book a consult", href: "/marketings/audits" },
        { label: "Send a brief", href: "/#audit" },
        { label: "Why not just hire?", href: "/#faq" },
        { label: "Privacy", href: "/privacy" },
        { label: "Terms", href: "/terms" },
        { label: "Company details", href: "/company-details" },
      ],
    },
  ],
  legal: {
    locations:
      "Pelbrix Technologies LLC · Sheridan, Wyoming, USA · Delivery Centre: Lahore, Pakistan",
    copyrightYear: "© 2026",
    domainLabel: "pelbrix.com",
    domainHref: "/",
    email: "info@pelbrix.com",
    cookieButtonLabel: "Cookie settings",
  },
};