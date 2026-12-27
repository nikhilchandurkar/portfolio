export type TimeBand =
  | "night"
  | "morning"
  | "day"
  | "evening"
  | "amber"
  | "emerald"
  | "matcha"
  | "coral"
  | "violet"
  | "forest"
  | "graphite"
  | "blueprint"
  | "dusk"
  | "sandstone"
  | "deepsea"
  | "ink";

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
  bgHex: string;
  surfaceHex: string;
  textHex: string;
  materialLabel: string;
  tagline: string;
}

export const ALL_THEMES: TimeBand[] = [
  "night",
  "morning",
  "day",
  "evening",
  "amber",
  "emerald",
  "matcha",
  "coral",
  "violet",
  "forest",
  "graphite",
  "blueprint",
  "dusk",
  "sandstone",
  "deepsea",
  "ink"
];

export const TIME_BANDS: Record<TimeBand, TimeBandConfig> = {
  night: {
    id: "night",
    label: "Cosmos",
    windowLabel: "21:00 – 04:59",
    isDark: true,
    swatch: "#69D9FF",
    bgHex: "#080B14",
    surfaceHex: "#111827",
    textHex: "#F3F7FF",
    materialLabel: "Cosmic glass",
    tagline: "Blue glass loop, rose reflection and orbital dots"
  },
  morning: {
    id: "morning",
    label: "Glacier",
    windowLabel: "05:00 – 10:59",
    isDark: false,
    swatch: "#006B78",
    bgHex: "#EFF8FA",
    surfaceHex: "#FFFFFF",
    textHex: "#102E39",
    materialLabel: "Frosted crystal",
    tagline: "Frosted facets and thin contour paths"
  },
  day: {
    id: "day",
    label: "Cobalt",
    windowLabel: "11:00 – 16:59",
    isDark: false,
    swatch: "#214ADB",
    bgHex: "#F5F7FF",
    surfaceHex: "#FFFFFF",
    textHex: "#101D3B",
    materialLabel: "Blue acrylic",
    tagline: "Blue acrylic and precise drafting marks"
  },
  evening: {
    id: "evening",
    label: "Orange",
    windowLabel: "17:00 – 20:59",
    isDark: false,
    swatch: "#A83B0B",
    bgHex: "#FFF4EA",
    surfaceHex: "#FFFCF8",
    textHex: "#352018",
    materialLabel: "Brushed copper",
    tagline: "Brushed copper and bold chapter numerals"
  },
  amber: {
    id: "amber",
    label: "Solar",
    windowLabel: "Preset",
    isDark: false,
    swatch: "#805000",
    bgHex: "#FFFAE5",
    surfaceHex: "#FFFDF7",
    textHex: "#2E250F",
    materialLabel: "Amber lens",
    tagline: "Amber lens, crescent shadows and circular junctions"
  },
  emerald: {
    id: "emerald",
    label: "Emerald",
    windowLabel: "Preset",
    isDark: false,
    swatch: "#00664C",
    bgHex: "#ECF7F2",
    surfaceHex: "#FFFFFF",
    textHex: "#0D3027",
    materialLabel: "Polished jade",
    tagline: "Polished jade and branching veins"
  },
  matcha: {
    id: "matcha",
    label: "Matcha",
    windowLabel: "Preset",
    isDark: false,
    swatch: "#456128",
    bgHex: "#F3F4E8",
    surfaceHex: "#FCFCF5",
    textHex: "#27331F",
    materialLabel: "Sage ceramic",
    tagline: "Sage ceramic and soft paper separators"
  },
  coral: {
    id: "coral",
    label: "Sakura",
    windowLabel: "Preset",
    isDark: false,
    swatch: "#A41D50",
    bgHex: "#FFF4F6",
    surfaceHex: "#FFFCFD",
    textHex: "#391D2B",
    materialLabel: "Rose quartz",
    tagline: "Rose quartz with single petal markers"
  },
  violet: {
    id: "violet",
    label: "Indigo",
    windowLabel: "Preset",
    isDark: false,
    swatch: "#5534B8",
    bgHex: "#F5F3FF",
    surfaceHex: "#FFFFFF",
    textHex: "#241C43",
    materialLabel: "Violet glass",
    tagline: "Layered violet glass and wave contours"
  },
  forest: {
    id: "forest",
    label: "Matrix",
    windowLabel: "Preset",
    isDark: true,
    swatch: "#6EF5AB",
    bgHex: "#07110F",
    surfaceHex: "#10211C",
    textHex: "#E2FAEF",
    materialLabel: "Etched glass",
    tagline: "Etched black glass and stepped traces"
  },
  graphite: {
    id: "graphite",
    label: "Graphite",
    windowLabel: "Preset",
    isDark: true,
    swatch: "#E5E5E5",
    bgHex: "#121212",
    surfaceHex: "#202020",
    textHex: "#F5F5F5",
    materialLabel: "Brushed aluminium",
    tagline: "Brushed aluminium and engraved ticks"
  },
  blueprint: {
    id: "blueprint",
    label: "Blueprint",
    windowLabel: "Preset",
    isDark: true,
    swatch: "#87CEFF",
    bgHex: "#071C39",
    surfaceHex: "#102C51",
    textHex: "#F1F7FF",
    materialLabel: "Hollow wireframe",
    tagline: "Hollow wireframe, faint grid and dimension arrows"
  },
  dusk: {
    id: "dusk",
    label: "Dusk",
    windowLabel: "Preset",
    isDark: true,
    swatch: "#FFAD89",
    bgHex: "#21142B",
    surfaceHex: "#32203E",
    textHex: "#FFF4FC",
    materialLabel: "Plum glass",
    tagline: "Plum glass, peach edge light and sweeping arcs"
  },
  sandstone: {
    id: "sandstone",
    label: "Sandstone",
    windowLabel: "Preset",
    isDark: false,
    swatch: "#804222",
    bgHex: "#FAF3E7",
    surfaceHex: "#FFFDF8",
    textHex: "#32281E",
    materialLabel: "Carved stone",
    tagline: "Carved stone, fine grain and stamped numbers"
  },
  deepsea: {
    id: "deepsea",
    label: "Deep Sea",
    windowLabel: "Preset",
    isDark: true,
    swatch: "#60E9D9",
    bgHex: "#031F29",
    surfaceHex: "#0D323E",
    textHex: "#E8FFFF",
    materialLabel: "Turquoise refraction",
    tagline: "Turquoise refraction and gently curved depth lines"
  },
  ink: {
    id: "ink",
    label: "Ink",
    windowLabel: "Preset",
    isDark: false,
    swatch: "#191919",
    bgHex: "#FCFCFA",
    surfaceHex: "#FFFFFF",
    textHex: "#151515",
    materialLabel: "Black ink outline",
    tagline: "Black ink outline, editorial serif titles and ruled margins"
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
  unknown: "Off"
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
