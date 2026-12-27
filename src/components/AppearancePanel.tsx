"use client";

import React, { useEffect, useRef, useState } from "react";
import { X, Check, RotateCcw } from "lucide-react";
import {
  ALL_THEMES,
  TIME_BANDS,
  WEATHER_LABELS,
  type QualityPreference,
  type TimeBand,
  type WeatherCondition
} from "@/lib/atmosphere";
import { useAtmosphere } from "./AtmosphereProvider";

type ThemeFilter = "all" | "light" | "dark";

const EFFECTS_LIST: WeatherCondition[] = [
  "unknown",
  "clear",
  "cloudy",
  "rain",
  "snow",
  "storm",
  "sakura",
  "aurora"
];

export function AppearancePanel({
  open,
  onClose,
  triggerRef
}: {
  open: boolean;
  onClose: () => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}) {
  const {
    atmosphere,
    setThemePreference,
    setWeatherOverride,
    setQualityPreference,
    resetAutoAtmosphere
  } = useAtmosphere();

  const [filter, setFilter] = useState<ThemeFilter>("all");
  const savedThemeRef = useRef(atmosphere.themePreference);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (open) {
      savedThemeRef.current = atmosphere.themePreference;
      window.requestAnimationFrame(() => closeBtnRef.current?.focus());
    }
  }, [open, atmosphere.themePreference]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setThemePreference(savedThemeRef.current, false);
        onClose();
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, setThemePreference, triggerRef]);

  if (!open) return null;

  const visibleThemes = ALL_THEMES.filter((id) => {
    const cfg = TIME_BANDS[id];
    if (filter === "light") return !cfg.isDark;
    if (filter === "dark") return cfg.isDark;
    return true;
  });

  const commitTheme = (id: TimeBand) => {
    savedThemeRef.current = id;
    setThemePreference(id, true);
  };

  const handleClose = () => {
    onClose();
    triggerRef.current?.focus();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Appearance settings"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          setThemePreference(savedThemeRef.current, false);
          handleClose();
        }
      }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 90,
        background: "rgba(0, 0, 0, 0.45)",
        display: "flex",
        justifyContent: "flex-end",
        alignItems: "stretch"
      }}
      className="appearance-backdrop"
    >
      <div
        className="gel-surface appearance-panel-sheet"
        style={{
          width: "min(440px, 100vw)",
          height: "100%",
          borderRadius: 0,
          borderLeft: "1px solid var(--border-strong)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden"
        }}
      >
        {/* Fixed Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "1rem 1.25rem",
            borderBottom: "1px solid var(--border)"
          }}
        >
          <div>
            <h2 style={{ fontSize: "1.1rem", fontWeight: 600 }}>Appearance</h2>
            <div style={{ fontSize: "0.78rem", color: "var(--text-secondary)" }}>
              {TIME_BANDS[atmosphere.timeBand].label} · {TIME_BANDS[atmosphere.timeBand].materialLabel}
            </div>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={handleClose}
            aria-label="Close Appearance panel"
            className="icon-btn"
          >
            <X size={16} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div style={{ flex: 1, overflowY: "auto", padding: "1.1rem 1.25rem", display: "flex", flexDirection: "column", gap: "1.35rem" }}>
          {/* Auto / Light / Dark Filters */}
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
            <div className="filter-bar" role="group" aria-label="Filter themes by polarity">
              <button
                type="button"
                className="filter-btn"
                aria-pressed={atmosphere.themePreference === "auto"}
                onClick={() => {
                  resetAutoAtmosphere();
                  savedThemeRef.current = "auto";
                }}
              >
                <RotateCcw size={12} aria-hidden="true" style={{ marginRight: "0.3rem" }} />
                Auto
              </button>
              <button
                type="button"
                className="filter-btn"
                aria-pressed={filter === "all" && atmosphere.themePreference !== "auto"}
                onClick={() => setFilter("all")}
              >
                All ({ALL_THEMES.length})
              </button>
              <button
                type="button"
                className="filter-btn"
                aria-pressed={filter === "light"}
                onClick={() => setFilter("light")}
              >
                Light
              </button>
              <button
                type="button"
                className="filter-btn"
                aria-pressed={filter === "dark"}
                onClick={() => setFilter("dark")}
              >
                Dark
              </button>
            </div>
          </div>

          {/* Two-Column Mini SVG Scene Gallery */}
          <div
            role="radiogroup"
            aria-label="Select visual theme"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: "0.75rem"
            }}
          >
            {visibleThemes.map((id) => {
              const cfg = TIME_BANDS[id];
              const active = atmosphere.timeBand === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onMouseEnter={() => setThemePreference(id, false)}
                  onMouseLeave={() => setThemePreference(savedThemeRef.current, false)}
                  onClick={() => commitTheme(id)}
                  style={{
                    textAlign: "left",
                    padding: "0.6rem",
                    borderRadius: "12px",
                    border: active ? `2px solid ${cfg.swatch}` : "1px solid var(--border-strong)",
                    background: cfg.surfaceHex,
                    color: cfg.textHex,
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.5rem"
                  }}
                >
                  {/* Mini SVG Scene: branch + sculpture + primary button */}
                  <svg viewBox="0 0 140 62" width="100%" style={{ borderRadius: "8px", background: cfg.bgHex, display: "block" }} aria-hidden="true">
                    {/* Branch */}
                    <path d="M 18 8 L 18 54 M 18 32 Q 26 32 34 32" stroke={cfg.swatch} strokeWidth="2" fill="none" />
                    <circle cx="18" cy="32" r="4" fill={cfg.swatch} />
                    {/* Primary button */}
                    <rect x="40" y="24" width="44" height="14" rx="4" fill={cfg.swatch} />
                    <rect x="46" y="29" width="26" height="4" rx="2" fill={cfg.isDark ? cfg.bgHex : "#FFFFFF"} />
                    {/* Sculpture */}
                    <circle cx="114" cy="31" r="16" fill="none" stroke={cfg.swatch} strokeWidth="3.5" />
                    <circle cx="114" cy="47" r="2.2" fill={cfg.swatch} />
                  </svg>

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.35rem" }}>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: "0.8rem", fontWeight: 700, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {cfg.label}
                      </div>
                      <div style={{ fontSize: "0.66rem", opacity: 0.72, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {cfg.materialLabel}
                      </div>
                    </div>
                    {active && (
                      <span
                        aria-hidden="true"
                        style={{
                          width: "18px",
                          height: "18px",
                          borderRadius: "9999px",
                          background: cfg.swatch,
                          color: cfg.isDark ? cfg.bgHex : "#FFFFFF",
                          display: "grid",
                          placeItems: "center",
                          flexShrink: 0
                        }}
                      >
                        <Check size={11} />
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Effects (Clipped to Hero Artwork Box) */}
          <div style={{ borderTop: "1px solid var(--border)", paddingTop: "1rem", display: "flex", flexDirection: "column", gap: "0.55rem" }}>
            <div style={{ fontSize: "0.8rem", fontWeight: 700 }}>
              Effects (Hero artwork only)
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
              {EFFECTS_LIST.map((cond) => {
                const isSelected =
                  cond === "unknown"
                    ? !atmosphere.weatherEnabled || atmosphere.weather === "unknown"
                    : atmosphere.weatherEnabled && atmosphere.weather === cond;
                return (
                  <button
                    key={cond}
                    type="button"
                    className="filter-btn"
                    aria-pressed={isSelected}
                    onClick={() => setWeatherOverride(cond === "unknown" ? null : cond, true)}
                    style={{ fontSize: "0.75rem", padding: "0.32rem 0.68rem" }}
                  >
                    {WEATHER_LABELS[cond]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Motion / Performance */}
          <div style={{ borderTop: "1px solid var(--border)", paddingTop: "1rem", display: "flex", flexDirection: "column", gap: "0.55rem" }}>
            <div style={{ fontSize: "0.8rem", fontWeight: 700 }}>
              Motion &amp; Rendering
            </div>
            <div style={{ display: "flex", gap: "0.4rem" }}>
              {(
                [
                  { id: "auto", label: "Auto" },
                  { id: "high", label: "Full 3D" },
                  { id: "low", label: "Reduced / SVG" }
                ] as { id: QualityPreference; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className="filter-btn"
                  aria-pressed={atmosphere.qualityPreference === opt.id}
                  onClick={() => setQualityPreference(opt.id)}
                  style={{ fontSize: "0.75rem", padding: "0.32rem 0.7rem" }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
