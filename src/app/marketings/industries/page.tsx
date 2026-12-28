import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { pelbrixIndustryPages } from "@/content-data/industries";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Industries Overview | Pelbrix",
  description:
    "Explore Pelbrix software engineering, AI, and workflow systems tailored for healthcare, fintech, commerce, logistics, SaaS, and more.",
};

const SECTOR_TRACKS = [
  {
    code: "01",
    label: "REGULATED & CORE",
    title: "Compliance-aware systems",
    summary: "Role access, audit trails, reconciliation, and clear failure boundaries.",
  },
  {
    code: "02",
    label: "COMMERCE & OPS",
    title: "High-concurrency workflows",
    summary: "Inventory sync, booking states, dispatch queues, and peak-load stability.",
  },
  {
    code: "03",
    label: "PLATFORMS & AI",
    title: "Multi-tenant & applied AI",
    summary: "Scoped retrieval, human review gates, telemetry, and predictable releases.",
  },
] as const;

export default function IndustriesOverviewPage() {
  const badges = Array.from(
    new Set(pelbrixIndustryPages.map((industry) => industry.badge))
  );

  return (
    <main className="min-h-screen bg-[#080B12] text-[#DCE6F2]">
      {/* Page Hero */}
      <section className="border-b border-white/10 px-6 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#22D3EE]">
            INDUSTRY SOLUTIONS
          </p>
          <h1 className="mt-4 max-w-4xl font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            Domain constraints first.
            <br />
            Generic templates last.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Every sector fails in its own way—reconciliation drift in fintech,
            stock races in commerce, or missed SLAs in dispatch. We scope
            around those realities before writing production code.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {SECTOR_TRACKS.map((track) => (
              <span
                key={track.label}
                className="rounded-sm border border-white/15 bg-[#0B101B] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#DCE6F2]"
              >
                {track.label}
              </span>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap gap-4">
            <Button
              asChild
              size="lg"
              className="h-12 rounded-sm bg-[#22D3EE] px-7 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#080B12] hover:bg-[#38BDF8]"
            >
              <Link href="/marketings/audits">Discuss Your Project</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Operating Pillars */}
      <section className="border-b border-white/10 px-6 py-16">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          {SECTOR_TRACKS.map((track) => (
            <div
              key={track.code}
              className="rounded-xl border border-white/10 bg-[#0B101B] p-6"
            >
              <p className="font-mono text-xs text-[#22D3EE]">
                {track.code} // {track.label}
              </p>
              <h2 className="mt-3 font-heading text-xl font-semibold text-white">
                {track.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {track.summary}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Grouped Industries Catalog */}
      <section className="px-6 py-16 md:py-20">
        <div className="mx-auto max-w-6xl space-y-14">
          {badges.map((badge) => {
            const items = pelbrixIndustryPages.filter(
              (industry) => industry.badge === badge
            );

            return (
              <div key={badge}>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#22D3EE]">
                  {badge}
                </h2>
                <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {items.map((industry) => (
                    <Link
                      key={industry.slug}
                      href={`/marketings/industries/${industry.slug}`}
                      className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#0B101B] p-6 transition hover:border-[#22D3EE]/60"
                    >
                      <div>
                        <h3 className="font-heading text-lg font-semibold text-white group-hover:text-[#22D3EE]">
                          {industry.seoTitle.split("|")[0].trim()}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-400">
                          {industry.metaDescription}
                        </p>
                      </div>
                      <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#22D3EE]">
                        View industry
                        <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}