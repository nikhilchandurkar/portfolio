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

describe("atmosphere time-band & 16-theme mapping", () => {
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

  it("includes all 16 themes with verified Cosmos, Graphite, Blueprint, Dusk, Sandstone, Deep Sea, and Ink palettes", () => {
    expect(ALL_THEMES).toHaveLength(16);
    expect(TIME_BANDS.night.bgHex).toBe("#080B14");
    expect(TIME_BANDS.night.swatch).toBe("#69D9FF");
    expect(TIME_BANDS.graphite.bgHex).toBe("#121212");
    expect(TIME_BANDS.blueprint.bgHex).toBe("#071C39");
    expect(TIME_BANDS.dusk.bgHex).toBe("#21142B");
    expect(TIME_BANDS.sandstone.bgHex).toBe("#FAF3E7");
    expect(TIME_BANDS.deepsea.bgHex).toBe("#031F29");
    expect(TIME_BANDS.ink.bgHex).toBe("#FCFCFA");
    expect(isDarkTheme("amber")).toBe(false);
    expect(isDarkTheme("forest")).toBe(true);
    expect(isDarkTheme("blueprint")).toBe(true);
    expect(isDarkTheme("ink")).toBe(false);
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
  it("contains verified profile details and independent personal projects only", () => {
    expect(profile.displayName).toBe("Nikhil Chandurkar");
    expect(profile.email).toContain("@");
    expect(JSON.stringify(profile)).not.toContain("TODO");
    expect(JSON.stringify(projects)).not.toContain("TODO");
    expect(projects.every((p) => p.visibility === "public")).toBe(true);
  });
});
