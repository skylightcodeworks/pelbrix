import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";

import {
  getIndustryBySlug,
  pelbrixIndustryPages,
} from "@/content-data/industries";
import { Button } from "@/components/ui/button";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return pelbrixIndustryPages.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);

  if (!industry) {
    return { title: "Industry Not Found | Pelbrix" };
  }

  return {
    title: industry.seoTitle,
    description: industry.metaDescription,
  };
}

export default async function IndustryDetailPage({ params }: Props) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);

  if (!industry) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#080B12] text-[#DCE6F2]">
      <section className="border-b border-white/10 px-6 py-20 md:py-24">
        <div className="mx-auto max-w-5xl">
          <Link
            href="/marketings/industries"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#22D3EE] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All industries
          </Link>

          <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
            {industry.badge}
          </p>
          <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {industry.h1}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
            {industry.intro}
          </p>

          <div className="mt-8">
            <Button
              asChild
              size="lg"
              className="rounded-sm bg-[#22D3EE] font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#080B12] hover:bg-[#38BDF8]"
            >
              <Link href={industry.ctaHref}>{industry.ctaLabel}</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-[#0B101B] p-6">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#22D3EE]">
              Where we focus
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {industry.focusAreas.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#0B101B] p-6">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#22D3EE]">
              Practical outcomes
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {industry.outcomes.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-5xl space-y-4">
          {industry.faqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-xl border border-white/10 bg-[#0B101B] p-6"
            >
              <h3 className="font-heading text-base font-semibold text-white">
                {faq.question}
              </h3>
              <p className="mt-2 text-sm text-slate-400">{faq.answer}</p>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-12 flex max-w-5xl justify-between border-t border-white/10 pt-6">
          <Link
            href="/marketings/services"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-slate-300 hover:text-[#22D3EE]"
          >
            Explore services
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/marketings/audits"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#22D3EE] hover:underline"
          >
            Discuss your project
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </main>
  );
}