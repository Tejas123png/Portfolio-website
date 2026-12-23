/** Shared mutable singleton — written by SystemNodes every frame, read by NodeConnector. */
export interface ScreenPos {
  x: number;
  y: number;
  /** False when the node is behind the camera */
  visible: boolean;
}

export const nodeScreenPos: ScreenPos[] = Array.from({ length: 6 }, () => ({
  x: 0,
  y: 0,
  visible: false,
}));
