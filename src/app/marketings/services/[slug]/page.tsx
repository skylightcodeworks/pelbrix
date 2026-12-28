import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";

import { pelbrixMegaMenus, toSlug } from "@/content-data/pelbrix";
import {
  getRelatedServices,
  getServiceDetailSpec,
} from "@/content-data/services-details";
import {
  getServiceBySlug,
  pelbrixServicePages,
} from "@/content-data/services";
import { ServiceDetailView } from "@/components/sections/ServicesDetailsView";
import { Button } from "@/components/ui/button";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  const megaMenuSlugs = pelbrixMegaMenus.services.items.map((item) =>
    toSlug(item.title)
  );
  const contentSlugs = pelbrixServicePages.map((service) => service.slug);
  const uniqueSlugs = Array.from(new Set([...megaMenuSlugs, ...contentSlugs]));

  return uniqueSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const pageData = getServiceBySlug(slug);

  if (pageData) {
    return {
      title: pageData.seoTitle,
      description: pageData.metaDescription,
    };
  }

  const legacyService = pelbrixMegaMenus.services.items.find(
    (item) => toSlug(item.title) === slug
  );

  if (!legacyService) return {};

  return {
    title: `${legacyService.title} | Pelbrix`,
    description: legacyService.description,
  };
}

async function ServiceDetailContent({ params }: Props) {
  const { slug } = await params;

  // 1. Check existing mega-menu + ServiceDetailView first
  const legacyService = pelbrixMegaMenus.services.items.find(
    (item) => toSlug(item.title) === slug
  );

  if (legacyService) {
    const spec = getServiceDetailSpec(legacyService.title);
    const related = getRelatedServices(slug);
    return (
      <ServiceDetailView
        service={legacyService}
        spec={spec}
        related={related}
      />
    );
  }

  // 2. Otherwise render from pelbrixServicePages (master content doc)
  const pageData = getServiceBySlug(slug);
  if (!pageData) {
    notFound();
  }

  const relatedPages = pageData.relatedSlugs
    .map((s) => getServiceBySlug(s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <main className="min-h-screen bg-[#080B12] text-[#DCE6F2]">
      {/* Hero */}
      <section className="border-b border-white/10 px-6 py-20 md:py-28">
        <div className="mx-auto max-w-4xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#22D3EE]">
            {pageData.category}
          </p>
          <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            {pageData.h1}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {pageData.intro}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button
              asChild
              size="lg"
              className="h-12 rounded-sm bg-[#22D3EE] px-7 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#080B12] hover:bg-[#38BDF8]"
            >
              <Link href={pageData.ctaHref}>{pageData.ctaLabel}</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-12 rounded-sm border-white/15 bg-transparent px-7 font-mono text-xs uppercase tracking-[0.16em] text-white hover:border-[#22D3EE]/60"
            >
              <Link href="/marketings/services">All Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Offerings + Approach */}
      <section className="border-b border-white/10 px-6 py-16 md:py-20">
        <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2">
          <div>
            <h2 className="font-heading text-2xl font-bold text-white">
              {pageData.offeringsTitle}
            </h2>
            <ul className="mt-6 space-y-3 text-sm leading-relaxed text-slate-300">
              {pageData.offerings.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#22D3EE]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-bold text-white">
              {pageData.approachTitle}
            </h2>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-300">
              {pageData.approachBody.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="border-b border-white/10 px-6 py-16 md:py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-heading text-2xl font-bold text-white">
            Common questions
          </h2>
          <div className="mt-8 divide-y divide-white/10 rounded-xl border border-white/10 bg-[#0B101B]">
            {pageData.faqs.map((faq) => (
              <div key={faq.question} className="p-6">
                <h3 className="font-heading text-base font-semibold text-white">
                  {faq.question}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Services */}
      {relatedPages.length > 0 && (
        <section className="px-6 py-16">
          <div className="mx-auto max-w-5xl">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">
              Related services
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPages.map((item) => (
                <Link
                  key={item.slug}
                  href={`/marketings/services/${item.slug}`}
                  className="group rounded-lg border border-white/10 bg-[#0B101B] p-5 transition hover:border-[#22D3EE]/60"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#22D3EE]">
                    {item.category}
                  </p>
                  <p className="mt-2 flex items-center justify-between font-heading text-base font-semibold text-white">
                    <span>{item.seoTitle.split("|")[0].trim()}</span>
                    <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-[#22D3EE]" />
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

export default function ServiceDetailPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <section className="mx-auto max-w-6xl px-6 py-20 font-mono text-sm text-slate-400">
          Loading capability brief...
        </section>
      }
    >
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}