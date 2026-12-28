import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { pelbrixServicePages } from "@/content-data/services";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Services Overview | Pelbrix",
  description:
    "Explore Pelbrix software engineering, AI, data, design, cloud, QA, and growth services—plus three ways we work.",
};

const DELIVERY_TRACKS = [
  {
    code: "01",
    label: "BUILT",
    title: "End-to-end product delivery",
    summary: "Scoped milestones, typed contracts, and production releases.",
  },
  {
    code: "02",
    label: "DATA & AI",
    title: "Applied intelligence & pipelines",
    summary: "Evals, retrieval, automation, and reporting teams can trust.",
  },
  {
    code: "03",
    label: "EMBEDDED",
    title: "Senior capacity inside your team",
    summary: "Same repos, same cadence, fortnightly reviews, written scope.",
  },
] as const;

export default function ServicesOverviewPage() {
  const categories = Array.from(
    new Set(pelbrixServicePages.map((service) => service.category))
  );

  return (
    <main className="min-h-screen bg-[#080B12] text-[#DCE6F2]">
      {/* Page Hero (separate from dropdown items) */}
      <section className="border-b border-white/10 px-6 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#22D3EE]">
            SOFTWARE DEVELOPMENT SERVICES
          </p>
          <h1 className="mt-4 max-w-4xl font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            Three ways we work.
            <br />
            One way we build.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Whichever you pick, you get the same people, the same scope-first
            habit and the same fortnightly review. The detail below is the
            detail we would put in the SOW.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {DELIVERY_TRACKS.map((track) => (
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

      {/* Three Ways We Work */}
      <section className="border-b border-white/10 px-6 py-16">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          {DELIVERY_TRACKS.map((track) => (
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

      {/* Grouped Service Catalog */}
      <section className="px-6 py-16 md:py-20">
        <div className="mx-auto max-w-6xl space-y-14">
          {categories.map((category) => {
            const items = pelbrixServicePages.filter(
              (s) => s.category === category
            );

            return (
              <div key={category}>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#22D3EE]">
                  {category}
                </h2>
                <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {items.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/marketings/services/${service.slug}`}
                      className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#0B101B] p-6 transition hover:border-[#22D3EE]/60"
                    >
                      <div>
                        <h3 className="font-heading text-lg font-semibold text-white group-hover:text-[#22D3EE]">
                          {service.seoTitle.split("|")[0].trim()}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-400">
                          {service.metaDescription}
                        </p>
                      </div>
                      <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#22D3EE]">
                        View service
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