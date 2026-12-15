import { hasLocale, type Locale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getLocaleMetadata } from "@/i18n/locale-metadata";
import { DirectionProvider } from "@/components/providers/direction-provider";
import { QueryProvider } from "@/components/providers/query-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { TooltipProvider } from "@/components/providers/tooltip-provider";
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
    <html
      lang={locale}
      dir={metadata.direction}
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <NextIntlClientProvider>
          <DirectionProvider direction={metadata.direction}>
            <ThemeProvider>
              <TooltipProvider>
                <QueryProvider>{children}</QueryProvider>
              </TooltipProvider>
            </ThemeProvider>
          </DirectionProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

export function generateStaticParams(): { locale: Locale }[] {
  return [{ locale: "en" }, { locale: "fa" }];
}
