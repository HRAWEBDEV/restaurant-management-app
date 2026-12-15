"use client";

import { DirectionProvider as BaseDirectionProvider } from "@/components/ui/direction";
import type { LocaleMetadata } from "@/i18n/locale-metadata";

/**
 * Base UI direction context (decision 01) — feeds every overlay that portals
 * out of the DOM tree (tooltips, dialogs, popovers) so their start/end
 * logic follows the locale's `dir` set on `<html>`. The value comes from the
 * per-locale metadata registry, same source the locale layout uses.
 */
export function DirectionProvider({
  direction,
  children,
}: {
  direction: LocaleMetadata["direction"];
  children: React.ReactNode;
}) {
  return <BaseDirectionProvider direction={direction}>{children}</BaseDirectionProvider>;
}
