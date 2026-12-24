// "use client";

// import { useEffect, useRef } from "react";

// interface NodePoint {
//   x: number;
//   y: number;
//   vx: number;
//   vy: number;
//   baseX: number;
//   baseY: number;
// }

// export function CursorAmbientField() {
//   const canvasRef = useRef<HTMLCanvasElement>(null);

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     if (!canvas) return;
//     const ctx = canvas.getContext("2d");
//     if (!ctx) return;

//     const prefersReducedMotion = window.matchMedia(
//       "(prefers-reduced-motion: reduce)"
//     ).matches;

//     let width = 0;
//     let height = 0;
//     let dpr = 1;
//     let rafId = 0;
//     let nodes: NodePoint[] = [];

//     const pointer = {
//       x: -9999,
//       y: -9999,
//       smoothX: -9999,
//       smoothY: -9999,
//       vx: 0,
//       vy: 0,
//       active: false,
//     };

//     const buildGrid = () => {
//       const spacing = width < 768 ? 72 : 58;
//       const cols = Math.ceil(width / spacing) + 1;
//       const rows = Math.ceil(height / spacing) + 1;
//       nodes = [];

//       for (let r = 0; r < rows; r++) {
//         for (let c = 0; c < cols; c++) {
//           const x = c * spacing;
//           const y = r * spacing;
//           nodes.push({ x, y, vx: 0, vy: 0, baseX: x, baseY: y });
//         }
//       }
//     };

//     const resize = () => {
//       dpr = Math.min(window.devicePixelRatio || 1, 2);
//       width = window.innerWidth;
//       height = window.innerHeight;
//       canvas.width = Math.floor(width * dpr);
//       canvas.height = Math.floor(height * dpr);
//       canvas.style.width = `${width}px`;
//       canvas.style.height = `${height}px`;
//       ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
//       buildGrid();
//     };

//     const onPointerMove = (e: PointerEvent) => {
//       if (e.pointerType === "touch") return;
//       const prevX = pointer.x;
//       const prevY = pointer.y;
//       pointer.x = e.clientX;
//       pointer.y = e.clientY;
//       if (!pointer.active) {
//         pointer.smoothX = e.clientX;
//         pointer.smoothY = e.clientY;
//         pointer.active = true;
//       } else {
//         pointer.vx = (e.clientX - prevX) * 0.35;
//         pointer.vy = (e.clientY - prevY) * 0.35;
//       }
//     };

//     const onPointerLeave = () => {
//       pointer.active = false;
//     };

//     resize();
//     window.addEventListener("resize", resize);
//     window.addEventListener("pointermove", onPointerMove, { passive: true });
//     window.addEventListener("pointerleave", onPointerLeave);

//     let time = 0;

//     const drawRibbons = (cx: number, cy: number, speed: number) => {
//       const ribbons = [
//         {
//           amp: 44 + Math.min(speed * 0.8, 26),
//           freq: 0.0042,
//           yRatio: 0.28,
//           phase: 0.4,
//           stroke: "rgba(99, 91, 255, 0.22)",
//           width: 1.4,
//         },
//         {
//           amp: 34 + Math.min(speed * 0.6, 20),
//           freq: 0.0056,
//           yRatio: 0.56,
//           phase: 2.1,
//           stroke: "rgba(56, 189, 248, 0.16)",
//           width: 1.1,
//         },
//         {
//           amp: 50 + Math.min(speed * 0.7, 24),
//           freq: 0.0033,
//           yRatio: 0.78,
//           phase: 4.0,
//           stroke: "rgba(168, 85, 247, 0.17)",
//           width: 1.2,
//         },
//       ];

//       for (const r of ribbons) {
//         ctx.beginPath();
//         for (let x = 0; x <= width; x += 24) {
//           const distToCursor = pointer.active ? Math.abs(x - cx) : 9999;
//           const pull =
//             pointer.active && distToCursor < 320
//               ? (1 - distToCursor / 320) * (cy - height * r.yRatio) * 0.28
//               : 0;

//           const y =
//             height * r.yRatio +
//             Math.sin(x * r.freq + time * 0.9 + r.phase) * r.amp +
//             Math.cos(x * r.freq * 0.5 - time * 0.45) * 14 +
//             pull;

//           if (x === 0) ctx.moveTo(x, y);
//           else ctx.lineTo(x, y);
//         }
//         ctx.strokeStyle = r.stroke;
//         ctx.lineWidth = r.width;
//         ctx.stroke();
//       }
//     };

//     const render = () => {
//       time += 0.016;

//       // Deep engineering slate base
//       ctx.fillStyle = "#060A13";
//       ctx.fillRect(0, 0, width, height);

//       if (pointer.active) {
//         pointer.smoothX += (pointer.x - pointer.smoothX) * 0.12;
//         pointer.smoothY += (pointer.y - pointer.smoothY) * 0.12;
//       } else {
//         pointer.smoothX = width * (0.5 + Math.cos(time * 0.35) * 0.18);
//         pointer.smoothY = height * (0.36 + Math.sin(time * 0.28) * 0.14);
//       }

//       pointer.vx *= 0.9;
//       pointer.vy *= 0.9;
//       const speed = Math.hypot(pointer.vx, pointer.vy);

//       // Soft ambient mesh aura behind cursor
//       const aura = ctx.createRadialGradient(
//         pointer.smoothX,
//         pointer.smoothY,
//         12,
//         pointer.smoothX,
//         pointer.smoothY,
//         360
//       );
//       aura.addColorStop(0, "rgba(99, 91, 255, 0.20)");
//       aura.addColorStop(0.5, "rgba(56, 189, 248, 0.06)");
//       aura.addColorStop(1, "rgba(6, 10, 19, 0)");
//       ctx.fillStyle = aura;
//       ctx.fillRect(0, 0, width, height);

//       // Flowing aurora ribbons
//       drawRibbons(pointer.smoothX, pointer.smoothY, speed);

//       // Magnetic node update
//       const radius = 190;
//       for (let i = 0; i < nodes.length; i++) {
//         const n = nodes[i];
//         const dx = pointer.smoothX - n.x;
//         const dy = pointer.smoothY - n.y;
//         const dist = Math.hypot(dx, dy);

//         if (!prefersReducedMotion && dist < radius && dist > 0.001) {
//           const force = (1 - dist / radius) * 0.65;
//           // Gentle swirl + slight attraction for tactile feel
//           n.vx += (dx / dist) * force * 0.55 + (-dy / dist) * force * 0.35;
//           n.vy += (dy / dist) * force * 0.55 + (dx / dist) * force * 0.35;
//         }

//         // Spring back to base lattice
//         const springK = 0.045;
//         n.vx += (n.baseX - n.x) * springK;
//         n.vy += (n.baseY - n.y) * springK;
//         n.vx *= 0.84;
//         n.vy *= 0.84;

//         n.x += n.vx;
//         n.y += n.vy;

//         const glow = dist < radius ? 1 - dist / radius : 0;
//         const alpha = 0.14 + glow * 0.65;

//         ctx.beginPath();
//         ctx.arc(n.x, n.y, 1.1 + glow * 1.6, 0, Math.PI * 2);
//         ctx.fillStyle = `rgba(165, 180, 252, ${alpha.toFixed(3)})`;
//         ctx.fill();
//       }

//       // Connect nearby excited nodes near cursor
//       const linkRadius = 105;
//       for (let i = 0; i < nodes.length; i++) {
//         const a = nodes[i];
//         const dCursorA = Math.hypot(pointer.smoothX - a.x, pointer.smoothY - a.y);
//         if (dCursorA > radius) continue;

//         for (let j = i + 1; j < nodes.length; j++) {
//           const b = nodes[j];
//           const dist = Math.hypot(a.x - b.x, a.y - b.y);
//           if (dist < linkRadius) {
//             const strength = (1 - dist / linkRadius) * (1 - dCursorA / radius);
//             ctx.beginPath();
//             ctx.moveTo(a.x, a.y);
//             ctx.lineTo(b.x, b.y);
//             ctx.strokeStyle = `rgba(129, 140, 248, ${(strength * 0.34).toFixed(3)})`;
//             ctx.lineWidth = 0.8;
//             ctx.stroke();
//           }
//         }
//       }

//       // Subtle precision cursor reticle
//       if (pointer.active && !prefersReducedMotion) {
//         ctx.save();
//         ctx.translate(pointer.smoothX, pointer.smoothY);
//         ctx.rotate(time * 0.5);
//         ctx.strokeStyle = "rgba(165, 180, 252, 0.32)";
//         ctx.lineWidth = 1;
//         ctx.beginPath();
//         ctx.arc(0, 0, 18, 0, Math.PI * 1.35);
//         ctx.stroke();
//         ctx.restore();
//       }

//       rafId = window.requestAnimationFrame(render);
//     };

//     rafId = window.requestAnimationFrame(render);

//     return () => {
//       window.cancelAnimationFrame(rafId);
//       window.removeEventListener("resize", resize);
//       window.removeEventListener("pointermove", onPointerMove);
//       window.removeEventListener("pointerleave", onPointerLeave);
//     };
//   }, []);

//   return (
//     <canvas
//       ref={canvasRef}
//       aria-hidden="true"
//       className="pointer-events-none fixed inset-0 z-0"
//     />
//   );
// }

// "use client";

// import { useEffect, useRef } from "react";

// interface NodePoint {
//   x: number;
//   y: number;
//   vx: number;
//   vy: number;
//   baseX: number;
//   baseY: number;
// }

// interface EnergyWave {
//   x: number;
//   y: number;
//   radius: number;
//   alpha: number;
// }

// export function CursorAmbientField() {
//   const canvasRef = useRef<HTMLCanvasElement>(null);

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     if (!canvas) return;

