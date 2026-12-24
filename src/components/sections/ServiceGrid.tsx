"use client";

import Link from "next/link";
import { pelbrixMegaMenus, toSlug, type TrackKey } from "@/content-data/pelbrix";

interface ServicesGridProps {
  activeTrack?: TrackKey;
}

export function ServicesGrid({ activeTrack = "core" }: ServicesGridProps) {
  const items = pelbrixMegaMenus.services.items;

  return (
    <section
      id="services"
      className="border-t border-white/10 bg-[#080B12] px-6 py-20 text-[#DCE6F2]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#60A5FA]">
              Core services · {activeTrack} track
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white">
              Eight capabilities that end in production.
            </h2>
          </div>
          <a
            href="#audit"
            className="text-sm font-medium text-[#22D3EE] hover:underline"
          >
            Request scope audit →
          </a>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
            const slug = toSlug(item.title);
            return (
              <Link
                key={item.title}
                href={`/marketings/services/${slug}`}
                className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#0D121E] p-5 transition hover:border-[#60A5FA]/50 hover:bg-[#101726]"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-xs text-slate-400">
                    <span>{item.code}</span>
                    <span className="text-[#A78BFA]">{item.badge}</span>
                  </div>
                  <h3 className="mt-3 text-base font-semibold text-white group-hover:text-[#60A5FA]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>

                <span className="mt-5 inline-flex items-center font-mono text-xs text-[#60A5FA]">
                  Details →
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}