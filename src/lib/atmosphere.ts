export type TimeBand =
  | "abyssal"
  | "swiss-grid"
  | "night-transit"
  | "newsprint"
  | "ultramarine"
  | "industrial"
  | "bauhaus"
  | "soft-studio"
  | "copper"
  | "monospace-doc"
  | "mountain-lodge";

export type ThemePreference = "auto" | TimeBand;

export type WeatherCondition =
  | "clear"
  | "cloudy"
  | "rain"
  | "snow"
  | "storm"
  | "fog"
  | "sakura"
  | "aurora"
  | "unknown";

export type QualityPreference = "auto" | "high" | "balanced" | "low";
export type ResolvedQualityTier = "high" | "balanced" | "low";

export interface TimeBandConfig {
  id: TimeBand;
  num: string;
  label: string;
  styleNote: string;
  isDark: boolean;
  bgHex: string;
  surfaceHex: string;
  textHex: string;
  secondaryHex: string;
  swatch: string;
  buttonTextHex: string;
  radiusPx: number;
  layoutVariant:
    | "abyssal-fluid"
    | "grid-12"
    | "transit-left"
    | "masthead-editorial"
    | "poster-blocks"
    | "workshop-plates"
    | "bauhaus-asymmetric"
    | "centered-studio"
    | "gallery-copper"
    | "docs-sidebar"
    | "lodge-wide";
  tagline: string;
}

export const ALL_THEMES: TimeBand[] = [
  "abyssal",
  "swiss-grid",
  "night-transit",
  "newsprint",
  "ultramarine",
  "industrial",
  "bauhaus",
  "soft-studio",
  "copper",
  "monospace-doc",
  "mountain-lodge"
];

export const DEFAULT_THEME: TimeBand = "abyssal";