//     const ctx = canvas.getContext("2d", { alpha: false });
//     if (!ctx) return;

//     const mediaQuery = window.matchMedia(
//       "(prefers-reduced-motion: reduce)"
//     );

//     const isMobile = window.innerWidth < 768;
//     const reducedMotion = mediaQuery.matches;

//     let width = 0;
//     let height = 0;
//     let dpr = 1;
//     let rafId = 0;
//     let time = 0;
//     let running = false;

//     let nodes: NodePoint[] = [];
//     let waves: EnergyWave[] = [];

//     const spacing = isMobile ? 86 : 58;
//     const cursorRadius = isMobile ? 145 : 210;

//     const pointer = {
//       x: -9999,
//       y: -9999,
//       smoothX: -9999,
//       smoothY: -9999,
//       vx: 0,
//       vy: 0,
//       speed: 0,
//       active: false,
//     };

//     const buildGrid = () => {
//       nodes = [];

//       const cols = Math.ceil(width / spacing) + 1;
//       const rows = Math.ceil(height / spacing) + 1;

//       for (let r = 0; r < rows; r++) {
//         for (let c = 0; c < cols; c++) {
//           const x = c * spacing;
//           const y = r * spacing;

//           nodes.push({
//             x,
//             y,
//             vx: 0,
//             vy: 0,
//             baseX: x,
//             baseY: y,
//           });
//         }
//       }
//     };

//     const resize = () => {
//       dpr = Math.min(window.devicePixelRatio || 1, 1.5);

//       width = window.innerWidth;
//       height = window.innerHeight;

//       canvas.width = Math.floor(width * dpr);
//       canvas.height = Math.floor(height * dpr);

//       canvas.style.width = `${width}px`;
//       canvas.style.height = `${height}px`;

//       ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

//       buildGrid();
//     };

//     const onPointerMove = (e: PointerEvent) => {
//       if (e.pointerType === "touch") return;

//       const previousX = pointer.x;
//       const previousY = pointer.y;

//       pointer.x = e.clientX;
//       pointer.y = e.clientY;

//       if (!pointer.active) {
//         pointer.smoothX = e.clientX;
//         pointer.smoothY = e.clientY;
//         pointer.active = true;
//         return;
//       }

//       pointer.vx = (e.clientX - previousX) * 0.35;
//       pointer.vy = (e.clientY - previousY) * 0.35;

//       // Create energy waves during fast movement
//       if (!reducedMotion && pointer.speed > 8 && waves.length < 8) {
//         waves.push({
//           x: e.clientX,
//           y: e.clientY,
//           radius: 5,
//           alpha: 0.35,
//         });
//       }
//     };

//     const onPointerLeave = () => {
//       pointer.active = false;
//     };

//     const onVisibilityChange = () => {
//       if (document.hidden) {
//         stop();
//       } else {
//         start();
//       }
//     };

//     const drawBackground = () => {
//       ctx.fillStyle = "#060A13";
//       ctx.fillRect(0, 0, width, height);

//       const gradient = ctx.createRadialGradient(
//         width * 0.5,
//         height * 0.4,
//         10,
//         width * 0.5,
//         height * 0.4,
//         width * 0.8
//       );

//       gradient.addColorStop(0, "rgba(30, 41, 90, 0.16)");
//       gradient.addColorStop(0.5, "rgba(20, 30, 65, 0.06)");
//       gradient.addColorStop(1, "rgba(6, 10, 19, 0)");

//       ctx.fillStyle = gradient;
//       ctx.fillRect(0, 0, width, height);
//     };

//     const drawAura = () => {
//       const aura = ctx.createRadialGradient(
//         pointer.smoothX,
//         pointer.smoothY,
//         5,
//         pointer.smoothX,
//         pointer.smoothY,
//         340
//       );

//       aura.addColorStop(0, "rgba(99, 102, 241, 0.19)");
//       aura.addColorStop(0.35, "rgba(56, 189, 248, 0.08)");
//       aura.addColorStop(0.7, "rgba(168, 85, 247, 0.035)");
//       aura.addColorStop(1, "rgba(6, 10, 19, 0)");

//       ctx.fillStyle = aura;
//       ctx.fillRect(0, 0, width, height);
//     };

//     const drawRibbons = () => {
//       const ribbons = [
//         {
//           y: 0.27,
//           amplitude: 45,
//           frequency: 0.004,
//           phase: 0.4,
//           color: "rgba(99, 102, 241, 0.22)",
//         },
//         {
//           y: 0.55,
//           amplitude: 35,
//           frequency: 0.005,
//           phase: 2.2,
//           color: "rgba(56, 189, 248, 0.17)",
//         },
//         {
//           y: 0.78,
//           amplitude: 48,
//           frequency: 0.003,
//           phase: 4,
//           color: "rgba(168, 85, 247, 0.17)",
//         },
//       ];

//       for (const ribbon of ribbons) {
//         ctx.beginPath();

//         for (let x = 0; x <= width; x += 16) {
//           const distance = Math.abs(x - pointer.smoothX);

//           const influence =
//             pointer.active && distance < 320
//               ? (1 - distance / 320) *
//                 (pointer.smoothY - height * ribbon.y) *
//                 0.25
//               : 0;

//           const wave =
//             Math.sin(x * ribbon.frequency + time + ribbon.phase) *
//               ribbon.amplitude +
//             Math.cos(x * ribbon.frequency * 0.5 - time * 0.5) * 15;

//           const y = height * ribbon.y + wave + influence;

//           if (x === 0) ctx.moveTo(x, y);
//           else ctx.lineTo(x, y);
//         }

//         ctx.strokeStyle = ribbon.color;
//         ctx.lineWidth = 1.4;
//         ctx.stroke();
//       }
//     };

//     const updateWaves = () => {
//       for (let i = waves.length - 1; i >= 0; i--) {
//         const wave = waves[i];

//         wave.radius += 3;
//         wave.alpha *= 0.965;

//         if (wave.alpha < 0.015 || wave.radius > 190) {
//           waves.splice(i, 1);
//           continue;
//         }

//         ctx.beginPath();
//         ctx.arc(wave.x, wave.y, wave.radius, 0, Math.PI * 2);

//         ctx.strokeStyle = `rgba(99, 102, 241, ${wave.alpha})`;
//         ctx.lineWidth = 1;
//         ctx.stroke();
//       }
//     };

//     const drawNodes = () => {
//       const cellSize = 110;

//       const buckets = new Map<string, NodePoint[]>();

//       for (const node of nodes) {
//         const dx = pointer.smoothX - node.x;
//         const dy = pointer.smoothY - node.y;
//         const distance = Math.hypot(dx, dy);

//         if (!reducedMotion && distance < cursorRadius && distance > 0) {
//           const force = (1 - distance / cursorRadius) * 0.75;

//           // Magnetic attraction and gentle swirl
//           node.vx +=
//             (dx / distance) * force * 0.55 -
//             (dy / distance) * force * 0.25;

//           node.vy +=
//             (dy / distance) * force * 0.55 +
//             (dx / distance) * force * 0.25;

//           // Subtle repulsion during fast cursor movement
//           if (pointer.speed > 10) {
//             node.vx -= (dx / distance) * force * 0.18;
//             node.vy -= (dy / distance) * force * 0.18;
//           }
//         }

//         // Spring physics
//         node.vx += (node.baseX - node.x) * 0.045;
//         node.vy += (node.baseY - node.y) * 0.045;

//         node.vx *= 0.84;
//         node.vy *= 0.84;

//         node.x += node.vx;
//         node.y += node.vy;

//         const glow =
//           distance < cursorRadius
//             ? 1 - distance / cursorRadius
//             : 0;

//         ctx.beginPath();
//         ctx.arc(
//           node.x,
//           node.y,
//           1 + glow * 1.8,
//           0,
//           Math.PI * 2
//         );

//         ctx.fillStyle = `rgba(165, 180, 252, ${
//           0.15 + glow * 0.7
//         })`;

//         ctx.fill();

//         // Spatial partitioning for nearby connections
//         const cellX = Math.floor(node.x / cellSize);
//         const cellY = Math.floor(node.y / cellSize);
//         const key = `${cellX},${cellY}`;

//         if (!buckets.has(key)) {
//           buckets.set(key, []);
//         }

//         buckets.get(key)!.push(node);
//       }

//       // Draw only local connections
//       const linkRadius = 105;

//       for (const [key, cellNodes] of buckets) {
//         const [cx, cy] = key.split(",").map(Number);

//         for (let ox = -1; ox <= 1; ox++) {
//           for (let oy = -1; oy <= 1; oy++) {
//             const nearby = buckets.get(
//               `${cx + ox},${cy + oy}`
//             );

//             if (!nearby) continue;

//             for (const a of cellNodes) {
//               const cursorDistance = Math.hypot(
//                 pointer.smoothX - a.x,
//                 pointer.smoothY - a.y
//               );

//               if (cursorDistance > cursorRadius) continue;

//               for (const b of nearby) {
//                 if (a === b) continue;

//                 const dx = b.x - a.x;
//                 const dy = b.y - a.y;
//                 const distance = Math.hypot(dx, dy);

//                 if (distance > linkRadius || distance < 0.001) {
//                   continue;
//                 }

//                 // Draw each connection only once
//                 if (
//                   b.x < a.x ||
//                   (b.x === a.x && b.y <= a.y)
//                 ) {
//                   continue;
//                 }

//                 const strength =
//                   (1 - distance / linkRadius) *
//                   (1 - cursorDistance / cursorRadius);

//                 ctx.beginPath();
//                 ctx.moveTo(a.x, a.y);
//                 ctx.lineTo(b.x, b.y);

