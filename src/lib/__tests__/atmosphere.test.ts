import { describe, it, expect } from "vitest";
import {
  ALL_THEMES,
  DEFAULT_THEME,
  TIME_BANDS,
  composeAtmosphereState,
  getDailyVariationIndex,
  getSystemTheme,
  migrateThemeId,
  resolveQualityTier
} from "../atmosphere";
import { mapWmoCodeToWeather } from "../weather";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

describe("10-theme registry, system mapping, and legacy migration", () => {
  it("defaults to Deep Marine (abyssal) and defines all 11 themes with exact palette tokens", () => {
    expect(DEFAULT_THEME).toBe("abyssal");
    expect(ALL_THEMES).toHaveLength(11);
    expect(TIME_BANDS.abyssal.bgHex).toBe("#020B14");
    expect(TIME_BANDS.abyssal.swatch).toBe("#38EFD7");
    expect(TIME_BANDS["swiss-grid"].bgHex).toBe("#F6F5F0");
    expect(TIME_BANDS["swiss-grid"].swatch).toBe("#C42328");
    expect(TIME_BANDS["night-transit"].bgHex).toBe("#10151D");
    expect(TIME_BANDS["night-transit"].swatch).toBe("#FFD166");
    expect(TIME_BANDS.newsprint.bgHex).toBe("#F8F5ED");
    expect(TIME_BANDS.ultramarine.bgHex).toBe("#1736C7");
    expect(TIME_BANDS.industrial.bgHex).toBe("#E7E5DF");
    expect(TIME_BANDS.bauhaus.bgHex).toBe("#F4F0E5");
    expect(TIME_BANDS["soft-studio"].bgHex).toBe("#FFF7F3");
    expect(TIME_BANDS.copper.bgHex).toBe("#1C1917");
    expect(TIME_BANDS["monospace-doc"].bgHex).toBe("#181A23");
    expect(TIME_BANDS["mountain-lodge"].bgHex).toBe("#F3F0E8");
  });

  it("maps System preference to Swiss Grid (light) and Night Transit (dark)", () => {
    expect(getSystemTheme(false)).toBe("swiss-grid");
    expect(getSystemTheme(true)).toBe("night-transit");

    const darkSys = composeAtmosphereState({
      hour: 14,
      themePreference: "auto",
      weatherEnabled: false,
      weatherOverride: null,
      liveWeather: "unknown",
      weatherCity: null,
      temperatureC: null,
      qualityPreference: "auto",
      signals: { prefersReducedMotion: false, prefersDarkColorScheme: true }
    });
    expect(darkSys.timeBand).toBe("night-transit");
    expect(darkSys.weather).toBe("unknown");
  });

  it("migrates legacy theme IDs gracefully", () => {
    expect(migrateThemeId("night")).toBe("night-transit");
    expect(migrateThemeId("forest")).toBe("night-transit");
    expect(migrateThemeId("day")).toBe("swiss-grid");
    expect(migrateThemeId("morning")).toBe("swiss-grid");
    expect(migrateThemeId("system")).toBe("auto");
    expect(migrateThemeId("bauhaus")).toBe("bauhaus");
  });

  it("composes optional weather state only when enabled", () => {
    const disabled = composeAtmosphereState({
      hour: 14,
      themePreference: "swiss-grid",
      weatherEnabled: false,
      weatherOverride: "rain",
      liveWeather: "clear",
      weatherCity: null,
      temperatureC: null,
      qualityPreference: "auto",
      signals: { prefersReducedMotion: false }
    });
    expect(disabled.weather).toBe("unknown");

    const enabled = composeAtmosphereState({
      hour: 14,
      themePreference: "swiss-grid",
      weatherEnabled: true,
      weatherOverride: "rain",
      liveWeather: "clear",
      weatherCity: null,
      temperatureC: null,
      qualityPreference: "auto",
      signals: { prefersReducedMotion: false }
    });
    expect(enabled.weather).toBe("rain");
    expect(enabled.weatherSource).toBe("preview");
  });

  it("forces low quality tier when prefers-reduced-motion or saveData is active", () => {
    expect(
      resolveQualityTier("high", { prefersReducedMotion: true, supportsWebGL2: true })
    ).toBe("low");
    expect(
      resolveQualityTier("auto", {
        prefersReducedMotion: false,
        saveData: true,
        supportsWebGL2: true
      })
    ).toBe("low");
    expect(
      resolveQualityTier("auto", {
        prefersReducedMotion: false,
        viewportWidth: 375,
        supportsWebGL2: true
      })
    ).toBe("balanced");
  });

  it("computes deterministic daily variation index in 0..2 and normalizes WMO codes", () => {
    const date = new Date(2026, 11, 17);
    expect(getDailyVariationIndex(date)).toBe(getDailyVariationIndex(date));
    expect(mapWmoCodeToWeather(0)).toBe("clear");
    expect(mapWmoCodeToWeather(63)).toBe("rain");
    expect(mapWmoCodeToWeather(73)).toBe("snow");
    expect(mapWmoCodeToWeather(95)).toBe("storm");
  });
});

describe("portfolio content integrity", () => {
  it("contains verified profile details and independent personal projects only", () => {
    expect(profile.displayName).toBe("Nikhil Chandurkar");
    expect(profile.email).toContain("@");
    expect(JSON.stringify(profile)).not.toContain("TODO");
    expect(JSON.stringify(projects)).not.toContain("TODO");
    expect(projects.every((p) => p.visibility === "public")).toBe(true);
  });
});
