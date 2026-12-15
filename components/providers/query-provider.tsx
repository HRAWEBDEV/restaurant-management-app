"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";

/**
 * TanStack Query provider (decision 04) — client cache for all engine data.
 * Query keys are workspace-prefixed (`["ws", workspaceId, ...]`, decision 08);
 * the realtime invalidation map (deferred item 9) consumes them later.
 */
export function QueryProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 30_000,
            retry: (failureCount, error) => {
              // Engine business errors (4xx) are not retried — they are UI state
              // (decision 14). Only transient failures retry.
              const status = (error as { status?: number })?.status ?? 0;
              if (status >= 400 && status < 500) return false;
              return failureCount < 2;
            },
          },
        },
      }),
  );

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
