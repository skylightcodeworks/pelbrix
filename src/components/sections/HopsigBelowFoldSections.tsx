import Link from "next/link";
import {
  AGENT_GATES,
  CADENCE_STEPS,
  FIELD_NOTES,
  PRODUCTION_STACK_GROUPS,
  SERVICE_INDEX,
  WHY_PELBRIX,
  WORK_NOTES,
} from "@/content-data/pelbrix-section";

interface Props {
  showServices?: boolean;
  showWork?: boolean;
  showAgentic?: boolean;
  showCompany?: boolean;
}

export function HopsigBelowFoldSections({
  showServices = true,
  showWork = true,
  showAgentic = true,
  showCompany = true,
}: Props) {
  return (
    <div className="space-y-20 bg-[#080B12] px-6 py-16 text-[#DCE6F2]">
      {/* 1. Cadence (Day 0 -> Fortnightly) */}
      <section className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#60A5FA]">
              Engagement cadence
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-white sm:text-3xl">
              Day 0 to working software.
            </h2>
          </div>
          <Link
            href="/marketings/agentic-flow"
            className="text-sm text-[#60A5FA] hover:underline"
          >
            Inspect agentic flow →
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CADENCE_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-white/10 bg-[#0D121E] p-4"
            >
              <div className="font-mono text-xs text-[#22D3EE]">{item.step}</div>
              <div className="mt-1 text-base font-medium text-white">
                {item.title}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Agentic Delivery Gates */}
      {showAgentic && (
        <section className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#A78BFA]">
                Agentic delivery
              </p>
              <h2 className="mt-1 text-2xl font-semibold text-white sm:text-3xl">
                Six stages. A person at every gate.
              </h2>
            </div>
            <Link
              href="/marketings/ai-transformations"
              className="text-sm text-[#A78BFA] hover:underline"
            >
              AI transformation tracks →
            </Link>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {AGENT_GATES.map((gate) => (
              <div
                key={gate.code}
                className="rounded-xl border border-white/10 bg-[#0B0F1A] p-5"
              >
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-[#60A5FA]">GATE {gate.code}</span>
                  <span className="text-slate-400">HUMAN SIGN-OFF</span>
                </div>
                <div className="mt-2 text-lg font-medium text-white">
                  {gate.name}
                </div>
                <p className="mt-1 text-sm text-slate-400">{gate.rule}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 3. Eight Core Services */}
      {showServices && (
        <section className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#60A5FA]">
                Core services
              </p>
              <h2 className="mt-1 text-2xl font-semibold text-white sm:text-3xl">
                Eight capabilities that end in production.
              </h2>
            </div>
            <Link
              href="/marketings/audits"
              className="text-sm text-[#60A5FA] hover:underline"
            >
              Request scope audit →
            </Link>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {SERVICE_INDEX.map((service) => (
              <Link
                key={service.slug}
                href={`/marketings/services/${service.slug}`}
                className="group rounded-xl border border-white/10 bg-[#0D121E] p-5 transition hover:border-[#60A5FA]/50"
              >
                <div className="flex items-center justify-between font-mono text-xs text-slate-400">
                  <span>{service.code}</span>
                  <span className="text-[#60A5FA]">{service.badge}</span>
                </div>
                <h3 className="mt-3 text-base font-semibold text-white group-hover:text-[#60A5FA]">
                  {service.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-400">
                  {service.description}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 4. Case Notes / Work */}
      {showWork && (
        <section className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#22D3EE]">
                Case notes
              </p>
              <h2 className="mt-1 text-2xl font-semibold text-white sm:text-3xl">
                Client names withheld; numbers aren&apos;t.
              </h2>
            </div>
            <Link
              href="/marketings/works"
              className="text-sm text-[#22D3EE] hover:underline"
            >
              All case notes →
            </Link>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {WORK_NOTES.map((note) => (
              <article
                key={note.id}
                className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0B0F1A] p-5"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="text-slate-400">
                      {note.id} · {note.domain}
                    </span>
                    <span className="text-[#22D3EE]">{note.metric}</span>
                  </div>
                  <h3 className="mt-3 text-base font-semibold text-white">
                    {note.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-400">
                    <strong className="text-slate-200">Problem:</strong>{" "}
                    {note.problem}
                  </p>
                  <p className="mt-1.5 text-xs text-slate-300">
                    <strong className="text-white">Shipped:</strong>{" "}
                    {note.outcome}
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {note.stack.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 5. Production Stack, Why Pelbrix, Field Notes & CTA */}
      {showCompany && (
        <section className="mx-auto max-w-6xl space-y-12">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-white/10 bg-[#0D121E] p-6 lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-widest text-[#60A5FA]">
                Production stack
              </p>
              <div className="mt-4 space-y-4">
                {PRODUCTION_STACK_GROUPS.map((group) => (
                  <div key={group.label}>
                    <div className="text-xs font-medium text-slate-300">
                      {group.label}
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded border border-white/10 bg-[#080B12] px-2.5 py-1 font-mono text-xs text-slate-300"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0B0F1A] p-6 lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-widest text-[#A78BFA]">
                Why Pelbrix
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {WHY_PELBRIX.map((item) => (
                  <div
                    key={item.code}
                    className="rounded-xl border border-white/10 bg-[#080B12] p-4"
                  >
                    <div className="font-mono text-xs text-[#60A5FA]">
                      {item.code}
                    </div>
                    <div className="mt-1 text-sm font-semibold text-white">
                      {item.title}
                    </div>
                    <p className="mt-1 text-xs text-slate-400">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {FIELD_NOTES.map((note) => (
              <div
                key={note.title}
                className="rounded-xl border border-white/10 bg-[#0D121E] p-5"
              >
                <div className="font-mono text-xs text-slate-400">
                  {note.tag} · {note.date}
                </div>
                <h3 className="mt-2 text-base font-semibold text-white">
                  {note.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-400">{note.summary}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-[#60A5FA]/30 bg-[#0C1220] p-8">
            <div>
              <h2 className="text-2xl font-semibold text-white">
                Thirty minutes to know if we fit.
              </h2>
              <p className="mt-1 text-sm text-slate-300">
                Bring the problem, not a deck — get a written two-page scope in
                three days.
              </p>
            </div>
            <div className="flex gap-3">
              <Link
                href="/marketings/audits"
                className="rounded-lg bg-[#60A5FA] px-5 py-3 text-sm font-medium text-[#080B12] transition hover:bg-[#93C5FD]"
              >
                Book a consult
              </Link>
              <Link
                href="/marketings/company"
                className="rounded-lg border border-white/15 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/5"
              >
                Company brief
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}