import { hasLocale, type Locale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getLocaleMetadata } from "@/i18n/locale-metadata";
import { QueryProvider } from "@/components/providers/query-provider";
import "../globals.css";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

/**
 * Locale root layout (decisions 01/02): html lang/dir from the locale,
 * global providers. Tenant hydration and shells live deeper
 * (decisions 08/15) — not part of this scaffold.
 */
export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(["en", "fa"] as const, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const metadata = getLocaleMetadata(locale);

  return (
    <html lang={locale} dir={metadata.direction} className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <NextIntlClientProvider>
          <QueryProvider>{children}</QueryProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

export function generateStaticParams(): { locale: Locale }[] {
  return [{ locale: "en" }, { locale: "fa" }];
}
