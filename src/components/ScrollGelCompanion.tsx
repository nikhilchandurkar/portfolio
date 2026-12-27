"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useAtmosphere } from "./AtmosphereProvider";
import { triggerThreeGelImpulse } from "./ThreeScrollStage";

const SECTIONS = [
  { id: "top", label: "Intro" },
  { id: "projects", label: "Work" },
  { id: "skills", label: "Stack" },
  { id: "writing", label: "Writing" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "services", label: "Capabilities" },
  { id: "contact", label: "Contact" }
];

/**
 * Zero-rerender scroll progress thread + elastic corner companion.
 * Progress and scroll-velocity jelly stretch are written directly to GPU
 * transforms via refs; React state only updates when the active section flips.
 */
export function ScrollGelCompanion() {
  const { atmosphere } = useAtmosphere();
  const [showCompanion, setShowCompanion] = useState(false);
  const [activeSection, setActiveSection] = useState("Intro");

  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const pillBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastScrollY = useRef(0);
  const velocityTimer = useRef<number>(0);
  const currentSectionRef = useRef("Intro");
  const visibleRef = useRef(false);

  const reducedMotion = atmosphere.qualityPreference === "low";

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${pct.toFixed(4)})`;
      }

      const nextVisible = y > 380;
      if (nextVisible !== visibleRef.current) {
        visibleRef.current = nextVisible;
        setShowCompanion(nextVisible);
      }

      if (!reducedMotion && pillBtnRef.current) {
        const delta = Math.abs(y - lastScrollY.current);
        lastScrollY.current = y;
        const stretchY = Math.min(1.22, 1 + delta * 0.0045);
        const scaleX = 1 / Math.sqrt(stretchY);
        pillBtnRef.current.style.transform = `scale(${scaleX.toFixed(3)}, ${stretchY.toFixed(3)})`;
        window.clearTimeout(velocityTimer.current);
        velocityTimer.current = window.setTimeout(() => {
          if (pillBtnRef.current) {
            pillBtnRef.current.style.transform = "scale(1, 1)";
          }
        }, 120);
      }

      let current = "Intro";
      for (const sec of SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.42) {
          current = sec.label;
        }
      }
      if (current !== currentSectionRef.current) {
        currentSectionRef.current = current;
        setActiveSection(current);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
      window.clearTimeout(velocityTimer.current);
    };
  }, [reducedMotion]);

  const handleTap = () => {
    if (!reducedMotion && pillBtnRef.current) {
      pillBtnRef.current.style.transform = "scale(1.18, 0.84)";
    }
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth"
    });
  };

  return (
    <>
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: "3px",
          zIndex: 55,
          pointerEvents: "none",
          background: "transparent"
        }}
      >
        <div
          ref={progressBarRef}
          style={{
            height: "100%",
            width: "100%",
            background: "linear-gradient(90deg, var(--accent), #f472b6, var(--accent))",
            boxShadow: "0 0 12px var(--accent-soft)",
            transformOrigin: "0 50%",
            transform: "scaleX(0)",
            willChange: "transform"
          }}
        />
      </div>

      {showCompanion && (
        <div
          style={{
            position: "fixed",
            right: "clamp(0.85rem, 2.5vw, 1.5rem)",
            bottom: "clamp(0.85rem, 2.5vw, 1.5rem)",
            zIndex: 45
          }}
        >
          <button
            ref={pillBtnRef}
            type="button"
            onClick={handleTap}
            onMouseEnter={() => {
              if (!reducedMotion) triggerThreeGelImpulse(1.8, -0.9, "curious");
            }}
            className="gel-chip"
            aria-label={`Currently viewing ${activeSection}. Return to top.`}
            style={{
              padding: "0.42rem 0.9rem 0.42rem 0.48rem",
              cursor: "pointer",
              fontSize: "0.82rem",
              fontWeight: 700,
              willChange: "transform",
              transition: reducedMotion
                ? "none"
                : "transform 340ms var(--boing)"
            }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 64 64"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="scrollCompanionGrad" cx="35%" cy="28%" r="72%">
                  <stop offset="0%" stopColor="var(--blob-gradient-a)" />
                  <stop offset="55%" stopColor="var(--blob-gradient-b)" />
                  <stop offset="100%" stopColor="var(--blob-gradient-c)" />
                </radialGradient>
              </defs>
              <circle cx="32" cy="32" r="20" fill="url(#scrollCompanionGrad)" />
              <ellipse
                cx="32"
                cy="32"
                rx="27"
                ry="10"
                transform="rotate(-24 32 32)"
                stroke="var(--accent)"
                strokeWidth="2.8"
              />
              <circle cx="32" cy="32" r="4.5" fill="#FFFFFF" fillOpacity="0.88" />
            </svg>
            <span>{activeSection}</span>
            <ArrowUp size={14} aria-hidden="true" style={{ color: "var(--accent)" }} />
          </button>
        </div>
      )}
    </>
  );
}
