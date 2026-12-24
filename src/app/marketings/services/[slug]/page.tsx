import { Suspense } from "react";
import { notFound } from "next/navigation";
import { pelbrixMegaMenus, toSlug } from "@/content-data/pelbrix";
import {
  getRelatedServices,
  getServiceDetailSpec,
} from "@/content-data/services-details";
import { ServiceDetailView } from "@/components/sections/ServicesDetailsView";


type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return pelbrixMegaMenus.services.items.map((item) => ({
    slug: toSlug(item.title),
  }));
}

async function ServiceDetailContent({ params }: Props) {
  const { slug } = await params;

  const service = pelbrixMegaMenus.services.items.find(
    (item) => toSlug(item.title) === slug
  );

  if (!service) {
    notFound();
  }

  const spec = getServiceDetailSpec(service.title);
  const related = getRelatedServices(slug);

  return <ServiceDetailView service={service} spec={spec} related={related} />;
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