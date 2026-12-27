"use client";

import React, { useEffect, useRef } from "react";
import { useAtmosphere } from "./AtmosphereProvider";

interface ScrollRevealProps {
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Hydration-safe scroll reveal using IntersectionObserver + anchor-jump safe check.
 * Renders identical markup on server and initial client hydration (zero SSR mismatch),
 * reveals elements immediately if visible or jumped past, and skips hiding when
 * reduced motion is requested.
 */
export function ScrollReveal({
  children,
  delayMs = 0,
  className,
  style
}: ScrollRevealProps) {
  const { atmosphere } = useAtmosphere();
  const ref = useRef<HTMLDivElement | null>(null);

  const skipAnimation = atmosphere.qualityPreference === "low";

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const revealNow = () => {
      el.classList.remove("reveal-hidden");
      el.classList.add("reveal-visible");
    };

    if (skipAnimation || typeof IntersectionObserver === "undefined") {
      revealNow();
      return;
    }

    if (el.getBoundingClientRect().top <= window.innerHeight * 0.96) {
      revealNow();
      return;
    }

    el.classList.add("reveal-hidden");

    const checkAndReveal = () => {
      if (el.getBoundingClientRect().top <= window.innerHeight * 0.96) {
        revealNow();
        observer.disconnect();
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("hashchange", checkAndReveal);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (
          entry &&
          (entry.isIntersecting ||
            entry.boundingClientRect.top <= window.innerHeight * 0.96)
        ) {
          revealNow();
          observer.disconnect();
          window.removeEventListener("scroll", onScroll);
          window.removeEventListener("hashchange", checkAndReveal);
        }
      },
      { threshold: 0.04, rootMargin: "0px 0px -24px 0px" }
    );

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        checkAndReveal();
      });
    };

    observer.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", checkAndReveal);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", checkAndReveal);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [skipAnimation]);

  return (
    <div
      ref={ref}
      className={className ? `scroll-reveal ${className}` : "scroll-reveal"}
      style={{
        ...style,
        transitionDelay: delayMs ? `${delayMs}ms` : undefined
      }}
    >
      {children}
    </div>
  );
}
