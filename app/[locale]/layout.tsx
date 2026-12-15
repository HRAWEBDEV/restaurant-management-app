import { hasLocale, type Locale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import { cn } from "@/lib/utils";
import { getLocaleMetadata } from "@/i18n/locale-metadata";
import { DirectionProvider } from "@/components/providers/direction-provider";
import { QueryProvider } from "@/components/providers/query-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { TooltipProvider } from "@/components/providers/tooltip-provider";
import "../globals.css";

/**
 * Locale fonts (decision 01): fa gets IRANSansWebFaNum (local, woff2),
 * en gets Roboto variable (local), and Geist Mono covers code/monospace
 * for both. The per-locale `--font-sans` override on `<html>` points
 * Tailwind's `font-sans` stack at the right face.
 */
const iranSans = localFont({
  src: [
    {
      path: "../../public/fonts/fa/sans/IRANSansWebFaNum-UltraLight.woff2",
      weight: "200",
      style: "normal",
    },
    {
      path: "../../public/fonts/fa/sans/IRANSansWebFaNum-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/fa/sans/IRANSansWebFaNum.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/fa/sans/IRANSansWebFaNum-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/fa/sans/IRANSansWebFaNum-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/fa/sans/IRANSansWebFaNum-Black.woff2",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-iran-sans",
});

const roboto = localFont({
  src: "../../public/fonts/en/roboto/Roboto-VariableFont_wdth,wght.ttf",
  weight: "100 900",
  variable: "--font-roboto",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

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
      suppressHydrationWarning
      style={
        {
          "--font-sans": locale === "fa" ? "var(--font-iran-sans)" : "var(--font-roboto)",
        } as React.CSSProperties
      }
      className={cn(
        "h-full",
        "antialiased",
        "font-sans",
        iranSans.variable,
        roboto.variable,
        geistMono.variable,
      )}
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
