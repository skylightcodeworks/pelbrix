"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  AGENT_FLOW_GATES,
  CADENCE_BEATS,
} from "@/content-data/agentic-flow.data";

export default function AgenticFlowPage() {
  const [activeCode, setActiveCode] = useState<string>(AGENT_FLOW_GATES[0].code);

  const activeGate =
    AGENT_FLOW_GATES.find((g) => g.code === activeCode) ?? AGENT_FLOW_GATES[0];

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
          <p className="font-mono text-xs uppercase tracking-widest text-[#A78BFA]">
            Agentic flow
          </p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Six stages. A person at every gate.
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Agents draft plans, slices, tests, and docs inside strict guardrails.
            Humans own architecture boundaries, escalations, and every merge to
            main.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/marketings/audits"
              className="rounded-lg bg-[#60A5FA] px-5 py-2.5 text-sm font-medium text-[#080B12] transition hover:bg-[#93C5FD]"
            >
              Book a technical consult
            </Link>
            <Link
              href="/marketings/ai-transformations"
              className="rounded-lg border border-white/15 bg-[#0D121E] px-5 py-2.5 text-sm font-medium text-white transition hover:border-[#A78BFA]/50"
            >
              AI transformations →
            </Link>
          </div>
        </motion.div>

        {/* Interactive Gate Pipeline + Inspector */}
        <section className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
            {AGENT_FLOW_GATES.map((gate) => {
              const selected = gate.code === activeGate.code;
              return (
                <button
                  key={gate.code}
                  type="button"
                  onClick={() => setActiveCode(gate.code)}
                  className={`rounded-xl border p-4 text-left transition ${
                    selected
                      ? "border-[#60A5FA] bg-[#0F172A]"
                      : "border-white/10 bg-[#0D121E] hover:border-white/25"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="text-[#22D3EE]">GATE {gate.code}</span>
                    <span className="text-slate-400">
                      {selected ? "INSPECTING" : "HUMAN GATE"}
                    </span>
                  </div>
                  <div className="mt-2 text-lg font-semibold text-white">
                    {gate.name}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-400">
                    {gate.role}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0B0F1A] p-6 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-xs">
                <span className="text-[#60A5FA]">
                  STAGE {activeGate.code} · {activeGate.name.toUpperCase()}
                </span>
                <span className="text-[#A78BFA]">NO AUTO-MERGE</span>
              </div>

              <h2 className="mt-4 text-2xl font-semibold text-white">
                {activeGate.role}
              </h2>

              <dl className="mt-5 space-y-3.5 text-sm">
                <div className="rounded-xl border border-white/5 bg-[#080B12] p-3.5">
                  <dt className="font-mono text-[11px] uppercase text-slate-400">
                    Input
                  </dt>
                  <dd className="mt-1 text-slate-200">{activeGate.input}</dd>
                </div>
                <div className="rounded-xl border border-white/5 bg-[#080B12] p-3.5">
                  <dt className="font-mono text-[11px] uppercase text-slate-400">
                    Output
                  </dt>
                  <dd className="mt-1 text-slate-200">{activeGate.output}</dd>
                </div>
                <div className="rounded-xl border border-white/5 bg-[#080B12] p-3.5">
                  <dt className="font-mono text-[11px] uppercase text-[#22D3EE]">
                    Guardrail
                  </dt>
                  <dd className="mt-1 text-slate-200">{activeGate.guardrail}</dd>
                </div>
                <div className="rounded-xl border border-white/5 bg-[#080B12] p-3.5">
                  <dt className="font-mono text-[11px] uppercase text-[#60A5FA]">
                    Human sign-off
                  </dt>
                  <dd className="mt-1 text-white">{activeGate.humanSignOff}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-5 rounded-lg border border-white/10 bg-[#060910] px-3.5 py-2.5 font-mono text-xs text-[#22D3EE]">
              {activeGate.logSample}
            </div>
          </div>
        </section>

        {/* Cadence Strip */}
        <section className="mt-14">
          <h2 className="font-mono text-xs uppercase tracking-widest text-[#60A5FA]">
            Engagement cadence
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CADENCE_BEATS.map((beat) => (
              <div
                key={beat.day}
                className="rounded-xl border border-white/10 bg-[#0D121E] p-4"
              >
                <div className="font-mono text-xs text-[#22D3EE]">{beat.day}</div>
                <div className="mt-1 text-base font-semibold text-white">
                  {beat.label}
                </div>
                <p className="mt-1 text-xs text-slate-400">{beat.note}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}