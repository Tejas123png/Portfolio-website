import { useFrame, useThree } from "@react-three/fiber";
import { useMousePosition } from "../../hooks/useMousePosition";
import type { MutableRefObject } from "react";

interface CameraControllerProps {
  scrollProgress: MutableRefObject<number>;
}

export function CameraController({ scrollProgress }: CameraControllerProps) {
  const { camera } = useThree();
  const mouse = useMousePosition();

  useFrame(() => {
    const targetX = mouse.current.x * 0.4;
    const targetY = 0.2 - mouse.current.y * 0.2 - scrollProgress.current * 0.6;

    camera.position.x += (targetX - camera.position.x) * 0.03;
    camera.position.y += (targetY - camera.position.y) * 0.03;
    camera.position.z = 5.5 + scrollProgress.current * 1.2;
    camera.lookAt(0, -scrollProgress.current * 1.4, 0);
  });

  return null;
}
