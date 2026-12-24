"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import { ChevronDown } from "lucide-react";

import { pelbrixMegaMenus, toSlug } from "@/content-data/pelbrix";

const HEADER_HEIGHT = 44; // Har stacked card header ki approx height
const DECK_TOP = 72; // Navbar (64px) + slight gap

interface ServiceDetailMeta {
  model: string;
  headline: string;
  summary: string;
  goodFor: string[];
  stack: string[];
  pillars: { title: string; detail: string }[];
}

const SERVICE_META: Record<string, ServiceDetailMeta> = {
  "01": {
    model: "BUILT · FIXED SCOPE PER INCREMENT",
    headline: "Production software scoped in bounded increments",
    summary:
      "Clear architecture, weekly demos, and clean repository handover so your team owns the system without vendor lock-in.",
    goodFor: [
      "Greenfield SaaS builds with real launch dates",
      "Internal tools replacing fragile spreadsheets",
      "MVPs that need to survive real traffic",
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Docker", "REST / GraphQL"],
    pillars: [
      { title: "One codebase", detail: "Shared types end to end." },
      { title: "CI guarded", detail: "Tests run on every PR." },
      { title: "Clean handover", detail: "Runbooks & docs included." },
    ],
  },
  "02": {
    model: "EMBEDDED · MONTHLY, PER ENGINEER",
    headline: "Senior engineers embedded inside your existing rituals",
    summary:
      "Plug directly into your Slack, Jira, and PR review loop without agency bureaucracy or months of recruiting.",
    goodFor: [
      "Closing a critical backend or frontend gap",
      "Unblocking a stalled roadmap before fundraising",
      "Adding senior review capacity fast",
    ],
    stack: ["React", "TypeScript", "Go", "Python", "AWS", "Linear / Jira"],
    pillars: [
      { title: "Same rituals", detail: "Your standups & repos." },
      { title: "Zero ramp drag", detail: "Shipping in week one." },
      { title: "Flexible taper", detail: "Scale down cleanly." },
    ],
  },
  "03": {
    model: "DATA & AI · PROJECT OR RETAINED",
    headline: "Pipelines and reporting people stop arguing with",
    summary:
      "Canonical warehouse models, automated freshness checks, and auditable metrics across product and finance.",
    goodFor: [
      "Conflicting revenue or retention dashboards",
      "Slow batch jobs timing out overnight",
      "Preparing event streams for AI features",
    ],
    stack: ["dbt", "Snowflake / BigQuery", "Airflow", "Kafka", "SQL", "Python"],
    pillars: [
      { title: "Single source", detail: "Documented metric layer." },
      { title: "Freshness alerts", detail: "Broken schemas caught early." },
      { title: "Cost visibility", detail: "Query spend tracked." },
    ],
  },
  "04": {
    model: "DATA & AI · PROJECT OR RETAINED",
    headline: "AI features that have to be right, not impressive",
    summary:
      "Retrieval pipelines, tool-calling workflows, and evaluation harnesses grounded in your actual domain data.",
    goodFor: [
      "Support or ops copilots with citations",
      "Document extraction with human review queues",
      "Latency and hallucination regressions",
    ],
    stack: ["pgvector", "Python", "Evals CI", "Structured Outputs", "Redis", "Observability"],
    pillars: [
      { title: "Eval-first", detail: "Golden sets before UI." },
      { title: "Strict guardrails", detail: "Refusals & permissions." },
      { title: "Traceable runs", detail: "Token & latency logs." },
    ],
  },
  "05": {
    model: "EMBEDDED OR BUILT",
    headline: "Infrastructure and deploys that are boring",
    summary:
      "Repeatable Terraform modules, zero-downtime rollouts, least-privilege IAM, and actionable alerting.",
    goodFor: [
      "Manual click-ops consoles in production",
      "Spiky cloud bills with no owner",
      "Compliance prep for enterprise buyers",
    ],
    stack: ["Terraform", "AWS / GCP", "GitHub Actions", "Kubernetes", "OpenTelemetry"],
    pillars: [
      { title: "IaC everywhere", detail: "Versioned environments." },
      { title: "Safe rollbacks", detail: "Preview & canary gates." },
      { title: "Signal over noise", detail: "On-call runbooks." },
    ],
  },
  "06": {
    model: "BUILT · FIXED SCOPE PER INCREMENT",
    headline: "Rebuilds the in-house team can run",
    summary:
      "Strangler-pattern migrations off the system nobody wants to touch while keeping production live and revenue uninterrupted.",
    goodFor: [
      "A system nobody wants to touch",
      "A framework three major versions behind",
      "Database splits without downtime",
    ],
    stack: ["Strangler APIs", "Dual-write sync", "TypeScript", "PostgreSQL", "Feature flags"],
    pillars: [
      { title: "Zero big-bang", detail: "Slice-by-slice cutover." },
      { title: "Parity checks", detail: "Shadow traffic diffs." },
      { title: "Team-ready", detail: "No exotic abstractions." },
    ],
  },
  "07": {
    model: "BUILT · FIXED SCOPE PER INCREMENT",
    headline: "iOS and Android without two teams",
    summary:
      "Cross-platform where it makes sense, native where it does not, with the release pipeline and crash reporting set up before the first store submission.",
    goodFor: [
      "A web product that needs to be in the stores",
      "An app with more crashes than reviews",
      "Two native teams doing the same work twice",
    ],
    stack: ["Android", "Kotlin", "AOSP", "iOS", "Offline-first sync", "EMQX / MQTT"],
    pillars: [
      { title: "One codebase", detail: "Where the product allows." },
      { title: "Store-ready", detail: "Signing, review, release." },
      { title: "Crash-free", detail: "Tracked from day one." },
    ],
  },
  "08": {
    model: "EMBEDDED OR BUILT",
    headline: "Test suites that catch regressions before users do",
    summary:
      "Targeted contract, integration, and end-to-end checks wired into CI so releases stay fast and predictable.",
    goodFor: [
      "Manual QA bottlenecks before every release",
      "Flaky browser suites everyone ignores",
      "Checkout, billing, or auth regressions",
    ],
    stack: ["Playwright", "Vitest / Jest", "CI Sharding", "API Contracts", "Visual Diffs"],
    pillars: [
      { title: "Deterministic", detail: "Quarantine & retry rules." },
      { title: "Fast feedback", detail: "Scoped to changed paths." },
      { title: "Release confidence", detail: "Clear merge gates." },
    ],
  },
};

export function ServiceStackAccordion() {
  const items = pelbrixMegaMenus.services.items;
  const [activeIndex, setActiveIndex] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  // Read-only scroll spy: heights change nahi hotay, isliye koi loop nahi banta
  useEffect(() => {
    let rafId = 0;

    const updateActiveCard = () => {
      rafId = 0;
      const threshold = DECK_TOP + HEADER_HEIGHT * 2;
      let current = 0;

      for (let i = 0; i < cardRefs.current.length; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= threshold) {
          current = i;
        }
      }

      setActiveIndex((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActiveCard);
      }
    };

    updateActiveCard();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const activeItem = items[activeIndex] ?? items[0];
  const progressPercent = ((activeIndex + 1) / items.length) * 100;

  const jumpToCard = (index: number) => {
    setActiveIndex(index);
    const el = cardRefs.current[index];
    if (!el) return;
    const top =
      el.getBoundingClientRect().top +
      window.scrollY -
      (DECK_TOP + index * HEADER_HEIGHT);
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      className="relative z-10 bg-[#080B12] px-6 pb-36 pt-6 text-[#DCE6F2]"
    >
      {/* Top progress bar (advances with scroll + active card) */}
      <div className="mx-auto mb-6 max-w-6xl">
        <div className="mb-2 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em]">
          <span className="text-slate-300">
            SCROLL DECK · {activeItem?.code ?? "01"} /{" "}
            {String(items.length).padStart(2, "0")}
          </span>
          <span className="text-[#22D3EE]">AUTO-ADVANCES ON SCROLL</span>
        </div>
        <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-white/10">
          <motion.div
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="h-full bg-gradient-to-r from-[#60A5FA] via-[#22D3EE] to-[#A78BFA]"
          />
          <motion.div
            style={{ scaleX: smoothProgress }}
            className="pointer-events-none absolute inset-0 origin-left bg-white/30"
          />
        </div>
      </div>

      {/* Stacking deck */}
      <div className="mx-auto max-w-6xl space-y-4">
        {items.map((item, index) => {
          const meta = SERVICE_META[item.code];
          const slug = toSlug(item.title);
          const isStackedAbove = index < activeIndex;
          const isCurrent = index === activeIndex;
          const stickyTop = DECK_TOP + index * HEADER_HEIGHT;

          return (
            <article
              key={item.code}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              style={{
                top: `${stickyTop}px`,
                zIndex: index + 1,
              }}
              className={`sticky rounded-xl border transition-colors duration-200 ${
                isStackedAbove
                  ? "border-[#60A5FA]/45 bg-[#122038] shadow-[0_10px_28px_rgba(0,0,0,0.45)]"
                  : isCurrent
                    ? "border-[#22D3EE]/60 bg-[#0D1424] shadow-[0_22px_60px_rgba(0,0,0,0.55)]"
                    : "border-white/12 bg-[#0B101B] shadow-[0_14px_36px_rgba(0,0,0,0.4)]"
              }`}
            >
              {/* Card Header (stacks cleanly under navbar) */}
              <button
                type="button"
                onClick={() => jumpToCard(index)}
                className={`flex w-full items-center justify-between gap-4 rounded-t-xl border-b px-5 py-3 text-left transition ${
                  isStackedAbove
                    ? "border-[#60A5FA]/25 bg-[#162947] text-white"
                    : "border-white/10 bg-[#0F172A]/95 text-white hover:bg-white/[0.03]"
                }`}
              >
                <div className="flex min-w-0 items-center gap-4 sm:gap-6">
                  <span className="font-mono text-xs text-[#60A5FA] tabular-nums">
                    {item.code}
                  </span>
                  <span className="truncate font-heading text-sm font-semibold sm:text-base">
                    {item.title}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em] sm:gap-4 sm:text-[11px]">
                  {meta && (
                    <span className="hidden text-[#22D3EE] lg:inline">
                      {meta.model}
                    </span>
                  )}
                  <span className="text-slate-300">DETAILS</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-[#A78BFA] transition-transform duration-200 ${
                      isCurrent ? "rotate-180" : ""
                    }`}
                  />
                </div>
              </button>

              {/* Card Body (always mounted so sticky math never loops) */}
              {meta && (
                <div className="grid gap-6 rounded-b-xl p-6 sm:p-8 lg:grid-cols-12">
                  <div className="space-y-6 lg:col-span-7">
                    <div>
                      <h3 className="font-heading text-2xl font-bold tracking-tight text-white sm:text-4xl">
                        {meta.headline}
                      </h3>
                      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
                        {meta.summary}
                      </p>
                    </div>

                    <div className="grid gap-4 border-t border-white/10 pt-5 sm:grid-cols-3">
                      {meta.pillars.map((pillar) => (
                        <div key={pillar.title}>
                          <div className="text-sm font-semibold text-white">
                            {pillar.title}
                          </div>
                          <p className="mt-1 text-xs text-slate-400">
                            {pillar.detail}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <Link
                        href={`/marketings/services/${slug}`}
                        className="rounded-md bg-[#60A5FA] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#080B12] transition hover:bg-[#93C5FD]"
                      >
                        Open service page →
                      </Link>
                      <Link
                        href="/marketings/audits"
                        className="rounded-md border border-white/15 px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-[#DCE6F2] transition hover:border-[#A78BFA]/60"
                      >
                        Book a consult
                      </Link>
                    </div>
                  </div>

                  <div className="relative flex flex-col justify-between rounded-xl border border-white/10 bg-[#080B12]/85 p-5 lg:col-span-5">
                    <span className="pointer-events-none absolute right-4 top-2 font-mono text-6xl font-bold text-white/[0.07] tabular-nums">
                      {item.code}
                    </span>

                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#22D3EE]">
                        Good for
                      </div>
                      <ul className="mt-3 space-y-2 text-xs text-slate-300">
                        {meta.goodFor.map((line) => (
                          <li key={line} className="flex items-start gap-2">
                            <span className="text-[#60A5FA]">—</span>
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6">
                      <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A78BFA]">
                        Stack · Only what we ship
                      </div>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {meta.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-white/10 bg-[#0D121E] px-2.5 py-1 font-mono text-[11px] text-[#DCE6F2]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}