export const TIME_BANDS: Record<TimeBand, TimeBandConfig> = {
  abyssal: {
    id: "abyssal",
    num: "11",
    label: "Deep Marine",
    styleNote: "Abyssal fluid · Bioluminescent caustics",
    isDark: true,
    bgHex: "#020B14",
    surfaceHex: "#092035",
    textHex: "#E6FAF8",
    secondaryHex: "#8BB8C4",
    swatch: "#38EFD7",
    buttonTextHex: "#020B14",
    radiusPx: 14,
    layoutVariant: "abyssal-fluid",
    tagline: "Fluid GLSL underwater caustics, volumetric sunbeams & interactive sonar core"
  },
  "swiss-grid": {
    id: "swiss-grid",
    num: "01",
    label: "Swiss Grid",
    styleNote: "Modernist grid · Architectural restraint",
    isDark: false,
    bgHex: "#F6F5F0",
    surfaceHex: "#FFFFFF",
    textHex: "#161616",
    secondaryHex: "#525252",
    swatch: "#C42328",
    buttonTextHex: "#FFFFFF",
    radiusPx: 0,
    layoutVariant: "grid-12",
    tagline: "12-column modernist grid, red rule & 3-outcome branching diagram"
  },
  "night-transit": {
    id: "night-transit",
    num: "02",
    label: "Night Transit",
    styleNote: "Wayfinding · Illuminated routes",
    isDark: true,
    bgHex: "#10151D",
    surfaceHex: "#1C2632",
    textHex: "#F3F7FB",
    secondaryHex: "#B0BFCC",
    swatch: "#FFD166",
    buttonTextHex: "#10151D",
    radiusPx: 6,
    layoutVariant: "transit-left",
    tagline: "Continuous transit route, station markers & amber path pulses"
  },
  newsprint: {
    id: "newsprint",
    num: "03",
    label: "Newsprint",
    styleNote: "Engineering journal · Masthead",
    isDark: false,
    bgHex: "#F8F5ED",
    surfaceHex: "#FFFDF8",
    textHex: "#25211D",
    secondaryHex: "#5E554B",
    swatch: "#635032",
    buttonTextHex: "#FFFFFF",
    radiusPx: 2,
    layoutVariant: "masthead-editorial",
    tagline: "Fraunces serif masthead, editorial columns & ruled feature plates"
  },
  ultramarine: {
    id: "ultramarine",
    num: "04",
    label: "Ultramarine",
    styleNote: "Digital poster · Saturated blue",
    isDark: true,
    bgHex: "#1736C7",
    surfaceHex: "#102A9D",
    textHex: "#FFFFFF",
    secondaryHex: "#DFE5FF",
    swatch: "#FFFFFF",
    buttonTextHex: "#1736C7",
    radiusPx: 0,
    layoutVariant: "poster-blocks",
    tagline: "Full-bleed cobalt poster, alternating warm-white chapters & geometric forms"
  },
  industrial: {
    id: "industrial",
    num: "05",
    label: "Industrial Workshop",
    styleNote: "Precision drawings · Exploded plates",
    isDark: false,
    bgHex: "#E7E5DF",
    surfaceHex: "#F8F7F2",
    textHex: "#202622",
    secondaryHex: "#4F5851",
    swatch: "#B54718",
    buttonTextHex: "#FFFFFF",
    radiusPx: 2,
    layoutVariant: "workshop-plates",
    tagline: "Exploded 3-plate diagram, schematic junctions & component assembly"
  },
  bauhaus: {
    id: "bauhaus",
    num: "06",
    label: "Bauhaus Blocks",
    styleNote: "Primary geometry · Asymmetric grid",
    isDark: false,
    bgHex: "#F4F0E5",
    surfaceHex: "#FFFFFF",
    textHex: "#202020",
    secondaryHex: "#55524A",
    swatch: "#B82F24",
    buttonTextHex: "#FFFFFF",
    radiusPx: 0,
    layoutVariant: "bauhaus-asymmetric",
    tagline: "Red circle, cobalt block & yellow accent mapped to system flows"
  },
  "soft-studio": {
    id: "soft-studio",
    num: "07",
    label: "Soft Product Studio",
    styleNote: "Tactile modules · Stepped tabs",
    isDark: false,
    bgHex: "#FFF7F3",
    surfaceHex: "#FFFFFF",
    textHex: "#292325",
    secondaryHex: "#63585D",
    swatch: "#873C54",
    buttonTextHex: "#FFFFFF",
    radiusPx: 16,
    layoutVariant: "centered-studio",
    tagline: "Centered editorial framing, tactile control modules & stepped path"
  },
  copper: {
    id: "copper",
    num: "08",
    label: "Copper on Charcoal",
    styleNote: "Material exhibition · Brushed metal",
    isDark: true,
    bgHex: "#1C1917",
    surfaceHex: "#292524",
    textHex: "#F6F0EB",
    secondaryHex: "#C6B9AD",
    swatch: "#F1B184",
    buttonTextHex: "#1C1917",
    radiusPx: 8,
    layoutVariant: "gallery-copper",
    tagline: "Gallery margins, brushed sculptural copper loop & ruled ledger"
  },
  "monospace-doc": {
    id: "monospace-doc",
    num: "09",
    label: "Monospace Document",
    styleNote: "Technical docs · Persistent sidebar",
    isDark: true,
    bgHex: "#181A23",
    surfaceHex: "#242734",
    textHex: "#F3F4F6",
    secondaryHex: "#B3B7C9",
    swatch: "#C4B7FF",
    buttonTextHex: "#181A23",
    radiusPx: 6,
    layoutVariant: "docs-sidebar",
    tagline: "Docs sidebar, live request/response header & vertical chapter bracket"
  },
  "mountain-lodge": {
    id: "mountain-lodge",
    num: "10",
    label: "Mountain Lodge",
    styleNote: "Natural materials · Contour route",
    isDark: false,
    bgHex: "#F3F0E8",
    surfaceHex: "#FCFAF4",
    textHex: "#253230",
    secondaryHex: "#58635D",
    swatch: "#285A54",
    buttonTextHex: "#FFFFFF",
    radiusPx: 10,
    layoutVariant: "lodge-wide",
    tagline: "Topographical contour artwork & meandering route through chapters"
  }
};

const LEGACY_DARK_IDS = new Set([
  "night",
  "forest",
  "graphite",
  "blueprint",
  "dusk",
  "deepsea",
  "obsidian",
  "nordic",
  "oxblood"
]);

const LEGACY_LIGHT_IDS = new Set([
  "morning",
  "day",
  "evening",
  "amber",
  "emerald",
  "matcha",
  "coral",
  "violet",
  "sandstone",
  "ink",
  "paper"
]);

/**
 * Migrates any legacy theme ID gracefully to Swiss Grid (light) or Night Transit (dark).
 */
export function migrateThemeId(raw: string | null | undefined): ThemePreference | null {
  if (!raw) return null;
  if (raw === "auto" || raw === "system") return "auto";
  if ((ALL_THEMES as string[]).includes(raw)) return raw as TimeBand;
  if (LEGACY_DARK_IDS.has(raw)) return "night-transit";
  if (LEGACY_LIGHT_IDS.has(raw)) return "swiss-grid";
  return null;
}

