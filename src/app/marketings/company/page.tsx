import Link from "next/link";
import {
  AGENCY_BENEFITS,
  APPROACH_PILLARS,
  COMPANY_NOTES,
  GOVERNANCE_ITEMS,
  HIRE_VS_PELBRIX,
  JOIN_PRINCIPLES,
} from "@/content-data/company-data";

export default function CompanyPage() {
  return (
    <div className="min-h-screen bg-[#080B12] px-6 py-16 text-[#DCE6F2]">
      <div className="mx-auto max-w-6xl space-y-16">
        {/* Header */}
        <header className="border-b border-white/10 pb-8">
          <p className="font-mono text-xs uppercase tracking-widest text-[#60A5FA]">
            Company
          </p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            How Pelbrix runs an account.
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Direct engineering, written scopes, and handover-ready systems—without
            agency theater.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/marketings/audits"
              className="rounded-lg bg-[#60A5FA] px-5 py-2.5 text-sm font-medium text-[#080B12] transition hover:bg-[#93C5FD]"
            >
              Book a consult
            </Link>
            <Link
              href="/marketings/works"
              className="rounded-lg border border-white/15 bg-[#0D121E] px-5 py-2.5 text-sm font-medium text-white transition hover:border-[#60A5FA]/50"
            >
              See case notes →
            </Link>
          </div>
        </header>

        {/* Approach */}
        <section id="approach" className="scroll-mt-24">
          <p className="font-mono text-xs uppercase tracking-widest text-[#22D3EE]">
            02 · Approach
          </p>
          <h2 className="mt-1 text-2xl font-semibold text-white">
            Staffed for the problem, not utilization.
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {APPROACH_PILLARS.map((item) => (
              <div
                key={item.code}
                className="rounded-xl border border-white/10 bg-[#0D121E] p-5"
              >
                <div className="font-mono text-xs text-[#60A5FA]">
                  {item.code}
                </div>
                <h3 className="mt-2 text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-400">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Notes */}
        <section id="notes" className="scroll-mt-24">
          <p className="font-mono text-xs uppercase tracking-widest text-[#A78BFA]">
            03 · Notes
          </p>
          <h2 className="mt-1 text-2xl font-semibold text-white">
            Things we say on the call anyway.
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {COMPANY_NOTES.map((note) => (
              <article
                key={note.title}
                className="rounded-xl border border-white/10 bg-[#0B0F1A] p-6"
              >
                <div className="font-mono text-xs text-[#22D3EE]">
                  {note.tag}
                </div>
                <h3 className="mt-2 text-lg font-semibold text-white">
                  {note.title}
                </h3>
                <p className="mt-2 text-sm text-slate-400">{note.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Working with us */}
        <section id="working-with-us" className="scroll-mt-24">
          <p className="font-mono text-xs uppercase tracking-widest text-[#60A5FA]">
            04 · Working with us
          </p>
          <h2 className="mt-1 text-2xl font-semibold text-white">
            Contracts, IP, security, and exit.
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {GOVERNANCE_ITEMS.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-white/10 bg-[#0D121E] p-5"
              >
                <div className="font-mono text-xs text-slate-400">
                  {item.label}
                </div>
                <p className="mt-1.5 text-sm text-slate-200">{item.value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* For agencies + Join */}
        <section className="grid gap-6 md:grid-cols-2">
          <div
            id="for-agencies"
            className="scroll-mt-24 rounded-2xl border border-white/10 bg-[#0D121E] p-6"
          >
            <p className="font-mono text-xs uppercase tracking-widest text-[#22D3EE]">
              05 · For agencies
            </p>
            <h2 className="mt-1 text-xl font-semibold text-white">
              White-label delivery under your brand.
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {AGENCY_BENEFITS.map((line) => (
                <li key={line} className="flex gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#60A5FA]" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            id="join"
            className="scroll-mt-24 rounded-2xl border border-white/10 bg-[#0B0F1A] p-6"
          >
            <p className="font-mono text-xs uppercase tracking-widest text-[#A78BFA]">
              06 · Join
            </p>
            <h2 className="mt-1 text-xl font-semibold text-white">
              Senior-led craft, low ceremony.
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {JOIN_PRINCIPLES.map((line) => (
                <li key={line} className="flex gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A78BFA]" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Why not just hire? */}
        <section id="why-not-hire" className="scroll-mt-24">
          <p className="font-mono text-xs uppercase tracking-widest text-[#60A5FA]">
            07 · Why not just hire?
          </p>
          <h2 className="mt-1 text-2xl font-semibold text-white">
            The honest comparison.
          </h2>
          <div className="mt-5 overflow-x-auto rounded-2xl border border-white/10 bg-[#0D121E]">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-white/10 font-mono text-xs text-slate-400">
                <tr>
                  <th className="px-5 py-3.5">Dimension</th>
                  <th className="px-5 py-3.5">In-house hire</th>
                  <th className="px-5 py-3.5 text-[#60A5FA]">Pelbrix</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {HIRE_VS_PELBRIX.map((row) => (
                  <tr key={row.dimension}>
                    <td className="px-5 py-4 font-medium text-white">
                      {row.dimension}
                    </td>
                    <td className="px-5 py-4 text-slate-400">
                      {row.inHouseHire}
                    </td>
                    <td className="px-5 py-4 text-[#DCE6F2]">{row.pelbrix}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}