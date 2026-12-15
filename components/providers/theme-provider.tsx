"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

/**
 * Dark mode (semantic tokens in globals.css) — class strategy so Tailwind's
 * `dark:` variant and the design tokens switch together. No flash on load.
 * A theme toggle (deferred) will call `setTheme` via `next-themes`.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}
