import Link from "next/link";
import { notFound } from "next/navigation";
import { pelbrixMegaMenus, toSlug } from "@/content-data/pelbrix";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return pelbrixMegaMenus.industries.items.map((item) => ({
    slug: toSlug(item.title),
  }));
}

export default async function IndustryDetailPage({ params }: Props) {
  const { slug } = await params;

  const industry = pelbrixMegaMenus.industries.items.find(
    (item) => toSlug(item.title) === slug
  );

  if (!industry) {
    notFound();
  }

  return (
    <section className="mx-auto max-w-4xl px-6 py-20">
      <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
        {industry.code} · {industry.badge}
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight">
        {industry.title}
      </h1>
      <p className="mt-4 text-lg text-muted-foreground">
        {industry.description}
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