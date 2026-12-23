import { pelbrixTimeline } from "@/content-data/pelbrix";

export function DeliveryTimeline() {
  const { kicker, heading, beats } = pelbrixTimeline;

  return (
    <section
      id="timeline"
      className="border-b border-border bg-background px-6 py-20"
    >
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-secondary-foreground">
          {kicker}
        </p>
        <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {heading}
        </h2>

        <div className="mt-10 grid gap-4 md:grid-cols-5">
          {beats.map((beat) => (
            <div
              key={beat.step}
              className="group flex flex-col justify-between rounded-md border border-border bg-card/70 p-5 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-primary/60"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] text-muted-foreground">
                  <span className="tabular-nums">{beat.step}</span>
                  <span className="text-secondary-foreground">
                    {beat.window}
                  </span>
                </div>
                <h3 className="mt-4 font-heading text-base font-semibold text-foreground transition-colors duration-200 group-hover:text-secondary-foreground">
                  {beat.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {beat.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-border pt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                {beat.artifact}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}