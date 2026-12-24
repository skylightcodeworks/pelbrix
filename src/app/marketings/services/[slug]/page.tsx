import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pelbrixMegaMenus, toSlug } from "@/content-data/pelbrix";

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

  return (
    <section className="mx-auto max-w-4xl px-6 py-20">
      <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
        {service.code} · {service.badge}
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight">{service.title}</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        {service.description}
      </p>
      <div className="mt-8 flex gap-4">
        <Link
          href="/#audit"
          className="rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground"
        >
          Book a consult
        </Link>
        <Link
          href="/"
          className="rounded-md border px-5 py-3 text-sm font-medium"
        >
          Back to home
        </Link>
      </div>
    </section>
  );
}

export default function ServiceDetailPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <section className="mx-auto max-w-4xl px-6 py-20 text-sm text-muted-foreground">
          Loading service...
        </section>
      }
    >
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}