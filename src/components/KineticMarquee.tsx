"use client";

import React from "react";

const STACK_WORDS = [
  "Python 3",
  "Django · DRF",
  "PostgreSQL · MySQL",
  "Redis · Celery",
  "Django Channels",
  "PaddleOCR",
  "PyTorch CNN",
  "FastAPI · Flask",
  "Docker · Linux",
  "GitHub Actions"
];

/**
 * Clean ticker ribbon bridging Hero into Selected Work with verified backend stack items.
 */
export function KineticMarquee() {
  const repeated = [...STACK_WORDS, ...STACK_WORDS];
  return (
    <div className="marquee-shell" aria-hidden="true">
      <div className="marquee-track">
        {repeated.map((word, idx) => (
          <span key={idx} className="marquee-item">
            <span className="marquee-dot" />
            <span className="font-mono">{word}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
