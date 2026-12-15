import { getLocaleMetadata } from "@/i18n/locale-metadata";

/**
 * Formatting facade (decision 10): the only place money, dates, quantities,
 * and percents are rendered. Components use these (or the useFormat facade
 * later) — never Intl or date-fns directly. Data boundary stays ISO/integer.
 */

type LocaleTag = string;

function tagged(locale: string): LocaleTag {
  const { numbering } = getLocaleMetadata(locale);
  return `${locale}-u-nu-${numbering}`;
}

/**
 * Engine money rule: `amountMinor` is integer minor units; `minorUnits` is the
 * ISO-4217 exponent from the response (USD 2, IRR 0, BHD 3).
 */
export function formatMoney(
  amountMinor: number,
  currency: string,
  minorUnits: number,
  locale: string,
): string {
  const formatter = new Intl.NumberFormat(tagged(locale), {
    style: "currency",
    currency,
    minimumFractionDigits: minorUnits,
    maximumFractionDigits: minorUnits,
  });
  return formatter.format(amountMinor / 10 ** minorUnits);
}

/** Dates arrive ISO; calendar comes from the locale registry, time zone from the workspace. */
export function formatDate(value: Date | string, locale: string, timeZone: string): string {
  const { calendar } = getLocaleMetadata(locale);
  return new Intl.DateTimeFormat(tagged(locale), {
    calendar,
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(value));
}

export function formatDateTime(value: Date | string, locale: string, timeZone: string): string {
  const { calendar } = getLocaleMetadata(locale);
  return new Intl.DateTimeFormat(tagged(locale), {
    calendar,
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

export function formatTime(value: Date | string, locale: string, timeZone: string): string {
  return new Intl.DateTimeFormat(tagged(locale), {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

/** Engine quantities are numeric(14,4); trailing zeros are trimmed by the formatter. */
export function formatQuantity(value: number, locale: string, maxFractionDigits = 4): string {
  return new Intl.NumberFormat(tagged(locale), {
    maximumFractionDigits: maxFractionDigits,
  }).format(value);
}

/** Engine percents are basis points (5000 = 50%). */
export function formatPercent(basisPoints: number, locale: string): string {
  return new Intl.NumberFormat(tagged(locale), {
    style: "percent",
    maximumFractionDigits: 2,
  }).format(basisPoints / 10_000);
}
