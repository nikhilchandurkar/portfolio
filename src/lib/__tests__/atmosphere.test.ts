import { describe, it, expect } from "vitest";
import {
  ALL_THEMES,
  TIME_BANDS,
  composeAtmosphereState,
  getDailyVariationIndex,
  getTimeBandForHour,
  isDarkTheme,
  resolveQualityTier
} from "../atmosphere";
import { mapWmoCodeToWeather } from "../weather";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

describe("atmosphere time-band mapping", () => {
  it("maps local hours to morning, day, evening, and night", () => {
    expect(getTimeBandForHour(6)).toBe("morning");
    expect(getTimeBandForHour(10)).toBe("morning");
    expect(getTimeBandForHour(11)).toBe("day");
    expect(getTimeBandForHour(16)).toBe("day");
    expect(getTimeBandForHour(17)).toBe("evening");
    expect(getTimeBandForHour(20)).toBe("evening");
    expect(getTimeBandForHour(21)).toBe("night");
    expect(getTimeBandForHour(3)).toBe("night");
  });

  it("lets manual override take precedence over auto time band", () => {
    const state = composeAtmosphereState({
      hour: 23,
      themePreference: "morning",
      weatherEnabled: false,
      weatherOverride: null,
      liveWeather: "rain",
      weatherCity: null,
      temperatureC: null,
      qualityPreference: "auto",
      signals: { prefersReducedMotion: false, supportsWebGL2: true, viewportWidth: 1280 }
    });
    expect(state.timeBand).toBe("morning");
    expect(state.weather).toBe("unknown");

    const amberState = composeAtmosphereState({
      hour: 23,
      themePreference: "amber",
      weatherEnabled: true,
      weatherOverride: "sakura",
      liveWeather: "clear",
      weatherCity: null,
      temperatureC: null,
      qualityPreference: "auto",
      signals: { prefersReducedMotion: false }
    });
    expect(amberState.timeBand).toBe("amber");
    expect(isDarkTheme("amber")).toBe(false);
    expect(isDarkTheme("forest")).toBe(true);
    expect(ALL_THEMES.length).toBeGreaterThanOrEqual(10);
    expect(TIME_BANDS.matcha.label).toMatch(/Matcha/i);
  });

  it("composes weather state only when weather is enabled", () => {
    const disabled = composeAtmosphereState({
      hour: 19,
      themePreference: "auto",
      weatherEnabled: false,
      weatherOverride: "rain",
      liveWeather: "clear",
      weatherCity: null,
      temperatureC: null,
      qualityPreference: "auto",
      signals: { prefersReducedMotion: false }
    });
    expect(disabled.weather).toBe("unknown");
    expect(disabled.weatherSource).toBe("off");

    const enabled = composeAtmosphereState({
      hour: 19,
      themePreference: "auto",
      weatherEnabled: true,
      weatherOverride: "rain",
      liveWeather: "clear",
      weatherCity: null,
      temperatureC: null,
      qualityPreference: "auto",
      signals: { prefersReducedMotion: false }
    });
    expect(enabled.timeBand).toBe("evening");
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

  it("computes deterministic daily variation index in 0..2", () => {
    const date = new Date(2026, 11, 17);
    const v1 = getDailyVariationIndex(date);
    const v2 = getDailyVariationIndex(date);
    expect(v1).toBe(v2);
    expect([0, 1, 2]).toContain(v1);
  });

  it("normalizes WMO weather codes accurately", () => {
    expect(mapWmoCodeToWeather(0)).toBe("clear");
    expect(mapWmoCodeToWeather(3)).toBe("cloudy");
    expect(mapWmoCodeToWeather(45)).toBe("fog");
    expect(mapWmoCodeToWeather(63)).toBe("rain");
    expect(mapWmoCodeToWeather(73)).toBe("snow");
    expect(mapWmoCodeToWeather(95)).toBe("storm");
    expect(mapWmoCodeToWeather(999)).toBe("unknown");
  });
});

describe("portfolio content integrity", () => {
  it("contains verified profile details without unresolved TODO placeholders", () => {
    expect(profile.displayName).toBe("Nikhil Chandurkar");
    expect(profile.email).toContain("@");
    expect(JSON.stringify(profile)).not.toContain("TODO");
    expect(JSON.stringify(projects)).not.toContain("TODO");
  });

  it("keeps any sanitized projects and employer experience properly confidential", () => {
    const sanitized = projects.filter((p) => p.visibility === "sanitized");
    for (const item of sanitized) {
      expect(item.confidentialityNote).toBeTruthy();
      expect(item.links.repository).toBeUndefined();
    }
    expect(sanitized.length).toBeGreaterThanOrEqual(0);
  });
});
