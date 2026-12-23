import { useEffect, useRef } from "react";
import { nodeScreenPos } from "../3d/nodeState";

const CHIP_COLORS = ["#7c7ff2", "#38bdf8", "#a78bfa", "#f472b6", "#34d399", "#fb923c"];

interface Props {
  containerRef: React.RefObject<HTMLDivElement | null>;
  chipRefs: React.RefObject<HTMLDivElement | null>[];
}

/**
 * Canvas 2D overlay that draws animated dashed lines from each rotating 3D node
 * (projected to screen coords by SystemNodes) to its corresponding chip label.
 * Runs in a RAF loop — zero React re-renders.
 */
export function NodeConnector({ containerRef, chipRefs }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let rafId: number;
    let dashOffset = 0;
    let cachedContainerW = 0;
    let cachedContainerH = 0;
    let cachedContainerX = 0;
    let cachedContainerY = 0;

    const updateContainerCache = () => {
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      cachedContainerW = rect.width;
      cachedContainerH = rect.height;
      cachedContainerX = rect.left;
      cachedContainerY = rect.top;
    };

    updateContainerCache();
    window.addEventListener("resize", updateContainerCache);
    window.addEventListener("scroll", updateContainerCache);

    const draw = () => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) {
        rafId = requestAnimationFrame(draw);
        return;
      }

      const dpr = Math.min(window.devicePixelRatio, 2);
      const cssW = cachedContainerW;
      const cssH = cachedContainerH;

      // Resize if needed
      if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
      }

      const ctx = canvas.getContext("2d");
      if (!ctx) { rafId = requestAnimationFrame(draw); return; }

      // Always reset transform before clearing
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssW, cssH);

      // Animate the dash
      dashOffset -= 0.18;

      nodeScreenPos.forEach((pos, i) => {
        const chipEl = chipRefs[i]?.current;
        if (!chipEl || !pos.visible) return;

        // Chip center relative to container
        // We read chipRect every frame because it animates (CSS float),
        // but we use cachedContainer to avoid querying the parent.
        const chipRect = chipEl.getBoundingClientRect();
        const chipX = chipRect.left - cachedContainerX + chipRect.width / 2;
        const chipY = chipRect.top - cachedContainerY + chipRect.height / 2;

        const color = CHIP_COLORS[i];

        // Gradient fades from node (bright) to chip (dim)
        const grad = ctx.createLinearGradient(pos.x, pos.y, chipX, chipY);
        grad.addColorStop(0, `${color}BB`);
        grad.addColorStop(0.5, `${color}55`);
        grad.addColorStop(1, `${color}22`);

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(pos.x, pos.y);
        ctx.lineTo(chipX, chipY);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1;
        ctx.setLineDash([5, 7]);
        ctx.lineDashOffset = dashOffset + i * 4;
        ctx.stroke();
        ctx.restore();

        // Small glow dot at the 3D node connection point
        const glowGrad = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, 6);
        glowGrad.addColorStop(0, `${color}99`);
        glowGrad.addColorStop(1, `${color}00`);
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 6, 0, Math.PI * 2);
        ctx.fillStyle = glowGrad;
        ctx.fill();
      });

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", updateContainerCache);
      window.removeEventListener("scroll", updateContainerCache);
    };
  }, [containerRef, chipRefs]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 8,
      }}
    />
  );
}
