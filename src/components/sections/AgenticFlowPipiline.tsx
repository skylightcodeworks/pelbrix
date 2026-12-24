"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Pause, Play, RotateCcw } from "lucide-react";

interface PipelineStage {
  code: string;
  label: string;
  gateAfter?: string;
  storyTag: string;
  storyTitle: string;
  logs: string[];
}

const PIPELINE_STAGES: PipelineStage[] = [
  {
    code: "01",
    label: "Plan",
    gateAfter: "PLAN SIGNED",
    storyTag: "PLAN-01",
    storyTitle: "Scope & risk map",
    logs: [
      "plan › 4 tasks, 2 risks, est. 3 days",
      "gate › plan signed by a person",
    ],
  },
  {
    code: "02",
    label: "Stories",
    storyTag: "STORY-142",
    storyTitle: "Refund endpoint",
    logs: [
      "stories › 3 stories with acceptance criteria",
      "stories › edge cases verified for idempotency",
    ],
  },
  {
    code: "03",
    label: "Build",
    storyTag: "PR-208",
    storyTitle: "Ledger & worker patch",
    logs: [
      "build › branch feat/refund-endpoint pushed",
      "tests › 42/42 unit & contract checks passed",
    ],
  },
  {
    code: "04",
    label: "Review",
    gateAfter: "MERGE APPROVED",
    storyTag: "REV-89",
    storyTitle: "Diff & security pass",
    logs: [
      "review › static analysis + authz diff clean",
      "gate › merge approved by lead engineer",
    ],
  },
  {
    code: "05",
    label: "Document",
    storyTag: "DOC-34",
    storyTitle: "Runbook & API spec",
    logs: [
      "docs › README and runbook updated",
      "release › staging deploy verified",
    ],
  },
  {
    code: "06",
    label: "Escalate",
    storyTag: "STORY-142",
    storyTitle: "SHIPPED",
    logs: [
      "escalate › 1 question sent to a person",
      "escalate › answered on mobile",
    ],
  },
];

