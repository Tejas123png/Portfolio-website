import { lazy, Suspense, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { usePerformanceProfile } from "../../hooks/usePerformanceProfile";
import { HeroFallback } from "./HeroFallback";
import { ConstellationField } from "../ui/ConstellationField";
import { NodeConnector } from "./NodeConnector";
import { LogoLoop, type LogoItem } from "../ui/LogoLoop";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiPostgresql,
  SiMongodb,
  SiExpress,
  SiDocker,
  SiPython
} from "react-icons/si";

const NetworkScene = lazy(() =>
  import("../3d/NetworkScene").then((m) => ({ default: m.NetworkScene }))
);

const techLogos: LogoItem[] = [
  { node: <SiReact className="text-[#61DAFB]" />, title: "React", href: "https://react.dev" },
  { node: <SiNextdotjs className="text-white" />, title: "Next.js", href: "https://nextjs.org" },
  { node: <SiTypescript className="text-[#3178C6]" />, title: "TypeScript", href: "https://www.typescriptlang.org" },
  { node: <SiTailwindcss className="text-[#06B6D4]" />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
  { node: <SiNodedotjs className="text-[#5FA04E]" />, title: "Node.js", href: "https://nodejs.org" },
  { node: <SiPostgresql className="text-[#4169E1]" />, title: "PostgreSQL", href: "https://www.postgresql.org" },
  { node: <SiMongodb className="text-[#47A248]" />, title: "MongoDB", href: "https://www.mongodb.com" },
  { node: <SiExpress className="text-white" />, title: "Express", href: "https://expressjs.com" },
  { node: <SiDocker className="text-[#2496ED]" />, title: "Docker", href: "https://www.docker.com" },
  { node: <SiPython className="text-[#3776AB]" />, title: "Python", href: "https://www.python.org" },
];

// ── Tech chip config — order matches NODE_COLORS in SystemNodes ───────────────
const TECH_CHIPS = [
  { label: "Frontend", color: "#7c7ff2", top: "6%",    right: "4%",  delay: "0.0s" },
  { label: "Backend",  color: "#38bdf8", bottom: "18%", left: "2%",  delay: "0.6s" },
  { label: "Database", color: "#a78bfa", top: "28%",   left: "0%",   delay: "1.2s" },
  { label: "AI",       color: "#f472b6", bottom: "38%", right: "3%", delay: "0.3s" },
  { label: "Cloud",    color: "#34d399", top: "62%",   right: "2%",  delay: "0.9s" },
  { label: "APIs",     color: "#fb923c", top: "10%",   left: "6%",   delay: "1.5s" },
] as const;

export function Hero() {
  const { canRender3D, prefersReducedMotion } = usePerformanceProfile();
  const rootRef     = useRef<HTMLDivElement>(null);
  // Ref for the visual container — NodeConnector uses it as the coordinate origin
  const visualRef   = useRef<HTMLDivElement>(null);
  // One ref per chip label element — NodeConnector reads their bounding rects
  const chipRefs    = useRef(
    Array.from({ length: TECH_CHIPS.length }, () =>
      ({ current: null as HTMLDivElement | null })
    )
  ).current;

  useEffect(() => {
    if (!rootRef.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo("[data-hero-eyebrow]", 
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: prefersReducedMotion ? 0.01 : 0.5 }
      )
        .fromTo("[data-hero-line]", 
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, stagger: prefersReducedMotion ? 0 : 0.08, duration: prefersReducedMotion ? 0.01 : 0.6 },
          "-=0.25"
        )
        .fromTo("[data-hero-sub]", 
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: prefersReducedMotion ? 0.01 : 0.5 },
          "-=0.3"
        )
        .fromTo("[data-hero-cta]", 
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, stagger: prefersReducedMotion ? 0 : 0.06, duration: prefersReducedMotion ? 0.01 : 0.4 },
          "-=0.25"
        )
        .fromTo("[data-hero-visual]", 
          { opacity: 0 },
          { opacity: 1, duration: prefersReducedMotion ? 0.01 : 0.8 },
          "-=0.6"
        );
    }, rootRef);
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="home"
      ref={rootRef}
      className="relative flex min-h-screen items-center container-px"
    >
      <ConstellationField />

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 py-28 lg:grid-cols-[1.1fr_1fr] lg:gap-8 lg:py-0">
        {/* ── Left: text ───────────────────────────────────────── */}
        <div className="max-w-xl">
          <p data-hero-eyebrow className="eyebrow mb-5">
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[var(--color-success)] align-middle" />
            Available for internships / opportunities
          </p>

          <h1 className="font-display text-4xl font-semibold leading-[1.05] sm:text-5xl">
            <span data-hero-line className="block">Hi, I&apos;m Tejas.</span>
            <span data-hero-line className="mt-2 block text-[var(--color-primary)]">
              Engineering Student
            </span>
            <span data-hero-line className="mt-1 block text-2xl font-medium text-[var(--color-muted)] sm:text-3xl">
              Software Developer &middot; Backend &amp; AI Integration
            </span>
          </h1>

          <p data-hero-sub className="mt-6 max-w-md text-base leading-relaxed text-[var(--color-muted)]">
            I build software systems, experiment with AI, and learn by
            turning ideas into working products.
          </p>

          <div className="relative z-10 mt-9 flex flex-wrap items-center gap-4">
            <a
              data-hero-cta
              href="#projects"
              className="inline-flex h-12 items-center justify-center min-w-[160px] rounded-md border border-transparent bg-[var(--color-primary)] px-6 font-medium text-[#0a0e14] transition-all hover:-translate-y-0.5 hover:bg-[var(--color-primary-dim)] hover:text-white"
            >
              View Projects
            </a>
            <a
              data-hero-cta
              href="#experience"
              className="inline-flex h-12 items-center justify-center min-w-[160px] rounded-md border border-[var(--color-border)] px-6 font-medium text-[var(--color-text)] transition-all hover:border-[var(--color-secondary)] hover:text-[var(--color-secondary)]"
            >
              View Experience
            </a>
          </div>

          {/* LogoLoop marquee below buttons */}
          <div className="mt-10 w-full max-w-xl">
            <LogoLoop
              logos={techLogos}
              speed={60}
              direction="left"
              logoHeight={32}
              gap={40}
              hoverSpeed={0}
              scaleOnHover
              fadeOut
              fadeOutColor="#0a0e14"
              ariaLabel="Technology stack"
            />
          </div>
        </div>

        {/* ── Right: 3D visual + chip overlays ─────────────────── */}
        <div
          data-hero-visual
          ref={visualRef}
          className="relative flex h-[420px] items-center justify-center sm:h-[500px] lg:h-[620px]"
        >
          {/* WebGL scene */}
          {canRender3D ? (
            <Suspense fallback={<HeroFallback />}>
              <NetworkScene />
            </Suspense>
          ) : (
            <HeroFallback />
          )}

          {/* Animated connector lines — drawn on a Canvas 2D overlay */}
          {canRender3D && !prefersReducedMotion && (
            <NodeConnector
              containerRef={visualRef}
              chipRefs={chipRefs as unknown as React.RefObject<HTMLDivElement | null>[]}
            />
          )}

          {/* Tech chip labels — absolutely positioned, never clip */}
          {TECH_CHIPS.map((chip, i) => (
            <div
              key={chip.label}
              ref={(el) => { chipRefs[i].current = el; }}
              style={{
                position: "absolute",
                top:    "top"    in chip ? chip.top    : undefined,
                bottom: "bottom" in chip ? chip.bottom : undefined,
                left:   "left"   in chip ? chip.left   : undefined,
                right:  "right"  in chip ? chip.right  : undefined,
                animation: prefersReducedMotion
                  ? undefined
                  : `float-chip 3.5s ease-in-out infinite`,
                animationDelay: chip.delay,
                pointerEvents: "none",
                zIndex: 10,
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "5px 12px",
                  borderRadius: "999px",
                  border: `1px solid ${chip.color}35`,
                  background: "rgba(10, 14, 20, 0.75)",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                  boxShadow: `0 0 18px ${chip.color}20, 0 2px 12px rgba(0,0,0,0.5), inset 0 0 12px ${chip.color}08`,
                  whiteSpace: "nowrap",
                }}
              >
                <span
                  style={{
                    width: "7px",
                    height: "7px",
                    borderRadius: "50%",
                    background: chip.color,
                    flexShrink: 0,
                    boxShadow: `0 0 8px ${chip.color}, 0 0 4px ${chip.color}`,
                  }}
                />
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "11px",
                    letterSpacing: "0.07em",
                    color: chip.color,
                    fontWeight: 600,
                  }}
                >
                  {chip.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
