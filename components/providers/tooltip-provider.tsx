"use client";

import { TooltipProvider as UiTooltipProvider } from "@/components/ui/tooltip";

/**
 * App-wide tooltip defaults — one provider at the layout root so individual
 * `Tooltip` consumers never mount their own `TooltipProvider`.
 */
export function TooltipProvider({ children }: { children: React.ReactNode }) {
  return <UiTooltipProvider>{children}</UiTooltipProvider>;
}
