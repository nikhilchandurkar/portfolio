import { describe, it, expect } from "vitest";
import {
  ALL_THEMES,
  DEFAULT_THEME,
  TIME_BANDS,
  getSystemTheme,
  isDarkTheme,
  migrateThemeId
} from "../atmosphere";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

describe("Minimalist theme registry and content integrity", () => {
  it("defines light and dark themes with expected tokens and defaults to light", () => {
    expect(DEFAULT_THEME).toBe("light");
    expect(ALL_THEMES).toEqual(["light", "dark"]);
    expect(TIME_BANDS.light.bgHex).toBe("#FAF9F6");
    expect(TIME_BANDS.light.surfaceHex).toBe("#FFFFFF");
    expect(TIME_BANDS.light.textHex).toBe("#18181B");
    expect(TIME_BANDS.dark.bgHex).toBe("#0C0C0E");
    expect(TIME_BANDS.dark.surfaceHex).toBe("#141417");
    expect(TIME_BANDS.dark.textHex).toBe("#F4F4F5");
  });

  it("maps system preference and identifies dark mode", () => {
    expect(getSystemTheme(false)).toBe("light");
    expect(getSystemTheme(true)).toBe("dark");
    expect(isDarkTheme("light")).toBe(false);
    expect(isDarkTheme("dark")).toBe(true);
  });

  it("migrates supported theme IDs and returns null for legacy or empty values", () => {
    expect(migrateThemeId("light")).toBe("light");
    expect(migrateThemeId("dark")).toBe("dark");
    expect(migrateThemeId("system")).toBe("auto");
    expect(migrateThemeId("auto")).toBe("auto");
    expect(migrateThemeId("night-transit")).toBeNull();
    expect(migrateThemeId(null)).toBeNull();
  });

  it("keeps verified personal profile and ChitChat repository metadata intact", () => {
    expect(profile.displayName).toBe("Nikhil Chandurkar");
    expect(profile.email).toBe("nikhilchandurkar24@gmail.com");
    expect(profile.location).toBe("Pune, India");

    const chitchat = projects.find((p) => p.id === "realtime-chat-app");
    expect(chitchat).toBeDefined();
    expect(chitchat?.links.repository).toBe("https://github.com/nikhilchandurkar/chat-app");
    expect(chitchat?.image).toBe("/projects/chitchat.webp");
  });
});
