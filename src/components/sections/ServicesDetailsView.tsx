"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { MegaMenuEntry } from "@/content-data/pelbrix";
import type { ServiceDetailSpec } from "@/content-data/services-details";
import { CursorAmbientField } from "./CursorAnimated";

interface Props {
  service: MegaMenuEntry;
  spec: ServiceDetailSpec;
  related: MegaMenuEntry[];
  backLabel?: string;
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: i * 0.08,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export function ServiceDetailView({
  service,
  spec,
  related,
  backLabel = "Adjacent capabilities",
}: Props) {
  return (
    <div className="min-h-screen overflow-hidden bg-[#070B14] text-slate-100">
        {/* <CursorAmbientField /> */}
      {/* Hero + Animated telemetry card */}
      <section className="relative border-b border-white/10">
        <div className="pointer-events-none absolute -top-32 left-1/4 h-72 w-72 rounded-full bg-indigo-500/15 blur-3xl" />

        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
              className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 font-mono text-xs text-indigo-200"
            >
              <span>{service.code}</span>
              <span>/</span>
              <span>{service.badge}</span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={1}
              className="mt-5 text-4xl font-semibold tracking-tight text-white sm:text-5xl"
            >
              {service.title}
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={2}
              className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-300"
            >
              {service.description} — scoped in writing, shipped in verifiable
              increments, and handed over with documentation your team can run.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={3}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Link
                href="/marketings/audits"
                className="rounded-lg bg-indigo-500 px-5 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-indigo-400"
              >
                Book a technical consult
              </Link>
              <Link
                href="/marketings/works"
                className="rounded-lg border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-slate-100 transition hover:-translate-y-0.5 hover:bg-white/10"
              >
                See case notes
              </Link>
            </motion.div>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={4}
              className="mt-5 font-mono text-xs text-slate-400"
            >
              {spec.engagementModel} · {spec.turnaround}
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0D1424] shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 font-mono text-xs text-slate-400">
                <span>DELIVERY_TELEMETRY</span>
                <span className="inline-flex items-center gap-1.5 text-emerald-400">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                  ACTIVE
                </span>
              </div>
              <div className="space-y-3 p-4">
                {spec.telemetry.map((row, idx) => (
                  <motion.div
                    key={row.label}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.3 + idx * 0.1 }}
                    whileHover={{ x: 4 }}
                    className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3 transition-colors hover:border-indigo-400/30"
                  >
                    <div>
                      <div className="text-xs text-slate-400">{row.label}</div>
                      <div className="text-sm font-medium text-white">
                        {row.value}
                      </div>
                    </div>
                    <span className="rounded bg-indigo-500/15 px-2 py-1 font-mono text-[11px] text-indigo-200">
                      {row.flag}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Good For + Deliverables */}
      <section className="mx-auto grid max-w-6xl gap-8 px-6 py-16 lg:grid-cols-12">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="rounded-2xl border border-white/10 bg-[#0B1120] p-6 lg:col-span-5"
        >
          <h2 className="font-mono text-xs uppercase tracking-widest text-indigo-300">
            Good for
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            {spec.goodFor.map((point) => (
              <li key={point} className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 border-t border-white/10 pt-5">
            <h3 className="font-mono text-xs uppercase tracking-widest text-slate-400">
              Production stack
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {spec.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-slate-200 transition hover:border-indigo-400/40"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="space-y-4 lg:col-span-7">
          <h2 className="font-mono text-xs uppercase tracking-widest text-indigo-300">
            What ships
          </h2>
          {spec.deliverables.map((item, idx) => (
            <motion.div
              key={item.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={idx}
              whileHover={{ y: -3 }}
              className="rounded-2xl border border-white/10 bg-[#0B1120] p-6 transition-colors hover:border-indigo-400/40"
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-lg font-medium text-white">{item.title}</h3>
                <span className="rounded border border-indigo-400/30 bg-indigo-500/10 px-2 py-0.5 font-mono text-[11px] text-indigo-200">
                  {item.status}
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-300">{item.detail}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Cadence strip */}
      <section className="border-y border-white/10 bg-[#0A0F1D]">
        <div className="mx-auto grid max-w-6xl gap-4 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
          {spec.cadence.map((step, idx) => (
            <motion.div
              key={step.day}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={idx}
              whileHover={{ y: -4 }}
              className="rounded-xl border border-white/10 bg-[#070B14] p-5 transition-colors hover:border-indigo-400/40"
            >
              <div className="font-mono text-xs text-indigo-300">{step.day}</div>
              <div className="mt-1 text-base font-semibold text-white">
                {step.label}
              </div>
              <p className="mt-1.5 text-sm text-slate-400">{step.note}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ + Related */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {spec.faqs.map((faq, idx) => (
            <motion.div
              key={faq.q}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={idx}
              className="rounded-2xl border border-white/10 bg-[#0B1120] p-6"
            >
              <h3 className="text-base font-medium text-white">{faq.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {faq.a}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-14">
          <div className="flex items-center justify-between">
            <h2 className="font-mono text-xs uppercase tracking-widest text-slate-400">
              {backLabel}
            </h2>
            <Link
              href="/"
              className="text-xs font-medium text-indigo-300 hover:text-indigo-200"
            >
              Back to overview →
            </Link>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {related.map((item, idx) => (
              <motion.div
                key={item.href}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                custom={idx}
                whileHover={{ y: -4 }}
              >
                <Link
                  href={item.href}
                  className="block h-full rounded-xl border border-white/10 bg-[#0B1120] p-5 transition hover:border-indigo-400/50"
                >
                  <div className="font-mono text-xs text-slate-400">
                    {item.code} · {item.badge}
                  </div>
                  <div className="mt-2 text-base font-medium text-white">
                    {item.title}
                  </div>
                  <p className="mt-1 text-sm text-slate-400">
                    {item.description}
                  </p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}