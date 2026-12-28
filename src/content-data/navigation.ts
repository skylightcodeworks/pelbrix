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
  ctaLabel: "Discuss Your Project",
  ctaHref: "/marketings/audits",
} as const;

export const pelbrixNavLinks = [
  // { label: "HOME", href: "/", hasDropdown: false },
  { label: "SERVICES", href: "/marketings/services", hasDropdown: true },
  { label: "INDUSTRIES", href: "/marketings/industries", hasDropdown: true },
  { label: "OUR WORK", href: "/marketings/works", hasDropdown: false },
  { label: "COMPANY", href: "/marketings/company", hasDropdown: true },
  { label: "INSIGHTS", href: "/marketings/notes", hasDropdown: false },
] as const;

export const pelbrixMegaMenus: Record<
  "services" | "industries" | "company",
  MegaMenuConfig
> = {
  services: {
    id: "services",
    label: "SERVICES",
    href: "/marketings/services",
    layout: "grid",
    footerLabel: "EXPLORE ALL 16 SERVICE PAGES →",
    footerHref: "/marketings/services",
    items: [
      {
        code: "01",
        title: "Custom Software",
        description: "Purpose-built applications, business systems and APIs",
        href: "/marketings/services/custom-software-development",
        badge: "Engineering",
        svgKey: "custom-software",
        imageSrc: "/images/mega-menu/services/custom.jpg",
        imageAlt: "Custom software architecture preview",
      },
      {
        code: "02",
        title: "Web Development",
        description: "Responsive web products, secure portals and platforms",
        href: "/marketings/services/web-development",
        badge: "Engineering",
        svgKey: "custom-software",
        imageSrc: "/images/mega-menu/services/custom.jpg",
        imageAlt: "Web application development preview",
      },
      {
        code: "03",
        title: "Mobile Apps",
        description: "Intuitive applications for iOS and Android",
        href: "/marketings/services/mobile-app-development",
        badge: "Apps",
        svgKey: "mobile",
        imageSrc: "/images/mega-menu/services/mobile.jpg",
        imageAlt: "Mobile app engineering preview",
      },
      {
        code: "04",
        title: "SaaS",
        description: "MVPs, multi-tenant platforms and subscription features",
        href: "/marketings/services/saas-development",
        badge: "Product",
        svgKey: "saas",
        imageSrc: "/images/mega-menu/industries/saas.jpg",
        imageAlt: "SaaS product development preview",
      },
      {
        code: "05",
        title: "Software Modernisation",
        description: "Improve existing systems without unnecessary disruption",
        href: "/marketings/services/software-modernisation",
        badge: "Migration",
        svgKey: "legacy-modernisation",
        imageSrc: "/images/mega-menu/services/legacy-modin.jpg",
        imageAlt: "Legacy system modernisation preview",
      },
      {
        code: "06",
        title: "AI Development",
        description: "AI-powered features built around real business needs",
        href: "/marketings/services/ai-development",
        badge: "AI & Data",
        svgKey: "ai-ml",
        imageSrc: "/images/mega-menu/services/ai-ml.jpg",
        imageAlt: "AI development preview",
      },
      {
        code: "07",
        title: "AI Agents & Automation",
        description: "Connected workflows with human control and review gates",
        href: "/marketings/services/ai-agents-automation",
        badge: "AI & Data",
        svgKey: "ai-ml",
        imageSrc: "/images/mega-menu/services/ai-ml.jpg",
        imageAlt: "AI agents and workflow automation preview",
      },
      {
        code: "08",
        title: "Data & Analytics",
        description: "Dependable reporting pipelines and operational insights",
        href: "/marketings/services/data-analytics",
        badge: "Data",
        svgKey: "data-engineering",
        imageSrc: "/images/mega-menu/services/data-engineering.jpg",
        imageAlt: "Data engineering pipelines preview",
      },
      {
        code: "09",
        title: "UI/UX",
        description: "Research, user journeys, prototypes and design systems",
        href: "/marketings/services/ui-ux-design",
        badge: "Design",
        svgKey: "approach",
        imageSrc: "/images/mega-menu/company/approach.jpg",
        imageAlt: "UI/UX design preview",
      },
      {
        code: "10",
        title: "Cloud & DevOps",
        description: "Deployment automation, infrastructure and reliability",
        href: "/marketings/services/cloud-devops",
        badge: "Infra",
        svgKey: "cloud-devops",
        imageSrc: "/images/mega-menu/services/cloud-devops.jpg",
        imageAlt: "Cloud and DevOps infrastructure preview",
      },
      {
        code: "11",
        title: "QA & Testing",
        description: "Functional, regression, API and automated testing",
        href: "/marketings/services/quality-assurance-testing",
        badge: "Quality",
        svgKey: "qa-automation",
        imageSrc: "/images/mega-menu/services/qa-automation.jpg",
        imageAlt: "QA and test automation preview",
      },
      {
        code: "12",
        title: "Dedicated Teams",
        description: "Extend your engineering capacity with senior specialists",
        href: "/marketings/services/dedicated-development-teams",
        badge: "Embedded",
        svgKey: "team-augmentation",
        imageSrc: "/images/mega-menu/services/team-augmentation.jpg",
        imageAlt: "Dedicated development teams preview",
      },
      {
        code: "13",
        title: "WordPress",
        description: "Fast, manageable websites built for business goals",
        href: "/marketings/services/wordpress-development",
        badge: "Growth",
        svgKey: "custom-software",
        imageSrc: "/images/mega-menu/services/custom.jpg",
        imageAlt: "WordPress development preview",
      },
      {
        code: "14",
        title: "SEO & Digital Marketing",
        description: "Improve discoverability and turn traffic into enquiries",
        href: "/marketings/services/seo-digital-marketing",
        badge: "Growth",
        svgKey: "data-engineering",
        imageSrc: "/images/mega-menu/services/data-engineering.jpg",
        imageAlt: "SEO and digital marketing preview",
      },
      {
        code: "15",
        title: "Blockchain",
        description: "Decentralised applications and verifiable integrations",
        href: "/marketings/services/blockchain-development",
        badge: "Growth",
        svgKey: "cloud-devops",
        imageSrc: "/images/mega-menu/services/cloud-devops.jpg",
        imageAlt: "Blockchain development preview",
      },
    ],
  },
  industries: {
    id: "industries",
    label: "INDUSTRIES",
    href: "/marketings/industries",
    layout: "compact",
    footerLabel: "EXPLORE ALL INDUSTRIES →",
    footerHref: "/marketings/industries",
    items: [
      {
        code: "01",
        title: "Healthcare",
        description: "Patient platforms, workflows and clinical data systems",
        href: "/marketings/industries/healthcare",
        badge: "Healthcare",
        svgKey: "healthcare",
        imageSrc: "/images/mega-menu/industries/healthcare.jpg",
        imageAlt: "Healthcare technology preview",
      },
      {
        code: "02",
        title: "Fintech",
        description: "Payments, dashboards and compliant financial products",
        href: "/marketings/industries/fintech",
        badge: "Fintech",
        svgKey: "fintech",
        imageSrc: "/images/mega-menu/industries/fintech.jpg",
        imageAlt: "Fintech and payments preview",
      },
      {
        code: "03",
        title: "Retail & E-commerce",
        description: "Storefronts, marketplaces and loyalty platforms",
        href: "/marketings/industries/e-commerce",
        badge: "Commerce",
        svgKey: "retail",
        imageSrc: "/images/mega-menu/industries/retail.jpg",
        imageAlt: "Retail and e-commerce preview",
      },
      {
        code: "04",
        title: "Education",
        description: "Learning platforms, portals and digital classrooms",
        href: "/marketings/industries/education",
        badge: "EdTech",
        svgKey: "approach",
        imageSrc: "/images/mega-menu/company/approach.jpg",
        imageAlt: "Education platforms preview",
      },
      {
        code: "05",
        title: "Real Estate & PropTech",
        description: "Property portals, booking engines and analytics",
        href: "/marketings/industries/real-estate-proptech",
        badge: "PropTech",
        svgKey: "iot",
        imageSrc: "/images/mega-menu/industries/iot.jpg",
        imageAlt: "Real Estate and PropTech preview",
      },
      {
        code: "06",
        title: "Travel & Hospitality",
        description: "Booking systems, guest apps and operations tools",
        href: "/marketings/industries/travel-hospitality",
        badge: "Hospitality",
        svgKey: "logistics",
        imageSrc: "/images/mega-menu/industries/logistics.jpg",
        imageAlt: "Travel and hospitality preview",
      },
      {
        code: "07",
        title: "Logistics & Supply Chain",
        description: "Real-time tracking, routing and dispatch platforms",
        href: "/marketings/industries/logistics",
        badge: "Logistics",
        svgKey: "logistics",
        imageSrc: "/images/mega-menu/industries/logistics.jpg",
        imageAlt: "Logistics and supply chain preview",
      },
      {
        code: "08",
        title: "Food & Grocery",
        description: "Ordering apps, inventory and last-mile delivery",
        href: "/marketings/industries/food-grocery",
        badge: "Commerce",
        svgKey: "retail",
        imageSrc: "/images/mega-menu/industries/retail.jpg",
        imageAlt: "Food and grocery preview",
      },
      {
        code: "09",
        title: "SaaS & Technology",
        description: "Multi-tenant products, APIs and AI-enabled platforms",
        href: "/marketings/industries/saas-technology",
        badge: "SaaS",
        svgKey: "saas",
        imageSrc: "/images/mega-menu/industries/saas.jpg",
        imageAlt: "SaaS and technology preview",
      },
    ],
  },
  company: {
    id: "company",
    label: "COMPANY",
    href: "/marketings/company",
    layout: "compact",
    footerLabel: "DISCUSS YOUR PROJECT →",
    footerHref: "/marketings/company/contact",
    items: [
      {
        code: "01",
        title: "Our Work",
        description: "Selected case studies and approved project notes",
        href: "/marketings/works",
        badge: "Portfolio",
        svgKey: "work",
        imageSrc: "/images/mega-menu/company/work.jpg",
        imageAlt: "Our work preview",
      },
      {
        code: "02",
        title: "About Us",
        description: "Who we are, our mission and how we partner",
        href: "/marketings/company/about",
        badge: "Company",
        svgKey: "working-with-us",
        imageSrc: "/images/mega-menu/company/working-with-us.jpg",
        imageAlt: "About Pelbrix preview",
      },
      {
        code: "03",
        title: "Our Approach",
        description: "Discover, define, design, build and evolve",
        href: "/marketings/company/approach",
        badge: "Process",
        svgKey: "approach",
        imageSrc: "/images/mega-menu/company/approach.jpg",
        imageAlt: "Our approach preview",
      },
      {
        code: "04",
        title: "Engagement Models",
        description: "Flexible collaboration built around your needs",
        href: "/marketings/company/engagement-models",
        badge: "Models",
        svgKey: "for-agencies",
        imageSrc: "/images/mega-menu/company/for-agencies.jpg",
        imageAlt: "Engagement models preview",
      },
      {
        code: "05",
        title: "Careers",
        description: "Join a senior-led engineering and design team",
        href: "/marketings/company/careers",
        badge: "Careers",
        svgKey: "join",
        imageSrc: "/images/mega-menu/company/join.jpg",
        imageAlt: "Careers at Pelbrix preview",
      },
      {
        code: "06",
        title: "FAQs",
        description: "Common questions about scope, IP and delivery",
        href: "/marketings/company/faqs",
        badge: "Help",
        svgKey: "why-not-hire",
        imageSrc: "/images/mega-menu/company/why-not-hire.jpg",
        imageAlt: "FAQs preview",
      },
      {
        code: "07",
        title: "Contact",
        description: "Tell us what you are working on",
        href: "/marketings/company/contact",
        badge: "Contact",
        svgKey: "notes",
        imageSrc: "/images/mega-menu/company/notes.jpg",
        imageAlt: "Contact Pelbrix preview",
      },
    ],
  },
};