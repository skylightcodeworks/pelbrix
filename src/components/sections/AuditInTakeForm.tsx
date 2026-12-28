"use client";

import { useState, type FormEvent } from "react";

import { pelbrixAudit } from "@/content-data/pelbrix";
import { Button } from "@/components/ui/button";

export function AuditIntakeForm() {
  const {
    kicker,
    heading,
    description,
    fields,
    tracks,
    submitLabel,
    submittedMessage,
  } = pelbrixAudit;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [track, setTrack] = useState<string>(tracks[0] ?? "core");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setName("");
    setEmail("");
    setTrack(tracks[0] ?? "core");
    setNotes("");
  };

  return (
    <section
      id="audit"
      className="border-b border-white/10 bg-[#080B12] px-6 py-20 text-[#DCE6F2]"
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#60A5FA]">
            {kicker}
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {heading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            {description}
          </p>

          <div className="mt-6 space-y-2.5 rounded-xl border border-white/10 bg-[#0D121E] p-4 font-mono text-xs text-slate-300">
            <div className="flex items-center justify-between">
              <span className="text-[#22D3EE]">DAY 0</span>
              <span>30-min fit &amp; cost check</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#60A5FA]">DAY 3</span>
              <span>Two-page written SOW</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#A78BFA]">WEEK 6</span>
              <span>Measured increment live</span>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-xl border border-white/10 bg-[#0D121E] p-6 lg:col-span-7 sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <label
                htmlFor="audit-name"
                className="block font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400"
              >
                {fields.nameLabel}
              </label>
              <input
                id="audit-name"
                type="text"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (submitted) setSubmitted(false);
                }}
                placeholder={fields.namePlaceholder}
                className="w-full rounded-md border border-white/10 bg-[#080B12] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#60A5FA] focus:outline-none"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="audit-email"
                className="block font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400"
              >
                {fields.emailLabel}
              </label>
              <input
                id="audit-email"
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (submitted) setSubmitted(false);
                }}
                placeholder={fields.emailPlaceholder}
                className="w-full rounded-md border border-white/10 bg-[#080B12] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#60A5FA] focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="audit-track"
              className="block font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400"
            >
              {fields.trackLabel}
            </label>
            <select
              id="audit-track"
              value={track}
              onChange={(e) => setTrack(e.target.value)}
              className="w-full rounded-md border border-white/10 bg-[#080B12] px-3.5 py-2.5 text-sm text-white focus:border-[#60A5FA] focus:outline-none"
            >
              {tracks.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="audit-notes"
              className="block font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400"
            >
              {fields.notesLabel}
            </label>
            <textarea
              id="audit-notes"
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={fields.notesPlaceholder}
              className="w-full rounded-md border border-white/10 bg-[#080B12] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#60A5FA] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-3">
              <Button
                type="submit"
                className="rounded-md bg-[#60A5FA] px-6 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#080B12] hover:bg-[#93C5FD]"
              >
                {submitLabel}
              </Button>

              {submitted && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="font-mono text-xs text-slate-400 underline hover:text-white"
                >
                  New brief
                </button>
              )}
            </div>

            {submitted && (
              <p className="font-mono text-xs text-[#22D3EE]">
                {submittedMessage}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}