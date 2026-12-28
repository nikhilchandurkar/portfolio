"use client";

import React, { useEffect, useRef, useState } from "react";
import { X, Check, Monitor } from "lucide-react";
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

/**
 * Miniature SVG representation of each theme's hero, project tree, and button treatment.
 * Zero 3D scenes mounted inside thumbnails.
 */
function ThemeThumbnailSvg({ id }: { id: TimeBand }) {
  const cfg = TIME_BANDS[id];
  const r = Math.min(6, cfg.radiusPx);
  return (
    <svg
      viewBox="0 0 180 86"
      width="100%"
      style={{ display: "block", background: cfg.bgHex, borderRadius: `${r}px` }}
      aria-hidden="true"
    >
      {/* Left navigation / tree pattern per theme */}
      {id === "abyssal" && (
        <>
          <polygon points="30,0 74,0 54,86 10,86" fill={cfg.swatch} fillOpacity="0.12" />
          <polygon points="90,0 132,0 116,86 78,86" fill={cfg.swatch} fillOpacity="0.09" />
          <rect x="14" y="20" width="54" height="9" rx="3" fill={cfg.textHex} />
          <rect x="14" y="36" width="40" height="12" rx="4" fill={cfg.swatch} />
          <circle cx="132" cy="43" r="22" fill="none" stroke={cfg.swatch} strokeOpacity="0.45" strokeWidth="1.5" />
          <circle cx="132" cy="43" r="11" fill="none" stroke={cfg.swatch} strokeWidth="1.5" />
          <circle cx="132" cy="43" r="4" fill={cfg.swatch} />
        </>
      )}

      {id === "swiss-grid" && (
        <>
          <line x1="22" y1="10" x2="22" y2="76" stroke={cfg.swatch} strokeWidth="2" />
          <line x1="22" y1="30" x2="36" y2="30" stroke={cfg.swatch} strokeWidth="1.5" />
          <rect x="44" y="16" width="52" height="10" fill={cfg.textHex} />
          <rect x="44" y="34" width="38" height="12" fill={cfg.swatch} />
          <rect x="108" y="16" width="58" height="54" fill={cfg.surfaceHex} stroke={cfg.textHex} strokeWidth="1" />
          <path d="M 118 43 L 136 43 L 136 28 L 154 28" fill="none" stroke={cfg.swatch} strokeWidth="1.5" />
        </>
      )}

      {id === "night-transit" && (
        <>
          <path d="M 24 12 L 24 74" stroke={cfg.secondaryHex} strokeOpacity="0.35" strokeWidth="2.5" />
          <path d="M 24 12 L 24 44 L 42 44" stroke={cfg.swatch} strokeWidth="2.5" fill="none" />
          <circle cx="24" cy="20" r="4" fill={cfg.swatch} />
          <circle cx="24" cy="44" r="4" fill={cfg.swatch} />
          <circle cx="24" cy="66" r="3.5" fill={cfg.bgHex} stroke={cfg.swatch} strokeWidth="1.5" />
          <rect x="48" y="16" width="60" height="8" rx="3" fill={cfg.textHex} />
          <rect x="48" y="38" width="44" height="12" rx="4" fill={cfg.swatch} />
          <rect x="106" y="18" width="58" height="50" rx="6" fill={cfg.surfaceHex} />
        </>
      )}

      {id === "newsprint" && (
        <>
          <line x1="14" y1="18" x2="166" y2="18" stroke={cfg.textHex} strokeWidth="1.5" />
          <rect x="14" y="24" width="68" height="9" fill={cfg.textHex} />
          <rect x="14" y="38" width="46" height="11" fill={cfg.swatch} />
          <rect x="92" y="24" width="74" height="44" fill={cfg.surfaceHex} stroke={cfg.secondaryHex} strokeWidth="1" />
        </>
      )}

      {id === "ultramarine" && (
        <>
          <rect x="14" y="14" width="74" height="14" fill="#FFFFFF" />
          <rect x="14" y="36" width="42" height="12" fill="#FFFFFF" />
          <rect x="106" y="16" width="32" height="32" fill="#FFFFFF" />
          <circle cx="144" cy="48" r="18" fill={cfg.surfaceHex} stroke="#FFFFFF" strokeWidth="2" />
        </>
      )}

      {id === "industrial" && (
        <>
          <rect x="14" y="18" width="56" height="10" fill={cfg.textHex} />
          <rect x="14" y="36" width="42" height="12" fill={cfg.swatch} />
          <rect x="94" y="16" width="70" height="14" fill={cfg.surfaceHex} stroke={cfg.swatch} strokeWidth="1.5" />
          <rect x="100" y="36" width="70" height="14" fill={cfg.surfaceHex} stroke={cfg.textHex} strokeWidth="1" />
          <rect x="106" y="56" width="70" height="14" fill={cfg.surfaceHex} stroke={cfg.textHex} strokeWidth="1" />
        </>
      )}

      {id === "bauhaus" && (
        <>
          <circle cx="28" cy="30" r="14" fill="#B82F24" stroke="#202020" strokeWidth="1.5" />
          <rect x="14" y="50" width="28" height="16" fill="#E9B63E" stroke="#202020" strokeWidth="1.5" />
          <rect x="52" y="16" width="54" height="10" fill="#202020" />
          <rect x="52" y="34" width="112" height="32" fill="#2349B5" stroke="#202020" strokeWidth="1.5" />
        </>
      )}

      {id === "soft-studio" && (
        <>
          <rect x="52" y="14" width="76" height="10" rx="5" fill={cfg.textHex} />
          <rect x="66" y="30" width="48" height="12" rx="6" fill={cfg.swatch} />
          <rect x="20" y="50" width="42" height="24" rx="8" fill={cfg.surfaceHex} />
          <rect x="69" y="50" width="42" height="24" rx="8" fill={cfg.surfaceHex} />
          <rect x="118" y="50" width="42" height="24" rx="8" fill={cfg.surfaceHex} />
        </>
      )}

      {id === "copper" && (
        <>
          <rect x="16" y="20" width="58" height="10" rx="2" fill={cfg.textHex} />
          <rect x="16" y="38" width="42" height="12" rx="3" fill={cfg.swatch} />
          <circle cx="132" cy="43" r="22" fill="none" stroke={cfg.swatch} strokeWidth="5" />
        </>
      )}

      {id === "monospace-doc" && (
        <>
          <rect x="10" y="10" width="38" height="66" rx="3" fill={cfg.surfaceHex} />
          <rect x="58" y="14" width="50" height="9" rx="2" fill={cfg.textHex} />
          <rect x="58" y="30" width="38" height="11" rx="3" fill={cfg.swatch} />
          <rect x="104" y="22" width="64" height="48" rx="4" fill={cfg.surfaceHex} stroke={cfg.swatch} strokeWidth="1" />
        </>
      )}

      {id === "mountain-lodge" && (
        <>
          <rect x="14" y="20" width="58" height="10" rx="3" fill={cfg.textHex} />
          <rect x="14" y="38" width="44" height="12" rx="6" fill={cfg.swatch} />
          <path d="M 86 68 Q 112 30 138 48 T 170 42 L 170 76 L 86 76 Z" fill="#285A54" fillOpacity="0.85" />
        </>
      )}
    </svg>
  );
}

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
  const [draftPref, setDraftPref] = useState<"auto" | TimeBand>(atmosphere.themePreference);
  const committedPrefRef = useRef(atmosphere.themePreference);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (open) {
      committedPrefRef.current = atmosphere.themePreference;
      queueMicrotask(() => setDraftPref(atmosphere.themePreference));
      window.requestAnimationFrame(() => closeBtnRef.current?.focus());
    }
  }, [open, atmosphere.themePreference]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setThemePreference(committedPrefRef.current, false);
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

  const previewTheme = (pref: "auto" | TimeBand) => {
    setDraftPref(pref);
    if (pref === "auto") {
      const dark = typeof window !== "undefined" && window.matchMedia?.("(prefers-color-scheme: dark)").matches;
      setThemePreference(dark ? "night-transit" : "swiss-grid", false);
    } else {
      setThemePreference(pref, false);
    }
  };

  const handleApply = () => {
    if (draftPref === "auto") {
      resetAutoAtmosphere();
      committedPrefRef.current = "auto";
    } else {
      setThemePreference(draftPref, true);
      committedPrefRef.current = draftPref;
    }
    onClose();
    triggerRef.current?.focus();
  };

  const handleCancel = () => {
    setThemePreference(committedPrefRef.current, false);
    onClose();
    triggerRef.current?.focus();
  };

  const previewCfg = TIME_BANDS[atmosphere.timeBand];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Appearance settings"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) handleCancel();
      }}
      className="appearance-backdrop"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 90,
        background: "rgba(0, 0, 0, 0.52)",
        display: "flex",
        justifyContent: "flex-end",
        alignItems: "stretch"
      }}
    >
      <div
        className="gel-surface appearance-panel-sheet"
        style={{
          width: "min(540px, 100vw)",
          height: "100%",
          borderRadius: 0,
          borderLeft: "1px solid var(--border-strong)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden"
        }}
      >
        {/* Header */}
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
            <h2 style={{ fontSize: "1.15rem", fontWeight: 600 }}>Appearance</h2>
            <div style={{ fontSize: "0.78rem", color: "var(--text-secondary)" }}>
              Previewing: <strong style={{ color: "var(--text-primary)" }}>{previewCfg.label}</strong> ({previewCfg.styleNote})
            </div>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={handleCancel}
            aria-label="Cancel and close Appearance panel"
            className="icon-btn"
          >
            <X size={16} />
          </button>
        </div>

        {/* Scrollable Gallery */}
        <div style={{ flex: 1, overflowY: "auto", padding: "1rem 1.25rem", display: "flex", flexDirection: "column", gap: "1.15rem" }}>
          {/* Filter + System Controls */}
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
            <div className="filter-bar" role="group" aria-label="Filter themes">
              <button
                type="button"
                className="filter-btn"
                aria-pressed={filter === "all"}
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

            <button
              type="button"
              className="filter-btn"
              aria-pressed={draftPref === "auto"}
              onClick={() => previewTheme("auto")}
              title="Light maps to Swiss Grid; Dark maps to Night Transit"
            >
              <Monitor size={12} aria-hidden="true" style={{ marginRight: "0.35rem" }} />
              System
            </button>
          </div>

          {/* Two-Column Theme Thumbnail Gallery */}
          <div
            role="radiogroup"
            aria-label="Choose portfolio design direction"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
              gap: "0.75rem"
            }}
          >
            {visibleThemes.map((id) => {
              const cfg = TIME_BANDS[id];
              const isSelected = draftPref === id || (draftPref === "auto" && atmosphere.timeBand === id);
              return (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => previewTheme(id)}
                  style={{
                    textAlign: "left",
                    padding: "0.6rem",
                    borderRadius: "var(--radius-control)",
                    border: isSelected ? `2px solid ${cfg.swatch}` : "1px solid var(--border-strong)",
                    background: cfg.surfaceHex,
                    color: cfg.textHex,
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.5rem"
                  }}
                >
                  <ThemeThumbnailSvg id={id} />
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.35rem" }}>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: "0.82rem", fontWeight: 700, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {cfg.num} · {cfg.label}
                      </div>
                      <div style={{ fontSize: "0.68rem", opacity: 0.78, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {cfg.styleNote}
                      </div>
                    </div>
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        style={{
                          width: "18px",
                          height: "18px",
                          borderRadius: "9999px",
                          background: cfg.swatch,
                          color: cfg.buttonTextHex,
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

          {/* Optional Effects & Motion Controls */}
          <div style={{ borderTop: "1px solid var(--border)", paddingTop: "0.9rem", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
            <div style={{ fontSize: "0.78rem", fontWeight: 700 }}>
              Effects (Optional · Artwork only)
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
                    style={{ fontSize: "0.73rem", padding: "0.28rem 0.62rem" }}
                  >
                    {WEATHER_LABELS[cond]}
                  </button>
                );
              })}
            </div>
          </div>

          <div style={{ borderTop: "1px solid var(--border)", paddingTop: "0.9rem", display: "flex", flexDirection: "column", gap: "0.55rem" }}>
            <div style={{ fontSize: "0.78rem", fontWeight: 700 }}>
              Motion
            </div>
            <div style={{ display: "flex", gap: "0.4rem" }}>
              {(
                [
                  { id: "auto", label: "Auto" },
                  { id: "high", label: "Full" },
                  { id: "low", label: "Reduced" }
                ] as { id: QualityPreference; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className="filter-btn"
                  aria-pressed={atmosphere.qualityPreference === opt.id}
                  onClick={() => setQualityPreference(opt.id)}
                  style={{ fontSize: "0.73rem", padding: "0.28rem 0.65rem" }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Persistent Apply / Cancel Footer */}
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: "0.6rem",
            padding: "0.85rem 1.25rem",
            borderTop: "1px solid var(--border)",
            background: "var(--surface)"
          }}
        >
          <button type="button" onClick={handleCancel} className="btn-secondary">
            Cancel
          </button>
          <button type="button" onClick={handleApply} className="btn-primary">
            Apply
          </button>
        </div>
      </div>
    </div>
  );
}
