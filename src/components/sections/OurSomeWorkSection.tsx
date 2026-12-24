"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";

import {
  workCaseStudies,
  workCategories,
  type WorkCategory,
} from "@/content-data/ourWorkCase";

export function SomeOfOurWorkSection() {
  const [selectedCategory, setSelectedCategory] = useState<WorkCategory>("ALL");
  const [openCode, setOpenCode] = useState<string | null>(null);
  const [hoveredCode, setHoveredCode] = useState<string | null>(null);

  const counts = useMemo(() => {
    const map: Record<string, number> = { ALL: workCaseStudies.length };
    for (const cat of workCategories) {
      map[cat] = workCaseStudies.filter((item) => item.category === cat).length;
    }
    return map;
  }, []);

  const filteredItems = useMemo(() => {
    if (selectedCategory === "ALL") return workCaseStudies;
    return workCaseStudies.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      onMouseLeave={() => setHoveredCode(null)}
      className="relative rounded-t-[28px] border-t border-[#60A5FA]/35 bg-[#080B12] px-6 pb-24 pt-16 text-[#DCE6F2] shadow-[0_-40px_110px_rgba(0,0,0,0.95)]"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#22D3EE]/60 to-transparent" />

      <div className="mx-auto max-w-6xl">
        {/* Header + Filter Pills */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#22D3EE]">
              SOME OF OUR WORK
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Where we have done this
              <span className="block text-[#DCE6F2]">before.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2 lg:max-w-xl lg:justify-end">
            {(["ALL", ...workCategories] as WorkCategory[]).map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setOpenCode(null);
                  }}
                  className={`rounded-md border px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] transition ${
                    active
                      ? "border-[#60A5FA] bg-[#DCE6F2] font-bold text-[#080B12]"
                      : "border-white/15 bg-[#0B101B] text-slate-300 hover:border-[#22D3EE]/60 hover:text-white"
                  }`}
                >
                  {cat} {counts[cat] ?? 0}
                </button>
              );
            })}
          </div>
        </div>

        {/* Rows */}
        <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
          {filteredItems.map((item, index) => {
            const isOpen = openCode === item.code;
            const isHovered = hoveredCode === item.code;
            const flipAbove = index >= filteredItems.length - 2;

            return (
              <div
                key={item.code}
                onMouseEnter={() => setHoveredCode(item.code)}
                className="group relative py-6"
              >
                {/* Active row highlight line */}
                <motion.div
                  aria-hidden="true"
                  initial={false}
                  animate={{
                    scaleX: isHovered || isOpen ? 1 : 0,
                    opacity: isHovered || isOpen ? 1 : 0,
                  }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-gradient-to-r from-[#60A5FA] via-[#22D3EE] to-[#A78BFA]"
                />

                {/* Top-down MEASURED card with two-bar comparison */}
                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      key={`popover-${item.code}`}
                      initial={{ opacity: 0, y: -16, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.97 }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className={`pointer-events-none absolute left-[62%] z-40 hidden w-[17.5rem] -translate-x-1/2 rounded-2xl border border-[#DCE6F2]/40 bg-[#DCE6F2] px-5 py-6 text-[#080B12] shadow-[0_28px_80px_rgba(0,0,0,0.82)] lg:block ${
                        flipAbove ? "bottom-full mb-2" : "top-full mt-2"
                      }`}
                    >
                      <div className="font-mono text-[9px] font-semibold uppercase tracking-[0.22em] text-slate-600">
                        MEASURED
                      </div>

                      <div className="mt-1.5 font-heading text-4xl font-bold tracking-tight text-[#080B12] tabular-nums">
                        {item.measured.headlineValue}
                      </div>

                      <p className="mt-2 text-xs leading-snug text-slate-700">
                        {item.measured.caption}
                      </p>

                      {/* Two-bar visual comparison above a single baseline */}
                      <div className="mt-8 border-b border-slate-900/20 pb-0">
                        <div className="flex h-20 items-end gap-4">
                          <motion.div
                            initial={{ scaleY: 0 }}
                            animate={{ scaleY: 1 }}
                            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                            style={{ height: `${item.measured.beforeHeight}%` }}
                            className="w-12 origin-bottom bg-slate-900/15"
                          />
                          <motion.div
                            initial={{ scaleY: 0 }}
                            animate={{ scaleY: 1 }}
                            transition={{
                              duration: 0.38,
                              delay: 0.06,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            style={{ height: `${item.measured.afterHeight}%` }}
                            className="w-16 origin-bottom bg-[#0F172A]"
                          />
                        </div>
                      </div>

                      <div className="mt-2.5 flex items-center gap-4 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-600">
                        <span className="w-12">{item.measured.beforeLabel}</span>
                        <span className="w-16">{item.measured.afterLabel}</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  type="button"
                  aria-expanded={isOpen}
                  onFocus={() => setHoveredCode(item.code)}
                  onClick={() => setOpenCode(isOpen ? null : item.code)}
                  className="grid w-full grid-cols-12 items-center gap-4 text-left transition hover:opacity-95"
                >
                  <span className="col-span-2 font-mono text-[11px] text-[#60A5FA] tabular-nums sm:col-span-1">
                    {item.code}
                  </span>

                  <span className="col-span-10 font-heading text-lg font-bold tracking-tight text-white sm:col-span-5 sm:text-xl">
                    {item.title}
                  </span>

                  <span className="hidden font-mono text-[9px] uppercase tracking-[0.16em] text-slate-400 sm:col-span-2 sm:block">
                    {item.domainTag}
                  </span>

                  <div className="col-span-9 font-mono text-[11px] text-[#DCE6F2] sm:col-span-3">
                    {item.metric}
                  </div>

                  <div className="col-span-3 flex items-center justify-end gap-3 sm:col-span-1">
                    <span className="hidden font-mono text-[9px] uppercase tracking-[0.14em] text-[#A78BFA] xl:inline">
                      {item.engagement.split(" · ")[0]}
                    </span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-md border border-white/15 bg-[#0D121E] text-white">
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="mt-5 grid gap-6 rounded-xl border border-white/10 bg-[#0B101B] p-5 sm:grid-cols-12">
                        <div className="sm:col-span-8">
                          <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#22D3EE]">
                            {item.engagement}
                          </div>
                          <p className="mt-2 text-xs leading-relaxed text-slate-300">
                            {item.summary}
                          </p>
                        </div>
                        <div className="flex flex-wrap content-start gap-1.5 sm:col-span-4 sm:justify-end">
                          {item.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-white/10 bg-[#080B12] px-2.5 py-1 font-mono text-[9px] text-[#DCE6F2]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}