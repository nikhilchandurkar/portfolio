export type TimeBand =
  | "morning"
  | "day"
  | "evening"
  | "night"
  | "amber"
  | "emerald"
  | "matcha"
  | "coral"
  | "violet"
  | "forest";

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
  label: string;
  windowLabel: string;
  isDark: boolean;
  swatch: string;
  tagline: string;
}

export const ALL_THEMES: TimeBand[] = [
  "morning",
  "day",
  "evening",
  "amber",
  "emerald",
  "matcha",
  "coral",
  "violet",
  "night",
  "forest"
];

export const TIME_BANDS: Record<TimeBand, TimeBandConfig> = {
  night: {
    id: "night",
    label: "Cosmos",
    windowLabel: "21:00 – 04:59",
    isDark: true,
    swatch: "#38bdf8",
    tagline: "Midnight cosmos, starlight & rose-cyan"
  },
  forest: {
    id: "forest",
    label: "Matrix",
    windowLabel: "Preset",
    isDark: true,
    swatch: "#34d399",
    tagline: "Obsidian pine terminal & neon jade"
  },
  morning: {
    id: "morning",
    label: "Glacier",
    windowLabel: "05:00 – 10:59",
    isDark: false,
    swatch: "#0f766e",
    tagline: "Crisp mineral teal & morning frost"
  },
  day: {
    id: "day",
    label: "Cobalt",
    windowLabel: "11:00 – 16:59",
    isDark: false,
    swatch: "#1d4ed8",
    tagline: "Architectural alabaster & electric cobalt"
  },
  evening: {
    id: "evening",
    label: "Orange",
    windowLabel: "17:00 – 20:59",
    isDark: false,
    swatch: "#c2410c",
    tagline: "Burnt ember dusk & stone paper"
  },
  amber: {
    id: "amber",
    label: "Solar",
    windowLabel: "Preset",
    isDark: false,
    swatch: "#b45309",
    tagline: "Warm honey amber & crisp charcoal"
  },
  emerald: {
    id: "emerald",
    label: "Emerald",
    windowLabel: "Preset",
    isDark: false,
    swatch: "#047857",
    tagline: "Botanical jade stone & ink contrast"
  },
  matcha: {
    id: "matcha",
    label: "Matcha",
    windowLabel: "Preset",
    isDark: false,
    swatch: "#4d7c0f",
    tagline: "Organic sage parchment & deep moss"
  },
  coral: {
    id: "coral",
    label: "Sakura",
    windowLabel: "Preset",
    isDark: false,
    swatch: "#be123c",
    tagline: "Blush mineral paper & crimson ink"
  },
  violet: {
    id: "violet",
    label: "Indigo",
    windowLabel: "Preset",
    isDark: false,
    swatch: "#6d28d9",
    tagline: "Archival violet silk & razor indigo"
  }
};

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
  unknown: "Neutral"
};

export function getTimeBandForHour(hour: number): TimeBand {
  const normalized = ((Math.floor(hour) % 24) + 24) % 24;
  if (normalized >= 5 && normalized <= 10) return "morning";
  if (normalized >= 11 && normalized <= 16) return "day";
  if (normalized >= 17 && normalized <= 20) return "evening";
  return "night";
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
  const autoBand = getTimeBandForHour(params.hour);
  const timeBand =
    params.themePreference === "auto" ? autoBand : params.themePreference;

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
