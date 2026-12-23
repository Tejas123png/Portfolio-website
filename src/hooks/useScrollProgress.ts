import { useEffect, useRef } from "react";

/**
 * Tracks scroll progress through the first viewport height as a ref (0..1),
 * so consumers (R3F useFrame, GSAP) can read it every frame without
 * triggering React re-renders.
 */
export function useScrollProgress() {
  const progress = useRef(0);

  useEffect(() => {
    function handleScroll() {
      const max = window.innerHeight;
      progress.current = Math.min(1, Math.max(0, window.scrollY / max));
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return progress;
}
