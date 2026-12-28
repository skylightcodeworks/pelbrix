"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

import {
  recordFooterMeta,
  recordHeader,
  recordStats,
} from "@/content-data/theRecord";

const DOT_PATTERN_STYLE = {
  backgroundImage:
    "radial-gradient(rgba(220, 230, 242, 0.16) 1px, transparent 1px)",
  backgroundSize: "18px 18px",
} as const;

export function TheRecordSection() {
  const [activeId, setActiveId] = useState<string>(recordStats[0]?.id ?? "");

  return (
    <section
      id="record"
      className="relative border-y border-white/10 bg-[#080B12] text-[#DCE6F2]"
    >
      {/* Subtle top dot-matrix border */}
      <div
        aria-hidden="true"
        className="h-14 w-full border-b border-white/10 bg-[#080B12]"
        style={DOT_PATTERN_STYLE}
      />

      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left narrative */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#22D3EE]">
              {recordHeader.eyebrow}
            </p>

            <h2 className="mt-4 text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl">
              <span className="block">{recordHeader.titleLine1}</span>
              <span className="block">{recordHeader.titleLine2}</span>
              <span className="block text-[#DCE6F2]">
                {recordHeader.titleLine3}
              </span>
            </h2>

            <p className="mt-5 max-w-md text-xs leading-relaxed text-slate-400 sm:text-sm">
              {recordHeader.summary}
            </p>

            <Link
              href={recordHeader.ctaHref}
              className="mt-7 inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#DCE6F2] transition hover:text-[#22D3EE]"
            >
              <span>{recordHeader.ctaLabel}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Right 2x2 metrics */}
          <div
            onMouseLeave={() => setActiveId(recordStats[0]?.id ?? "")}
            className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:col-span-7"
          >
            {recordStats.map((stat) => {
              const isActive = activeId === stat.id;
              return (
                <div
                  key={stat.id}
                  onMouseEnter={() => setActiveId(stat.id)}
                  onFocus={() => setActiveId(stat.id)}
                  tabIndex={0}
                  className="group relative pt-4 outline-none focus-visible:ring-1 focus-visible:ring-[#22D3EE]/60"
                >
                  <div className="absolute inset-x-0 top-0 h-[1.5px] bg-white/15" />
                  <motion.div
                    aria-hidden="true"
                    initial={false}
                    animate={{
                      scaleX: isActive ? 1 : 0,
                      opacity: isActive ? 1 : 0,
                    }}
                    style={{ transformOrigin: "left" }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#60A5FA] via-[#22D3EE] to-[#A78BFA]"
                  />

                  <div className="text-3xl font-bold tracking-tight text-white tabular-nums sm:text-4xl">
                    {stat.value}
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                    {stat.caption}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Metadata bar */}
        <div className="mt-16 grid grid-cols-1 gap-x-6 gap-y-2 border-t border-white/10 pt-5 font-mono text-[9px] uppercase tracking-[0.2em] text-slate-400 sm:grid-cols-2 lg:grid-cols-4">
          {recordFooterMeta.map((item) => (
            <span key={item} className="truncate">
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Subtle bottom dot-matrix border */}
      <div
        aria-hidden="true"
        className="h-14 w-full border-t border-white/10 bg-[#080B12]"
        style={DOT_PATTERN_STYLE}
      />
    </section>
  );
}