export function isDarkTheme(band: TimeBand): boolean {
  return TIME_BANDS[band]?.isDark ?? false;
}

export const WEATHER_LABELS: Record<WeatherCondition, string> = {
  clear: "Sunbeams",
  cloudy: "Overcast Mist",
  rain: "Rainfall",
  snow: "Snowfall",
  storm: "Thunderstorm",
  fog: "Silver Fog",
  sakura: "Sakura Petals",
  aurora: "Aurora Stars",
  unknown: "Off"
};

/**
 * Maps System preference (dark vs light) to Night Transit or Swiss Grid.
 * Also supports hour-based fallback if called directly.
 */
export function getSystemTheme(prefersDark: boolean): TimeBand {
  return prefersDark ? "night-transit" : "swiss-grid";
}

export function getTimeBandForHour(hour: number): TimeBand {
  const normalized = ((Math.floor(hour) % 24) + 24) % 24;
  if (normalized >= 6 && normalized <= 18) return "swiss-grid";
  return "night-transit";
}

export function getDailyVariationIndex(date: Date = new Date()): 0 | 1 | 2 {
  const key = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
  let hash = 0;
  for (let i = 0; i < key.length; i += 1) {
    hash = (hash * 31 + key.charCodeAt(i)) % 997;
  }
  return (hash % 3) as 0 | 1 | 2;
}

export interface DeviceCapabilitySignals {
  prefersReducedMotion: boolean;
  prefersDarkColorScheme?: boolean;
  saveData?: boolean;
  deviceMemoryGb?: number;
  hardwareConcurrency?: number;
  viewportWidth?: number;
  supportsWebGL2?: boolean;
}

export function resolveQualityTier(
  preference: QualityPreference,
  signals: DeviceCapabilitySignals
): ResolvedQualityTier {
  if (signals.prefersReducedMotion) return "low";
  if (preference !== "auto") return preference;
  if (signals.saveData) return "low";

  const lowMem =
    typeof signals.deviceMemoryGb === "number" && signals.deviceMemoryGb <= 2;
  const lowCores =
    typeof signals.hardwareConcurrency === "number" &&
    signals.hardwareConcurrency <= 2;

  if (lowMem || lowCores) return "low";

  const smallViewport =
    typeof signals.viewportWidth === "number" && signals.viewportWidth < 768;

  if (smallViewport || signals.supportsWebGL2 === false) {
    return "balanced";
  }

  return "high";
}

export interface AtmosphereState {
  timeBand: TimeBand;
  themePreference: ThemePreference;
  weather: WeatherCondition;
  weatherEnabled: boolean;
  weatherSource: "off" | "preview" | "live";
  weatherCity: string | null;
  temperatureC: number | null;
  dailyVariant: 0 | 1 | 2;
  qualityPreference: QualityPreference;
  qualityTier: ResolvedQualityTier;
  prefersReducedMotion: boolean;
}

export function composeAtmosphereState(params: {
  hour: number;
  date?: Date;
  themePreference: ThemePreference;
  weatherEnabled: boolean;
  weatherOverride: WeatherCondition | null;
  liveWeather: WeatherCondition;
  weatherCity: string | null;
  temperatureC: number | null;
  qualityPreference: QualityPreference;
  signals: DeviceCapabilitySignals;
}): AtmosphereState {
  const systemBand =
    typeof params.signals.prefersDarkColorScheme === "boolean"
      ? getSystemTheme(params.signals.prefersDarkColorScheme)
      : getTimeBandForHour(params.hour);

  const timeBand =
    params.themePreference === "auto" ? systemBand : params.themePreference;

  let weather: WeatherCondition = "unknown";
  let weatherSource: AtmosphereState["weatherSource"] = "off";

  if (params.weatherEnabled) {
    if (params.weatherOverride && params.weatherOverride !== "unknown") {
      weather = params.weatherOverride;
      weatherSource = "preview";
    } else if (params.liveWeather !== "unknown") {
      weather = params.liveWeather;
      weatherSource = "live";
    }
  }

  return {
    timeBand,
    themePreference: params.themePreference,
    weather,
    weatherEnabled: params.weatherEnabled,
    weatherSource,
    weatherCity: params.weatherCity,
    temperatureC: params.temperatureC,
    dailyVariant: getDailyVariationIndex(params.date),
    qualityPreference: params.qualityPreference,
    qualityTier: resolveQualityTier(params.qualityPreference, params.signals),
    prefersReducedMotion: params.signals.prefersReducedMotion
  };
}
