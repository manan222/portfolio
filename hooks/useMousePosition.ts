"use client";

import { useEffect, useRef } from "react";

/**
 * Tracks pointer via rAF + refs — no React re-renders on every mousemove.
 */
export default function useMousePosition(
  onMove: (x: number, y: number) => void,
  enabled = true
) {
  const frame = useRef<number | null>(null);
  const latest = useRef({ x: 0, y: 0 });
  const callback = useRef(onMove);

  useEffect(() => {
    callback.current = onMove;
  }, [onMove]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (event: MouseEvent) => {
      latest.current = { x: event.clientX, y: event.clientY };

      if (frame.current != null) return;

      frame.current = window.requestAnimationFrame(() => {
        frame.current = null;
        callback.current(latest.current.x, latest.current.y);
      });
    };

    window.addEventListener("mousemove", handleMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMove);
      if (frame.current != null) {
        window.cancelAnimationFrame(frame.current);
      }
    };
  }, [enabled]);
}