//                 ctx.strokeStyle = `rgba(129, 140, 248, ${
//                   strength * 0.32
//                 })`;

//                 ctx.lineWidth = 0.8;
//                 ctx.stroke();
//               }
//             }
//           }
//         }
//       }
//     };

//     const drawReticle = () => {
//       if (!pointer.active || reducedMotion) return;

//       ctx.save();

//       ctx.translate(pointer.smoothX, pointer.smoothY);
//       ctx.rotate(time * 0.5);

//       ctx.strokeStyle = "rgba(165, 180, 252, 0.4)";
//       ctx.lineWidth = 1;

//       ctx.beginPath();
//       ctx.arc(0, 0, 18, 0, Math.PI * 1.5);
//       ctx.stroke();

//       ctx.beginPath();
//       ctx.arc(0, 0, 25, Math.PI, Math.PI * 1.7);
//       ctx.stroke();

//       ctx.restore();
//     };

//     const render = () => {
//       if (!running) return;

//       time += 0.016;

//       drawBackground();

//       if (pointer.active) {
//         pointer.smoothX +=
//           (pointer.x - pointer.smoothX) * 0.12;

//         pointer.smoothY +=
//           (pointer.y - pointer.smoothY) * 0.12;
//       } else if (!reducedMotion) {
//         pointer.smoothX =
//           width * (0.5 + Math.cos(time * 0.35) * 0.18);

//         pointer.smoothY =
//           height * (0.36 + Math.sin(time * 0.28) * 0.14);
//       }

//       pointer.vx *= 0.9;
//       pointer.vy *= 0.9;

//       pointer.speed = Math.hypot(
//         pointer.vx,
//         pointer.vy
//       );

//       if (!reducedMotion) {
//         drawAura();
//         drawRibbons();
//         updateWaves();
//         drawNodes();
//         drawReticle();
//       } else {
//         // Static accessible background
//         drawNodes();
//       }

//       rafId = window.requestAnimationFrame(render);
//     };

//     const start = () => {
//       if (running || document.hidden) return;

//       running = true;

//       if (!reducedMotion) {
//         rafId = window.requestAnimationFrame(render);
//       } else {
//         drawBackground();
//         drawNodes();
//       }
//     };

//     const stop = () => {
//       running = false;
//       window.cancelAnimationFrame(rafId);
//     };

//     resize();

//     window.addEventListener("resize", resize);
//     window.addEventListener("pointermove", onPointerMove, {
//       passive: true,
//     });
//     window.addEventListener("pointerleave", onPointerLeave);
//     document.addEventListener(
//       "visibilitychange",
//       onVisibilityChange
//     );

//     mediaQuery.addEventListener("change", stop);
//     mediaQuery.addEventListener("change", start);

//     start();

//     return () => {
//       stop();

//       window.removeEventListener("resize", resize);
//       window.removeEventListener("pointermove", onPointerMove);
//       window.removeEventListener("pointerleave", onPointerLeave);

//       document.removeEventListener(
//         "visibilitychange",
//         onVisibilityChange
//       );

//       mediaQuery.removeEventListener("change", stop);
//       mediaQuery.removeEventListener("change", start);
//     };
//   }, []);

//   return (
//     <canvas
//       ref={canvasRef}
//       aria-hidden="true"
//       className="pointer-events-none fixed inset-0 z-0"
//     />
//   );
// }
// "use client";

// import { useEffect, useRef } from "react";

// interface NodePoint {
//   x: number;
//   y: number;
//   vx: number;
//   vy: number;
//   baseX: number;
//   baseY: number;
//   phase: number;
//   energy: number;
// }

// interface PulseWave {
//   x: number;
//   y: number;
//   radius: number;
//   maxRadius: number;
//   alpha: number;
//   speed: number;
// }

// interface RibbonSpec {
//   yRatio: number;
//   amp: number;
//   freqA: number;
//   freqB: number;
//   speedA: number;
//   speedB: number;
//   phase: number;
//   lineWidth: number;
//   opacity: number;
//   colorStart: [number, number, number];
//   colorMid: [number, number, number];
//   colorEnd: [number, number, number];
// }

// const PALETTE = {
//   midnight: "#060A13",
//   indigo: [99, 102, 241] as const,
//   cyan: [56, 189, 248] as const,
//   violet: [168, 85, 247] as const,
//   lavender: [165, 180, 252] as const,
// };

// const RIBBONS: RibbonSpec[] = [
//   {
//     yRatio: 0.24,
//     amp: 34,
//     freqA: 0.0028,
//     freqB: 0.0061,
//     speedA: 0.52,
//     speedB: -0.34,
//     phase: 0.2,
//     lineWidth: 1.5,
//     opacity: 0.22,
//     colorStart: [...PALETTE.indigo],
//     colorMid: [...PALETTE.cyan],
//     colorEnd: [...PALETTE.violet],
//   },
//   {
//     yRatio: 0.54,
//     amp: 42,
//     freqA: 0.0022,
//     freqB: 0.0052,
//     speedA: -0.38,
//     speedB: 0.46,
//     phase: 2.3,
//     lineWidth: 1.8,
//     opacity: 0.17,
//     colorStart: [...PALETTE.violet],
//     colorMid: [...PALETTE.indigo],
//     colorEnd: [...PALETTE.cyan],
//   },
//   {
//     yRatio: 0.8,
//     amp: 30,
//     freqA: 0.0034,
//     freqB: 0.0072,
//     speedA: 0.44,
//     speedB: -0.28,
//     phase: 4.4,
//     lineWidth: 1.25,
//     opacity: 0.15,
//     colorStart: [...PALETTE.cyan],
//     colorMid: [...PALETTE.lavender],
//     colorEnd: [...PALETTE.indigo],
//   },
// ];

// const MAX_PULSES = 6;

// export function CursorAmbientField() {
//   const canvasRef = useRef<HTMLCanvasElement>(null);

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     if (!canvas) return;
//     const ctx = canvas.getContext("2d", { alpha: false });
//     if (!ctx) return;

//     const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
//     let reducedMotion = motionQuery.matches;

//     let width = 0;
//     let height = 0;
//     let dpr = 1;
//     let rafId = 0;
//     let isPageVisible = document.visibilityState === "visible";

//     // Spatial hash grid (flat typed arrays for zero GC churn)
//     let spacing = 64;
//     let cols = 0;
//     let rows = 0;
//     let nodes: NodePoint[] = [];
//     let cellHead = new Int32Array(0);
//     let cellNext = new Int32Array(0);

//     // Pre-allocated wave buffers
//     const pulses: PulseWave[] = Array.from({ length: MAX_PULSES }, () => ({
//       x: -9999,
//       y: -9999,
//       radius: 0,
//       maxRadius: 340,
//       alpha: 0,
//       speed: 3.2,
//     }));
//     let pulseCursor = 0;
//     let lastPulseTime = 0;

//     // Cached gradients (rebuilt only on resize)
//     let bgGradient: CanvasGradient | null = null;
//     let vignetteGradient: CanvasGradient | null = null;

//     const pointer = {
//       targetX: -9999,
//       targetY: -9999,
//       x: -9999,
//       y: -9999,
//       vx: 0,
//       vy: 0,
//       speed: 0,
//       energy: 0,
//       active: false,
//       lastMoveMs: 0,
//     };

//     const rebuildGradients = () => {
//       bgGradient = ctx.createLinearGradient(0, 0, width * 0.85, height);
//       bgGradient.addColorStop(0, "#050912");
//       bgGradient.addColorStop(0.55, PALETTE.midnight);
//       bgGradient.addColorStop(1, "#080D1B");

//       vignetteGradient = ctx.createRadialGradient(
//         width * 0.5,
//         height * 0.45,
//         Math.min(width, height) * 0.18,
//         width * 0.5,
//         height * 0.5,
//         Math.max(width, height) * 0.78
//       );
//       vignetteGradient.addColorStop(0, "rgba(6, 10, 19, 0)");
//       vignetteGradient.addColorStop(1, "rgba(4, 7, 14, 0.72)");
//     };

//     const buildLattice = () => {
//       const isMobile = width < 768;
//       spacing = isMobile ? 84 : 62;
//       cols = Math.ceil(width / spacing) + 2;
//       rows = Math.ceil(height / spacing) + 2;

//       const offsetX = (width - (cols - 1) * spacing) * 0.5;
//       const offsetY = (height - (rows - 1) * spacing) * 0.5;

//       const total = cols * rows;
//       nodes = new Array<NodePoint>(total);
//       cellHead = new Int32Array(total);
//       cellNext = new Int32Array(total);

//       for (let r = 0; r < rows; r++) {
//         for (let c = 0; c < cols; c++) {
//           const idx = r * cols + c;
//           const bx = offsetX + c * spacing;
//           const by = offsetY + r * spacing;
//           nodes[idx] = {
//             x: bx,
//             y: by,
//             vx: 0,
//             vy: 0,
//             baseX: bx,
//             baseY: by,
//             phase: (c * 0.37 + r * 0.53) % (Math.PI * 2),
//             energy: 0,
//           };
//         }
//       }
//     };

//     const resize = () => {
//       const isMobile = window.innerWidth < 768;
//       dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75);
//       width = Math.max(window.innerWidth, 1);
//       height = Math.max(window.innerHeight, 1);

//       canvas.width = Math.floor(width * dpr);
//       canvas.height = Math.floor(height * dpr);
//       canvas.style.width = `${width}px`;
//       canvas.style.height = `${height}px`;

//       ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
//       rebuildGradients();
//       buildLattice();
//     };

