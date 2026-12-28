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
  getSystemTheme,
  migrateThemeId,
  type AtmosphereState,
  type ThemePreference
} from "@/lib/atmosphere";

const STORAGE_THEME_KEY = "portfolio-theme";

interface ClientSnapshot {
  themePreference: ThemePreference;
  prefersDark: boolean;
  prefersReducedMotion: boolean;
}

const SERVER_SNAPSHOT: ClientSnapshot = {
  themePreference: DEFAULT_THEME,
  prefersDark: false,
  prefersReducedMotion: false
};

let clientState: ClientSnapshot | null = null;
const listeners = new Set<() => void>();

function emitChange() {
  for (const listener of listeners) listener();
}

function readSignals() {
  if (typeof window === "undefined") {
    return { prefersDark: false, prefersReducedMotion: false };
  }
  return {
    prefersDark: window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false,
    prefersReducedMotion: window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false
  };
}

function initClient(): ClientSnapshot {
  if (clientState) return clientState;
  let themePreference: ThemePreference = DEFAULT_THEME;
  try {
    const saved = migrateThemeId(window.localStorage.getItem(STORAGE_THEME_KEY));
    if (saved) themePreference = saved;
  } catch {
    // Ignore storage errors
  }
  const sig = readSignals();
  clientState = {
    themePreference,
    prefersDark: sig.prefersDark,
    prefersReducedMotion: sig.prefersReducedMotion
  };
  return clientState;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  if (typeof window === "undefined") return SERVER_SNAPSHOT;
  return initClient();
}

function getServerSnapshot() {
  return SERVER_SNAPSHOT;
}

interface AtmosphereContextValue {
  atmosphere: AtmosphereState;
  setThemePreference: (pref: ThemePreference) => void;
  toggleTheme: () => void;
}

const AtmosphereContext = createContext<AtmosphereContextValue | null>(null);

export function AtmosphereProvider({ children }: { children: React.ReactNode }) {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    const sync = () => {
      if (!clientState) return;
      const sig = readSignals();
      clientState = {
        ...clientState,
        prefersDark: sig.prefersDark,
        prefersReducedMotion: sig.prefersReducedMotion
      };
      emitChange();
    };
    const darkMq = window.matchMedia?.("(prefers-color-scheme: dark)");
    const motionMq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    darkMq?.addEventListener?.("change", sync);
    motionMq?.addEventListener?.("change", sync);
    return () => {
      darkMq?.removeEventListener?.("change", sync);
      motionMq?.removeEventListener?.("change", sync);
    };
  }, []);

  const atmosphere = useMemo<AtmosphereState>(() => {
    const timeBand =
      snapshot.themePreference === "auto"
        ? getSystemTheme(snapshot.prefersDark)
        : snapshot.themePreference;
    return {
      timeBand,
      themePreference: snapshot.themePreference,
      prefersReducedMotion: snapshot.prefersReducedMotion
    };
  }, [snapshot]);

  useEffect(() => {
    document.documentElement.dataset.theme = atmosphere.timeBand;
  }, [atmosphere.timeBand]);

  const setThemePreference = useCallback((pref: ThemePreference) => {
    const prev = getSnapshot();
    clientState = { ...prev, themePreference: pref };
    emitChange();
    try {
      window.localStorage.setItem(STORAGE_THEME_KEY, pref);
    } catch {
      // Ignore storage failures
    }
  }, []);

  const toggleTheme = useCallback(() => {
    const next = atmosphere.timeBand === "dark" ? "light" : "dark";
    setThemePreference(next);
  }, [atmosphere.timeBand, setThemePreference]);

  const value = useMemo(
    () => ({ atmosphere, setThemePreference, toggleTheme }),
    [atmosphere, setThemePreference, toggleTheme]
  );

  return <AtmosphereContext.Provider value={value}>{children}</AtmosphereContext.Provider>;
}

export function useAtmosphere(): AtmosphereContextValue {
  const ctx = useContext(AtmosphereContext);
  if (!ctx) throw new Error("useAtmosphere must be used inside AtmosphereProvider");
  return ctx;
}
