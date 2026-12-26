import { useRef } from "react";
import type { DragEndEvent, DragMoveEvent } from "@dnd-kit/core";

/**
 * How far (px) a lifted card may drift and still count as held in place. A
 * little more than the drift allowed before it lifts (TOUCH_DRAG_CONSTRAINT),
 * and well under a row's height, so a reorder always goes past it.
 */
export const HOLD_TOLERANCE_PX = 12;

const isFar = (delta: { x: number; y: number } | undefined) => delta !== undefined && Math.hypot(delta.x, delta.y) > HOLD_TOLERANCE_PX;

/**
 * Tells a finger's hold from its drag. Both start with a long press, which
 * lifts the card: let go where it is, it was a hold (it selects the card);
 * moved, it is a drag, even if the finger comes back to where it began.
 */
export function useTouchHold() {
  const moved = useRef(false);
  return {
    onDragStart: () => {
      moved.current = false;
    },
    onDragMove: (event: Pick<DragMoveEvent, "delta">) => {
      if (isFar(event.delta)) moved.current = true;
    },
    /** Whether the drag that just ended was a hold. */
    wasHold: (event: Pick<DragEndEvent, "activatorEvent" | "delta">) =>
      event.activatorEvent?.type === "touchstart" && !moved.current && !isFar(event.delta),
  };
}