//     const spawnPulse = (x: number, y: number, strength: number) => {
//       const p = pulses[pulseCursor];
//       pulseCursor = (pulseCursor + 1) % MAX_PULSES;
//       p.x = x;
//       p.y = y;
//       p.radius = 12;
//       p.maxRadius = 240 + Math.min(strength * 14, 180);
//       p.alpha = Math.min(0.28, 0.08 + strength * 0.015);
//       p.speed = 3.1 + Math.min(strength * 0.12, 2.4);
//     };

//     const onPointerMove = (e: PointerEvent) => {
//       if (e.pointerType === "touch") return;
//       const now = performance.now();
//       const prevX = pointer.targetX;
//       const prevY = pointer.targetY;

//       pointer.targetX = e.clientX;
//       pointer.targetY = e.clientY;
//       pointer.lastMoveMs = now;

//       if (!pointer.active) {
//         pointer.x = e.clientX;
//         pointer.y = e.clientY;
//         pointer.active = true;
//       } else {
//         const dx = e.clientX - prevX;
//         const dy = e.clientY - prevY;
//         pointer.vx = pointer.vx * 0.45 + dx * 0.55;
//         pointer.vy = pointer.vy * 0.45 + dy * 0.55;
//         const instSpeed = Math.hypot(dx, dy);
//         if (instSpeed > 18 && now - lastPulseTime > 260) {
//           lastPulseTime = now;
//           spawnPulse(e.clientX, e.clientY, instSpeed);
//         }
//       }
//     };

//     const onPointerLeave = () => {
//       pointer.active = false;
//     };

//     const onVisibilityChange = () => {
//       isPageVisible = document.visibilityState === "visible";
//       if (isPageVisible && !rafId) {
//         rafId = window.requestAnimationFrame(render);
//       }
//     };

//     const onMotionChange = (e: MediaQueryListEvent) => {
//       reducedMotion = e.matches;
//     };

//     resize();
//     window.addEventListener("resize", resize, { passive: true });
//     window.addEventListener("pointermove", onPointerMove, { passive: true });
//     window.addEventListener("pointerleave", onPointerLeave);
//     document.addEventListener("visibilitychange", onVisibilityChange);
//     motionQuery.addEventListener("change", onMotionChange);

//     let time = 0;
//     let lastFrameMs = performance.now();

//     const drawAmbientLights = (cx: number, cy: number, energy: number) => {
//       // Layer 2: Soft deep-field indigo & violet wash
//       const leftWash = ctx.createRadialGradient(
//         width * 0.18,
//         height * 0.22,
//         10,
//         width * 0.18,
//         height * 0.22,
//         Math.max(width, height) * 0.55
//       );
//       leftWash.addColorStop(0, "rgba(99, 102, 241, 0.11)");
//       leftWash.addColorStop(1, "rgba(6, 10, 19, 0)");
//       ctx.fillStyle = leftWash;
//       ctx.fillRect(0, 0, width, height);

//       const rightWash = ctx.createRadialGradient(
//         width * 0.84,
//         height * 0.72,
//         10,
//         width * 0.84,
//         height * 0.72,
//         Math.max(width, height) * 0.5
//       );
//       rightWash.addColorStop(0, "rgba(168, 85, 247, 0.085)");
//       rightWash.addColorStop(1, "rgba(6, 10, 19, 0)");
//       ctx.fillStyle = rightWash;
//       ctx.fillRect(0, 0, width, height);

//       // Layer 6: Cursor-reactive electromagnetic field
//       const radius = 290 + energy * 110;
//       const aura = ctx.createRadialGradient(cx, cy, 4, cx, cy, radius);
//       aura.addColorStop(0, `rgba(56, 189, 248, ${(0.11 + energy * 0.08).toFixed(3)})`);
//       aura.addColorStop(0.42, `rgba(99, 102, 241, ${(0.13 + energy * 0.09).toFixed(3)})`);
//       aura.addColorStop(0.75, "rgba(168, 85, 247, 0.04)");
//       aura.addColorStop(1, "rgba(6, 10, 19, 0)");
//       ctx.fillStyle = aura;
//       ctx.fillRect(0, 0, width, height);
//     };

//     const drawAuroraRibbons = (cx: number, cy: number, vx: number, energy: number) => {
//       const step = width < 768 ? 36 : 24;
//       const velInfluence = Math.max(-28, Math.min(28, vx * 0.45));

//       for (let rIdx = 0; rIdx < RIBBONS.length; rIdx++) {
//         const rib = RIBBONS[rIdx];
//         const baseY = height * rib.yRatio;
//         const depthScale = 0.75 + rIdx * 0.18;

//         const grad = ctx.createLinearGradient(0, baseY - 60, width, baseY + 60);
//         const a = rib.opacity * (0.8 + energy * 0.35);
//         grad.addColorStop(
//           0,
//           `rgba(${rib.colorStart[0]}, ${rib.colorStart[1]}, ${rib.colorStart[2]}, 0)`
//         );
//         grad.addColorStop(
//           0.25,
//           `rgba(${rib.colorStart[0]}, ${rib.colorStart[1]}, ${rib.colorStart[2]}, ${a.toFixed(3)})`
//         );
//         grad.addColorStop(
//           0.55,
//           `rgba(${rib.colorMid[0]}, ${rib.colorMid[1]}, ${rib.colorMid[2]}, ${(a * 1.15).toFixed(3)})`
//         );
//         grad.addColorStop(
//           0.85,
//           `rgba(${rib.colorEnd[0]}, ${rib.colorEnd[1]}, ${rib.colorEnd[2]}, ${a.toFixed(3)})`
//         );
//         grad.addColorStop(
//           1,
//           `rgba(${rib.colorEnd[0]}, ${rib.colorEnd[1]}, ${rib.colorEnd[2]}, 0)`
//         );

//         ctx.beginPath();
//         for (let x = 0; x <= width + step; x += step) {
//           const w1 = Math.sin(x * rib.freqA + time * rib.speedA + rib.phase) * rib.amp;
//           const w2 =
//             Math.cos(x * rib.freqB + time * rib.speedB - rib.phase * 0.7) *
//             (rib.amp * 0.36);

//           const dx = x - cx;
//           const gauss = Math.exp(-(dx * dx) / (2 * 240 * 240));
//           const deflection =
//             gauss * (cy - baseY) * 0.18 * depthScale + gauss * velInfluence * 0.35;

//           const y = baseY + w1 + w2 + deflection;
//           if (x === 0) ctx.moveTo(x, y);
//           else ctx.lineTo(x, y);
//         }

//         ctx.strokeStyle = grad;
//         ctx.lineWidth = rib.lineWidth + energy * 0.6;
//         ctx.stroke();
//       }
//     };

//     const drawPulses = () => {
//       for (let i = 0; i < MAX_PULSES; i++) {
//         const p = pulses[i];
//         if (p.alpha <= 0.004) continue;

//         ctx.beginPath();
//         ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
//         ctx.strokeStyle = `rgba(129, 140, 248, ${p.alpha.toFixed(3)})`;
//         ctx.lineWidth = 1;
//         ctx.stroke();

//         p.radius += p.speed;
//         p.alpha *= 0.962;
//         if (p.radius > p.maxRadius) {
//           p.alpha = 0;
//         }
//       }
//     };

//     const updateAndDrawNeuralLattice = (cx: number, cy: number, energy: number) => {
//       const total = nodes.length;
//       if (total === 0) return;

//       // Reset spatial hash buckets
//       cellHead.fill(-1);

//       const influenceRadius = width < 768 ? 165 : 225;
//       const influenceSq = influenceRadius * influenceRadius;
//       const invSpacing = 1 / spacing;

//       for (let i = 0; i < total; i++) {
//         const n = nodes[i];

//         if (!reducedMotion) {
//           // Subtle organic drift
//           const driftX = Math.cos(time * 0.65 + n.phase) * 3.2;
//           const driftY = Math.sin(time * 0.55 + n.phase * 1.15) * 3.2;
//           const targetX = n.baseX + driftX;
//           const targetY = n.baseY + driftY;

//           const dx = cx - n.x;
//           const dy = cy - n.y;
//           const distSq = dx * dx + dy * dy;

//           if (distSq < influenceSq && distSq > 0.0001) {
//             const dist = Math.sqrt(distSq);
//             const falloff = 1 - dist / influenceRadius;
//             const nx = dx / dist;
//             const ny = dy / dist;

//             // Gentle outer attraction + subtle inner cushion + tangential swirl
//             const radial = falloff > 0.25 ? falloff * 0.42 : -0.28;
//             const swirl = falloff * (0.28 + energy * 0.35);

//             n.vx += nx * radial - ny * swirl;
//             n.vy += ny * radial + nx * swirl;
//             n.energy = Math.min(1, n.energy + falloff * 0.14);
//           }

//           // Propagate energy from active shockwaves
//           for (let pIdx = 0; pIdx < MAX_PULSES; pIdx++) {
//             const p = pulses[pIdx];
//             if (p.alpha <= 0.01) continue;
//             const pdx = n.x - p.x;
//             const pdy = n.y - p.y;
//             const band = Math.abs(Math.hypot(pdx, pdy) - p.radius);
//             if (band < 28) {
//               n.energy = Math.min(1, n.energy + p.alpha * 0.85);
//             }
//           }

//           // Spring-back physics + damping
//           n.vx += (targetX - n.x) * 0.038;
//           n.vy += (targetY - n.y) * 0.038;
//           n.vx *= 0.86;
//           n.vy *= 0.86;

//           n.x += n.vx;
//           n.y += n.vy;
//           n.energy *= 0.93;
//         }

