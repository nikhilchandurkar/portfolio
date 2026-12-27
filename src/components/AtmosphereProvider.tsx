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
  ALL_THEMES,
  composeAtmosphereState,
  type AtmosphereState,
  type DeviceCapabilitySignals,
  type QualityPreference,
  type ThemePreference,
  type WeatherCondition
} from "@/lib/atmosphere";
import { fetchCityWeather, getCoarseCityFromTimeZone } from "@/lib/weather";

const STORAGE_THEME_KEY = "gel-portfolio-theme-pref";
const STORAGE_QUALITY_KEY = "gel-portfolio-quality-pref";
const STORAGE_WEATHER_KEY = "gel-portfolio-weather-pref";

interface StoredWeatherPref {
  enabled: boolean;
  city: string;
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
  themePreference: "night",
  qualityPreference: "auto",
  weatherEnabled: true,
  weatherOverride: "sakura",
  liveWeather: "sakura",
  weatherCity: null,
  temperatureC: null,
  weatherLoading: false,
  weatherError: null,
  signals: { prefersReducedMotion: false }
};

function detectCapabilities(): DeviceCapabilitySignals {
  if (typeof window === "undefined") {
    return { prefersReducedMotion: false };
  }

  const prefersReducedMotion =
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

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

  let themePreference: ThemePreference = "night";
  let qualityPreference: QualityPreference = "auto";
  let weatherEnabled = true;
  let weatherOverride: WeatherCondition | null = "sakura";
  let weatherCity: string | null = getCoarseCityFromTimeZone();

  try {
    const params = new URLSearchParams(window.location.search);
    const urlTheme = params.get("theme") as ThemePreference | null;
    const urlWeather = params.get("weather") as WeatherCondition | null;

    const savedTheme = window.localStorage.getItem(
      STORAGE_THEME_KEY
    ) as ThemePreference | null;
    if (urlTheme && (urlTheme === "auto" || ALL_THEMES.includes(urlTheme))) {
      themePreference = urlTheme;
    } else if (
      savedTheme &&
      (savedTheme === "auto" || ALL_THEMES.includes(savedTheme))
    ) {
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
      if (parsed.city) {
        weatherCity = parsed.city;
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
    // Ignore storage/URL access errors
  }

  clientState = {
    hour: new Date().getHours(),
    themePreference,
    qualityPreference,
    weatherEnabled,
    weatherOverride,
    liveWeather: "clear",
    weatherCity,
    temperatureC: null,
    weatherLoading: false,
    weatherError: null,
    signals: detectCapabilities()
  };

  // Non-blocking background sync with real-time coarse weather (no geolocation prompt)
  if (weatherEnabled && !weatherOverride && weatherCity) {
    void fetchCityWeather(weatherCity).then((res) => {
      if (res && clientState) {
        clientState = {
          ...clientState,
          liveWeather: res.condition === "unknown" ? "clear" : res.condition,
          temperatureC: res.temperatureC,
          weatherCity: res.cityLabel
        };
        emitChange();
      }
    });
  }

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
  setThemePreference: (pref: ThemePreference) => void;
  setQualityPreference: (pref: QualityPreference) => void;
  setWeatherEnabled: (enabled: boolean) => void;
  setWeatherOverride: (condition: WeatherCondition | null) => void;
  applyWeatherCity: (city: string) => Promise<boolean>;
  weatherLoading: boolean;
  weatherError: string | null;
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
    motionMq?.addEventListener?.("change", syncCaps);
    window.addEventListener("resize", syncCaps, { passive: true });

    return () => {
      window.clearInterval(interval);
      motionMq?.removeEventListener?.("change", syncCaps);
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

  const syncShareUrl = useCallback((theme: ThemePreference, weather: WeatherCondition | null) => {
    try {
      const url = new URL(window.location.href);
      if (theme && theme !== "auto") {
        url.searchParams.set("theme", theme);
      } else {
        url.searchParams.delete("theme");
      }
      if (weather && weather !== "unknown") {
        url.searchParams.set("weather", weather);
      } else {
        url.searchParams.delete("weather");
      }
      window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch {
      // Ignore history mutation errors in tests/sandboxes
    }
  }, []);

  const setThemePreference = useCallback((pref: ThemePreference) => {
    updateClientState((prev) => {
      syncShareUrl(pref, prev.weatherOverride);
      return { ...prev, themePreference: pref };
    });
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("portfolio-atmosphere-shift"));
    }
    try {
      if (pref === "auto") {
        window.localStorage.removeItem(STORAGE_THEME_KEY);
      } else {
        window.localStorage.setItem(STORAGE_THEME_KEY, pref);
      }
    } catch {
      // Ignore storage failures
    }
  }, [syncShareUrl]);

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
          city: prev.weatherCity ?? "",
          override: prev.weatherOverride
        });
        return { ...prev, weatherEnabled: enabled, weatherError: null };
      });
    },
    [persistWeatherPref]
  );

  const setWeatherOverride = useCallback(
    (condition: WeatherCondition | null) => {
      const enabled = condition !== "unknown";
      updateClientState((prev) => {
        persistWeatherPref({
          enabled,
          city: prev.weatherCity ?? "",
          override: condition
        });
        syncShareUrl(prev.themePreference, condition);
        return {
          ...prev,
          weatherOverride: condition,
          weatherEnabled: enabled,
          weatherError: null
        };
      });
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("portfolio-atmosphere-shift"));
      }
    },
    [persistWeatherPref, syncShareUrl]
  );

  const applyWeatherCity = useCallback(
    async (city: string): Promise<boolean> => {
      const cleaned = city.trim();
      if (!cleaned) {
        updateClientState((prev) => ({
          ...prev,
          weatherError: "Enter a city name such as Pune or Nagpur."
        }));
        return false;
      }

      updateClientState((prev) => ({
        ...prev,
        weatherLoading: true,
        weatherError: null
      }));

      const result = await fetchCityWeather(cleaned);
      if (!result) {
        updateClientState((prev) => ({
          ...prev,
          weatherLoading: false,
          weatherError: "Could not load weather right now."
        }));
        return false;
      }

      updateClientState((prev) => ({
        ...prev,
        weatherLoading: false,
        weatherOverride: null,
        weatherEnabled: true,
        liveWeather: result.condition === "unknown" ? "clear" : result.condition,
        temperatureC: result.temperatureC,
        weatherCity: result.cityLabel
      }));

      persistWeatherPref({
        enabled: true,
        city: result.cityLabel,
        override: null
      });
      return true;
    },
    [persistWeatherPref]
  );

  const resetAutoAtmosphere = useCallback(() => {
    const defaultCity = getCoarseCityFromTimeZone();
    try {
      window.localStorage.removeItem(STORAGE_THEME_KEY);
      window.localStorage.removeItem(STORAGE_QUALITY_KEY);
      window.localStorage.removeItem(STORAGE_WEATHER_KEY);
    } catch {
      // Ignore
    }
    updateClientState((prev) => ({
      ...prev,
      themePreference: "auto",
      qualityPreference: "auto",
      weatherEnabled: true,
      weatherOverride: null,
      liveWeather: "clear",
      weatherCity: defaultCity,
      temperatureC: null,
      weatherError: null
    }));
    void fetchCityWeather(defaultCity).then((res) => {
      if (res && clientState) {
        clientState = {
          ...clientState,
          liveWeather: res.condition === "unknown" ? "clear" : res.condition,
          temperatureC: res.temperatureC,
          weatherCity: res.cityLabel
        };
        emitChange();
      }
    });
  }, []);

  const value = useMemo<AtmosphereContextValue>(
    () => ({
      atmosphere,
      setThemePreference,
      setQualityPreference,
      setWeatherEnabled,
      setWeatherOverride,
      applyWeatherCity,
      weatherLoading: snapshot.weatherLoading,
      weatherError: snapshot.weatherError,
      resetAutoAtmosphere
    }),
    [
      atmosphere,
      setThemePreference,
      setQualityPreference,
      setWeatherEnabled,
      setWeatherOverride,
      applyWeatherCity,
      snapshot.weatherLoading,
      snapshot.weatherError,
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
