/**
 * Per-locale metadata registry — decision 01 ("Per-locale metadata registry").
 * Direction, calendar, and digit behavior are declared here once and consumed by
 * the formatting utils (utils/format) and the locale layout.
 */

export const locales = ["en", "fa"] as const;
export type Locale = (typeof locales)[number];

export interface LocaleMetadata {
  /** HTML dir value for `<html dir>`. */
  direction: "ltr" | "rtl";
  /** Calendar identifier for Intl.DateTimeFormat (display only — data stays ISO Gregorian). */
  calendar: string;
  /** Intl numbering system; decision 01: Latin digits everywhere, including fa. */
  numbering: string;
}

export const localeMetadata: Record<Locale, LocaleMetadata> = {
  en: { direction: "ltr", calendar: "gregory", numbering: "latn" },
  fa: { direction: "rtl", calendar: "persian", numbering: "latn" },
};

export function getLocaleMetadata(locale: string): LocaleMetadata {
  return localeMetadata[locale as Locale] ?? localeMetadata.en;
}

/** Type augmentation source for typed next-intl messages. */
