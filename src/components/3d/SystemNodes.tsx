import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import { Vector3 } from "three";
import type { Group } from "three";
import { nodeScreenPos } from "./nodeState";

const NODE_COLORS = ["#7c7ff2", "#38bdf8", "#a78bfa", "#f472b6", "#34d399", "#fb923c"];
const NODE_COUNT = 6;

interface DotConfig {
  color: string;
  angle: number;
  radius: number;
  height: number;
}

function buildDots(): DotConfig[] {
  return NODE_COLORS.map((color, i) => ({
    color,
    angle: (i / NODE_COUNT) * Math.PI * 2,
    radius: 1.9,
    height: (i % 2 === 0 ? 1 : -1) * 0.35,
  }));
}

export function SystemNodes() {
  const dots = useMemo(buildDots, []);
  const groupRef = useRef<Group>(null);
  // Reuse a single Vector3 each frame to avoid allocations
  const tmp = useRef(new Vector3());

  useFrame(({ camera, size }, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.12;
    groupRef.current.updateWorldMatrix(true, false);

    dots.forEach((dot, i) => {
      // Set to local-space position
      tmp.current.set(
        Math.cos(dot.angle) * dot.radius,
        dot.height,
        Math.sin(dot.angle) * dot.radius
      );
      // Transform to world space
      tmp.current.applyMatrix4(groupRef.current!.matrixWorld);
      // Project to NDC [-1,1]
      tmp.current.project(camera);

      nodeScreenPos[i] = {
        // Convert NDC to CSS-pixel coords within the canvas
        x: (tmp.current.x * 0.5 + 0.5) * size.width,
        y: (-tmp.current.y * 0.5 + 0.5) * size.height,
        // Node is in front of the camera if NDC z < 1
        visible: tmp.current.z < 1.0,
      };
    });
  });

  return (
    <group ref={groupRef}>
      {dots.map((dot, i) => {
        const x = Math.cos(dot.angle) * dot.radius;
        const z = Math.sin(dot.angle) * dot.radius;
        const y = dot.height;
        return (
          <group key={i}>
            <Line
              points={[[0, 0, 0], [x, y, z]]}
              color={dot.color}
              lineWidth={0.7}
              transparent
              opacity={0.18}
            />
            <mesh position={[x, y, z]}>
              <sphereGeometry args={[0.05, 16, 16]} />
              <meshStandardMaterial
                color={dot.color}
                emissive={dot.color}
                emissiveIntensity={1.8}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