//         // Insert into spatial grid
//         const c = Math.max(0, Math.min(cols - 1, Math.floor(n.x * invSpacing)));
//         const r = Math.max(0, Math.min(rows - 1, Math.floor(n.y * invSpacing)));
//         const bucket = r * cols + c;
//         cellNext[i] = cellHead[bucket];
//         cellHead[bucket] = i;
//       }

//       // Layer 5: Dynamic neural connections via 3x3 neighbor cells (no O(n^2) loops)
//       const maxLinkDist = spacing * 1.45;
//       const maxLinkDistSq = maxLinkDist * maxLinkDist;
//       ctx.lineWidth = 0.85;

//       for (let r = 0; r < rows; r++) {
//         for (let c = 0; c < cols; c++) {
//           const bucket = r * cols + c;
//           let i = cellHead[bucket];
//           while (i !== -1) {
//             const a = nodes[i];
//             if (a.energy > 0.06) {
//               for (let dr = 0; dr <= 1; dr++) {
//                 const nr = r + dr;
//                 if (nr >= rows) continue;
//                 for (let dc = -1; dc <= 1; dc++) {
//                   if (dr === 0 && dc < 0) continue;
//                   const nc = c + dc;
//                   if (nc < 0 || nc >= cols) continue;

//                   let j = cellHead[nr * cols + nc];
//                   while (j !== -1) {
//                     if (j > i) {
//                       const b = nodes[j];
//                       if (b.energy > 0.06) {
//                         const dx = a.x - b.x;
//                         const dy = a.y - b.y;
//                         const dSq = dx * dx + dy * dy;
//                         if (dSq < maxLinkDistSq) {
//                           const proximity = 1 - Math.sqrt(dSq) / maxLinkDist;
//                           const alpha =
//                             Math.min(a.energy, b.energy) * proximity * 0.36;
//                           if (alpha > 0.015) {
//                             ctx.beginPath();
//                             ctx.moveTo(a.x, a.y);
//                             ctx.lineTo(b.x, b.y);
//                             ctx.strokeStyle = `rgba(129, 140, 248, ${alpha.toFixed(3)})`;
//                             ctx.stroke();
//                           }
//                         }
//                       }
//                     }
//                     j = cellNext[j];
//                   }
//                 }
//               }
//             }
//             i = cellNext[i];
//           }
//         }
//       }

//       // Layer 4: Neural particle nodes
//       for (let i = 0; i < total; i++) {
//         const n = nodes[i];
//         const baseAlpha = 0.14 + 0.05 * Math.sin(time * 1.4 + n.phase);
//         const alpha = Math.min(0.88, baseAlpha + n.energy * 0.62);
//         const radius = 1.05 + n.energy * 1.55;

//         ctx.beginPath();
//         ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
//         ctx.fillStyle =
//           n.energy > 0.45
//             ? `rgba(56, 189, 248, ${alpha.toFixed(3)})`
//             : `rgba(165, 180, 252, ${alpha.toFixed(3)})`;
//         ctx.fill();
//       }
//     };

//     const drawReticle = (cx: number, cy: number, energy: number) => {
//       if (!pointer.active || reducedMotion || energy < 0.04) return;

//       const alpha = Math.min(0.55, 0.14 + energy * 0.38);
//       const r = 16 + energy * 6;

//       ctx.save();
//       ctx.translate(cx, cy);

//       // Outer segmented arc
//       ctx.rotate(time * 0.65);
//       ctx.strokeStyle = `rgba(165, 180, 252, ${alpha.toFixed(3)})`;
//       ctx.lineWidth = 1;
//       ctx.beginPath();
//       ctx.arc(0, 0, r, 0, Math.PI * 0.65);
//       ctx.stroke();

//       ctx.beginPath();
//       ctx.arc(0, 0, r, Math.PI, Math.PI * 1.55);
//       ctx.stroke();

//       // Inner precision ticks
//       ctx.rotate(-time * 1.3);
//       ctx.strokeStyle = `rgba(56, 189, 248, ${(alpha * 0.85).toFixed(3)})`;
//       const tick = 4;
//       const gap = 8;
//       ctx.beginPath();
//       ctx.moveTo(-gap - tick, 0);
//       ctx.lineTo(-gap, 0);
//       ctx.moveTo(gap, 0);
//       ctx.lineTo(gap + tick, 0);
//       ctx.moveTo(0, -gap - tick);
//       ctx.lineTo(0, -gap);
//       ctx.moveTo(0, gap);
//       ctx.lineTo(0, gap + tick);
//       ctx.stroke();

//       ctx.restore();
//     };

//     const render = (now: number) => {
//       rafId = 0;
//       if (!isPageVisible) return;

//       const dt = Math.min((now - lastFrameMs) / 1000, 0.05);
//       lastFrameMs = now;
//       if (!reducedMotion) {
//         time += dt;
//       }

//       // Layer 1: Midnight navy canvas
//       if (bgGradient) {
//         ctx.fillStyle = bgGradient;
//         ctx.fillRect(0, 0, width, height);
//       } else {
//         ctx.fillStyle = PALETTE.midnight;
//         ctx.fillRect(0, 0, width, height);
//       }

//       // Smooth cursor settling & idle drift
//       const idleMs = now - pointer.lastMoveMs;
//       if (pointer.active) {
//         pointer.x += (pointer.targetX - pointer.x) * 0.14;
//         pointer.y += (pointer.targetY - pointer.y) * 0.14;
//       } else {
//         pointer.x = width * (0.5 + Math.cos(time * 0.22) * 0.16);
//         pointer.y = height * (0.42 + Math.sin(time * 0.18) * 0.12);
//       }

//       pointer.vx *= 0.88;
//       pointer.vy *= 0.88;
//       pointer.speed = Math.hypot(pointer.vx, pointer.vy);

//       const targetEnergy =
//         pointer.active && idleMs < 1400
//           ? Math.min(1, 0.22 + pointer.speed / 42)
//           : 0.08;
//       pointer.energy += (targetEnergy - pointer.energy) * 0.06;

//       // Layers 2 & 6
//       drawAmbientLights(pointer.x, pointer.y, pointer.energy);

//       // Layer 3
//       drawAuroraRibbons(pointer.x, pointer.y, pointer.vx, pointer.energy);

//       // Shockwaves
//       if (!reducedMotion) {
//         drawPulses();
//       }

//       // Layers 4 & 5
//       updateAndDrawNeuralLattice(pointer.x, pointer.y, pointer.energy);

//       // Signature reticle
//       drawReticle(pointer.x, pointer.y, pointer.energy);

//       // Edge vignette for foreground readability
//       if (vignetteGradient) {
//         ctx.fillStyle = vignetteGradient;
//         ctx.fillRect(0, 0, width, height);
//       }

//       rafId = window.requestAnimationFrame(render);
//     };

//     rafId = window.requestAnimationFrame(render);

//     return () => {
//       if (rafId) window.cancelAnimationFrame(rafId);
//       window.removeEventListener("resize", resize);
//       window.removeEventListener("pointermove", onPointerMove);
//       window.removeEventListener("pointerleave", onPointerLeave);
//       document.removeEventListener("visibilitychange", onVisibilityChange);
//       motionQuery.removeEventListener("change", onMotionChange);
//     };
//   }, []);

//   return (
//     <canvas
//       ref={canvasRef}
//       aria-hidden="true"
//       className="pointer-events-none fixed inset-0 z-0 h-screen w-screen select-none"
//     />
//   );
// }

// "use client";

// import { useEffect, useRef } from "react";

// interface Particle {
//   angle: number;
//   radius: number;
//   speed: number;
//   direction: number;
//   size: number;
//   alpha: number;
//   accent: boolean;
//   offsetX: number;
//   offsetY: number;
//   vx: number;
//   vy: number;
// }

// interface EnergyWave {
//   x: number;
//   y: number;
//   radius: number;
//   alpha: number;
// }

// export function CursorAmbientField() {
//   const canvasRef = useRef<HTMLCanvasElement>(null);

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     if (!canvas) return;

//     const ctx = canvas.getContext("2d");
//     if (!ctx) return;

//     const motionQuery = window.matchMedia(
//       "(prefers-reduced-motion: reduce)"
//     );

//     let reducedMotion = motionQuery.matches;
//     let width = 0;
//     let height = 0;
//     let dpr = 1;
//     let rafId = 0;
//     let running = false;
//     let time = 0;

//     let particles: Particle[] = [];
//     let waves: EnergyWave[] = [];

//     const isMobile = () => width < 768;

//     const pointer = {
//       x: -9999,
//       y: -9999,
//       smoothX: -9999,
//       smoothY: -9999,
//       speed: 0,
//       active: false,
//     };

//     const CENTER_X = () => width / 2;
//     const CENTER_Y = () => height / 2;

//     const random = (min: number, max: number) =>
//       Math.random() * (max - min) + min;

//     // ==========================================
//     // PARTICLE GENERATION
//     // ==========================================

//     const createParticles = () => {
//       const count = isMobile() ? 380 : 1050;

//       particles = Array.from({ length: count }, () => {
//         const radius = Math.sqrt(Math.random()) * 0.88 + 0.12;

//         const innerOrbit = radius < 0.45;

//         return {
//           angle: random(0, Math.PI * 2),
//           radius,
//           speed: random(0.00025, 0.00065) *
//             (1.3 - radius),
//           direction: innerOrbit ? -1 : 1,
//           size: random(0.65, 1.65),
//           alpha: random(0.35, 0.85),
//           accent: Math.random() > 0.975,
//           offsetX: 0,
//           offsetY: 0,
//           vx: 0,
//           vy: 0,
//         };
//       });
//     };

//     // ==========================================
//     // RESIZE
//     // ==========================================

//     const resize = () => {
//       width = window.innerWidth;
//       height = window.innerHeight;

