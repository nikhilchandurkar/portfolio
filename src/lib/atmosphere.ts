export type TimeBand = "light" | "dark";
export type ThemePreference = "auto" | TimeBand;

export type WeatherCondition = "unknown";
export type QualityPreference = "auto" | "high" | "balanced" | "low";
export type ResolvedQualityTier = "high" | "balanced" | "low";

export interface TimeBandConfig {
  id: TimeBand;
  label: string;
  isDark: boolean;
  bgHex: string;
  surfaceHex: string;
  textHex: string;
  swatch: string;
}

export const ALL_THEMES: TimeBand[] = ["light", "dark"];
export const DEFAULT_THEME: TimeBand = "light";

export const TIME_BANDS: Record<TimeBand, TimeBandConfig> = {
  light: {
    id: "light",
    label: "Light",
    isDark: false,
    bgHex: "#FAF9F6",
    surfaceHex: "#FFFFFF",
    textHex: "#18181B",
    swatch: "#18181B"
  },
  dark: {
    id: "dark",
    label: "Dark",
    isDark: true,
    bgHex: "#0C0C0E",
    surfaceHex: "#141417",
    textHex: "#F4F4F5",
    swatch: "#F4F4F5"
  }
};

export function isDarkTheme(band: TimeBand): boolean {
  return band === "dark";
}

export function getSystemTheme(prefersDark: boolean): TimeBand {
  return prefersDark ? "dark" : "light";
}

export function migrateThemeId(raw: string | null | undefined): ThemePreference | null {
  if (!raw) return null;
  if (raw === "auto" || raw === "system") return "auto";
  if (raw === "light" || raw === "dark") return raw;
  return null;
}

export interface AtmosphereState {
  timeBand: TimeBand;
  themePreference: ThemePreference;
  prefersReducedMotion: boolean;
}
