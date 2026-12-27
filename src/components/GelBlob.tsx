"use client";

import React, { useEffect, useRef, useState } from "react";
import { useAtmosphere } from "./AtmosphereProvider";
import {
  startThreeGelDrag,
  moveThreeGelDrag,
  endThreeGelDrag,
  setThreeGelHover,
  triggerThreeGelImpulse
} from "./ThreeScrollStage";

const GEL_QUIPS = [
  "Astrolabe pulsed · 0ms overhead.",
  "Hot-path cache warm · Zero lag.",
  "Distributed workers nominal.",
  "Liquid core synced to scroll.",
  "Orbit calibrated."
];

/**
 * Tactile interactive stage for the Hero 3D liquid-glass sculpture.
 * Uses a synchronous draggingRef for zero-latency drag-and-spin tracking,
 * continuous hover soft-body denting, and high-amplitude click squash-and-bounce.
 */
export function GelBlob() {
  const { atmosphere } = useAtmosphere();
  const [dragging, setDragging] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pulseId, setPulseId] = useState(0);
  const [quipText, setQuipText] = useState<string | null>(null);
  const draggingRef = useRef(false);
  const lastPosRef = useRef<{ x: number; y: number; downX: number; downY: number } | null>(null);
  const quipTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (quipTimerRef.current !== null) {
        window.clearTimeout(quipTimerRef.current);
      }
    };
  }, []);

  const flashQuip = (nextIdx?: number) => {
    if (quipTimerRef.current !== null) {
      window.clearTimeout(quipTimerRef.current);
    }
    const text = GEL_QUIPS[(nextIdx ?? pulseId) % GEL_QUIPS.length];
    setQuipText(text);
    quipTimerRef.current = window.setTimeout(() => {
      setQuipText(null);
    }, 2200);
  };

  const disabled = atmosphere.qualityPreference === "low";

  const computeNormCoords = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = rect.width > 0 ? ((e.clientX - rect.left) / rect.width) * 2 - 1 : 0;
    const ny = rect.height > 0 ? -(((e.clientY - rect.top) / rect.height) * 2 - 1) : 0;
    return { nx, ny };
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled) return;
    setHovered(true);
    const { nx, ny } = computeNormCoords(e);
    setThreeGelHover(nx, ny, true);
  };

  const handlePointerLeave = () => {
    if (disabled) return;
    setHovered(false);
    if (!draggingRef.current) {
      setThreeGelHover(0, 0, false);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    draggingRef.current = true;
    setDragging(true);
    lastPosRef.current = { x: e.clientX, y: e.clientY, downX: e.clientX, downY: e.clientY };
    startThreeGelDrag();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled) return;
    if (draggingRef.current && lastPosRef.current) {
      const dx = e.clientX - lastPosRef.current.x;
      const dy = e.clientY - lastPosRef.current.y;
      lastPosRef.current.x = e.clientX;
      lastPosRef.current.y = e.clientY;
      moveThreeGelDrag(dx, dy);
      return;
    }
    const { nx, ny } = computeNormCoords(e);
    setThreeGelHover(nx, ny, true);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!lastPosRef.current) return;
    try {
      e.currentTarget.releasePointerCapture?.(e.pointerId);
    } catch {
      // Ignore release outside capture
    }
    const dist = Math.hypot(
      e.clientX - lastPosRef.current.downX,
      e.clientY - lastPosRef.current.downY
    );
    draggingRef.current = false;
    setDragging(false);
    lastPosRef.current = null;
    endThreeGelDrag();
    if (dist < 8) {
      setPulseId((id) => {
        flashQuip(id);
        return id + 1;
      });
      triggerThreeGelImpulse(3.2, -1.6, "excited");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "0.55rem",
        width: "100%",
        maxWidth: "100%"
      }}
    >
      <div
        id="hero-gel-stage"
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onDoubleClick={() => {
          if (disabled) return;
          setPulseId((id) => id + 1);
          triggerThreeGelImpulse(8.5, -3.5, "excited");
        }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setPulseId((id) => id + 1);
            triggerThreeGelImpulse(3.4, -1.5, "excited");
          }
        }}
        aria-label="Interactive 3D liquid-glass sculpture — hover to squish, click to bounce, drag to move and spin"
        style={{
          position: "relative",
          width: "min(100%, 420px)",
          height: "clamp(185px, 31vw, 355px)",
          display: "grid",
          placeItems: "center",
          cursor: disabled ? "default" : dragging ? "grabbing" : "grab",
          touchAction: "none",
          userSelect: "none"
        }}
      >
        {/* Dynamic soft caustic pedestal glow that widens when hovered or squished */}
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            bottom: "10px",
            width: hovered || dragging ? "245px" : "195px",
            height: "34px",
            borderRadius: "9999px",
            background: "radial-gradient(closest-side, var(--accent-soft), transparent)",
            filter: "blur(8px)",
            pointerEvents: "none",
            transition: "width 380ms var(--boing), opacity 220ms ease",
            opacity: hovered ? 0.95 : 0.68
          }}
        />

        {pulseId > 0 && (
          <span
            key={pulseId}
            aria-hidden="true"
            style={{
              position: "absolute",
              width: "240px",
              height: "240px",
              borderRadius: "9999px",
              border: "2.5px solid var(--accent)",
              pointerEvents: "none",
              animation: "tap-ripple 640ms cubic-bezier(0.22, 1, 0.36, 1) forwards"
            }}
          />
        )}

        {disabled && (
          <svg viewBox="0 0 320 320" width="280" height="280" aria-hidden="true">
            <defs>
              <radialGradient id="staticGel3DFallback" cx="32%" cy="26%" r="74%">
                <stop offset="0%" stopColor="var(--blob-gradient-a)" stopOpacity="0.92" />
                <stop offset="56%" stopColor="var(--blob-gradient-b)" stopOpacity="0.78" />
                <stop offset="100%" stopColor="var(--blob-gradient-c)" stopOpacity="0.9" />
              </radialGradient>
            </defs>
            <circle
              cx="160"
              cy="160"
              r="116"
              fill="url(#staticGel3DFallback)"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="2"
            />
            <ellipse
              cx="160"
              cy="160"
              rx="142"
              ry="48"
              transform="rotate(-24 160 160)"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.5"
              strokeOpacity="0.8"
            />
            <ellipse
              cx="160"
              cy="160"
              rx="142"
              ry="48"
              transform="rotate(28 160 160)"
              fill="none"
              stroke="var(--ink)"
              strokeWidth="1.5"
              strokeOpacity="0.45"
            />
          </svg>
        )}
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        <button
          type="button"
          className="gel-chip"
          onMouseEnter={() => triggerThreeGelImpulse(0, -0.4, "curious")}
          onClick={() => {
            setPulseId((id) => {
              flashQuip(id);
              return id + 1;
            });
            triggerThreeGelImpulse(0.9, -1.3, "excited");
          }}
          aria-label="Squish the interactive gel blob"
          style={{
            cursor: "pointer",
            fontSize: "0.74rem",
            padding: "0.28rem 0.85rem",
            color: quipText || dragging ? "var(--accent)" : undefined,
            borderColor: quipText || dragging ? "var(--accent)" : undefined
          }}
        >
          {dragging
            ? "Orbiting in zero gravity..."
            : quipText ?? "Drag to orbit · Hover · Click to squish"}
        </button>
      </div>
    </div>
  );
}
