export interface HeroMetric {
  label: string;
  href?: string;
}

export interface ServiceModule {
  code: string;
  title: string;
  tag: string;
  description: string;
  deliverable: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServicePageData {
  slug: string;
  category:
    | "Software Engineering"
    | "AI & Data"
    | "Design & Delivery"
    | "Growth & Partnerships";
  seoTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  offeringsTitle: string;
  offerings: string[];
  approachTitle: string;
  approachBody: string[];
  faqs: ServiceFaq[];
  ctaLabel: string;
  ctaHref: string;
  relatedSlugs: string[];
}

export const pelbrixHeroMeta = {
  metrics: [
    { label: "3 days to a written scope" },
    { label: "Week 6 first release live" },
    { label: "Senior-led teams" },
  ] satisfies HeroMetric[],
  origins:
    "PELBRIX TECHNOLOGIES · WYOMING, USA · DELIVERY CENTRE: LAHORE, PAKISTAN",
  scrollCue: "SCROLL ↓ THE ENGAGEMENT, IN FIVE BEATS",
  scrollTarget: "#services",
} as const;

export const pelbrixServices = {
  kicker: "CAPABILITIES // 01–06",
  heading: "Numbered delivery modules.",
  description:
    "Each engagement maps to a concrete artifact, owner, and verification check—no open-ended retainers.",
  outputLabel: "Output",
  ctaHref: "#audit",
  items: [
    {
      code: "01",
      title: "AI Systems & Agents",
      tag: "Production RAG",
      description:
        "Tool-calling workflows, retrieval pipelines, and automated evals with latency and hallucination guardrails.",
      deliverable: "Eval suite + deployed API",
    },
    {
      code: "02",
      title: "Core Software Builds",
      tag: "App Router",
      description:
        "Full-stack Next.js platforms, typed contracts, and role-based systems engineered for multi-year scale.",
      deliverable: "Production repo + CI gates",
    },
    {
      code: "03",
      title: "Diagnostic Audits",
      tag: "72-Hour SLA",
      description:
        "Deep-dive reviews of bottlenecks, database locks, cloud spend, and architecture risks with prioritized fixes.",
      deliverable: "Scored teardown + action plan",
    },
    {
      code: "04",
      title: "Design Systems",
      tag: "Single Source",
      description:
        "Tokenized CSS architectures, accessible primitives, and documentation that keep squads visually aligned.",
      deliverable: "Token layer + UI kit",
    },
    {
      code: "05",
      title: "Data & Telemetry",
      tag: "Observability",
      description:
        "Event schemas, audit trails, and real-time readiness dashboards so product decisions rely on proof.",
      deliverable: "Warehouse + live monitors",
    },
    {
      code: "06",
      title: "Legacy Modernization",
      tag: "Zero-Downtime",
      description:
        "Strangler-fig migrations from fragile monoliths to modular services without pausing customer traffic.",
      deliverable: "Phased cutover + rollback plan",
    },
  ] satisfies ServiceModule[],
} as const;

export const pelbrixServicePages: ServicePageData[] = [
  {
    slug: "custom-software-development",
    category: "Software Engineering",
    seoTitle: "Custom Software Development Services | Pelbrix",
    metaDescription:
      "Build tailored business software, internal tools, enterprise applications and integrations with Pelbrix's custom software development services.",
    h1: "Software designed for the way you work",
    intro:
      "When standard software no longer fits your business, every workaround costs time. We design and develop custom applications around your processes, users and technical environment, so your team can focus on work instead of managing disconnected tools.",
    offeringsTitle: "What we build",
    offerings: [
      "Business management systems, dashboards and role-based portals",
      "Customer relationship management and operational applications",
      "Internal workflow, approvals and reporting tools",
      "REST APIs, system integrations and backend services",
      "Enterprise applications and modular software architectures",
    ],
    approachTitle: "A better foundation for growth",
    approachBody: [
      "A successful business application must do more than handle today's requests. We consider how data is structured, how permissions are enforced, how services communicate and how new requirements can be introduced.",
      "We work with your team to understand manual processes, edge cases and dependencies before choosing the technology. Each release can then be checked against agreed acceptance criteria.",
    ],
    faqs: [
      {
        question: "Can you integrate with my current software?",
        answer:
          "Yes, subject to the existing systems' interfaces, access and technical constraints. We review those dependencies before committing to an integration.",
      },
      {
        question: "Will the software belong to us?",
        answer:
          "Ownership, third-party licences and handover are defined in your project agreement.",
      },
    ],
    ctaLabel: "Build Your Custom Software",
    ctaHref: "/marketings/audits",
    relatedSlugs: [
      "ui-ux-design",
      "cloud-devops",
      "quality-assurance-testing",
      "software-modernisation",
    ],
  },
  {
    slug: "web-development",
    category: "Software Engineering",
    seoTitle: "Web Application Development Services | Pelbrix",
    metaDescription:
      "Develop responsive web applications, customer portals, dashboards and secure business platforms tailored to your users and technical requirements.",
    h1: "Web applications that work where your users do",
    intro:
      "A useful web product should feel straightforward, even when the business logic behind it is complex. Pelbrix builds web applications with clear interfaces, dependable APIs and a technical foundation that supports ongoing changes.",
    offeringsTitle: "What we develop",
    offerings: [
      "Customer and employee portals",
      "Business dashboards and administration panels",
      "Marketplaces, booking platforms and e-commerce experiences",
      "Progressive web apps and responsive application interfaces",
      "Backend services, third-party integrations and authentication",
    ],
    approachTitle: "Built for everyday use",
    approachBody: [
      "We plan around real journeys: signing in, finding information, completing a transaction or returning to unfinished work. We consider responsive layouts, accessibility, loading behaviour, validation and error recovery alongside the architecture.",
      "For web products that already exist, we can review bottlenecks, integration challenges and frontend behaviour before recommending improvements.",
    ],
    faqs: [
      {
        question: "Do you build both frontend and backend?",
        answer:
          "We can scope complete web applications, including interfaces, server-side services, databases and integrations.",
      },
      {
        question: "Can you improve an existing web platform?",
        answer:
          "Yes. We start by reviewing the current application, technical risks and priority issues.",
      },
    ],
    ctaLabel: "Build Your Web Application",
    ctaHref: "/marketings/audits",
    relatedSlugs: [
      "custom-software-development",
      "ui-ux-design",
      "quality-assurance-testing",
      "saas-development",
    ],
  },
  {
    slug: "mobile-app-development",
    category: "Software Engineering",
    seoTitle: "iOS & Android Mobile App Development | Pelbrix",
    metaDescription:
      "Design and build mobile applications for iOS and Android with user-focused experiences, reliable integrations and practical release planning.",
    h1: "Mobile experiences that fit into people's lives",
    intro:
      "Users expect mobile apps to respond quickly, make important actions obvious and work across the devices they use. We design and build mobile software for everyday needs, from customer-facing services to tools used by employees in the field.",
    offeringsTitle: "What we build",
    offerings: [
      "iOS and Android applications",
      "Cross-platform mobile products",
      "Customer apps, marketplaces and service booking tools",
      "Business, field operations and workforce applications",
      "Mobile integrations, notifications and account management",
    ],
    approachTitle: "A considered mobile approach",
    approachBody: [
      "We map the situations in which people will use your app: on the move, with limited connectivity or while completing time-sensitive tasks. Decisions such as native versus cross-platform development, offline support, data synchronisation and device permissions depend on those scenarios.",
      "We plan for testing on representative devices and screen sizes, app store preparation and future operating system updates.",
    ],
    faqs: [
      {
        question: "Can one codebase support both iOS and Android?",
        answer:
          "Often, yes. We recommend a cross-platform or native approach after reviewing required device features, performance and maintenance needs.",
      },
      {
        question: "Do you help with publishing the app?",
        answer:
          "App store preparation and release assistance can be included in the agreed scope; approval remains with the relevant store.",
      },
    ],
    ctaLabel: "Discuss Your Mobile App",
    ctaHref: "/marketings/audits",
    relatedSlugs: [
      "web-development",
      "ui-ux-design",
      "custom-software-development",
      "quality-assurance-testing",
    ],
  },
  {
    slug: "saas-development",
    category: "Software Engineering",
    seoTitle: "SaaS Product & MVP Development | Pelbrix",
    metaDescription:
      "Bring your SaaS idea to market with product discovery, MVP development, multi-tenant architecture, billing and scalable software engineering.",
    h1: "Build a SaaS product worth coming back to",
    intro:
      "Launching a SaaS platform is not just a development milestone. It is the beginning of an ongoing relationship with customers. Pelbrix helps founders and product teams define a useful first release and build a platform that can evolve as usage and expectations grow.",
    offeringsTitle: "What we develop",
    offerings: [
      "MVPs and proof-of-concept applications",
      "Multi-tenant and organisation-based platforms",
      "Account onboarding, access control and administration",
      "Subscription, billing and payment integrations",
      "Reporting dashboards and third-party integrations",
    ],
    approachTitle: "Start with what matters",
    approachBody: [
      "We help separate the features needed to validate the product from those that can wait. In development, we consider tenant isolation, account lifecycle, subscription states, permissions, data changes and operational visibility.",
      "As the platform gains traction, improvements can be guided by actual user feedback, operational needs and product metrics.",
    ],
    faqs: [
      {
        question: "Can you build only the MVP?",
        answer:
          "Yes. We can define a focused first release and leave later features on a prioritised roadmap.",
      },
      {
        question: "Can you take over an existing SaaS product?",
        answer:
          "We can assess its architecture, backlog, deployment process and current risks before planning the next release.",
      },
    ],
    ctaLabel: "Plan Your SaaS Product",
    ctaHref: "/marketings/audits",
    relatedSlugs: [
      "custom-software-development",
      "ai-development",
      "cloud-devops",
      "dedicated-development-teams",
    ],
  },
  {
    slug: "software-modernisation",
    category: "Software Engineering",
    seoTitle: "Legacy Software Modernisation & Support | Pelbrix",
    metaDescription:
      "Modernise existing applications, improve maintainability and plan safer migrations with software assessment, refactoring and ongoing support.",
    h1: "Improve the software your business already relies on",
    intro:
      "Older systems often contain years of valuable business knowledge. The challenge is preserving that functionality while making the software easier to maintain, integrate and extend.",
    offeringsTitle: "Where we can help",
    offerings: [
      "Technical assessments and architecture reviews",
      "Refactoring complex or fragile codebases",
      "Framework, dependency and platform upgrades",
      "API extraction and migration of legacy components",
      "Database and cloud migration planning",
      "Ongoing maintenance, issue resolution and enhancements",
    ],
    approachTitle: "Change without unnecessary disruption",
    approachBody: [
      "We assess the current system before proposing a replacement. That means understanding the behaviours users rely on, mapping integrations, identifying risks and agreeing which parts need attention first.",
      "Where a migration is required, we define validation, rollback considerations and ownership of data.",
    ],
    faqs: [
      {
        question: "Do we need to rebuild everything?",
        answer:
          "Not necessarily. Depending on the system, a targeted upgrade, refactor or interface change may be more practical.",
      },
      {
        question: "Can you maintain a product built by another team?",
        answer:
          "We can review the available code, documentation, infrastructure and support needs to determine the right arrangement.",
      },
    ],
    ctaLabel: "Review Your Existing System",
    ctaHref: "/marketings/audits",
    relatedSlugs: [
      "custom-software-development",
      "cloud-devops",
      "quality-assurance-testing",
    ],
  },
  {
    slug: "ai-development",
    category: "AI & Data",
    seoTitle: "AI Development & Integration Services | Pelbrix",
    metaDescription:
      "Build AI-powered applications, intelligent assistants, document processing and predictive solutions around practical business needs.",
    h1: "Put artificial intelligence to work on real business problems",
    intro:
      "AI is most valuable when it helps people complete a task more effectively. Pelbrix develops and integrates AI capabilities into software, focusing on the workflow, quality of the available data and the conditions under which the technology will be used.",
    offeringsTitle: "AI solutions we can explore",
    offerings: [
      "Intelligent assistants and conversational applications",
      "Document extraction, classification and summarisation",
      "Search and question answering across approved business information",
      "Recommendation and predictive analytics features",
      "AI-enabled customer support and operational tools",
      "Integration of AI models into existing products",
    ],
    approachTitle: "Useful AI starts with a clear purpose",
    approachBody: [
      "We identify what the system should do, what information it can access and how the result will be evaluated. A prototype can help establish whether AI is appropriate before a larger implementation is planned.",
      "For production features, we consider privacy, access controls, accuracy checks, cost, response time and what happens when the system cannot produce a reliable answer.",
    ],
    faqs: [
      {
        question: "Do we need to train our own AI model?",
        answer:
          "Not always. Existing models and carefully designed integrations may address the requirement. We review the options before recommending an approach.",
      },
      {
        question: "Can AI be added to existing software?",
        answer:
          "Yes, where data access, integrations and the application architecture allow it.",
      },
    ],
    ctaLabel: "Explore AI for Your Business",
    ctaHref: "/marketings/audits",
    relatedSlugs: ["ai-agents-automation", "data-analytics", "saas-development"],
  },
  {
    slug: "ai-agents-automation",
    category: "AI & Data",
    seoTitle: "Custom AI Agents & Business Automation | Pelbrix",
    metaDescription:
      "Build AI agents and workflow automation that connect business systems, reduce repetitive work and keep people in control of important decisions.",
    h1: "Make repetitive work take less of your team's time",
    intro:
      "Many business processes involve the same steps: checking a record, finding information, classifying a request, updating a system and notifying the next person. We build connected automation and AI-assisted workflows designed around those tasks.",
    offeringsTitle: "What we can automate",
    offerings: [
      "Customer enquiry routing and assisted responses",
      "Document intake and information extraction",
      "CRM updates, reporting and internal notifications",
      "Knowledge search and employee support workflows",
      "Multi-step AI agents that use business tools under defined permissions",
      "Approval, escalation and exception-handling workflows",
    ],
    approachTitle: "Design for control, not unchecked autonomy",
    approachBody: [
      "We start by mapping the workflow, the tools involved and the rules that govern each action. Well-designed automation makes normal paths efficient while making exceptions visible.",
      "Not every task needs an AI agent. Predictable, rule-based work is often better handled by conventional automation.",
    ],
    faqs: [
      {
        question: "Can agents connect to our existing tools?",
        answer:
          "We assess APIs, access permissions and available integrations before defining the workflow.",
      },
      {
        question: "Can an agent act without human approval?",
        answer:
          "This depends on the task and risk. We recommend appropriate restrictions and review points for consequential actions.",
      },
    ],
    ctaLabel: "Map an Automation Opportunity",
    ctaHref: "/marketings/audits",
    relatedSlugs: [
      "ai-development",
      "custom-software-development",
      "data-analytics",
    ],
  },
  {
    slug: "data-analytics",
    category: "AI & Data",
    seoTitle: "Data Engineering & Business Analytics | Pelbrix",
    metaDescription:
      "Connect business data, develop reporting pipelines and build analytics dashboards that help teams understand performance and operations.",
    h1: "Make business information easier to trust and use",
    intro:
      "When data is spread across systems, spreadsheets and manual reports, getting an accurate answer takes too long. We help businesses connect relevant sources, structure information and develop reporting that supports everyday decisions.",
    offeringsTitle: "What we can build",
    offerings: [
      "Data integrations and scheduled processing workflows",
      "Operational and management dashboards",
      "Reporting systems and business intelligence applications",
      "Data transformation, validation and reconciliation tools",
      "Analytics foundations for AI-enabled products",
    ],
    approachTitle: "Start with the decisions the data needs to support",
    approachBody: [
      "We define which information matters, who needs it and how frequently it must be updated. We also consider data ownership, metric definitions, quality checks and access permissions.",
      "A dashboard is only useful if people understand what its numbers represent. We work towards clear definitions and traceable data flows.",
    ],
    faqs: [
      {
        question: "Can you connect data from multiple systems?",
        answer:
          "We can assess the available connectors and APIs, data formats and access restrictions.",
      },
      {
        question: "Can this support future AI initiatives?",
        answer:
          "A reliable, well-governed data foundation can support AI use cases. Suitability depends on the information and the required outcome.",
      },
    ],
    ctaLabel: "Discuss Your Data Challenge",
    ctaHref: "/marketings/audits",
    relatedSlugs: [
      "ai-development",
      "custom-software-development",
      "cloud-devops",
    ],
  },
  {
    slug: "ui-ux-design",
    category: "Design & Delivery",
    seoTitle: "UI/UX & Digital Product Design Services | Pelbrix",
    metaDescription:
      "Design intuitive digital products with user research, UX strategy, interactive prototypes, interface design and consistent design systems.",
    h1: "Design that makes complicated things feel simple",
    intro:
      "A good interface helps people find what they need, understand their options and finish a task without friction. We design experiences informed by user behaviour, business requirements and the technical realities of the product.",
    offeringsTitle: "Our design services",
    offerings: [
      "Product discovery, user research and experience mapping",
      "Information architecture, user flows and wireframes",
      "Web, mobile and dashboard interface design",
      "Interactive prototypes and usability review",
      "Responsive design systems and reusable components",
      "Design handoff and collaboration with developers",
    ],
    approachTitle: "From questions to usable screens",
    approachBody: [
      "We start by identifying users, key tasks and the problems in the current experience. Wireframes make navigation and workflow decisions visible early.",
      "A design system helps products grow without recreating every interface from scratch.",
    ],
    faqs: [
      {
        question: "Can you design without developing the product?",
        answer:
          "Yes. Design can be a standalone engagement with an agreed deliverable and handoff.",
      },
      {
        question: "Can you redesign an existing application?",
        answer:
          "We can review current user journeys, interface consistency and priority friction points before proposing changes.",
      },
    ],
    ctaLabel: "Design a Better Experience",
    ctaHref: "/marketings/audits",
    relatedSlugs: [
      "web-development",
      "mobile-app-development",
      "saas-development",
    ],
  },
  {
    slug: "cloud-devops",
    category: "Design & Delivery",
    seoTitle: "Cloud & DevOps Engineering Services | Pelbrix",
    metaDescription:
      "Improve software delivery and infrastructure with cloud architecture, CI/CD, containerisation, observability and practical DevOps support.",
    h1: "Make reliable delivery part of everyday engineering",
    intro:
      "Software teams should be able to release improvements with confidence. Pelbrix helps design and improve the infrastructure, deployment processes and operational practices that support applications throughout their lifecycle.",
    offeringsTitle: "Our cloud and DevOps capabilities",
    offerings: [
      "Cloud architecture and infrastructure planning",
      "Continuous integration and continuous delivery pipelines",
      "Containerisation and environment configuration",
      "Infrastructure automation and configuration management",
      "Application monitoring, logging and alerting",
      "Backup, recovery and cloud cost review",
    ],
    approachTitle: "Build an operating environment your team understands",
    approachBody: [
      "We review the way code moves from development to production, dependencies are managed and failures are detected.",
      "Cloud infrastructure is not one-size-fits-all. We consider workload patterns, data responsibilities, service availability, maintainability and cost.",
    ],
    faqs: [
      {
        question: "Can you improve our current cloud setup?",
        answer:
          "Yes. We can assess infrastructure, deployment workflows and operational bottlenecks before recommending changes.",
      },
      {
        question: "Do you provide ongoing DevOps support?",
        answer:
          "Support arrangements can be planned according to coverage needs, responsibilities and the agreed service scope.",
      },
    ],
    ctaLabel: "Improve Your Delivery Pipeline",
    ctaHref: "/marketings/audits",
    relatedSlugs: [
      "custom-software-development",
      "software-modernisation",
      "quality-assurance-testing",
    ],
  },
  {
    slug: "quality-assurance-testing",
    category: "Design & Delivery",
    seoTitle: "Software QA & Test Automation Services | Pelbrix",
    metaDescription:
      "Strengthen product quality with functional testing, regression testing, API validation, performance testing and maintainable test automation.",
    h1: "Catch problems before your customers do",
    intro:
      "Quality assurance is more than checking that a feature opens. It means understanding what could go wrong, testing important business behaviours and providing useful evidence before release.",
    offeringsTitle: "Testing services",
    offerings: [
      "Functional and exploratory testing",
      "Regression and end-to-end testing",
      "API and integration testing",
      "Cross-browser and mobile compatibility testing",
      "Performance and load testing within agreed scope",
      "Test automation and continuous integration support",
    ],
    approachTitle: "Testing guided by risk",
    approachBody: [
      "We identify critical user journeys, business rules and system boundaries. Test scenarios cover normal actions, invalid inputs, permission differences and failure handling.",
      "Clear defect reports explain the issue, expected behaviour and reproduction steps.",
    ],
    faqs: [
      {
        question: "Can you test software developed by another agency?",
        answer:
          "Yes. Access, environments, requirements and acceptance criteria are established before testing begins.",
      },
      {
        question: "Should every test be automated?",
        answer:
          "No. Some scenarios are better explored manually; frequent, stable regression checks are often good automation candidates.",
      },
    ],
    ctaLabel: "Strengthen Product Quality",
    ctaHref: "/marketings/audits",
    relatedSlugs: [
      "web-development",
      "mobile-app-development",
      "cloud-devops",
    ],
  },
  {
    slug: "dedicated-development-teams",
    category: "Growth & Partnerships",
    seoTitle: "Dedicated Development Teams & IT Staff Augmentation | Pelbrix",
    metaDescription:
      "Extend your engineering capacity with dedicated software developers, designers, QA and cloud specialists aligned with your technology needs.",
    h1: "Add the right people to the work that matters",
    intro:
      "Hiring every specialist in-house can slow down a growing product team. Pelbrix offers a flexible way to extend your engineering capacity or assemble a team around a defined product challenge.",
    offeringsTitle: "Technical roles",
    offerings: [
      "Backend, frontend and full-stack software engineers",
      "Mobile application developers",
      "AI and automation engineers",
      "UI/UX and digital product designers",
      "QA engineers and test automation specialists",
      "Cloud and DevOps engineers",
    ],
    approachTitle: "Collaborate the way your team already works",
    approachBody: [
      "We first understand the technical environment, level of responsibility and expected deliverables. For team augmentation, specialists can work with your existing repositories, tools and ceremonies under agreed arrangements.",
      "The right fit depends on skills, communication and ownership.",
    ],
    faqs: [
      {
        question: "Can dedicated developers join our existing tools and sprints?",
        answer:
          "Yes. Team augmentation arrangements are set up around your repositories, workflows and communication cadence.",
      },
    ],
    ctaLabel: "Build Your Team",
    ctaHref: "/marketings/audits",
    relatedSlugs: [
      "custom-software-development",
      "saas-development",
      "cloud-devops",
    ],
  },
  {
    slug: "wordpress-development",
    category: "Growth & Partnerships",
    seoTitle: "WordPress Development Services | Pelbrix",
    metaDescription:
      "Fast, secure, and maintainable WordPress websites, custom block themes, and CMS integrations engineered for business goals.",
    h1: "WordPress websites that teams can actually manage",
    intro:
      "A business site should support campaigns, landing pages, and content updates without breaking layouts or slowing down loads. We build custom WordPress architectures with clean editing workflows and predictable maintenance.",
    offeringsTitle: "What we build",
    offerings: [
      "Custom block themes and reusable component libraries",
      "Marketing sites, editorial hubs, and resource portals",
      "Performance tuning, caching, and Core Web Vitals cleanup",
      "CRM, form, analytics, and webhook integrations",
      "Safe migrations, security hardening, and staging workflows",
    ],
    approachTitle: "Structure before plugins",
    approachBody: [
      "We map content types, permissions, and component boundaries before touching templates so editors do not rely on fragile page-builder workarounds.",
      "Every release includes backup verification, redirect parity checks, and clear handover notes for your team.",
    ],
    faqs: [
      {
        question: "Can you migrate our current site without losing search rankings?",
        answer:
          "Yes, subject to URL mapping, metadata and canonical parity, redirect rules, and post-cutover indexing checks.",
      },
      {
        question: "Do you build custom themes instead of heavy page builders?",
        answer:
          "Where long-term speed and maintainability matter, we recommend custom theme or block architecture over bloated builders.",
      },
    ],
    ctaLabel: "Discuss Your WordPress Build",
    ctaHref: "/marketings/audits",
    relatedSlugs: [
      "web-development",
      "seo-digital-marketing",
      "ui-ux-design",
    ],
  },
  {
    slug: "seo-digital-marketing",
    category: "Growth & Partnerships",
    seoTitle: "SEO & Digital Marketing Services | Pelbrix",
    metaDescription:
      "Technical SEO, search architecture, conversion improvements, and measurable digital marketing workflows that turn traffic into enquiries.",
    h1: "Turn search visibility into qualified enquiries",
    intro:
      "Traffic only matters when the right buyers find the right pages and can act on them. We pair technical SEO and site structure with conversion and tracking discipline.",
    offeringsTitle: "Where we focus",
    offerings: [
      "Technical SEO audits, crawlability, indexation, and structured data",
      "Service, industry, and comparison page architecture",
      "Internal linking, canonical hygiene, and Core Web Vitals fixes",
      "Landing-page conversion improvements and form friction reviews",
      "Event tracking, attribution setup, and reporting cadences",
    ],
    approachTitle: "Engineering-led search improvements",
    approachBody: [
      "We start with templates, rendering, internal links, and search intent gaps rather than generic checklists.",
      "Changes are prioritised by effort, risk, and commercial relevance so teams can verify impact over time.",
    ],
    faqs: [
      {
        question: "How quickly do SEO changes show results?",
        answer:
          "Technical fixes and indexing improvements can appear in weeks; rankings and pipeline typically compound over months.",
      },
      {
        question: "Can you work directly with our Next.js or CMS codebase?",
        answer:
          "Yes. We can ship pull requests and content updates alongside your team or provide scoped implementation specs.",
      },
    ],
    ctaLabel: "Review Your Growth Setup",
    ctaHref: "/marketings/audits",
    relatedSlugs: [
      "wordpress-development",
      "web-development",
      "data-analytics",
    ],
  },
  {
    slug: "blockchain-development",
    category: "Growth & Partnerships",
    seoTitle: "Blockchain Development Services | Pelbrix",
    metaDescription:
      "Smart contracts, verifiable integrations, wallet flows, and backend indexing engineered with clear security and operational boundaries.",
    h1: "Verifiable systems where trust needs proof",
    intro:
      "On-chain components should solve a concrete settlement, provenance, or custody problem—not add complexity to standard CRUD workflows. We build practical integrations around clear risk boundaries.",
    offeringsTitle: "What we deliver",
    offerings: [
      "Smart contracts, access controls, and protocol integrations",
      "Event indexers, RPC fallbacks, and reconciliation services",
      "Wallet connection flows, signing UX, and web app integration",
      "Multi-sig operational tooling, alerts, and runbooks",
      "Testnet simulation suites and audit-readiness preparation",
    ],
    approachTitle: "Scope the trust boundary first",
    approachBody: [
      "Before writing contracts, we separate what belongs on-chain from off-chain databases, APIs, and human approval gates.",
      "We plan for failure modes, reorgs, gas constraints, and independent security reviews prior to mainnet rollout.",
    ],
    faqs: [
      {
        question: "Do you handle external smart contract audits?",
        answer:
          "We prepare documented codebases, test suites, and threat models, and coordinate with specialist auditors before launch.",
      },
      {
        question: "Which chains do you typically support?",
        answer:
          "EVM-compatible networks and L2s are most common, chosen based on finality, tooling, and user requirements.",
      },
    ],
    ctaLabel: "Discuss Blockchain Scope",
    ctaHref: "/marketings/audits",
    relatedSlugs: [
      "custom-software-development",
      "cloud-devops",
      "quality-assurance-testing",
    ],
  },
];

export function getServiceBySlug(slug: string) {
  return pelbrixServicePages.find((s) => s.slug === slug);
}