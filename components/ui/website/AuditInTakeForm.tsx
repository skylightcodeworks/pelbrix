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
  const [track, setTrack] = useState<string>(tracks[0]);
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="audit"
      className="border-b border-border bg-card/30 px-6 py-20"
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-secondary-foreground">
            {kicker}
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {heading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-md border border-border bg-card p-6 lg:col-span-7 sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                {fields.nameLabel}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={fields.namePlaceholder}
                className="w-full rounded-sm border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
              />
            </div>

            <div className="space-y-2">
              <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                {fields.emailLabel}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={fields.emailPlaceholder}
                className="w-full rounded-sm border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              {fields.trackLabel}
            </label>
            <select
              value={track}
              onChange={(e) => setTrack(e.target.value)}
              className="w-full rounded-sm border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
            >
              {tracks.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              {fields.notesLabel}
            </label>
            <textarea
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={fields.notesPlaceholder}
              className="w-full rounded-sm border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <Button
              type="submit"
              className="rounded-sm bg-primary px-6 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground hover:opacity-90"
            >
              {submitLabel}
            </Button>

            {submitted && (
              <p className="font-mono text-xs text-secondary-foreground">
                {submittedMessage}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}