"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

import { consultOrbitalCopy } from "@/content-data/notesAndConsult";

interface OrbitDot {
  radiusXRatio: number;
  radiusYRatio: number;
  angle: number;
  speed: number;
  size: number;
  alpha: number;
  accent: boolean;
}

export function ConsultOrbitalSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const rings = [
      { rx: 0.44, ry: 0.34, count: 56, speed: 0.0022 },
      { rx: 0.41, ry: 0.31, count: 48, speed: -0.0017 },
      { rx: 0.37, ry: 0.27, count: 40, speed: 0.0029 },
      { rx: 0.33, ry: 0.23, count: 32, speed: -0.0023 },
    ];

    const dots: OrbitDot[] = [];
    rings.forEach((ring, ringIdx) => {
      for (let i = 0; i < ring.count; i++) {
        const angle = (i / ring.count) * Math.PI * 2 + ringIdx * 0.35;
        dots.push({
          radiusXRatio: ring.rx + ((i % 3) - 1) * 0.008,
          radiusYRatio: ring.ry + ((i % 3) - 1) * 0.008,
          angle,
          speed: ring.speed,
          size: i % 11 === 0 ? 2.4 : 1.35,
          alpha: i % 11 === 0 ? 0.95 : 0.35 + (i % 4) * 0.12,
          accent: i % 17 === 0,
        });
      }
    });

    const pointer = {
      x: 0,
      y: 0,
      active: false,
      strength: 0,
    };

    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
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

    resize();
    window.addEventListener("resize", resize, { passive: true });
    canvas.parentElement?.addEventListener("pointermove", onPointerMove, {
      passive: true,
    });
    canvas.parentElement?.addEventListener("pointerleave", onPointerLeave);

    const tilt = -0.08;
    const cosTilt = Math.cos(tilt);
    const sinTilt = Math.sin(tilt);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const influenceRadius = Math.min(width, height) * 0.34;

      const targetStrength = pointer.active ? 1 : 0;
      pointer.strength += (targetStrength - pointer.strength) * 0.12;

      for (const dot of dots) {
        if (!prefersReducedMotion) {
          dot.angle += dot.speed;
        }

        const rx = width * dot.radiusXRatio;
        const ry = height * dot.radiusYRatio;
        const localX = Math.cos(dot.angle) * rx;
        const localY = Math.sin(dot.angle) * ry;

        const baseX = cx + localX * cosTilt - localY * sinTilt;
        const baseY = cy + localX * sinTilt + localY * cosTilt;

        // Tangent direction along the ellipse
        const txLocal = -Math.sin(dot.angle) * rx * Math.sign(dot.speed || 1);
        const tyLocal = Math.cos(dot.angle) * ry * Math.sign(dot.speed || 1);
        const tx = txLocal * cosTilt - tyLocal * sinTilt;
        const ty = txLocal * sinTilt + tyLocal * cosTilt;
        const tLen = Math.hypot(tx, ty) || 1;
        const nx = tx / tLen;
        const ny = ty / tLen;

        let drawX = baseX;
        let drawY = baseY;
        let proximity = 0;

        if (pointer.strength > 0.01) {
          const dx = pointer.x - baseX;
          const dy = pointer.y - baseY;
          const dist = Math.hypot(dx, dy);

          if (dist < influenceRadius) {
            proximity = (1 - dist / influenceRadius) * pointer.strength;
            // Subtle swirl pull toward cursor tangent
            const perpX = -dy / (dist || 1);
            const perpY = dx / (dist || 1);
            drawX += (dx * 0.14 + perpX * 16) * proximity;
            drawY += (dy * 0.14 + perpY * 16) * proximity;
          }
        }

        if (dot.accent) {
          // Outer halo around anchor dots (stronger near cursor)
          ctx.beginPath();
          ctx.arc(drawX, drawY, dot.size * (2.6 + proximity * 2.2), 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(34, 211, 238, ${0.28 + proximity * 0.55})`;
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }

        if (proximity > 0.08) {
          // Streak/wake trail when arrow passes nearby
          const streakLen = 5 + proximity * 18;
          ctx.beginPath();
          ctx.moveTo(drawX - nx * streakLen * 0.5, drawY - ny * streakLen * 0.5);
          ctx.lineTo(drawX + nx * streakLen * 0.5, drawY + ny * streakLen * 0.5);
          ctx.strokeStyle = dot.accent
            ? `rgba(34, 211, 238, ${Math.min(1, dot.alpha + proximity * 0.35)})`
            : `rgba(220, 230, 242, ${Math.min(0.95, dot.alpha + proximity * 0.45)})`;
          ctx.lineWidth = Math.max(1.2, dot.size * 0.9);
          ctx.lineCap = "round";
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(drawX, drawY, dot.size, 0, Math.PI * 2);
          ctx.fillStyle = dot.accent
            ? `rgba(34, 211, 238, ${dot.alpha})`
            : `rgba(220, 230, 242, ${dot.alpha})`;
          ctx.fill();
        }
      }

      // Subtle vortex ring around cursor
      if (pointer.strength > 0.02) {
        const ringRadius = 24 + (1 - pointer.strength) * 14;
        ctx.save();
        ctx.translate(pointer.x, pointer.y);
        ctx.rotate(performance.now() * 0.0025);
        ctx.setLineDash([7, 6]);
        ctx.beginPath();
        ctx.arc(0, 0, ringRadius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(34, 211, 238, ${0.55 * pointer.strength})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.restore();
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      canvas.parentElement?.removeEventListener("pointermove", onPointerMove);
      canvas.parentElement?.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#080B12] px-6 py-28 text-[#DCE6F2]">
      <div className="relative mx-auto flex min-h-[420px] max-w-6xl items-center justify-center">
        {/* Orbital dot ring canvas */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        />

        {/* Center CTA copy */}
        <div className="relative z-10 mx-auto max-w-xl text-center">
          <h2 className="text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
            <span className="block">{consultOrbitalCopy.headlineLine1}</span>
            <span className="block text-[#DCE6F2]">
              {consultOrbitalCopy.headlineLine2}
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-md text-xs leading-relaxed text-slate-400 sm:text-sm">
            {consultOrbitalCopy.subcopy}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={consultOrbitalCopy.primaryCtaHref}
              className="rounded-md bg-[#DCE6F2] px-5 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#080B12] transition hover:bg-white"
            >
              {consultOrbitalCopy.primaryCtaLabel}
            </Link>
            <Link
              href={consultOrbitalCopy.secondaryCtaHref}
              className="rounded-md border border-white/20 bg-[#0B101B]/85 px-5 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#DCE6F2] transition hover:border-[#22D3EE]/60"
            >
              {consultOrbitalCopy.secondaryCtaLabel}
            </Link>
          </div>

          <p className="mt-5 font-mono text-[10px] text-slate-400">
            {consultOrbitalCopy.emailNote}
          </p>
        </div>
      </div>
    </section>
  );
}