"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { orbitalBeats } from "@/content-data/OrbitalBeats";

interface MorphParticle {
  scatterX: number;
  scatterY: number;
  ringIndex: number;
  baseAngle: number;
  radiusXRatio: number;
  radiusYRatio: number;
  speed: number;
  size: number;
  isAnchor: boolean;
}

export function ScrollOrbitalMorphSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(0);
  const [activeBeat, setActiveBeat] = useState(2); // Default DAY 3 preview

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let particles: MorphParticle[] = [];

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
      strength: 0,
    };

    const rings = [
      { rx: 0.43, ry: 0.31, count: 140, speed: 0.0014 },
      { rx: 0.405, ry: 0.285, count: 120, speed: -0.0011 },
      { rx: 0.38, ry: 0.26, count: 105, speed: 0.0018 },
      { rx: 0.355, ry: 0.235, count: 85, speed: -0.0015 },
    ];

    const buildParticles = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      particles = [];
      rings.forEach((ring, rIdx) => {
        for (let i = 0; i < ring.count; i++) {
          const seed = (rIdx * 1000 + i * 97) % 1000;
          const randA = ((seed * 73) % 1000) / 1000;
          const randB = ((seed * 199) % 1000) / 1000;

          particles.push({
            scatterX: randA * width,
            scatterY: randB * height,
            ringIndex: rIdx,
            baseAngle: (i / ring.count) * Math.PI * 2 + rIdx * 0.28,
            radiusXRatio: ring.rx + (((i % 5) - 2) * 0.004),
            radiusYRatio: ring.ry + (((i % 5) - 2) * 0.004),
            speed: ring.speed,
            size: i % 29 === 0 ? 2.5 : 1.2,
            isAnchor: i % 43 === 0,
          });
        }
      });
    };

    const updateScrollProgress = () => {
      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      const raw = -rect.top / scrollable;
      const clamped = Math.max(0, Math.min(1, raw));
      progressRef.current = clamped;

      const idx = Math.min(
        orbitalBeats.length - 1,
        Math.floor(clamped * orbitalBeats.length)
      );
      setActiveBeat((prev) => (prev === idx ? prev : idx));
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    buildParticles();
    updateScrollProgress();

    window.addEventListener("resize", buildParticles, { passive: true });
    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    section.addEventListener("pointermove", onPointerMove, { passive: true });
    section.addEventListener("pointerleave", onPointerLeave);

    const tilt = -0.04;
    const cosTilt = Math.cos(tilt);
    const sinTilt = Math.sin(tilt);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const p = progressRef.current;
      // Smooth morph curve: scattered field -> tight orbital ring
      const morph = Math.max(0, Math.min(1, (p - 0.08) / 0.42));
      const easedMorph = morph * morph * (3 - 2 * morph);

      pointer.strength += ((pointer.active ? 1 : 0) - pointer.strength) * 0.14;

      const cx = width * 0.5;
      const cy = height * 0.5;
      const influenceRadius = Math.min(width, height) * 0.24;

      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];
        if (!prefersReducedMotion) {
          pt.baseAngle += pt.speed * (0.45 + easedMorph * 1.15);
        }

        const rx = width * pt.radiusXRatio;
        const ry = height * pt.radiusYRatio;
        const localX = Math.cos(pt.baseAngle) * rx;
        const localY = Math.sin(pt.baseAngle) * ry;

        const ringX = cx + localX * cosTilt - localY * sinTilt;
        const ringY = cy + localX * sinTilt + localY * cosTilt;

        let x = pt.scatterX + (ringX - pt.scatterX) * easedMorph;
        let y = pt.scatterY + (ringY - pt.scatterY) * easedMorph;

        let proximity = 0;
        if (pointer.strength > 0.02) {
          const dx = pointer.x - x;
          const dy = pointer.y - y;
          const dist = Math.hypot(dx, dy);
          if (dist < influenceRadius) {
            proximity = (1 - dist / influenceRadius) * pointer.strength;
            const perpX = -dy / (dist || 1);
            const perpY = dx / (dist || 1);
            x += perpX * 16 * proximity;
            y += perpY * 16 * proximity;
          }
        }

        if (pt.isAnchor && easedMorph > 0.35) {
          // Outer cyan halo ring around anchor nodes
          ctx.beginPath();
          ctx.arc(x, y, pt.size * (3.2 + proximity * 2), 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(34, 211, 238, ${0.45 * easedMorph})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }

        if (proximity > 0.14) {
          // Wake streak when arrow passes near the ring
          const tx = -Math.sin(pt.baseAngle) * cosTilt;
          const ty = Math.cos(pt.baseAngle) * sinTilt;
          const len = 6 + proximity * 16;
          ctx.beginPath();
          ctx.moveTo(x - tx * len * 0.5, y - ty * len * 0.5);
          ctx.lineTo(x + tx * len * 0.5, y + ty * len * 0.5);
          ctx.strokeStyle = pt.isAnchor
            ? "rgba(34, 211, 238, 0.95)"
            : "rgba(220, 230, 242, 0.9)";
          ctx.lineWidth = 1.6;
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(x, y, pt.size, 0, Math.PI * 2);
          ctx.fillStyle = pt.isAnchor
            ? `rgba(34, 211, 238, ${0.45 + easedMorph * 0.55})`
            : `rgba(220, 230, 242, ${0.22 + easedMorph * 0.58})`;
          ctx.fill();
        }
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", buildParticles);
      window.removeEventListener("scroll", updateScrollProgress);
      section.removeEventListener("pointermove", onPointerMove);
      section.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  const current = orbitalBeats[activeBeat] ?? orbitalBeats[0];

  return (
    <section
      ref={sectionRef}
      className="relative h-[320vh] border-t border-white/10 bg-[#080B12] text-[#DCE6F2]"
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden px-6">
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        />

        {/* Center beat copy (appears once ring starts forming) */}
        <div className="relative z-10 max-w-xl text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[#22D3EE]">
                {current.eyebrow}
              </p>
              <h2 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
                {current.title}
              </h2>
              <p className="mx-auto mt-4 max-w-md text-xs leading-relaxed text-slate-300 sm:text-sm">
                {current.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom 5-beat progress indicator */}
        <div className="absolute bottom-8 left-1/2 z-10 flex w-full max-w-md -translate-x-1/2 items-center gap-2 px-6">
          {orbitalBeats.map((beat, idx) => (
            <button
              key={beat.id}
              type="button"
              onClick={() => setActiveBeat(idx)}
              aria-label={beat.eyebrow}
              className="h-1 flex-1 overflow-hidden rounded-full bg-white/15 transition"
            >
              <span
                className={`block h-full transition-all duration-300 ${
                  idx <= activeBeat ? "w-full bg-[#22D3EE]" : "w-0"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}