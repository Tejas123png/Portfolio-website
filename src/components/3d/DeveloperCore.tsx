import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Mesh } from "three";
import { useMousePosition } from "../../hooks/useMousePosition";

interface DeveloperCoreProps {
  scrollProgress: React.MutableRefObject<number>;
}

/**
 * The central "system core" — an icosahedron wireframe standing in for the
 * developer's software system. Slow idle rotation, subtle cursor parallax,
 * and a slight scroll-linked drift. No React state updates inside the loop.
 */
export function DeveloperCore({ scrollProgress }: DeveloperCoreProps) {
  const coreRef = useRef<Mesh>(null);
  const innerRef = useRef<Mesh>(null);
  const mouse = useMousePosition();

  const elapsed = useRef(0);
  const baseRot = useRef({ x: 0, y: 0 });
  const mouseOffset = useRef({ x: 0, y: 0 });
  
  useFrame((_, delta) => {
    if (!coreRef.current || !innerRef.current) return;
    
    elapsed.current += delta;

    // Continuous idle rotation
    baseRot.current.y += delta * 0.25;
    baseRot.current.x += delta * 0.08;
    innerRef.current.rotation.y -= delta * 0.35;

    // Mouse parallax offset (lerped for smoothness)
    const targetX = mouse.current.y * 0.25;
    const targetY = mouse.current.x * 0.35;
    mouseOffset.current.x += (targetX - mouseOffset.current.x) * 0.05;
    mouseOffset.current.y += (targetY - mouseOffset.current.y) * 0.05;

    // Apply combined rotation
    coreRef.current.rotation.x = baseRot.current.x + mouseOffset.current.x;
    coreRef.current.rotation.y = baseRot.current.y + mouseOffset.current.y;

    const scrollDrift = scrollProgress.current;
    coreRef.current.position.y = -scrollDrift * 1.4;
    coreRef.current.rotation.z = scrollDrift * 0.3;

    const pulse = 1 + Math.sin(elapsed.current * 0.6) * 0.02;
    coreRef.current.scale.setScalar(pulse * (1 - scrollDrift * 0.15));
  });

  return (
    <group>
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.3, 1]} />
        <meshStandardMaterial
          color="#7c7ff2"
          wireframe
          emissive="#5b5ec7"
          emissiveIntensity={0.4}
        />
      </mesh>
      <mesh ref={innerRef}>
        <icosahedronGeometry args={[0.7, 0]} />
        <meshStandardMaterial
          color="#38bdf8"
          wireframe
          transparent
          opacity={0.5}
        />
      </mesh>
    </group>
  );
}
