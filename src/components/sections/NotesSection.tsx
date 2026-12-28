"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { notesSectionHeader, pelbrixNotes } from "@/content-data/notesAndConsult";

export function NotesSection() {
  const featured = pelbrixNotes.find((n) => n.featured) ?? pelbrixNotes[0];
  const secondaryNotes = pelbrixNotes.filter((n) => n.id !== featured?.id);

  return (
    <section
      id="notes"
      className="relative border-t border-white/10 bg-[#080B12] px-6 py-20 text-[#DCE6F2]"
    >
      <div className="mx-auto max-w-6xl">
        {/* Top editorial header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#22D3EE]">
              {notesSectionHeader.eyebrow}
            </p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              {notesSectionHeader.headline}
            </h2>
            <p className="mt-3 text-xs text-slate-400 sm:text-sm">
              {notesSectionHeader.subheadline}
            </p>
          </div>

          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-slate-400">
            {notesSectionHeader.metaRight}
          </span>
        </div>

        {/* Split grid: featured left, index right */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Featured note */}
          {featured && (
            <article className="border-t border-white/15 pt-6 lg:col-span-7">
              <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#22D3EE]">
                {featured.tag} · {featured.date}
              </div>

              <h3 className="mt-4 text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-4xl">
                <Link
                  href={featured.href}
                  className="transition hover:text-[#DCE6F2]"
                >
                  {featured.title}
                </Link>
              </h3>

              <p className="mt-4 max-w-xl text-xs leading-relaxed text-slate-400 sm:text-sm">
                {featured.excerpt}
              </p>

              <Link
                href={featured.href}
                className="mt-6 inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#DCE6F2] transition hover:text-[#22D3EE]"
              >
                <span>READ THE NOTE</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </article>
          )}

          {/* Secondary list + ALL NOTES */}
          <div className="flex flex-col justify-between lg:col-span-5 lg:mt-20">
            <div className="divide-y divide-white/10 border-y border-white/10">
              {secondaryNotes.map((note) => (
                <Link
                  key={note.id}
                  href={note.href}
                  className="group flex items-center justify-between gap-4 py-5 transition"
                >
                  <div className="flex items-start gap-5">
                    <span className="font-mono text-[10px] text-[#60A5FA] tabular-nums">
                      {note.code}
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-white transition group-hover:text-[#22D3EE]">
                        {note.title}
                      </div>
                      <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-400">
                        {note.tag} · {note.date}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-[#22D3EE]" />
                </Link>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-slate-400">
              <span>EVERYTHING ELSE WE HAVE WRITTEN</span>
              <Link
                href={notesSectionHeader.allNotesHref}
                className="inline-flex items-center gap-1.5 font-semibold text-[#DCE6F2] transition hover:text-[#22D3EE]"
              >
                <span>{notesSectionHeader.allNotesLabel}</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}