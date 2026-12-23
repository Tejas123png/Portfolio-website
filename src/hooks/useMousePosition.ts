import { useEffect, useRef } from "react";

/**
 * Tracks normalized mouse position (-1..1) in a ref, avoiding React re-renders
 * on every mouse move. Read `.current` inside an animation frame / useFrame.
 */
export function useMousePosition() {
  const position = useRef({ x: 0, y: 0 });

  useEffect(() => {
    function handleMove(e: MouseEvent) {
      position.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      position.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    }
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return position;
}
