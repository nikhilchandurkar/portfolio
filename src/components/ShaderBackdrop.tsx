"use client";

import React from "react";

/**
 * Clean architectural blueprint dot-matrix backdrop (replaces sci-fi starfield WebGL shader).
 * Keeps zero GPU overhead, crisp readability, and authentic developer-studio aesthetic.
 */
export function ShaderBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="architectural-grid-bg"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none"
      }}
    />
  );
}
