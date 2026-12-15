import * as rootParams from "next/root-params";
import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "./routing";

/**
 * Per-request message loading — merges the locale's namespace files
 * (decision 01, "Message organization").
 */
export default getRequestConfig(async ({ locale }) => {
  if (!locale) {
    const paramValue = await rootParams.locale();
    if (hasLocale(routing.locales, paramValue)) {
      locale = paramValue;
    } else {
      notFound();
    }
  }

  const namespaces: Promise<Record<string, unknown>>[] = [
    import(`@/messages/${locale}/common.json`).then((m) => m.default),
    import(`@/messages/${locale}/auth.json`).then((m) => m.default),
  ];

  const loaded = await Promise.all(namespaces);

  return {
    locale,
    messages: loaded.reduce<Record<string, unknown>>(
      (acc, namespace) => ({ ...acc, ...namespace }),
      {},
    ),
  };
});