//       dpr = Math.min(window.devicePixelRatio || 1, 1.5);

//       canvas.width = Math.floor(width * dpr);
//       canvas.height = Math.floor(height * dpr);

//       canvas.style.width = `${width}px`;
//       canvas.style.height = `${height}px`;

//       ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

//       createParticles();

//       if (reducedMotion) render(0);
//     };

//     // ==========================================
//     // POINTER
//     // ==========================================

//     const onPointerMove = (e: PointerEvent) => {
//       if (e.pointerType === "touch") return;

//       const previousX = pointer.x;
//       const previousY = pointer.y;

//       pointer.x = e.clientX;
//       pointer.y = e.clientY;

//       if (!pointer.active) {
//         pointer.smoothX = e.clientX;
//         pointer.smoothY = e.clientY;
//         pointer.active = true;
//         return;
//       }

//       const movement = Math.hypot(
//         e.clientX - previousX,
//         e.clientY - previousY
//       );

//       pointer.speed = movement;

//       if (!reducedMotion && movement > 18 && waves.length < 8) {
//         waves.push({
//           x: e.clientX,
//           y: e.clientY,
//           radius: 8,
//           alpha: 0.3,
//         });
//       }
//     };

//     const onPointerLeave = () => {
//       pointer.active = false;
//     };

//     // ==========================================
//     // BACKGROUND
//     // ==========================================

//     const drawBackground = () => {
//       ctx.fillStyle = "#080A0D";
//       ctx.fillRect(0, 0, width, height);

//       const bg = ctx.createRadialGradient(
//         CENTER_X(),
//         CENTER_Y(),
//         10,
//         CENTER_X(),
//         CENTER_Y(),
//         Math.max(width, height) * 0.75
//       );

//       bg.addColorStop(0, "rgba(28, 37, 25, 0.12)");
//       bg.addColorStop(0.5, "rgba(12, 18, 18, 0.04)");
//       bg.addColorStop(1, "#080A0D");

//       ctx.fillStyle = bg;
//       ctx.fillRect(0, 0, width, height);
//     };

//     // ==========================================
//     // CENTRAL GRAVITY CORE
//     // ==========================================

//     const drawCore = () => {
//       const cx = CENTER_X();
//       const cy = CENTER_Y();

//       // Subtle central gravitational atmosphere
//       const glow = ctx.createRadialGradient(
//         cx, cy, 5,
//         cx, cy, 145
//       );

//       glow.addColorStop(0, "rgba(0, 0, 0, 0.95)");
//       glow.addColorStop(0.35, "rgba(0, 0, 0, 0.65)");
//       glow.addColorStop(0.7, "rgba(184, 243, 74, 0.035)");
//       glow.addColorStop(1, "rgba(8, 10, 13, 0)");

//       ctx.fillStyle = glow;
//       ctx.beginPath();
//       ctx.arc(cx, cy, 145, 0, Math.PI * 2);
//       ctx.fill();

//       // Accretion rings
//       ctx.save();
//       ctx.translate(cx, cy);
//       ctx.rotate(-0.12);

//       [44, 53, 63].forEach((radius, i) => {
//         ctx.beginPath();
//         ctx.ellipse(
//           0, 0,
//           radius * 1.65,
//           radius * 0.48,
//           0, 0, Math.PI * 2
//         );

//         ctx.strokeStyle = `rgba(184, 243, 74, ${
//           0.12 - i * 0.025
//         })`;

//         ctx.lineWidth = 1;
//         ctx.stroke();
//       });

//       ctx.restore();
//     };

//     // ==========================================
//     // ORBITAL PARTICLE SYSTEM
//     // ==========================================

//     const drawParticles = () => {
//       const cx = CENTER_X();
//       const cy = CENTER_Y();

//       const orbitRadius = Math.min(
//         width * 0.43,
//         height * 0.42
//       );

//       const ellipseRatio = 0.43;

//       // Spatial grid for particle lookup
//       const cellSize = 100;
//       const grid = new Map<string, Particle[]>();

//       for (const p of particles) {
//         // Natural elliptical orbit
//         const angularSpeed =
//           reducedMotion ? 0 : p.speed * 60;

//         p.angle += angularSpeed * p.direction;

//         const baseX =
//           cx + Math.cos(p.angle) * orbitRadius * p.radius;

//         const baseY =
//           cy +
//           Math.sin(p.angle) *
//             orbitRadius *
//             ellipseRatio *
//             p.radius;

//         let targetX = baseX;
//         let targetY = baseY;

//         // ======================================
//         // MOVING BLACK HOLE / CURSOR GRAVITY
//         // ======================================

//         if (pointer.active && !reducedMotion) {
//           const dx = pointer.smoothX - baseX;
//           const dy = pointer.smoothY - baseY;

//           const distance = Math.hypot(dx, dy);
//           const influenceRadius = 230;

//           if (
//             distance < influenceRadius &&
//             distance > 1
//           ) {
//             const influence =
//               Math.pow(
//                 1 - distance / influenceRadius,
//                 2
//               );

//             const gravity = influence * 1.9;
//             const swirl = influence * 2.4;

//             // Attraction toward cursor
//             p.vx += (dx / distance) * gravity;

//             p.vy += (dy / distance) * gravity;

//             // Tangential orbital force
//             p.vx += (-dy / distance) * swirl;
//             p.vy += (dx / distance) * swirl;
//           }
//         }

//         // ======================================
//         // SPRING PHYSICS
//         // ======================================

//         p.vx += (targetX - (baseX + p.offsetX)) * 0.035;
//         p.vy += (targetY - (baseY + p.offsetY)) * 0.035;

//         p.vx *= 0.91;
//         p.vy *= 0.91;

//         if (!reducedMotion) {
//           p.offsetX += p.vx;
//           p.offsetY += p.vy;
//         }

//         const x = baseX + p.offsetX;
//         const y = baseY + p.offsetY;

//         // ======================================
//         // PARTICLE RENDERING
//         // ======================================

//         const cursorDistance = Math.hypot(
//           pointer.smoothX - x,
//           pointer.smoothY - y
//         );

//         const interaction =
//           pointer.active && cursorDistance < 230
//             ? 1 - cursorDistance / 230
//             : 0;

//         const size =
//           p.size + interaction * 1.3;

//         const alpha = Math.min(
//           1,
//           p.alpha + interaction * 0.4
//         );

//         ctx.beginPath();
//         ctx.arc(x, y, size, 0, Math.PI * 2);

//         ctx.fillStyle = p.accent
//           ? `rgba(184, 243, 74, ${alpha})`
//           : `rgba(225, 231, 232, ${alpha})`;

//         ctx.fill();

//         // Bright accent nodes
//         if (p.accent) {
//           ctx.beginPath();
//           ctx.arc(x, y, size * 3, 0, Math.PI * 2);

//           ctx.fillStyle = "rgba(184, 243, 74, 0.09)";
//           ctx.fill();
//         }

//         // Add to spatial grid
//         const gx = Math.floor(x / cellSize);
//         const gy = Math.floor(y / cellSize);
//         const key = `${gx},${gy}`;

//         if (!grid.has(key)) grid.set(key, []);
//         grid.get(key)!.push(p);
//       }

//       // ======================================
//       // CURSOR-REACTIVE CONNECTIONS
//       // ======================================

//       if (!pointer.active || reducedMotion) return;

//       for (const [key, group] of grid) {
//         const [gx, gy] = key.split(",").map(Number);

//         for (let ox = -1; ox <= 1; ox++) {
//           for (let oy = -1; oy <= 1; oy++) {
//             const neighbors = grid.get(
//               `${gx + ox},${gy + oy}`
//             );

//             if (!neighbors) continue;

//             for (const a of group) {
//               for (const b of neighbors) {
//                 if (a === b) continue;

//                 const ax =
//                   cx +
//                   Math.cos(a.angle) * orbitRadius * a.radius +
//                   a.offsetX;

//                 const ay =
//                   cy +
//                   Math.sin(a.angle) *
//                     orbitRadius *
//                     ellipseRatio *
//                     a.radius +
//                   a.offsetY;

//                 const bx =
//                   cx +
//                   Math.cos(b.angle) * orbitRadius * b.radius +
//                   b.offsetX;

//                 const by =
//                   cy +
//                   Math.sin(b.angle) *
//                     orbitRadius *
//                     ellipseRatio *
//                     b.radius +
//                   b.offsetY;

//                 // Avoid drawing duplicate lines
//                 if (Math.hypot(ax - bx, ay - by) > 95) {
//                   continue;
//                 }

//                 const da = Math.hypot(
//                   pointer.smoothX - ax,
//                   pointer.smoothY - ay
//                 );

//                 if (da > 155) continue;

//                 if (
//                   bx < ax ||
//                   (bx === ax && by <= ay)
//                 ) continue;

//                 ctx.beginPath();
//                 ctx.moveTo(ax, ay);
//                 ctx.lineTo(bx, by);

//                 ctx.strokeStyle =
//                   `rgba(184, 243, 74, ${
//                     (1 - da / 155) * 0.15
//                   })`;

//                 ctx.lineWidth = 0.6;
//                 ctx.stroke();
//               }
//             }
//           }
//         }
//       }
//     };

//     // ==========================================
//     // CURSOR EVENT HORIZON
//     // ==========================================

//     const drawCursorCore = () => {
//       if (!pointer.active || reducedMotion) return;

//       const x = pointer.smoothX;
//       const y = pointer.smoothY;

//       // Dark event horizon
//       const horizon = ctx.createRadialGradient(
//         x, y, 3,
//         x, y, 65
//       );

