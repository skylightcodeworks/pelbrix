"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  READINESS_CHECKS,
  TRANSFORMATION_TRACKS,
} from "@/content-data/ai-transformations-data";

export default function AiTransformationsPage() {
  const [selectedId, setSelectedId] = useState<string>(
    TRANSFORMATION_TRACKS[0].id
  );

  const activeTrack =
    TRANSFORMATION_TRACKS.find((t) => t.id === selectedId) ??
    TRANSFORMATION_TRACKS[0];

  return (
    <div className="min-h-screen bg-[#080B12] px-6 py-16 text-[#DCE6F2]">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="border-b border-white/10 pb-8"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-[#22D3EE]">
            AI transformations
          </p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Features that have to be right, not impressive.
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            We start with evaluation sets, permission boundaries, and cost
            budgets—then ship a measurable slice in six weeks instead of a
            fragile demo.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/marketings/audits"
              className="rounded-lg bg-[#60A5FA] px-5 py-2.5 text-sm font-medium text-[#080B12] transition hover:bg-[#93C5FD]"
            >
              Book an AI readiness audit
            </Link>
            <Link
              href="/marketings/agentic-flow"
              className="rounded-lg border border-white/15 bg-[#0D121E] px-5 py-2.5 text-sm font-medium text-white transition hover:border-[#60A5FA]/50"
            >
              Agentic flow →
            </Link>
          </div>
        </motion.div>

        {/* Track selector + detail panel */}
        <section className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            {TRANSFORMATION_TRACKS.map((track) => {
              const active = track.id === activeTrack.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setSelectedId(track.id)}
                  className={`w-full rounded-xl border p-5 text-left transition ${
                    active
                      ? "border-[#60A5FA] bg-[#0F172A]"
                      : "border-white/10 bg-[#0D121E] hover:border-white/25"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="text-[#60A5FA]">TRACK {track.code}</span>
                    <span className="text-[#A78BFA]">{track.badge}</span>
                  </div>
                  <h2 className="mt-2 text-lg font-semibold text-white">
                    {track.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {track.summary}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0B0F1A] p-7 lg:col-span-7">
            <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-xs">
              <span className="text-[#22D3EE]">
                EVAL HARNESS FIRST · {activeTrack.badge.toUpperCase()}
              </span>
              <span className="text-slate-400">WEEK 6 TARGET</span>
            </div>

            <h2 className="mt-4 text-2xl font-semibold text-white">
              {activeTrack.title}
            </h2>

            <div className="mt-5 space-y-4 text-sm">
              <div className="rounded-xl border border-white/5 bg-[#080B12] p-4">
                <div className="font-mono text-[11px] uppercase text-[#60A5FA]">
                  Measurement before demo
                </div>
                <p className="mt-1 text-slate-200">{activeTrack.evalFirst}</p>
              </div>

              <div className="rounded-xl border border-white/5 bg-[#080B12] p-4">
                <div className="font-mono text-[11px] uppercase text-[#A78BFA]">
                  Required guardrails
                </div>
                <ul className="mt-2 space-y-2 text-slate-300">
                  {activeTrack.guardrails.map((rule) => (
                    <li key={rule} className="flex gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#22D3EE]" />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-white/5 bg-[#080B12] p-4">
                <div className="font-mono text-[11px] uppercase text-[#22D3EE]">
                  Week 6 deliverable
                </div>
                <p className="mt-1 text-white">{activeTrack.week6Outcome}</p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
              {activeTrack.stack.map((item) => (
                <span
                  key={item}
                  className="rounded border border-white/10 bg-[#080B12] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Readiness checks */}
        <section className="mt-14">
          <h2 className="font-mono text-xs uppercase tracking-widest text-[#60A5FA]">
            What we check on day 0
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {READINESS_CHECKS.map((check) => (
              <div
                key={check.code}
                className="rounded-xl border border-white/10 bg-[#0D121E] p-5"
              >
                <div className="font-mono text-xs text-[#22D3EE]">
                  CHECK {check.code}
                </div>
                <div className="mt-1.5 text-base font-semibold text-white">
                  {check.title}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {check.detail}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}