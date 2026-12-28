export interface IndustryFaq {
    question: string;
    answer: string;
  }
  
  export interface IndustryPageData {
    slug: string;
    aliases?: string[];
    badge: string;
    seoTitle: string;
    metaDescription: string;
    h1: string;
    intro: string;
    focusAreas: string[];
    outcomes: string[];
    faqs: IndustryFaq[];
    ctaLabel: string;
    ctaHref: string;
  }
  
  export const pelbrixIndustryPages: IndustryPageData[] = [
    {
      slug: "healthcare",
      aliases: ["healthcare-and-life-sciences"],
      badge: "Healthcare",
      seoTitle: "Healthcare Software & AI Solutions | Pelbrix",
      metaDescription:
        "Patient portals, clinical workflows, interoperability integrations, and data systems built for healthcare teams.",
      h1: "Software for regulated care without friction",
      intro:
        "Clinicians and operations teams lose hours to disconnected portals and manual handoffs. We build dependable workflows, audit trails, and integrations around clear compliance boundaries.",
      focusAreas: [
        "Patient and provider portals with role-based access",
        "Scheduling, intake, and referral coordination tools",
        "HL7/FHIR and lab/pharmacy API integrations",
        "Document extraction and triage review queues",
      ],
      outcomes: [
        "Fewer manual transcription and reconciliation steps",
        "Traceable audit logs and permission controls",
        "Faster rollout of internal operational tools",
      ],
      faqs: [
        {
          question: "Do you handle compliance and data residency requirements?",
          answer:
            "We architect around your required region, encryption, and BAA/DPA boundaries before production rollout.",
        },
      ],
      ctaLabel: "Discuss Healthcare Scope",
      ctaHref: "/marketings/audits",
    },
    {
      slug: "fintech",
      aliases: ["fintech-and-payments"],
      badge: "Fintech",
      seoTitle: "Fintech & Payments Engineering | Pelbrix",
      metaDescription:
        "Payment flows, ledger reconciliation, risk dashboards, and compliant financial platforms engineered for reliability.",
      h1: "Financial systems where reconciliation cannot drift",
      intro:
        "Settlement, webhooks, and multi-currency states fail loudly when idempotency is an afterthought. We scope payment and reporting systems for auditability.",
      focusAreas: [
        "Checkout, payout, and merchant onboarding flows",
        "Double-entry ledgers and automated reconciliation",
        "Fraud/review queues and operational dashboards",
        "Banking, KYC, and accounting API integrations",
      ],
      outcomes: [
        "Idempotent webhook and settlement processing",
        "Clearer finance and support dispute resolution",
        "Predictable release gates for sensitive changes",
      ],
      faqs: [
        {
          question: "Can you integrate with existing PSPs or core banking APIs?",
          answer:
            "Yes, after reviewing sandbox constraints, webhook retries, and reconciliation rules.",
        },
      ],
      ctaLabel: "Discuss Fintech Scope",
      ctaHref: "/marketings/audits",
    },
    {
      slug: "e-commerce",
      aliases: ["retail-and-e-commerce"],
      badge: "Commerce",
      seoTitle: "Retail & E-Commerce Engineering | Pelbrix",
      metaDescription:
        "High-converting storefronts, inventory sync, loyalty systems, and marketplace backends built for peak traffic.",
      h1: "Commerce platforms built for peak and repeat orders",
      intro:
        "Promo spikes expose every lock, cache miss, and stock race condition. We engineer storefronts, OMS integrations, and loyalty mechanics that hold up under load.",
      focusAreas: [
        "Headless storefronts, bundles, and checkout flows",
        "Real-time inventory, ERP, and warehouse sync",
        "Loyalty, referral, and repeat-purchase systems",
        "Search, merchandising, and attribution telemetry",
      ],
      outcomes: [
        "Lower checkout drop-off and cart latency",
        "Accurate stock visibility across channels",
        "Repeatable campaign launches without downtime",
      ],
      faqs: [
        {
          question: "Do you work with existing commerce backends?",
          answer:
            "Yes—we can extend custom APIs or modernize specific checkout and catalog services.",
        },
      ],
      ctaLabel: "Discuss Commerce Scope",
      ctaHref: "/marketings/audits",
    },
    {
      slug: "education",
      badge: "EdTech",
      seoTitle: "Education & EdTech Platforms | Pelbrix",
      metaDescription:
        "Learning portals, assessment workflows, cohort management, and analytics for schools and training providers.",
      h1: "Learning tools that keep cohorts moving",
      intro:
        "From admissions to progress tracking, education software needs clear permissions, reliable media/session delivery, and low-friction reporting.",
      focusAreas: [
        "Student, instructor, and admin portals",
        "Course delivery, assessments, and certification",
        "Billing, scholarships, and seat provisioning",
        "Completion and engagement analytics",
      ],
      outcomes: [
        "Less admin overhead per cohort launch",
        "Consistent access across web and mobile",
        "Clear reporting for instructors and leadership",
      ],
      faqs: [
        {
          question: "Can you support SSO and institutional roles?",
          answer:
            "Yes, we design RBAC and identity integrations around your tenant model.",
        },
      ],
      ctaLabel: "Discuss EdTech Scope",
      ctaHref: "/marketings/audits",
    },
    {
      slug: "real-estate-proptech",
      badge: "PropTech",
      seoTitle: "Real Estate & PropTech Software | Pelbrix",
      metaDescription:
        "Property portals, leasing workflows, inspection apps, and portfolio analytics for real estate operators.",
      h1: "PropTech workflows from listing to handover",
      intro:
        "Property operations span listings, viewings, leases, maintenance tickets, and owner statements. We unify those handoffs into one system.",
      focusAreas: [
        "Searchable portals, map views, and inquiry routing",
        "Digital leasing, inspections, and work orders",
        "Owner/tenant ledgers and document vaults",
        "CRM, MLS, and accounting integrations",
      ],
      outcomes: [
        "Faster lead-to-viewing and renewal cycles",
        "Fewer missed maintenance SLAs",
        "Portfolio-wide reporting without spreadsheets",
      ],
      faqs: [
        {
          question: "Can you build both web portals and field apps?",
          answer:
            "Yes, including offline-tolerant inspection and maintenance checklists.",
        },
      ],
      ctaLabel: "Discuss PropTech Scope",
      ctaHref: "/marketings/audits",
    },
    {
      slug: "travel-hospitality",
      badge: "Hospitality",
      seoTitle: "Travel & Hospitality Platforms | Pelbrix",
      metaDescription:
        "Booking engines, guest apps, dynamic inventory, and operations tools for travel and hospitality brands.",
      h1: "Booking and guest flows without double-holds",
      intro:
        "Availability locks, cancellations, and partner feeds break easily under concurrency. We build reservation and guest-experience systems with strict state rules.",
      focusAreas: [
        "Booking flows, add-ons, and modification rules",
        "Guest check-in, messaging, and itinerary apps",
        "Channel, PMS, and payment integrations",
        "Occupancy and revenue operations dashboards",
      ],
      outcomes: [
        "Cleaner inventory state across channels",
        "Reduced support load on itinerary changes",
        "Faster mobile check-in and upsell paths",
      ],
      faqs: [
        {
          question: "Can you integrate third-party inventory or GDS/PMS feeds?",
          answer:
            "We scope caching, rate limits, and fallback states before committing to SLAs.",
        },
      ],
      ctaLabel: "Discuss Hospitality Scope",
      ctaHref: "/marketings/audits",
    },
    {
      slug: "logistics",
      aliases: ["logistics-travel-and-marketplaces"],
      badge: "Logistics",
      seoTitle: "Logistics & Supply Chain Systems | Pelbrix",
      metaDescription:
        "Dispatch consoles, shipment tracking, route workflows, and marketplace matching for logistics operators.",
      h1: "Dispatch and tracking built for live exceptions",
      intro:
        "Static spreadsheets hide delays until customers escalate. We build live status pipelines, driver/operator consoles, and exception alerts.",
      focusAreas: [
        "Real-time shipment, fleet, and milestone tracking",
        "Dispatch, assignment, and SLA escalation tools",
        "Carrier, customs, and ERP integrations",
        "Proof-of-delivery and billing reconciliation",
      ],
      outcomes: [
        "Earlier visibility into delays and bottlenecks",
        "Higher on-time delivery and assignment speed",
        "Cleaner invoicing tied to verified events",
      ],
      faqs: [
        {
          question: "Do you support real-time updates and mobile drivers?",
          answer:
            "Yes, using event-driven APIs, WebSockets/polling, and resilient queues.",
        },
      ],
      ctaLabel: "Discuss Logistics Scope",
      ctaHref: "/marketings/audits",
    },
    {
      slug: "food-grocery",
      badge: "Commerce",
      seoTitle: "Food & Grocery Delivery Platforms | Pelbrix",
      metaDescription:
        "Ordering apps, dark-store picking, substitution flows, and last-mile operations for food and grocery brands.",
      h1: "High-frequency ordering with realistic fulfillment",
      intro:
        "Grocery and food margins depend on picker speed, smart substitutions, and tight delivery windows—not just a pretty storefront.",
      focusAreas: [
        "Web and mobile ordering with basket rules",
        "Picking, packing, and substitution workflows",
        "Slot capacity, zone routing, and courier dispatch",
        "Promo engines and retention cohorts",
      ],
      outcomes: [
        "Fewer out-of-stock cancellations",
        "Faster picker and courier turnarounds",
        "Higher repeat order frequency",
      ],
      faqs: [
        {
          question: "Can you support multi-store or dark-store inventory?",
          answer:
            "Yes, with store-scoped catalogs and reservation windows.",
        },
      ],
      ctaLabel: "Discuss Food & Grocery Scope",
      ctaHref: "/marketings/audits",
    },
    {
      slug: "saas-technology",
      aliases: ["saas-platforms-and-ai-products"],
      badge: "SaaS",
      seoTitle: "SaaS & AI Product Engineering | Pelbrix",
      metaDescription:
        "Multi-tenant architecture, usage billing, APIs, and AI-enabled workflows for SaaS and technology companies.",
      h1: "Multi-tenant SaaS and AI features that ship safely",
      intro:
        "We help SaaS teams move from prototype to enterprise-ready tenants—covering auth, metering, evals, and release velocity.",
      focusAreas: [
        "Multi-tenant orgs, SSO/RBAC, and audit trails",
        "Usage-based billing, entitlements, and webhooks",
        "RAG, agent workflows, and evaluation harnesses",
        "Developer APIs, SDKs, and self-serve onboarding",
      ],
      outcomes: [
        "Enterprise readiness without stalling roadmap",
        "Measurable AI quality and cost guardrails",
        "Faster time-to-value for new signups",
      ],
      faqs: [
        {
          question: "Can you embed with our existing product squad?",
          answer:
            "Yes—we regularly pair on core architecture, AI features, or migrations.",
        },
      ],
      ctaLabel: "Discuss SaaS Scope",
      ctaHref: "/marketings/audits",
    },
  ];
  
  export function getIndustryBySlug(slug: string): IndustryPageData | undefined {
    return pelbrixIndustryPages.find(
      (item) => item.slug === slug || item.aliases?.includes(slug)
    );
  }