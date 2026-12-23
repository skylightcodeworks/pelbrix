import Link from "next/link";

import { pelbrixContent , TrackKey } from "@/content-data/pelbrix";
import { Button } from "@/components/ui/button";

interface HeroProps {
  activeTrack?: TrackKey;
}

export function Hero({ activeTrack = "core" }: HeroProps) {
  const { hero } = pelbrixContent;

  return (
    <section
      className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-between border-b border-border px-6 py-14 md:py-20"
      style={{
        backgroundImage:
          "radial-gradient(rgba(165, 180, 252, 0.14) 1px, transparent 1px)",
        backgroundSize: "20px 20px",
      }}
    >
      <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-secondary-foreground">
          {hero.kicker}
        </p>

        <h1 className="mt-6 font-heading text-5xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl">
          <span className="block">{hero.headlineLine1}</span>
          <span className="block">{hero.headlineLine2}</span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {hero.description}
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Button
            asChild
            size="lg"
            className="h-12 rounded-sm bg-primary px-7 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground hover:opacity-90"
          >
            <Link href={hero.primaryCta.href}>{hero.primaryCta.label}</Link>
          </Button>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-12 rounded-sm border-border-strong bg-background/70 px-7 font-mono text-xs uppercase tracking-[0.16em] text-foreground hover:border-secondary-foreground hover:bg-card"
          >
            <Link href={hero.secondaryCta.href}>{hero.secondaryCta.label}</Link>
          </Button>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-xs text-muted-foreground tabular-nums">
          {hero.metrics.map((metric, idx) => (
            <span key={metric.label} className="inline-flex items-center gap-6">
              <span>{metric.label}</span>
              {idx < hero.metrics.length - 1 && (
                <span className="hidden text-border sm:inline">·</span>
              )}
            </span>
          ))}
        </div>

        <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground/80">
          {hero.origins}
        </p>
      </div>

      <div className="mx-auto mt-10 text-center">
        <Link
          href={hero.scrollTarget}
          className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground transition hover:text-secondary-foreground"
        >
          {hero.scrollCue}
        </Link>
      </div>
    </section>
  );
}