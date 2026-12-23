import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const services = [
  {
    code: "01",
    title: "AI Systems & Agents",
    tag: "Production RAG",
    description:
      "Tool-calling workflows, retrieval pipelines, and automated evals with latency and hallucination guardrails.",
    deliverable: "Eval suite + deployed API",
  },
  {
    code: "02",
    title: "Core Software Builds",
    tag: "App Router",
    description:
      "Full-stack Next.js platforms, typed contracts, and role-based systems engineered for multi-year scale.",
    deliverable: "Production repo + CI gates",
  },
  {
    code: "03",
    title: "Diagnostic Audits",
    tag: "72-Hour SLA",
    description:
      "Deep-dive reviews of bottlenecks, database locks, cloud spend, and architecture risks with prioritized fixes.",
    deliverable: "Scored teardown + action plan",
  },
  {
    code: "04",
    title: "Design Systems",
    tag: "Single Source",
    description:
      "Tokenized CSS architectures, accessible primitives, and documentation that keep squads visually aligned.",
    deliverable: "Token layer + UI kit",
  },
  {
    code: "05",
    title: "Data & Telemetry",
    tag: "Observability",
    description:
      "Event schemas, audit trails, and real-time readiness dashboards so product decisions rely on proof.",
    deliverable: "Warehouse + live monitors",
  },
  {
    code: "06",
    title: "Legacy Modernization",
    tag: "Zero-Downtime",
    description:
      "Strangler-fig migrations from fragile monoliths to modular services without pausing customer traffic.",
    deliverable: "Phased cutover + rollback plan",
  },
];

export function ServicesGrid() {
  return (
    <section
      id="services"
      className="scroll-mt-20 border-b border-border py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl space-y-10 px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="space-y-2">
            <span className="label-caption tabular-nums">
              CAPABILITIES // 01–06
            </span>
            <h2 className="text-foreground">Numbered delivery modules.</h2>
          </div>
          <p className="max-w-md text-sm md:text-base">
            Each engagement maps to a concrete artifact, owner, and verification
            check—no open-ended retainers.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card
              key={service.code}
              className="surface-card group flex flex-col justify-between border-border bg-card text-card-foreground transition hover:border-ring/60"
            >
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="label-caption tabular-nums text-secondary-foreground">
                    {service.code}
                  </span>
                  <Badge
                    variant="secondary"
                    className="label-caption border border-border"
                  >
                    {service.tag}
                  </Badge>
                </div>
                <CardTitle className="flex items-center justify-between text-xl">
                  <span>{service.title}</span>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-secondary-foreground" />
                </CardTitle>
                <CardDescription className="text-sm leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="flex items-center justify-between border-t border-border pt-4 text-xs">
                <span className="text-muted-foreground">Output</span>
                <Link
                  href="#audit"
                  className="font-mono text-secondary-foreground hover:underline"
                >
                  {service.deliverable}
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}