//       horizon.addColorStop(0, "rgba(0, 0, 0, 0.88)");
//       horizon.addColorStop(0.5, "rgba(0, 0, 0, 0.3)");
//       horizon.addColorStop(1, "rgba(184, 243, 74, 0)");

//       ctx.fillStyle = horizon;
//       ctx.beginPath();
//       ctx.arc(x, y, 65, 0, Math.PI * 2);
//       ctx.fill();

//       // Rotating lime orbital ring
//       ctx.save();
//       ctx.translate(x, y);
//       ctx.rotate(time * 0.8);

//       ctx.beginPath();
//       ctx.ellipse(
//         0, 0,
//         28, 12,
//         0, 0, Math.PI * 1.65
//       );

//       ctx.strokeStyle = "rgba(184, 243, 74, 0.85)";
//       ctx.lineWidth = 1.3;
//       ctx.stroke();

//       ctx.beginPath();
//       ctx.arc(0, 0, 5, 0, Math.PI * 2);

//       ctx.fillStyle = "#B8F34A";
//       ctx.fill();

//       ctx.restore();
//     };

//     // ==========================================
//     // GRAVITATIONAL SHOCKWAVES
//     // ==========================================

//     const drawWaves = () => {
//       for (let i = waves.length - 1; i >= 0; i--) {
//         const wave = waves[i];

//         wave.radius += 2.8;
//         wave.alpha *= 0.97;

//         if (wave.alpha < 0.015 || wave.radius > 170) {
//           waves.splice(i, 1);
//           continue;
//         }

//         ctx.beginPath();
//         ctx.arc(
//           wave.x,
//           wave.y,
//           wave.radius,
//           0,
//           Math.PI * 2
//         );

//         ctx.strokeStyle =
//           `rgba(184, 243, 74, ${wave.alpha})`;

//         ctx.lineWidth = 1;
//         ctx.stroke();
//       }
//     };

//     // ==========================================
//     // MAIN RENDER LOOP
//     // ==========================================

//     function render(delta: number) {
//       if (!ctx) return;

//       time += delta;

//       // Motion trails
//       ctx.fillStyle = reducedMotion
//         ? "#080A0D"
//         : "rgba(8, 10, 13, 0.22)";

//       ctx.fillRect(0, 0, width, height);

//       if (pointer.active && !reducedMotion) {
//         pointer.smoothX +=
//           (pointer.x - pointer.smoothX) * 0.12;

//         pointer.smoothY +=
//           (pointer.y - pointer.smoothY) * 0.12;
//       }

//       drawBackground();
//       drawCore();
//       drawParticles();

//       if (!reducedMotion) {
//         drawWaves();
//         drawCursorCore();
//       }
//     }

//     // ==========================================
//     // ANIMATION CONTROL
//     // ==========================================

//     let lastTime = 0;

//     const animate = (timestamp: number) => {
//       if (!running) return;

//       const delta = lastTime
//         ? Math.min((timestamp - lastTime) / 1000, 0.033)
//         : 0.016;

//       lastTime = timestamp;

//       // Normalize particle speed
//       const frameDelta = delta * 60;

//       render(frameDelta);

//       rafId = requestAnimationFrame(animate);
//     };

//     const start = () => {
//       if (running || document.hidden) return;

//       running = true;
//       lastTime = 0;

//       if (reducedMotion) {
//         render(0);
//       } else {
//         rafId = requestAnimationFrame(animate);
//       }
//     };

//     const stop = () => {
//       running = false;
//       cancelAnimationFrame(rafId);
//     };

//     const onMotionChange = (e: MediaQueryListEvent) => {
//       reducedMotion = e.matches;
//       stop();
//       start();
//     };

//     const onVisibilityChange = () => {
//       if (document.hidden) stop();
//       else start();
//     };

//     // ==========================================
//     // INITIALIZATION
//     // ==========================================

//     resize();

//     window.addEventListener("resize", resize);
//     window.addEventListener("pointermove", onPointerMove, {
//       passive: true,
//     });
//     window.addEventListener("pointerleave", onPointerLeave);

//     document.addEventListener(
//       "visibilitychange",
//       onVisibilityChange
//     );

//     motionQuery.addEventListener("change", onMotionChange);

//     start();

//     return () => {
//       stop();

//       window.removeEventListener("resize", resize);
//       window.removeEventListener("pointermove", onPointerMove);
//       window.removeEventListener("pointerleave", onPointerLeave);

//       document.removeEventListener(
//         "visibilitychange",
//         onVisibilityChange
//       );

//       motionQuery.removeEventListener(
//         "change",
//         onMotionChange
//       );
//     };
//   }, []);

//   return (
//     <canvas
//       ref={canvasRef}
//       aria-hidden="true"
//       className="pointer-events-none fixed inset-0 z-0"
//     />
//   );
// }

"use client";

import { useEffect, useRef } from "react";

interface Particle {
  angle: number;
  radius: number;
  speed: number;
  direction: number;
  size: number;
  alpha: number;
  accent: boolean;
  offsetX: number;
  offsetY: number;
  vx: number;
  vy: number;
  x: number;
  y: number;
}

