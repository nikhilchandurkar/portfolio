"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Sun,
  Sunrise,
  Sunset,
  Moon,
  CloudRain,
  Snowflake,
  Cloud,
  CloudLightning,
  Sparkles,
  Flower2,
  Menu,
  X,
  RotateCcw,
  Share2,
  Check
} from "lucide-react";
import { profile } from "@/content/profile";
import {
  ALL_THEMES,
  TIME_BANDS,
  WEATHER_LABELS,
  type TimeBand,
  type WeatherCondition
} from "@/lib/atmosphere";
import { sharePortfolioUrl } from "@/lib/share";
import { useAtmosphere } from "./AtmosphereProvider";

const NAV_ITEMS = [
  { label: "Work", href: "/#projects" },
  { label: "Stack", href: "/#skills" },
  { label: "Writing", href: "/#writing" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" }
];

const WEATHER_OPTIONS: WeatherCondition[] = [
  "snow",
  "rain",
  "storm",
  "sakura",
  "aurora",
  "clear",
  "cloudy"
];

function AtmosphereIcon({
  band,
  weather
}: {
  band: TimeBand;
  weather: WeatherCondition;
}) {
  if (weather === "rain") return <CloudRain size={15} aria-hidden="true" />;
  if (weather === "storm") return <CloudLightning size={15} aria-hidden="true" />;
  if (weather === "snow") return <Snowflake size={15} aria-hidden="true" />;
  if (weather === "sakura") return <Flower2 size={15} aria-hidden="true" />;
  if (weather === "aurora") return <Sparkles size={15} aria-hidden="true" />;
  if (weather === "cloudy" || weather === "fog") return <Cloud size={15} aria-hidden="true" />;

  switch (band) {
    case "morning":
      return <Sunrise size={15} aria-hidden="true" />;
    case "evening":
      return <Sunset size={15} aria-hidden="true" />;
    case "night":
      return <Moon size={15} aria-hidden="true" />;
    case "day":
    default:
      return <Sun size={15} aria-hidden="true" />;
  }
}

export function Header() {
  const {
    atmosphere,
    setThemePreference,
    setWeatherOverride,
    resetAutoAtmosphere
  } = useAtmosphere();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [quickOpen, setQuickOpen] = useState(false);
  const [sharedFeedback, setSharedFeedback] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const handleShare = async () => {
    const res = await sharePortfolioUrl();
    if (res !== "failed") {
      setSharedFeedback(true);
      window.setTimeout(() => setSharedFeedback(false), 2000);
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setQuickOpen(false);
        setMobileOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (quickOpen && menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setQuickOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, [quickOpen]);

  const cycleWeather = () => {
    const idx = WEATHER_OPTIONS.indexOf(atmosphere.weather);
    const next = WEATHER_OPTIONS[(idx + 1) % WEATHER_OPTIONS.length];
    setWeatherOverride(next);
  };

  const activeBand = TIME_BANDS[atmosphere.timeBand];
  const weatherLabel =
    atmosphere.weather !== "unknown" ? WEATHER_LABELS[atmosphere.weather] : null;

  return (
    <header className="site-header">
      <div className="container-shell header-inner">
        <Link href="/" className="brand-link" aria-label={`${profile.displayName} home`}>
          <svg
            width="28"
            height="28"
            viewBox="0 0 64 64"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="navGelIcon" cx="35%" cy="28%" r="72%">
                <stop offset="0%" stopColor="var(--blob-gradient-a)" />
                <stop offset="55%" stopColor="var(--blob-gradient-b)" />
                <stop offset="100%" stopColor="var(--blob-gradient-c)" />
              </radialGradient>
            </defs>
            <circle cx="32" cy="32" r="20" fill="url(#navGelIcon)" />
            <ellipse
              cx="32"
              cy="32"
              rx="27"
              ry="10"
              transform="rotate(-24 32 32)"
              stroke="var(--accent)"
              strokeWidth="2.6"
              strokeOpacity="0.9"
            />
            <ellipse
              cx="32"
              cy="32"
              rx="27"
              ry="10"
              transform="rotate(28 32 32)"
              stroke="var(--ink)"
              strokeWidth="1.8"
              strokeOpacity="0.45"
            />
            <circle cx="32" cy="32" r="5" fill="#FFFFFF" fillOpacity="0.88" />
          </svg>
          <span>{profile.displayName}</span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions" ref={menuRef} style={{ position: "relative" }}>
          <button
            type="button"
            className="gel-chip cmd-shortcut-pill"
            onClick={() => window.dispatchEvent(new CustomEvent("open-command-palette"))}
            aria-label="Open quick command palette"
            style={{ cursor: "pointer", padding: "0.34rem 0.65rem", fontSize: "0.74rem", fontFamily: "var(--font-mono)" }}
          >
            ⌘K
          </button>

          <button
            type="button"
            className="gel-chip cmd-shortcut-pill"
            onClick={cycleWeather}
            title="Cycle snowfall, rain, storm, sakura, aurora & sun"
            aria-label="Cycle live weather backdrop"
            style={{ cursor: "pointer", padding: "0.34rem 0.62rem", fontSize: "0.74rem" }}
          >
            <AtmosphereIcon band={atmosphere.timeBand} weather={atmosphere.weather} />
          </button>

          <button
            type="button"
            className="gel-chip cmd-shortcut-pill"
            onClick={handleShare}
            title="Share link with your current theme & weather"
            aria-label={sharedFeedback ? "Share link copied" : "Share portfolio URL"}
            style={{ cursor: "pointer", padding: "0.34rem 0.62rem", fontSize: "0.74rem" }}
          >
            {sharedFeedback ? <Check size={14} style={{ color: "#16a34a" }} aria-hidden="true" /> : <Share2 size={14} aria-hidden="true" />}
          </button>

          <button
            type="button"
            className="gel-chip"
            onClick={() => setQuickOpen((p) => !p)}
            aria-expanded={quickOpen}
            aria-label="Live time and weather atmosphere indicator"
            style={{ cursor: "pointer", padding: "0.34rem 0.72rem", fontSize: "0.78rem" }}
          >
            <AtmosphereIcon band={atmosphere.timeBand} weather={atmosphere.weather} />
            <span>{activeBand.label}</span>
            {weatherLabel && (
              <span className="theme-pill-prefix" style={{ color: "var(--accent)" }}>
                · {weatherLabel}
              </span>
            )}
          </button>

          {quickOpen && (
            <div
              role="dialog"
              aria-label="Live atmosphere preview"
              className="gel-surface"
              style={{
                position: "absolute",
                top: "calc(100% + 0.55rem)",
                right: 0,
                width: "min(320px, calc(100vw - 2rem))",
                padding: "0.95rem",
                zIndex: 60,
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
                boxShadow: "0 18px 40px rgba(0, 0, 0, 0.14)"
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "0.82rem", fontWeight: 700 }}>
                  Sky &amp; Mood ({atmosphere.weatherCity ?? "Local Time"})
                </span>
                <button
                  type="button"
                  onClick={resetAutoAtmosphere}
                  className="gel-chip"
                  style={{ cursor: "pointer", fontSize: "0.72rem", padding: "0.2rem 0.55rem" }}
                >
                  <RotateCcw size={11} aria-hidden="true" />
                  Auto
                </button>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
                  gap: "0.42rem"
                }}
              >
                {ALL_THEMES.map((band) => {
                  const cfg = TIME_BANDS[band];
                  const active = atmosphere.timeBand === band;
                  return (
                    <button
                      key={band}
                      type="button"
                      onClick={() => setThemePreference(band)}
                      aria-pressed={active}
                      title={`${cfg.label} — ${cfg.tagline}`}
                      aria-label={`Select ${cfg.label} theme`}
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: "0.24rem",
                        padding: "0.36rem 0.2rem",
                        borderRadius: "14px",
                        border: active ? "2px solid var(--accent)" : "1px solid var(--border)",
                        background: active ? "var(--accent-soft)" : "var(--surface)",
                        cursor: "pointer"
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: "18px",
                          height: "18px",
                          borderRadius: "9999px",
                          background: cfg.swatch,
                          border: "1.5px solid rgba(255,255,255,0.7)",
                          boxShadow: "0 2px 6px rgba(0,0,0,0.16)"
                        }}
                      />
                      <span style={{ fontSize: "0.62rem", fontWeight: 700, color: "var(--text-primary)", maxWidth: "100%", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {cfg.label.split(" ")[0]}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.32rem" }}>
                {WEATHER_OPTIONS.map((cond) => (
                  <button
                    key={cond}
                    type="button"
                    className="filter-btn"
                    aria-pressed={atmosphere.weather === cond}
                    onClick={() => setWeatherOverride(cond)}
                    style={{ padding: "0.26rem 0.56rem", fontSize: "0.74rem" }}
                  >
                    {WEATHER_LABELS[cond]}
                  </button>
                ))}
              </div>
            </div>
          )}

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="gel-surface"
          style={{
            pointerEvents: "auto",
            maxWidth: "1060px",
            margin: "0.45rem auto 0",
            borderRadius: "24px",
            padding: "0.75rem clamp(1rem, 3.5vw, 2rem) 1rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.35rem"
          }}
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav-link"
              onClick={() => setMobileOpen(false)}
              style={{ padding: "0.55rem 0.75rem" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
