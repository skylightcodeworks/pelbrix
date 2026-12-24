import { Suspense } from "react";
import { notFound } from "next/navigation";
import { pelbrixMegaMenus, toSlug } from "@/content-data/pelbrix";
import { getServiceDetailSpec } from "@/content-data/services-details";
import { ServiceDetailView } from "@/components/sections/ServicesDetailsView";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return pelbrixMegaMenus.industries.items.map((item) => ({
    slug: toSlug(item.title),
  }));
}

async function IndustryDetailContent({ params }: Props) {
  const { slug } = await params;

  const industry = pelbrixMegaMenus.industries.items.find(
    (item) => toSlug(item.title) === slug
  );

  if (!industry) {
    notFound();
  }

  const spec = getServiceDetailSpec(industry.title);
  const related = pelbrixMegaMenus.industries.items
    .filter((item) => toSlug(item.title) !== slug)
    .slice(0, 3);

  return (
    <ServiceDetailView
      service={industry}
      spec={spec}
      related={related}
      backLabel="Other industries"
    />
  );
}

export default function IndustryDetailPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <section className="mx-auto max-w-6xl px-6 py-20 font-mono text-sm text-slate-400">
          Loading industry brief...
        </section>
      }
    >
      <IndustryDetailContent params={params} />
    </Suspense>
  );
}