interface EnergyWave {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

export function CursorAmbientField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", {
      alpha: false,
      desynchronized: true,
    });

    if (!ctx) return;

    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let reducedMotion = motionQuery.matches;

    let width = 0;
    let height = 0;
    let dpr = 1;

    let rafId = 0;
    let running = false;
    let time = 0;

    let particles: Particle[] = [];
    let waves: EnergyWave[] = [];

    let lastFrame = 0;
    let lastWaveTime = 0;

    // 50 FPS cap for smoother performance on average devices
    const FRAME_INTERVAL = 1000 / 50;

    const isMobile = () => width < 768;

    const pointer = {
      x: -9999,
      y: -9999,
      smoothX: -9999,
      smoothY: -9999,
      speed: 0,
      active: false,
    };

    const centerX = () => width * 0.5;
    const centerY = () => height * 0.5;

    const random = (min: number, max: number) =>
      Math.random() * (max - min) + min;

    // ==========================================
    // PARTICLE GENERATION
    // ==========================================

    const createParticles = () => {
      const count = isMobile() ? 200 : 620;

      particles = Array.from({ length: count }, () => {
        const radius =
          Math.sqrt(Math.random()) * 0.88 + 0.12;

        return {
          angle: random(0, Math.PI * 2),
          radius,

          speed:
            random(0.00025, 0.00065) *
            (1.3 - radius),

          direction: radius < 0.45 ? -1 : 1,

          size: random(0.65, 1.55),
          alpha: random(0.4, 0.85),

          accent: Math.random() > 0.975,

          offsetX: 0,
          offsetY: 0,

          vx: 0,
          vy: 0,

          x: 0,
          y: 0,
        };
      });
    };

    // ==========================================
    // RESIZE
    // ==========================================

    let previousMobileState = false;

    const resize = () => {
      const wasMobile = previousMobileState;

      width = window.innerWidth;
      height = window.innerHeight;

      previousMobileState = isMobile();

      // Reduced pixel workload
      dpr = Math.min(
        window.devicePixelRatio || 1,
        1.25
      );

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Regenerate particles only when device class changes
      if (
        particles.length === 0 ||
        wasMobile !== previousMobileState
      ) {
        createParticles();
      }

      if (reducedMotion) {
        render(0);
      }
    };

    // ==========================================
    // POINTER INTERACTION
    // ==========================================

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;

      const previousX = pointer.x;
      const previousY = pointer.y;

      pointer.x = e.clientX;
      pointer.y = e.clientY;

      if (!pointer.active) {
        pointer.smoothX = e.clientX;
        pointer.smoothY = e.clientY;
        pointer.active = true;
        return;
      }

      pointer.speed = Math.hypot(
        e.clientX - previousX,
        e.clientY - previousY
      );

      const now = performance.now();

      // Limit shockwave creation
      if (
        !reducedMotion &&
        pointer.speed > 28 &&
        now - lastWaveTime > 90 &&
        waves.length < 5
      ) {
        waves.push({
          x: e.clientX,
          y: e.clientY,
          radius: 8,
          alpha: 0.3,
        });

        lastWaveTime = now;
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    // ==========================================
    // BACKGROUND
    // ==========================================

    const drawBackground = () => {
      ctx.fillStyle = "#080A0D";
      ctx.fillRect(0, 0, width, height);

      const bg = ctx.createRadialGradient(
        centerX(),
        centerY(),
        10,
        centerX(),
        centerY(),
        Math.max(width, height) * 0.7
      );

      bg.addColorStop(
        0,
        "rgba(28, 37, 25, 0.12)"
      );

      bg.addColorStop(
        0.5,
        "rgba(12, 18, 18, 0.04)"
      );

      bg.addColorStop(1, "#080A0D");

      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);
    };

    // ==========================================
    // CENTRAL GRAVITY CORE
    // ==========================================

    const drawCore = () => {
      const cx = centerX();
      const cy = centerY();

      const glow = ctx.createRadialGradient(
        cx, cy, 5,
        cx, cy, 145
      );

      glow.addColorStop(
        0,
        "rgba(0, 0, 0, 0.95)"
      );

      glow.addColorStop(
        0.35,
        "rgba(0, 0, 0, 0.65)"
      );

      glow.addColorStop(
        0.7,
        "rgba(184, 243, 74, 0.035)"
      );

      glow.addColorStop(
        1,
        "rgba(8, 10, 13, 0)"
      );

      ctx.fillStyle = glow;

      ctx.beginPath();
      ctx.arc(cx, cy, 145, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();

      ctx.translate(cx, cy);
      ctx.rotate(-0.12);

      for (let i = 0; i < 3; i++) {
        const radius = 44 + i * 9;

        ctx.beginPath();

        ctx.ellipse(
          0,
          0,
          radius * 1.65,
          radius * 0.48,
          0,
          0,
          Math.PI * 2
        );

        ctx.strokeStyle =
          `rgba(184, 243, 74, ${0.12 - i * 0.025})`;

        ctx.lineWidth = 1;
        ctx.stroke();
      }

      ctx.restore();
    };

    // ==========================================
    // PARTICLE SYSTEM
    // ==========================================

    const drawParticles = (dt: number) => {
      const cx = centerX();
      const cy = centerY();

      const orbitRadius = Math.min(
        width * 0.43,
        height * 0.42
      );

      const ellipseRatio = 0.43;

      // Grid is created only during cursor interaction
      const grid = pointer.active && !reducedMotion
        ? new Map<string, Particle[]>()
        : null;

      const cellSize = 90;
      const interactionRadius = 230;

      for (const p of particles) {
        // Delta-time based orbital movement
        p.angle +=
          p.speed * 60 * dt * p.direction;

        const baseX =
          cx +
          Math.cos(p.angle) *
            orbitRadius *
            p.radius;

        const baseY =
          cy +
          Math.sin(p.angle) *
            orbitRadius *
            ellipseRatio *
            p.radius;

        // ======================================
        // CURSOR GRAVITY
        // ======================================

        if (grid) {
          const dx = pointer.smoothX - baseX;
          const dy = pointer.smoothY - baseY;

          const distanceSquared = dx * dx + dy * dy;

          if (
            distanceSquared <
            interactionRadius * interactionRadius
          ) {
            const distance = Math.sqrt(
              Math.max(distanceSquared, 1)
            );

            const influence =
              Math.pow(
                1 - distance / interactionRadius,
                2
              );

            const gravity = influence * 1.4 * dt;
            const swirl = influence * 1.8 * dt;

            p.vx += (dx / distance) * gravity;
            p.vy += (dy / distance) * gravity;

            // Tangential force
            p.vx += (-dy / distance) * swirl;
            p.vy += (dx / distance) * swirl;
          }
        }

        // ======================================
        // SPRING PHYSICS
        // ======================================

        p.vx += -p.offsetX * 0.035 * dt;
        p.vy += -p.offsetY * 0.035 * dt;

        // Stable damping across different frame rates
        const damping = Math.pow(0.91, dt);

        p.vx *= damping;
        p.vy *= damping;

        if (!reducedMotion) {
          p.offsetX += p.vx * dt;
          p.offsetY += p.vy * dt;
        }

        const x = baseX + p.offsetX;
        const y = baseY + p.offsetY;

        p.x = x;
        p.y = y;

        // ======================================
        // PARTICLE DRAWING
        // ======================================

        let interaction = 0;

        if (grid) {
          const dx = pointer.smoothX - x;
          const dy = pointer.smoothY - y;

          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < interactionRadius) {
            interaction =
              1 - distance / interactionRadius;
          }
        }

        const size = p.size + interaction * 1.2;

        const alpha = Math.min(
          1,
          p.alpha + interaction * 0.3
        );

        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);

        ctx.fillStyle = p.accent
          ? `rgba(184, 243, 74, ${alpha})`
          : `rgba(225, 231, 232, ${alpha})`;

        ctx.fill();

        // Accent glow only for special nodes
        if (p.accent) {
          ctx.beginPath();
          ctx.arc(x, y, size * 2.5, 0, Math.PI * 2);

          ctx.fillStyle =
            "rgba(184, 243, 74, 0.08)";

          ctx.fill();
        }

        // ======================================
        // LOCAL SPATIAL GRID
        // ======================================

        if (grid && interaction > 0.05) {
          const gx = Math.floor(x / cellSize);
          const gy = Math.floor(y / cellSize);

          const key = `${gx},${gy}`;

          let bucket = grid.get(key);

          if (!bucket) {
            bucket = [];
            grid.set(key, bucket);
          }

          bucket.push(p);
        }
      }

      // ======================================
      // OPTIMIZED LOCAL CONNECTIONS
      // ======================================

      if (!grid || grid.size === 0) return;

      for (const [key, group] of grid) {
        const [gx, gy] = key.split(",").map(Number);

        for (let ox = -1; ox <= 1; ox++) {
          for (let oy = -1; oy <= 1; oy++) {
            const neighbors = grid.get(
              `${gx + ox},${gy + oy}`
            );

            if (!neighbors) continue;

            for (const a of group) {
              for (const b of neighbors) {
                if (a === b) continue;

                // Draw each pair only once
                const ai = particles.indexOf(a);
                const bi = particles.indexOf(b);

                if (bi <= ai) continue;

                const dx = a.x - b.x;
                const dy = a.y - b.y;

                const distanceSquared =
                  dx * dx + dy * dy;

                if (distanceSquared > 95 * 95) {
                  continue;
                }

                const daX = pointer.smoothX - a.x;
                const daY = pointer.smoothY - a.y;

                const cursorDistanceSquared =
                  daX * daX + daY * daY;

                if (cursorDistanceSquared > 155 * 155) {
                  continue;
                }

                const strength =
                  1 -
                  Math.sqrt(cursorDistanceSquared) / 155;

                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);

                ctx.strokeStyle =
                  `rgba(184, 243, 74, ${strength * 0.15})`;

                ctx.lineWidth = 0.6;
                ctx.stroke();
              }
            }
          }
        }
      }
    };

    // ==========================================
    // CURSOR BLACK HOLE
    // ==========================================

    const drawCursorCore = () => {
      if (!pointer.active || reducedMotion) return;

      const x = pointer.smoothX;
      const y = pointer.smoothY;

      const horizon = ctx.createRadialGradient(
        x, y, 3,
        x, y, 65
      );

      horizon.addColorStop(
        0,
        "rgba(0, 0, 0, 0.88)"
      );

      horizon.addColorStop(
        0.5,
        "rgba(0, 0, 0, 0.3)"
      );

      horizon.addColorStop(
        1,
        "rgba(184, 243, 74, 0)"
      );

      ctx.fillStyle = horizon;

      ctx.beginPath();
      ctx.arc(x, y, 65, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();

      ctx.translate(x, y);
      ctx.rotate(time * 0.8);

      ctx.beginPath();

      ctx.ellipse(
        0, 0,
        28, 12,
        0, 0, Math.PI * 1.65
      );

      ctx.strokeStyle =
        "rgba(184, 243, 74, 0.85)";

      ctx.lineWidth = 1.3;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, 5, 0, Math.PI * 2);

      ctx.fillStyle = "#B8F34A";
      ctx.fill();

      ctx.restore();
    };

    // ==========================================
    // SHOCKWAVES
    // ==========================================

    const drawWaves = (dt: number) => {
      for (let i = waves.length - 1; i >= 0; i--) {
        const wave = waves[i];

        wave.radius += 2.8 * dt;
        wave.alpha *= Math.pow(0.97, dt);

        if (
          wave.alpha < 0.015 ||
          wave.radius > 170
        ) {
          waves.splice(i, 1);
          continue;
        }

        ctx.beginPath();

        ctx.arc(
          wave.x,
          wave.y,
          wave.radius,
          0,
          Math.PI * 2
        );

        ctx.strokeStyle =
          `rgba(184, 243, 74, ${wave.alpha})`;

        ctx.lineWidth = 1;
        ctx.stroke();
      }
    };

    // ==========================================
    // MAIN RENDER
    // ==========================================

    function render(dt: number) {
      time += dt / 60;

      // Draw background only once
      drawBackground();

      if (pointer.active && !reducedMotion) {
        pointer.smoothX +=
          (pointer.x - pointer.smoothX) * 0.12;

        pointer.smoothY +=
          (pointer.y - pointer.smoothY) * 0.12;
      }

      drawCore();
      drawParticles(dt);

      if (!reducedMotion) {
        drawWaves(dt);
        drawCursorCore();
      }
    }

    // ==========================================
    // ANIMATION LOOP
    // ==========================================

    const animate = (timestamp: number) => {
      if (!running) return;

      rafId = requestAnimationFrame(animate);

      if (timestamp - lastFrame < FRAME_INTERVAL) {
        return;
      }

      const dt = lastFrame
        ? Math.min(
            (timestamp - lastFrame) / FRAME_INTERVAL,
            2
          )
        : 1;

      lastFrame = timestamp;

      pointer.speed *= 0.9;

      render(dt);
    };

    const start = () => {
      if (running || document.hidden) return;

      running = true;
      lastFrame = 0;

      if (reducedMotion) {
        render(0);
      } else {
        rafId = requestAnimationFrame(animate);
      }
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(rafId);
      lastFrame = 0;
    };

    // ==========================================
    // EVENT HANDLERS
    // ==========================================

    const onMotionChange = (
      e: MediaQueryListEvent
    ) => {
      reducedMotion = e.matches;
      stop();
      start();
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    };

    // ==========================================
    // INITIALIZATION
    // ==========================================

    resize();

    window.addEventListener("resize", resize);

    window.addEventListener(
      "pointermove",
      onPointerMove,
      { passive: true }
    );

    window.addEventListener(
      "pointerleave",
      onPointerLeave
    );

    document.addEventListener(
      "visibilitychange",
      onVisibilityChange
    );

    motionQuery.addEventListener(
      "change",
      onMotionChange
    );

    start();

    return () => {
      stop();

      window.removeEventListener("resize", resize);

      window.removeEventListener(
        "pointermove",
        onPointerMove
      );

      window.removeEventListener(
        "pointerleave",
        onPointerLeave
      );

      document.removeEventListener(
        "visibilitychange",
        onVisibilityChange
      );

      motionQuery.removeEventListener(
        "change",
        onMotionChange
      );
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
