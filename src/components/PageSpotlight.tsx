"use client";

import React, { useEffect, useRef } from "react";

/**
 * Subtle cursor-following radial spotlight over the page canvas.
 * Clean, calm, zero floating particles or harsh grid lines.
 */
export function PageSpotlight() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onPointerMove = (e: PointerEvent) => {
      el.style.setProperty("--sp-x", `${e.clientX}px`);
      el.style.setProperty("--sp-y", `${e.clientY}px`);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  return <div ref={ref} className="page-spotlight" aria-hidden="true" />;
}
