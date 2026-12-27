import type { WeatherCondition } from "./atmosphere";

export interface WeatherResult {
  condition: WeatherCondition;
  temperatureC: number | null;
  cityLabel: string;
  fetchedAt: number;
}

const CACHE_KEY = "gel-portfolio-weather-cache-v1";
const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes

/**
 * Maps WMO Weather interpretation codes (Open-Meteo) to normalized WeatherCondition.
 */
export function mapWmoCodeToWeather(code: number): WeatherCondition {
  if (code === 0 || code === 1) return "clear";
  if (code === 2 || code === 3) return "cloudy";
  if (code === 45 || code === 48) return "fog";
  if (
    (code >= 51 && code <= 67) ||
    (code >= 80 && code <= 82)
  ) {
    return "rain";
  }
  if (
    (code >= 71 && code <= 77) ||
    code === 85 ||
    code === 86
  ) {
    return "snow";
  }
  if (code >= 95 && code <= 99) return "storm";
  return "unknown";
}

function readCachedWeather(cityQuery: string): WeatherResult | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as WeatherResult & { query?: string };
    if (
      parsed.query?.toLowerCase() === cityQuery.trim().toLowerCase() &&
      Date.now() - parsed.fetchedAt < CACHE_TTL_MS
    ) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

function writeCachedWeather(cityQuery: string, result: WeatherResult): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ ...result, query: cityQuery.trim() })
    );
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

const TIMEZONE_CITY_FALLBACKS: Record<string, string> = {
  "Asia/Kolkata": "Pune",
  "Asia/Calcutta": "Pune",
  "Asia/Mumbai": "Mumbai",
  "Asia/Delhi": "New Delhi",
  "Asia/Dubai": "Dubai",
  "Asia/Singapore": "Singapore",
  "Asia/Tokyo": "Tokyo",
  "Europe/London": "London",
  "Europe/Berlin": "Berlin",
  "Europe/Paris": "Paris",
  "America/New_York": "New York",
  "America/Chicago": "Chicago",
  "America/Los_Angeles": "San Francisco",
  "Australia/Sydney": "Sydney"
};

/**
 * Infers a coarse regional city solely from the browser's IANA time zone
 * (zero geolocation permission prompt or IP tracking).
 */
export function getCoarseCityFromTimeZone(): string {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && TIMEZONE_CITY_FALLBACKS[tz]) {
      return TIMEZONE_CITY_FALLBACKS[tz];
    }
    if (tz && tz.includes("/")) {
      const part = tz.split("/").pop()?.replace(/_/g, " ").trim();
      if (part) return part;
    }
  } catch {
    // Ignore Intl errors
  }
  return "Pune";
}

/**
 * Opt-in, keyless, non-blocking city weather lookup via Open-Meteo.
 * Never requests browser geolocation and always fails softly to "unknown".
 */
export async function fetchCityWeather(
  cityQuery: string,
  timeoutMs = 4500
): Promise<WeatherResult | null> {
  const trimmed = cityQuery.trim();
  if (!trimmed) return null;

  const cached = readCachedWeather(trimmed);
  if (cached) return cached;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
        trimmed
      )}&count=1&language=en&format=json`,
      { signal: controller.signal }
    );
    if (!geoRes.ok) return null;

    const geoData = (await geoRes.json()) as {
      results?: Array<{
        name: string;
        country?: string;
        latitude: number;
        longitude: number;
      }>;
    };

    const place = geoData.results?.[0];
    if (!place) return null;

    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,weather_code`,
      { signal: controller.signal }
    );
    if (!weatherRes.ok) return null;

    const weatherData = (await weatherRes.json()) as {
      current?: {
        temperature_2m?: number;
        weather_code?: number;
      };
    };

    const code = weatherData.current?.weather_code;
    const temp = weatherData.current?.temperature_2m;

    const result: WeatherResult = {
      condition: typeof code === "number" ? mapWmoCodeToWeather(code) : "unknown",
      temperatureC: typeof temp === "number" ? Math.round(temp) : null,
      cityLabel: place.country ? `${place.name}, ${place.country}` : place.name,
      fetchedAt: Date.now()
    };

    writeCachedWeather(trimmed, result);
    return result;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
