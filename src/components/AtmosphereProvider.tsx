"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore
} from "react";
import {
  DEFAULT_THEME,
  composeAtmosphereState,
  migrateThemeId,
  type AtmosphereState,
  type DeviceCapabilitySignals,
  type QualityPreference,
  type ThemePreference,
  type WeatherCondition
} from "@/lib/atmosphere";

const STORAGE_THEME_KEY = "gel-portfolio-theme-pref";
const STORAGE_QUALITY_KEY = "gel-portfolio-quality-pref";
const STORAGE_WEATHER_KEY = "gel-portfolio-weather-pref";

interface StoredWeatherPref {
  enabled: boolean;
  override: WeatherCondition | null;
}

interface ClientStoreSnapshot {
  hour: number;
  themePreference: ThemePreference;
  qualityPreference: QualityPreference;
  weatherEnabled: boolean;
  weatherOverride: WeatherCondition | null;
  liveWeather: WeatherCondition;
  weatherCity: string | null;
  temperatureC: number | null;
  weatherLoading: boolean;
  weatherError: string | null;
  signals: DeviceCapabilitySignals;
}

export const SERVER_SNAPSHOT: ClientStoreSnapshot = {
  hour: 14,
  themePreference: DEFAULT_THEME,
  qualityPreference: "auto",
  weatherEnabled: false,
  weatherOverride: null,
  liveWeather: "unknown",
  weatherCity: null,
  temperatureC: null,
  weatherLoading: false,
  weatherError: null,
  signals: { prefersReducedMotion: false, prefersDarkColorScheme: false }
};

function detectCapabilities(): DeviceCapabilitySignals {
  if (typeof window === "undefined") {
    return { prefersReducedMotion: false, prefersDarkColorScheme: false };
  }

  const prefersReducedMotion =
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  const prefersDarkColorScheme =
    window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;

  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean };
    deviceMemory?: number;
  };

  let supportsWebGL2 = false;
  try {
    const canvas = document.createElement("canvas");
    supportsWebGL2 = Boolean(canvas.getContext("webgl2"));
  } catch {
    supportsWebGL2 = false;
  }

  return {
    prefersReducedMotion,
    prefersDarkColorScheme,
    saveData: nav.connection?.saveData,
    deviceMemoryGb: nav.deviceMemory,
    hardwareConcurrency: navigator.hardwareConcurrency,
    viewportWidth: window.innerWidth,
    supportsWebGL2
  };
}

let clientState: ClientStoreSnapshot | null = null;
const listeners = new Set<() => void>();

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

function initClientSnapshot(): ClientStoreSnapshot {
  if (clientState) return clientState;

  let themePreference: ThemePreference = DEFAULT_THEME;
  let qualityPreference: QualityPreference = "auto";
  let weatherEnabled = false;
  let weatherOverride: WeatherCondition | null = null;

  try {
    const params = new URLSearchParams(window.location.search);
    const urlTheme = migrateThemeId(params.get("theme"));
    const savedTheme = migrateThemeId(window.localStorage.getItem(STORAGE_THEME_KEY));
    const urlWeather = params.get("weather") as WeatherCondition | null;

    if (urlTheme) {
      themePreference = urlTheme;
    } else if (savedTheme) {
      themePreference = savedTheme;
    }

    const savedQuality = window.localStorage.getItem(
      STORAGE_QUALITY_KEY
    ) as QualityPreference | null;
    if (
      savedQuality &&
      ["auto", "high", "balanced", "low"].includes(savedQuality)
    ) {
      qualityPreference = savedQuality;
    }

    const savedWeatherRaw = window.localStorage.getItem(STORAGE_WEATHER_KEY);
    if (savedWeatherRaw) {
      const parsed = JSON.parse(savedWeatherRaw) as Partial<StoredWeatherPref>;
      if (typeof parsed.enabled === "boolean") {
        weatherEnabled = parsed.enabled;
      }
      if ("override" in parsed) {
        weatherOverride = parsed.override ?? null;
      }
    }

    if (
      urlWeather &&
      ["clear", "cloudy", "rain", "snow", "storm", "fog", "sakura", "aurora"].includes(urlWeather)
    ) {
      weatherOverride = urlWeather;
      weatherEnabled = true;
    }
  } catch {
    // Ignore storage/URL errors
  }

  clientState = {
    hour: new Date().getHours(),
    themePreference,
    qualityPreference,
    weatherEnabled,
    weatherOverride,
    liveWeather: "unknown",
    weatherCity: null,
    temperatureC: null,
    weatherLoading: false,
    weatherError: null,
    signals: detectCapabilities()
  };

  return clientState;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): ClientStoreSnapshot {
  if (typeof window === "undefined") return SERVER_SNAPSHOT;
  return initClientSnapshot();
}

function getServerSnapshot(): ClientStoreSnapshot {
  return SERVER_SNAPSHOT;
}

function updateClientState(
  updater: (prev: ClientStoreSnapshot) => ClientStoreSnapshot
) {
  const prev = getSnapshot();
  clientState = updater(prev);
  emitChange();
}

