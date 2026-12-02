import { cache } from "react";
import { DEFAULT_LOCALE, isLocale, type Locale } from "./config";

/** SystemConfig key holding the administrator-selected site default. */
export const DEFAULT_LOCALE_CONFIG_KEY = "default_locale";

/**
 * The language used when neither an account preference nor a browser choice is
 * available. Falls back to the built-in English catalog when the setting is
 * missing or unsupported.
 */
export const getDefaultLocale = cache(async (): Promise<Locale> => {
  try {
    // Loaded lazily so importing request translation helpers never opens the
    // database connection on its own.
    const { getSystemConfigMap } = await import("@/lib/config");
    const value = (await getSystemConfigMap())[DEFAULT_LOCALE_CONFIG_KEY];
    return isLocale(value) ? value : DEFAULT_LOCALE;
  } catch {
    // Locale resolution must never break rendering or outbound messages; the
    // built-in English catalog is the documented fallback when config is unreadable.
    return DEFAULT_LOCALE;
  }
});
