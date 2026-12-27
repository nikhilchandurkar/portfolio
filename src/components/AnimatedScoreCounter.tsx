"use client";

import React, { useEffect, useRef, useState } from "react";

interface ParsedMetric {
  prefix: string;
  target: number;
  suffix: string;
}

function parseMetric(raw: string): ParsedMetric | null {
  const m = raw.trim().match(/^([^\d]*)(\d+)([^\d]*)$/);
  if (!m) return null;
  return {
    prefix: m[1] || "",
    target: Number.parseInt(m[2], 10),
    suffix: m[3] || ""
  };
}

/**
 * Sequential score counter supporting staggered reveal delays (`delayMs`) so numbers
 * count up one-by-one rather than firing all at once, while keeping SSR legible.
 */
export function AnimatedScoreCounter({
  value,
  durationMs = 440,
  delayMs = 0,
  className = "highlight-value"
}: {
  value: string;
  durationMs?: number;
  delayMs?: number;
  className?: string;
}) {
  const parsed = parseMetric(value);
  const [rendered, setRendered] = useState(value);
  const [highlighted, setHighlighted] = useState(false);
  const elRef = useRef<HTMLDivElement | null>(null);
  const hasEnteredRef = useRef(false);
  const prevNumRef = useRef(parsed?.target ?? 0);

  useEffect(() => {
    if (!parsed) return;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (typeof IntersectionObserver === "undefined" || reduced) {
      prevNumRef.current = parsed.target;
      return;
    }

    const node = elRef.current;
    if (!node) return;

    let rafId = 0;
    let delayTimer = 0;
    let popTimer = 0;

    const startRoll = (fromVal: number, waitMs: number) => {
      delayTimer = window.setTimeout(() => {
        setHighlighted(true);
        popTimer = window.setTimeout(() => setHighlighted(false), 320);
        const toVal = parsed.target;
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / durationMs);
          const eased = 1 - Math.pow(1 - p, 3);
          const cur = Math.round(fromVal + (toVal - fromVal) * eased);
          setRendered(`${parsed.prefix}${cur}${parsed.suffix}`);
          if (p < 1) {
            rafId = window.requestAnimationFrame(tick);
          } else {
            prevNumRef.current = toVal;
          }
        };
        rafId = window.requestAnimationFrame(tick);
      }, waitMs);
    };

    if (hasEnteredRef.current) {
      startRoll(prevNumRef.current, 0);
      return () => {
        window.clearTimeout(delayTimer);
        window.clearTimeout(popTimer);
        window.cancelAnimationFrame(rafId);
      };
    }

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          hasEnteredRef.current = true;
          obs.disconnect();
          startRoll(Math.floor(parsed.target * 0.2), delayMs);
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(node);

    return () => {
      obs.disconnect();
      window.clearTimeout(delayTimer);
      window.clearTimeout(popTimer);
      window.cancelAnimationFrame(rafId);
    };
  }, [value, durationMs, delayMs, parsed?.prefix, parsed?.target, parsed?.suffix]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      ref={elRef}
      className={className}
      style={{
        fontVariantNumeric: "tabular-nums",
        transform: highlighted ? "scale(1.06)" : "scale(1)",
        transformOrigin: "left center",
        transition: "transform 280ms var(--boing)"
      }}
    >
      {rendered}
    </div>
  );
}