interface AtmosphereContextValue {
  atmosphere: AtmosphereState;
  setThemePreference: (pref: ThemePreference, persist?: boolean) => void;
  setQualityPreference: (pref: QualityPreference) => void;
  setWeatherEnabled: (enabled: boolean) => void;
  setWeatherOverride: (condition: WeatherCondition | null, persist?: boolean) => void;
  resetAutoAtmosphere: () => void;
}

const AtmosphereContext = createContext<AtmosphereContextValue | null>(null);

export function AtmosphereProvider({ children }: { children: React.ReactNode }) {
  const snapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  useEffect(() => {
    const syncHour = () => {
      const nextHour = new Date().getHours();
      if (clientState && clientState.hour !== nextHour) {
        updateClientState((prev) => ({ ...prev, hour: nextHour }));
      }
    };
    const syncCaps = () => {
      updateClientState((prev) => ({
        ...prev,
        signals: detectCapabilities()
      }));
    };

    const interval = window.setInterval(syncHour, 60_000);
    const motionMq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const schemeMq = window.matchMedia?.("(prefers-color-scheme: dark)");
    motionMq?.addEventListener?.("change", syncCaps);
    schemeMq?.addEventListener?.("change", syncCaps);
    window.addEventListener("resize", syncCaps, { passive: true });

    return () => {
      window.clearInterval(interval);
      motionMq?.removeEventListener?.("change", syncCaps);
      schemeMq?.removeEventListener?.("change", syncCaps);
      window.removeEventListener("resize", syncCaps);
    };
  }, []);

  const atmosphere = useMemo(
    () =>
      composeAtmosphereState({
        hour: snapshot.hour,
        themePreference: snapshot.themePreference,
        weatherEnabled: snapshot.weatherEnabled,
        weatherOverride: snapshot.weatherOverride,
        liveWeather: snapshot.liveWeather,
        weatherCity: snapshot.weatherCity,
        temperatureC: snapshot.temperatureC,
        qualityPreference: snapshot.qualityPreference,
        signals: snapshot.signals
      }),
    [snapshot]
  );

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = atmosphere.timeBand;
    root.dataset.weather = atmosphere.weather;
    root.dataset.variant = String(atmosphere.dailyVariant);
    root.dataset.quality = atmosphere.qualityTier;
    root.dataset.reducedMotion = String(atmosphere.prefersReducedMotion);
  }, [atmosphere]);

  const persistWeatherPref = useCallback((next: StoredWeatherPref) => {
    try {
      window.localStorage.setItem(STORAGE_WEATHER_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage failures
    }
  }, []);

  const setThemePreference = useCallback((pref: ThemePreference, persist = true) => {
    updateClientState((prev) => ({ ...prev, themePreference: pref }));
    if (persist) {
      try {
        window.localStorage.setItem(STORAGE_THEME_KEY, pref);
      } catch {
        // Ignore storage failures
      }
    }
  }, []);

  const setQualityPreference = useCallback((pref: QualityPreference) => {
    updateClientState((prev) => ({ ...prev, qualityPreference: pref }));
    try {
      if (pref === "auto") {
        window.localStorage.removeItem(STORAGE_QUALITY_KEY);
      } else {
        window.localStorage.setItem(STORAGE_QUALITY_KEY, pref);
      }
    } catch {
      // Ignore storage failures
    }
  }, []);

  const setWeatherEnabled = useCallback(
    (enabled: boolean) => {
      updateClientState((prev) => {
        persistWeatherPref({
          enabled,
          override: prev.weatherOverride
        });
        return { ...prev, weatherEnabled: enabled };
      });
    },
    [persistWeatherPref]
  );

  const setWeatherOverride = useCallback(
    (condition: WeatherCondition | null, persist = true) => {
      const enabled = Boolean(condition && condition !== "unknown");
      updateClientState((prev) => {
        if (persist) {
          persistWeatherPref({
            enabled,
            override: condition
          });
        }
        return {
          ...prev,
          weatherOverride: condition,
          weatherEnabled: enabled
        };
      });
    },
    [persistWeatherPref]
  );

  const resetAutoAtmosphere = useCallback(() => {
    try {
      window.localStorage.setItem(STORAGE_THEME_KEY, "auto");
      window.localStorage.removeItem(STORAGE_QUALITY_KEY);
      window.localStorage.removeItem(STORAGE_WEATHER_KEY);
    } catch {
      // Ignore
    }
    updateClientState((prev) => ({
      ...prev,
      themePreference: "auto",
      qualityPreference: "auto",
      weatherEnabled: false,
      weatherOverride: null,
      liveWeather: "unknown"
    }));
  }, []);

  const value = useMemo<AtmosphereContextValue>(
    () => ({
      atmosphere,
      setThemePreference,
      setQualityPreference,
      setWeatherEnabled,
      setWeatherOverride,
      resetAutoAtmosphere
    }),
    [
      atmosphere,
      setThemePreference,
      setQualityPreference,
      setWeatherEnabled,
      setWeatherOverride,
      resetAutoAtmosphere
    ]
  );

  return (
    <AtmosphereContext.Provider value={value}>
      {children}
    </AtmosphereContext.Provider>
  );
}

export function useAtmosphere(): AtmosphereContextValue {
  const ctx = useContext(AtmosphereContext);
  if (!ctx) {
    throw new Error("useAtmosphere must be used inside AtmosphereProvider");
  }
  return ctx;
}