function RealPointerArrow({ isPressed }: { isPressed: boolean }) {
  return (
    <motion.svg
      width="20"
      height="25"
      viewBox="0 0 28 34"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      animate={{
        scale: isPressed ? 0.82 : 1,
        rotate: isPressed ? -6 : 0,
      }}
      transition={{ type: "spring", stiffness: 520, damping: 26 }}
      className="drop-shadow-[0_6px_14px_rgba(0,0,0,0.65)]"
    >
      <path
        d="M4.2 2.5L23.8 18.4C24.9 19.3 24.4 21.1 23 21.3L14.5 22.4L18.4 30.2C18.8 31.1 18.4 32.2 17.5 32.6L13.8 34.3C12.9 34.7 11.8 34.3 11.4 33.4L7.5 25.5L2.3 30.3C1.3 31.2 -0.3 30.5 -0.3 29.1V4.6C-0.3 2.7 2.1 1.3 4.2 2.5Z"
        transform="translate(1.5, 0)"
        fill="#FFFFFF"
        stroke="#080B12"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}

export function AgenticFlowPipeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [gatePhase, setGatePhase] = useState<"idle" | "clicking" | "signed">("idle");
  const [signedGates, setSignedGates] = useState<Record<number, boolean>>({});
  const [isClickingDecision, setIsClickingDecision] = useState(false);
  const [clickPulseKey, setClickPulseKey] = useState(0);
  const [isDecided, setIsDecided] = useState(false);
  const [visibleLogs, setVisibleLogs] = useState<string[]>(
    PIPELINE_STAGES[0].logs.slice(0, 1)
  );
  const [pointerCoords, setPointerCoords] = useState({ x: 96, y: 156 });

  const canvasRef = useRef<HTMLDivElement>(null);
  const stageRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const gateRefs = useRef<Partial<Record<number, HTMLDivElement | null>>>({});
  const decisionBtnRef = useRef<HTMLButtonElement>(null);

  const currentStage = PIPELINE_STAGES[activeIndex] ?? PIPELINE_STAGES[0];
  const isLastStage = activeIndex === PIPELINE_STAGES.length - 1;

  const measureTarget = useCallback(
    (el: HTMLElement | null, offsetX = 0.56, offsetY = 0.68) => {
      const canvas = canvasRef.current;
      if (!el || !canvas) return null;
      const cr = canvas.getBoundingClientRect();
      const er = el.getBoundingClientRect();
      return {
        x: er.left - cr.left + er.width * offsetX,
        y: er.top - cr.top + er.height * offsetY,
      };
    },
    []
  );

  useEffect(() => {
    if (!isPlaying) return;

    const timers: number[] = [];
    setGatePhase("idle");

    const stageCoords = measureTarget(stageRefs.current[activeIndex], 0.56, 0.72);
    if (stageCoords) setPointerCoords(stageCoords);

    if (currentStage.gateAfter) {
      timers.push(
        window.setTimeout(() => {
          const gateEl = gateRefs.current[activeIndex] ?? null;
          const gateCoords = measureTarget(gateEl, 0.5, 0.5);
          if (gateCoords) setPointerCoords(gateCoords);
        }, 1250)
      );

      timers.push(
        window.setTimeout(() => {
          setGatePhase("clicking");
          setClickPulseKey((k) => k + 1);
        }, 1850)
      );

      timers.push(
        window.setTimeout(() => {
          setGatePhase("signed");
          setSignedGates((prev) => ({ ...prev, [activeIndex]: true }));
        }, 2150)
      );

      timers.push(
        window.setTimeout(() => {
          setGatePhase("idle");
          setActiveIndex((prev) => (prev + 1) % PIPELINE_STAGES.length);
        }, 2850)
      );
    } else if (isLastStage) {
      setIsDecided(false);
      setIsClickingDecision(false);

      timers.push(
        window.setTimeout(() => {
          const btnCoords = measureTarget(decisionBtnRef.current, 0.55, 0.65);
          if (btnCoords) setPointerCoords(btnCoords);
        }, 850)
      );

      timers.push(
        window.setTimeout(() => {
          setIsClickingDecision(true);
          setClickPulseKey((k) => k + 1);
        }, 1550)
      );

      timers.push(
        window.setTimeout(() => {
          setIsClickingDecision(false);
          setIsDecided(true);
        }, 1880)
      );

      timers.push(
        window.setTimeout(() => {
          setSignedGates({});
          setIsDecided(false);
          setActiveIndex(0);
        }, 4800)
      );
    } else {
      timers.push(
        window.setTimeout(() => {
          setActiveIndex((prev) => (prev + 1) % PIPELINE_STAGES.length);
        }, 2500)
      );
    }

    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [activeIndex, currentStage.gateAfter, isLastStage, isPlaying, measureTarget]);

  useEffect(() => {
    const stageLogs = PIPELINE_STAGES[activeIndex]?.logs ?? [];
    const timers: number[] = [];

    stageLogs.forEach((line, idx) => {
      const t = window.setTimeout(() => {
        setVisibleLogs((prev) => [...prev, line].slice(-3));
      }, idx * 650);
      timers.push(t);
    });

    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [activeIndex]);

  const progressRatio = useMemo(
    () => (activeIndex + 1) / PIPELINE_STAGES.length,
    [activeIndex]
  );

  const isPressed = gatePhase === "clicking" || isClickingDecision;

  const handleManualDecisionClick = () => {
    setClickPulseKey((k) => k + 1);
    setIsClickingDecision(true);
    const btnCoords = measureTarget(decisionBtnRef.current, 0.55, 0.65);
    if (btnCoords) setPointerCoords(btnCoords);

    window.setTimeout(() => {
      setIsClickingDecision(false);
      setIsDecided((prev) => !prev);
    }, 180);
  };

  return (
    <section className="relative z-10 isolate mx-auto max-w-6xl px-6 pb-8 pt-14 text-[#DCE6F2]">
      {/* Section heading block */}
      <div className="mb-8 max-w-3xl">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#22D3EE]">
          AGENTIC DELIVERY
        </p>
        <h2 className="mt-3 font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Six agents. A person at every gate.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
          Our delivery pipeline runs on agentic workflows. Agents plan, build,
          review and document. People sign off. Agents never merge to main.
        </p>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#080B12] p-4 shadow-[0_24px_80px_rgba(0,0,0,0.55)] sm:p-6">
        <div
          ref={canvasRef}
          className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0B101B] px-5 py-6 sm:px-8 sm:py-7"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(220,230,242,0.08) 1px, transparent 0)",
            backgroundSize: "24px 24px",
          }}
        >
          {/* Real animated white pointer arrow */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{ x: pointerCoords.x, y: pointerCoords.y }}
            transition={{
              x: { type: "spring", stiffness: 175, damping: 24, mass: 0.7 },
              y: { type: "spring", stiffness: 175, damping: 24, mass: 0.7 },
            }}
            className="pointer-events-none absolute left-0 top-0 z-30"
          >
            <div className="relative">
              {isPressed && (
                <motion.span
                  key={clickPulseKey}
                  initial={{ scale: 0.4, opacity: 0.85 }}
                  animate={{ scale: 2.3, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute -left-1.5 -top-1.5 h-7 w-7 rounded-full border border-white/80 bg-white/10"
                />
              )}
              <RealPointerArrow isPressed={isPressed} />
            </div>
          </motion.div>

          {/* Stage track */}
          <div className="relative pb-4 pt-12">
            {/* Floating story pill */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${currentStage.code}-${isDecided ? "shipped" : "active"}`}
                initial={{ opacity: 0, y: 10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  left: `${Math.min(Math.max(progressRatio * 100 - 12, 2), 76)}%`,
                }}
                className="pointer-events-none absolute top-0 z-20 rounded-md border border-[#60A5FA]/50 bg-[#DCE6F2] px-3 py-1.5 text-[#080B12] shadow-lg transition-[left] duration-500 ease-out"
              >
                <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em]">
                  {currentStage.storyTag}
                </div>
                <div className="text-xs font-semibold">
                  {isLastStage && isDecided ? "SHIPPED" : currentStage.storyTitle}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="grid grid-cols-2 items-center gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {PIPELINE_STAGES.map((stage, index) => {
                const isCompleted = index < activeIndex;
                const isActive = index === activeIndex;
                const hasGate = Boolean(stage.gateAfter);
                const isGateSigned = Boolean(signedGates[index]);
                const isLineLit =
                  isCompleted ||
                  (isActive && isGateSigned) ||
                  (index > 0 && index < activeIndex);

                return (
                  <div key={stage.code} className="relative flex items-center">
                    <button
                      ref={(el) => {
                        stageRefs.current[index] = el;
                      }}
                      type="button"
                      onClick={() => {
                        setActiveIndex(index);
                        setIsDecided(false);
                      }}
                      className={`group relative w-full rounded-lg border px-4 py-3.5 text-left transition-all duration-300 ${
                        isActive
                          ? "border-[#22D3EE] bg-[#0F1C2E] shadow-[0_0_28px_rgba(34,211,238,0.22)]"
                          : isCompleted
                            ? "border-[#60A5FA]/55 bg-[#0D1626]"
                            : "border-white/10 bg-[#090E18]/90 hover:border-white/25"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] text-[#60A5FA] tabular-nums">
                          {stage.code}
                        </span>
                        <span
                          className={`h-2 w-2 rounded-full transition-colors ${
                            isActive
                              ? "bg-[#22D3EE] shadow-[0_0_10px_#22D3EE]"
                              : isCompleted
                                ? "bg-[#60A5FA]"
                                : "bg-white/20"
                          }`}
                        />
                      </div>
                      <div className="mt-2 font-heading text-sm font-semibold text-white">
                        {stage.label}
                      </div>
                    </button>

                    {/* Connector + Diamond Gate (only after 01 and 04) */}
                    {index < PIPELINE_STAGES.length - 1 && (
                      <div className="relative hidden items-center lg:flex">
                        <span
                          className={`h-[2px] w-3 transition-colors duration-300 ${
                            isLineLit ? "bg-[#22D3EE]" : "bg-white/15"
                          }`}
                        />

                        {hasGate ? (
                          <div
                            ref={(el) => {
                              gateRefs.current[index] = el;
                            }}
                            className={`relative flex h-6 w-6 shrink-0 rotate-45 items-center justify-center rounded-[3px] border transition-all duration-300 ${
                              isGateSigned || isCompleted
                                ? "border-[#22D3EE] bg-[#22D3EE] text-[#080B12] shadow-[0_0_18px_rgba(34,211,238,0.5)]"
                                : "border-[#60A5FA]/60 bg-[#080B12] text-[#60A5FA]"
                            }`}
                          >
                            <Check className="h-3.5 w-3.5 -rotate-45 stroke-[2.8]" />
                            <span className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 -rotate-45 whitespace-nowrap font-mono text-[8px] uppercase tracking-[0.16em] text-[#A78BFA]">
                              {stage.gateAfter}
                            </span>
                          </div>
                        ) : (
                          <span
                            className={`h-[2px] w-3 transition-colors duration-300 ${
                              isLineLit ? "bg-[#22D3EE]" : "bg-white/15"
                            }`}
                          />
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Escalate decision button */}
            <div className="mt-6 flex justify-end">
              <button
                ref={decisionBtnRef}
                type="button"
                onClick={handleManualDecisionClick}
                className={`rounded-full border px-4 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] transition-all duration-200 ${
                  isClickingDecision ? "scale-95" : "scale-100"
                } ${
                  isDecided
                    ? "border-[#22D3EE] bg-[#22D3EE] text-[#080B12] shadow-[0_0_24px_rgba(34,211,238,0.45)]"
                    : isLastStage
                      ? "border-[#60A5FA] bg-[#60A5FA]/15 text-white shadow-[0_0_20px_rgba(96,165,250,0.28)]"
                      : "border-white/12 bg-[#080B12]/90 text-slate-300"
                }`}
              >
                {isDecided ? "DECIDED BY A PERSON" : "WAITING ON A PERSON"}
              </button>
            </div>
          </div>

          {/* Pipeline Log with upward feed transition */}
          <div className="mt-5 rounded-xl border border-white/10 bg-[#070A10]/95 px-5 py-4 sm:px-6 sm:py-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                PIPELINE LOG
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#22D3EE]">
                STAGE {currentStage.code} · {currentStage.label}
              </span>
            </div>

            <div className="relative h-[84px] overflow-hidden font-mono text-xs text-slate-300">
              <div className="flex flex-col gap-1.5">
                <AnimatePresence initial={false} mode="popLayout">
                  {visibleLogs.map((line, idx) => (
                    <motion.div
                      key={`${currentStage.code}-${idx}-${line}`}
                      layout="position"
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -18 }}
                      transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                      className="flex items-center gap-2"
                    >
                      <span className="text-[#60A5FA]">›</span>
                      <span>{line}</span>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="mt-5 flex items-center justify-between pt-1">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? "Pause pipeline" : "Play pipeline"}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/15 bg-[#0D121E] text-white transition hover:border-[#22D3EE]/60"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSignedGates({});
                  setActiveIndex(0);
                  setIsDecided(false);
                  setIsPlaying(true);
                }}
                aria-label="Restart pipeline"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/15 bg-[#0D121E] text-slate-300 transition hover:border-[#60A5FA]/60 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
              {isPlaying ? "Auto-advancing" : "Paused"} · Click any stage
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}