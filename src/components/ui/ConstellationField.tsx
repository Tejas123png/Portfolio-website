import { useEffect, useRef, useCallback } from "react";
import { usePerformanceProfile } from "../../hooks/usePerformanceProfile";

// ─── Types ──────────────────────────────────────────────────────────────────

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  opacity: number;
  phase: number;
  speed: number;
  hue: "primary" | "secondary";
}

// ─── Config ──────────────────────────────────────────────────────────────────

const PRIMARY = "124, 127, 242";   // #7c7ff2
const SECONDARY = "56, 189, 248";  // #38bdf8

const MAX_DIST = 160;
const MOUSE_REPEL_DIST = 110;
const MOUSE_REPEL_STRENGTH = 0.014;
const VELOCITY_MAX = 0.28;

// ─── Helpers ─────────────────────────────────────────────────────────────────

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function mkParticle(w: number, h: number, i: number, total: number): Particle {
  const speed = 0.35 + Math.random() * 0.65;
  const angle = Math.random() * Math.PI * 2;
  return {
    x: Math.random() * w,
    y: Math.random() * h,
    vx: Math.cos(angle) * VELOCITY_MAX * speed,
    vy: Math.sin(angle) * VELOCITY_MAX * speed,
    r: 1.2 + Math.random() * 1.4,
    opacity: 0.45 + Math.random() * 0.55,
    phase: (i / total) * Math.PI * 2,
    speed,
    hue: Math.random() < 0.62 ? "primary" : "secondary",
  };
}

// ─── Component ───────────────────────────────────────────────────────────────

export function ConstellationField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const timeRef = useRef(0);
  const { prefersReducedMotion } = usePerformanceProfile();

  const resize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio, 2);
    const w = canvas.offsetWidth;
    const h = canvas.offsetHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    }
    const count = Math.max(40, Math.floor((w * h) / 16000));
    particlesRef.current = Array.from({ length: count }, (_, i) =>
      mkParticle(w, h, i, count)
    );
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }, []);

  const handleMouseLeave = useCallback(() => {
    mouseRef.current = { x: -9999, y: -9999 };
  }, []);

  const draw = useCallback((dt: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.offsetWidth;
    const h = canvas.offsetHeight;
    const ps = particlesRef.current;
    const mouse = mouseRef.current;

    timeRef.current += dt;
    const t = timeRef.current;

    ctx.clearRect(0, 0, w, h);

    // ── Move ─────────────────────────────────────────────────────────────────
    for (const p of ps) {
      const dx = p.x - mouse.x;
      const dy = p.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < MOUSE_REPEL_DIST && dist > 0) {
        const force = (1 - dist / MOUSE_REPEL_DIST) * MOUSE_REPEL_STRENGTH;
        p.vx += (dx / dist) * force;
        p.vy += (dy / dist) * force;
      }

      const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
      const maxS = VELOCITY_MAX * p.speed * 2.5;
      if (speed > maxS) {
        p.vx = (p.vx / speed) * maxS;
        p.vy = (p.vy / speed) * maxS;
      }

      p.x += p.vx;
      p.y += p.vy;

      const buf = 24;
      if (p.x < -buf) p.x = w + buf;
      else if (p.x > w + buf) p.x = -buf;
      if (p.y < -buf) p.y = h + buf;
      else if (p.y > h + buf) p.y = -buf;
    }

    // ── Connections ───────────────────────────────────────────────────────────
    for (let i = 0; i < ps.length; i++) {
      for (let j = i + 1; j < ps.length; j++) {
        const a = ps[i];
        const b = ps[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d > MAX_DIST) continue;

        const baseAlpha = 1 - d / MAX_DIST;
        const mdx = (a.x + b.x) / 2 - mouse.x;
        const mdy = (a.y + b.y) / 2 - mouse.y;
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
        const mouseFactor = mdist < MOUSE_REPEL_DIST
          ? lerp(2.2, 1, mdist / MOUSE_REPEL_DIST)
          : 1;
        const alpha = Math.min(baseAlpha * 0.32 * mouseFactor, 0.6);

        const colorA = a.hue === "primary" ? PRIMARY : SECONDARY;
        
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        
        if (a.hue === b.hue) {
          ctx.strokeStyle = `rgba(${colorA}, ${alpha})`;
        } else {
          const colorB = b.hue === "primary" ? PRIMARY : SECONDARY;
          const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
          grad.addColorStop(0, `rgba(${colorA}, ${alpha})`);
          grad.addColorStop(1, `rgba(${colorB}, ${alpha})`);
          ctx.strokeStyle = grad;
        }
        
        ctx.lineWidth = 0.75;
        ctx.stroke();
      }
    }

    // ── Dots ─────────────────────────────────────────────────────────────────
    for (const p of ps) {
      const pulse = 0.78 + 0.22 * Math.sin(t * 0.9 + p.phase);
      const r = p.r * pulse;
      const color = p.hue === "primary" ? PRIMARY : SECONDARY;

      const dx = p.x - mouse.x;
      const dy = p.y - mouse.y;
      const mdist = Math.sqrt(dx * dx + dy * dy);
      const glowBoost = mdist < MOUSE_REPEL_DIST
        ? lerp(2.8, 1, mdist / MOUSE_REPEL_DIST)
        : 1;

      // Glow halo
      const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 5 * glowBoost);
      grd.addColorStop(0, `rgba(${color}, ${0.16 * p.opacity * glowBoost})`);
      grd.addColorStop(1, `rgba(${color}, 0)`);
      ctx.beginPath();
      ctx.arc(p.x, p.y, r * 5 * glowBoost, 0, Math.PI * 2);
      ctx.fillStyle = grd;
      ctx.fill();

      // Core
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${color}, ${p.opacity * pulse * Math.min(glowBoost, 1.3)})`;
      ctx.fill();
    }

    // ── Scan line (topographic / defense-trace) ───────────────────────────────
    const scanY = ((t * 0.038) % 1.0) * h;
    const scanGrad = ctx.createLinearGradient(0, scanY - 70, 0, scanY + 70);
    scanGrad.addColorStop(0, "rgba(56,189,248,0)");
    scanGrad.addColorStop(0.45, "rgba(56,189,248,0.03)");
    scanGrad.addColorStop(0.5, "rgba(56,189,248,0.07)");
    scanGrad.addColorStop(0.55, "rgba(56,189,248,0.03)");
    scanGrad.addColorStop(1, "rgba(56,189,248,0)");
    ctx.fillStyle = scanGrad;
    ctx.fillRect(0, scanY - 70, w, 140);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    resize();
    const ro = new ResizeObserver(resize);
    const canvas = canvasRef.current;
    if (canvas) {
      ro.observe(canvas);
      canvas.addEventListener("mousemove", handleMouseMove);
      canvas.addEventListener("mouseleave", handleMouseLeave);
    }

    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      draw(dt);
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      if (canvas) {
        canvas.removeEventListener("mousemove", handleMouseMove);
        canvas.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, [prefersReducedMotion, resize, draw, handleMouseMove, handleMouseLeave]);

  if (prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "all",
        zIndex: 0,
        display: "block",
      }}
    />
  );
}
