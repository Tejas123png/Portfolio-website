import { Suspense, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { DeveloperCore } from "./DeveloperCore";
import { SystemNodes } from "./SystemNodes";
import { CameraController } from "./CameraController";
import { usePerformanceProfile } from "../../hooks/usePerformanceProfile";
import { useScrollProgress } from "../../hooks/useScrollProgress";

/**
 * Isolated 3D layer for the hero. Lazily mounted by Hero.tsx and gracefully
 * degrades to a static SVG fallback (see HeroFallback) on low-power devices
 * or when the user prefers reduced motion.
 */
export function NetworkScene() {
  const { canRender3D } = usePerformanceProfile();
  const scrollProgress = useScrollProgress();
  const dpr = useRef<[number, number]>([1, 1.5]);

  if (!canRender3D) return null;

  return (
    <Canvas
      dpr={dpr.current}
      camera={{ position: [0, 0.3, 6.5], fov: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[4, 4, 4]} intensity={30} color="#7c7ff2" />
      <pointLight position={[-4, -2, -3]} intensity={20} color="#38bdf8" />
      <Suspense fallback={null}>
        <DeveloperCore scrollProgress={scrollProgress} />
        <SystemNodes />
        <CameraController scrollProgress={scrollProgress} />
      </Suspense>
    </Canvas>
  );
}
