"use client";

import React, { useState } from "react";
import { Snowflake, Flower2, CloudRain, Sparkles, Palette, Share2, Check, Shuffle } from "lucide-react";
import { ALL_THEMES, TIME_BANDS, type WeatherCondition } from "@/lib/atmosphere";
import { sharePortfolioUrl } from "@/lib/share";
import { useAtmosphere } from "./AtmosphereProvider";
import { triggerThreeGelImpulse } from "./ThreeScrollStage";

const WEATHER_DOCK: { id: WeatherCondition; label: string; icon: React.ReactNode }[] = [
  { id: "snow", label: "Snow", icon: <Snowflake size={14} aria-hidden="true" /> },
  { id: "sakura", label: "Blossoms", icon: <Flower2 size={14} aria-hidden="true" /> },
  { id: "rain", label: "Rain", icon: <CloudRain size={14} aria-hidden="true" /> },
  { id: "aurora", label: "Aurora", icon: <Sparkles size={14} aria-hidden="true" /> }
];

/**
 * Floating bottom-left glass mood dock cycling through all 10 curated studio color
 * themes (orange, solar yellow, emerald, matcha green, violet, obsidian, etc.),
 * weather backdrops, and instant URL sharing.
 */
export function AtmosphereDock() {
  const { atmosphere, setWeatherOverride, setThemePreference } = useAtmosphere();
  const [copied, setCopied] = useState(false);

  const cycleTheme = () => {
    const idx = ALL_THEMES.indexOf(atmosphere.timeBand);
    const next = ALL_THEMES[(idx + 1) % ALL_THEMES.length];
    setThemePreference(next);
  };

  const shuffleVibe = () => {
    const others = ALL_THEMES.filter((t) => t !== atmosphere.timeBand);
    const pickTheme = others[Math.floor(Math.random() * others.length)] ?? "amber";
    const moods: WeatherCondition[] = ["sakura", "snow", "aurora", "rain", "clear"];
    const pickMood = moods[Math.floor(Math.random() * moods.length)] ?? "sakura";
    setThemePreference(pickTheme);
    setWeatherOverride(pickMood);
    triggerThreeGelImpulse(1.3, -0.6, "excited");
  };

  const handleShare = async () => {
    const res = await sharePortfolioUrl();
    if (res !== "failed") {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const activeCfg = TIME_BANDS[atmosphere.timeBand];

  return (
    <aside
      aria-label="Quick weather and theme dock"
      style={{
        position: "fixed",
        bottom: "1.1rem",
        left: "1rem",
        zIndex: 45,
        display: "inline-flex",
        alignItems: "center",
        gap: "0.14rem",
        padding: "0.26rem",
        borderRadius: "9999px",
        background: "color-mix(in srgb, var(--surface-raised) 80%, transparent)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid var(--border-strong)",
        boxShadow: "0 10px 30px rgba(0, 0, 0, 0.08)",
        maxWidth: "calc(100vw - 104px)"
      }}
    >
      {WEATHER_DOCK.map((item) => {
        const active = atmosphere.weather === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => setWeatherOverride(item.id)}
            aria-pressed={active}
            title={item.label}
            aria-label={`Activate ${item.label} weather`}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.32rem",
              border: 0,
              borderRadius: "9999px",
              padding: "0.32rem 0.44rem",
              fontSize: "0.75rem",
              fontWeight: 600,
              cursor: "pointer",
              background: active ? "var(--ink)" : "transparent",
              color: active ? "var(--word)" : "var(--text-secondary)",
              transition: "background-color 180ms ease, color 180ms ease, transform 380ms var(--boing)"
            }}
          >
            {item.icon}
            <span className="dock-label">{item.label}</span>
          </button>
        );
      })}

      <span
        aria-hidden="true"
        style={{
          width: "1px",
          height: "16px",
          background: "var(--border-strong)",
          marginInline: "0.08rem"
        }}
      />

      <button
        type="button"
        onClick={cycleTheme}
        title={`Next color theme (${activeCfg.label})`}
        aria-label="Cycle color theme palette"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.32rem",
          border: 0,
          borderRadius: "9999px",
          padding: "0.32rem 0.46rem",
          fontSize: "0.75rem",
          fontWeight: 600,
          cursor: "pointer",
          background: "var(--accent-soft)",
          color: "var(--accent)"
        }}
      >
        <Palette size={13} aria-hidden="true" />
        <span className="dock-label">{activeCfg.label}</span>
      </button>

      <button
        type="button"
        onClick={shuffleVibe}
        title="Shuffle color theme + sky weather"
        aria-label="Shuffle vibe theme and weather"
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          border: 0,
          borderRadius: "9999px",
          width: "28px",
          height: "28px",
          cursor: "pointer",
          background: "transparent",
          color: "var(--text-secondary)"
        }}
      >
        <Shuffle size={13} aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={handleShare}
        title="Copy shareable URL with current theme"
        aria-label={copied ? "Share URL copied" : "Share portfolio link"}
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          border: 0,
          borderRadius: "9999px",
          width: "28px",
          height: "28px",
          cursor: "pointer",
          background: copied ? "rgba(22, 163, 74, 0.16)" : "transparent",
          color: copied ? "#16a34a" : "var(--text-secondary)"
        }}
      >
        {copied ? <Check size={13} aria-hidden="true" /> : <Share2 size={13} aria-hidden="true" />}
      </button>
    </aside>
  );
}
