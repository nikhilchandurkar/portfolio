"use client";

import React, { useEffect, useRef, useState } from "react";

interface RevealTextProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  style?: React.CSSProperties;
  id?: string;
  staggerMs?: number;
  immediate?: boolean;
}

/**
 * Masked word-by-word vertical kinetic slide-up animation triggered cleanly
 * on scroll intersection (falls back immediately for reduced-motion or SSR).
 */
export function RevealText({
  text,
  as: Tag = "h2",
  className,
  style,
  id,
  staggerMs = 42,
  immediate = false
}: RevealTextProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(immediate);

  useEffect(() => {
    if (immediate) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      const t = window.requestAnimationFrame(() => setShown(true));
      return () => window.cancelAnimationFrame(t);
    }

    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      const t = window.requestAnimationFrame(() => setShown(true));
      return () => window.cancelAnimationFrame(t);
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    io.observe(el);

    const safety = window.setTimeout(() => setShown(true), 1200);
    return () => {
      window.clearTimeout(safety);
      io.disconnect();
    };
  }, [immediate]);

  const words = text.split(" ");

  return (
    <Tag
      ref={ref as never}
      id={id}
      className={className}
      style={style}
    >
      {words.map((word, idx) => (
        <React.Fragment key={`${word}-${idx}`}>
          <span className="reveal-word-mask">
            <span
              className="reveal-word-span"
              style={{
                transform: shown ? "translate3d(0, 0, 0)" : "translate3d(0, 108%, 0)",
                opacity: shown ? 1 : 0,
                transitionDelay: `${Math.min(idx, 10) * staggerMs}ms`
              }}
            >
              {word}
            </span>
          </span>
          {idx < words.length - 1 ? " " : ""}
        </React.Fragment>
      ))}
    </Tag>
  );
}
