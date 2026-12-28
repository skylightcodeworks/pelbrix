"use client";

import { useState } from "react";
import { motion } from "framer-motion";

import {
  whyPelbrixPillars,
  workInRowBottom,
  workInRowTop,
} from "@/content-data/weworksin";

function MarqueeTrack({
  items,
  direction = "left",
  duration = 34,
}: {
  items: string[];
  direction?: "left" | "right";
  duration?: number;
}) {
  const repeated = [...items, ...items];
  const fromX = direction === "left" ? "0%" : "-50%";
  const toX = direction === "left" ? "-50%" : "0%";

  return (
    <div className="relative overflow-hidden py-1">
      {/* Edge fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#080B12] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#080B12] to-transparent" />

      <motion.div
        className="flex w-max items-center gap-3 pr-3 will-change-transform"
        initial={{ x: fromX }}
        animate={{ x: toX }}
        transition={{
          repeat: Infinity,
          repeatType: "loop",
          ease: "linear",
          duration,
        }}
      >
        {repeated.map((label, idx) => (
          <span
            key={`${label}-${idx}`}
            className="shrink-0 rounded-md border border-white/12 bg-[#0B101B] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#DCE6F2] transition hover:border-[#22D3EE]/60 hover:text-white"
          >
            {label}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export function WhatWeWorkInSection() {
  const [activePillar, setActivePillar] = useState<string>("02");

  return (
    <section className="relative border-t border-white/10 bg-[#080B12] px-6 py-20 text-[#DCE6F2]">
      <div className="mx-auto max-w-6xl">
        {/* Part 1: What we work in. */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-baseline">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
            What we work in.
          </h2>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#22D3EE]">
            ONLY WHAT WE HAVE SHIPPED TO PRODUCTION
          </p>
        </div>

        <div className="mt-8 space-y-3">
          <MarqueeTrack items={workInRowTop} direction="left" duration={36} />
          <MarqueeTrack items={workInRowBottom} direction="right" duration={40} />
        </div>

        <p className="mt-6 text-xs text-slate-400">
          Not on the list? We will say so on the call, rather than learn it on your time.
        </p>

        {/* Part 2: Why Pelbrix. */}
        <div className="mt-20">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Why Pelbrix.
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {whyPelbrixPillars.map((pillar) => {
              const isActive = activePillar === pillar.code;
              return (
                <button
                  key={pillar.code}
                  type="button"
                  onMouseEnter={() => setActivePillar(pillar.code)}
                  onFocus={() => setActivePillar(pillar.code)}
                  className="group relative pt-4 text-left transition"
                >
                  {/* Top track + animated indicator */}
                  <div className="absolute inset-x-0 top-0 h-[2px] bg-white/12" />
                  <motion.div
                    initial={false}
                    animate={{
                      scaleX: isActive ? 1 : 0,
                      opacity: isActive ? 1 : 0,
                    }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-[#60A5FA] via-[#22D3EE] to-[#A78BFA]"
                  />

                  <div className="font-mono text-[10px] text-[#60A5FA] tabular-nums">
                    {pillar.code}
                  </div>
                  <h3 className="mt-2 font-heading text-base font-bold text-white group-hover:text-[#DCE6F2]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {pillar.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}