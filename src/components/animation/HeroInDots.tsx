"use client";

import { useEffect, useRef } from "react";

interface DotPoint {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
}

export function HeroDotField({
  spacing = 16,
  radius = 1.65,
  influenceRadius = 235,
  pushStrength = 22,
}: {
  spacing?: number;
  radius?: number;
  influenceRadius?: number;
  pushStrength?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let dots: DotPoint[] = [];
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;

    const pointer = {
      x: -9999,
      y: -9999,
      prevX: -9999,
      prevY: -9999,
      speed: 0,
      active: false,
    };

    const buildGrid = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots = [];
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * spacing;
          const y = r * spacing;
          dots.push({
            baseX: x,
            baseY: y,
            x,
            y,
            vx: 0,
            vy: 0,
            phase: (r * 0.35 + c * 0.22) % (Math.PI * 2),
          });
        }
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;

      if (pointer.active) {
        const moveDist = Math.hypot(nx - pointer.prevX, ny - pointer.prevY);
        pointer.speed = Math.min(1.8, pointer.speed * 0.72 + moveDist * 0.055);
      } else {
        pointer.speed = 0.85;
      }

      pointer.prevX = nx;
      pointer.prevY = ny;
      pointer.x = nx;
      pointer.y = ny;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.speed = 0;
      pointer.x = -9999;
      pointer.y = -9999;
    };

    buildGrid();
    window.addEventListener("resize", buildGrid, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    canvas.parentElement?.addEventListener("pointerleave", onPointerLeave);

    const render = (now: number) => {
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, width, height);

      const t = now * 0.0014;
      pointer.speed *= 0.94;

      // Additive blue/cyan light layer
      ctx.globalCompositeOperation = "lighter";

      if (pointer.active && !prefersReducedMotion) {
        const outerRadius = influenceRadius * 1.15;
        const grad = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          outerRadius
        );
        const intensity = Math.min(0.68, 0.34 + pointer.speed * 0.24);
        grad.addColorStop(0, `rgba(56, 189, 248, ${intensity})`);
        grad.addColorStop(0.32, `rgba(37, 99, 235, ${intensity * 0.72})`);
        grad.addColorStop(0.68, `rgba(34, 211, 238, ${intensity * 0.24})`);
        grad.addColorStop(1, "rgba(8, 11, 18, 0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, outerRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];

        const ambientX = prefersReducedMotion ? 0 : Math.cos(t + d.phase) * 0.85;
        const ambientY = prefersReducedMotion ? 0 : Math.sin(t + d.phase) * 0.85;
        let targetX = d.baseX + ambientX;
        let targetY = d.baseY + ambientY;

        let proximity = 0;

        if (pointer.active && !prefersReducedMotion) {
          const dx = d.baseX - pointer.x;
          const dy = d.baseY - pointer.y;
          const dist = Math.hypot(dx, dy);

          if (dist < influenceRadius) {
            const falloff = 1 - dist / influenceRadius;
            proximity = Math.pow(falloff, 1.35);
            const invDist = dist > 0.001 ? 1 / dist : 0;
            const nx = dx * invDist;
            const ny = dy * invDist;

            const swirlX = -ny * pushStrength * 0.38 * proximity;
            const swirlY = nx * pushStrength * 0.38 * proximity;
            targetX += nx * pushStrength * proximity + swirlX;
            targetY += ny * pushStrength * proximity + swirlY;
          }
        }

        const stiffness = 0.15;
        const damping = 0.77;
        d.vx = (d.vx + (targetX - d.x) * stiffness) * damping;
        d.vy = (d.vy + (targetY - d.y) * stiffness) * damping;
        d.x += d.vx;
        d.y += d.vy;

        const boost = Math.min(1.6, proximity * (1 + pointer.speed * 0.42));
        const dotRadius = radius + boost * 2.1;

        if (proximity > 0.14) {
          // Wide electric-blue halo around active dots
          ctx.beginPath();
          ctx.arc(d.x, d.y, dotRadius * 3.4, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(59, 130, 246, ${Math.min(0.42, boost * 0.28)})`;
          ctx.fill();
        }

        // Core dot
        ctx.beginPath();
        ctx.arc(d.x, d.y, dotRadius, 0, Math.PI * 2);
        if (proximity > 0.55) {
          ctx.fillStyle = `rgba(186, 230, 253, ${Math.min(1, 0.75 + boost * 0.25)})`;
        } else if (proximity > 0.18) {
          ctx.fillStyle = `rgba(56, 189, 248, ${Math.min(1, 0.55 + boost * 0.45)})`;
        } else {
          ctx.fillStyle = "rgba(96, 165, 250, 0.26)";
        }
        ctx.fill();
      }

      ctx.globalCompositeOperation = "source-over";
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", buildGrid);
      window.removeEventListener("pointermove", onPointerMove);
      canvas.parentElement?.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [spacing, radius, influenceRadius, pushStrength]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}