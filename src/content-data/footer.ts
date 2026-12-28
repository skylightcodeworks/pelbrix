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

const serviceItems: FooterLinkItem[] = [
  { label: "Services Overview", href: "/marketings/services" },
  ...pelbrixMegaMenus.services.items.map((item) => ({
    label: item.title,
    href: item.href,
  })),
];

const industryItems: FooterLinkItem[] = [
  { label: "Industries Overview", href: "/marketings/industries" },
  ...pelbrixMegaMenus.industries.items.map((item) => ({
    label: item.title,
    href: item.href,
  })),
];

export const pelbrixFooterContent: PelbrixFooterContent = {
  brand: {
    name: "Pelbrix",
    suffix: "TECHNOLOGIES",
    description:
      "We scope, build and run software and AI products end to end, or put engineers inside the team you already have.",
    ctaLabel: "Discuss Your Project",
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
        { label: "Our Work", href: "/marketings/works" },
        { label: "About Us", href: "/marketings/company/about" },
        { label: "Our Approach", href: "/marketings/company/approach" },
        {
          label: "Engagement Models",
          href: "/marketings/company/engagement-models",
        },
        { label: "Careers", href: "/marketings/company/careers" },
        { label: "Insights", href: "/marketings/notes" },
        {
          label: "AI Transformations",
          href: "/marketings/ai-transformations",
        },
        { label: "Agentic Flow", href: "/marketings/agentic-flow" },
      ],
    },
    {
      key: "start",
      title: "START & LEGAL",
      items: [
        { label: "Discuss Your Project", href: "/marketings/audits" },
        { label: "Contact", href: "/marketings/company/contact" },
        { label: "FAQs", href: "/marketings/company/faqs" },
        { label: "Privacy Policy", href: "/marketings/company/privacy-policy" },
        { label: "Cookie Policy", href: "/marketings/company/cookie-policy" },
        { label: "Website Terms", href: "/marketings/company/terms" },
        { label: "Thank You", href: "/marketings/company/thank-you" },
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