import { useEffect, useState } from "react";

interface PerformanceProfile {
  prefersReducedMotion: boolean;
  isLowPower: boolean;
  /** Combined signal: should we render the heavy 3D scene at all? */
  canRender3D: boolean;
}

/**
 * Cheap, synchronous-ish heuristics to decide whether to render the 3D hero
 * scene at full fidelity, a simplified version, or a static fallback.
 * No external calls, no layout thrash — just reads a few browser signals once.
 */
export function usePerformanceProfile(): PerformanceProfile {
  const [profile, setProfile] = useState<PerformanceProfile>({
    prefersReducedMotion: false,
    isLowPower: false,
    canRender3D: true,
  });

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const nav = navigator as Navigator & {
      deviceMemory?: number;
      hardwareConcurrency?: number;
    };

    const lowMemory = (nav.deviceMemory ?? 8) <= 4;
    const lowCores = (nav.hardwareConcurrency ?? 8) <= 4;
    const isSmallViewport = window.innerWidth < 640;
    const isLowPower = lowMemory && lowCores;

    const canRender3D =
      !reducedMotionQuery.matches && !(isLowPower && isSmallViewport);

    setProfile({
      prefersReducedMotion: reducedMotionQuery.matches,
      isLowPower,
      canRender3D,
    });

    function handleChange() {
      setProfile((prev) => ({
        ...prev,
        prefersReducedMotion: reducedMotionQuery.matches,
        canRender3D: !reducedMotionQuery.matches && !(prev.isLowPower && isSmallViewport),
      }));
    }
    reducedMotionQuery.addEventListener("change", handleChange);
    return () => reducedMotionQuery.removeEventListener("change", handleChange);
  }, []);

  return profile;
}
