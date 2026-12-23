import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  pelbrixFooterContent,
  type FooterColumnData,
} from "@/content-data/footer";

function FooterColumn({ title, items }: Pick<FooterColumnData, "title" | "items">) {
  return (
    <div>
      <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
        {title}
      </h3>
      <ul className="mt-4 space-y-2.5 text-sm text-foreground/80">
        {items.map((item) => (
          <li key={`${title}-${item.label}`}>
            <Link
              href={item.href}
              className="transition-colors hover:text-secondary-foreground"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const { brand, columns, legal } = pelbrixFooterContent;

  return (
    <footer className="border-t border-border bg-[#0b0f17] text-foreground">
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Link href="/" className="inline-flex items-baseline gap-2">
              <span className="font-heading text-xl font-bold tracking-tight text-foreground">
                {brand.name}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                {brand.suffix}
              </span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {brand.description}
            </p>

            <Button
              asChild
              variant="outline"
              className="mt-6 h-10 rounded-sm border-border-strong bg-transparent px-5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-foreground hover:border-primary hover:bg-primary/10 hover:text-foreground"
            >
              <Link href={brand.ctaHref}>{brand.ctaLabel}</Link>
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-9">
            {columns.map((column) => (
              <FooterColumn
                key={column.key}
                title={column.title}
                items={column.items}
              />
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-border/70 pt-6 font-mono text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>{legal.locations}</p>

          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>{legal.copyrightYear}</span>
            <span aria-hidden="true">·</span>
            <Link href={legal.domainHref} className="hover:text-foreground">
              {legal.domainLabel}
            </Link>
            <span aria-hidden="true">·</span>
            <a href={`mailto:${legal.email}`} className="hover:text-foreground">
              {legal.email}
            </a>
            <span aria-hidden="true">·</span>
            <button type="button" className="hover:text-foreground">
              {legal.cookieButtonLabel}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}