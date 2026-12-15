"use client";

import { useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import type { UseFormReturn } from "react-hook-form";
import { useRouter } from "@/i18n/navigation";
import { ApiError } from "@/services/api-error";
import { listReachableWorkspaces, signInWithEmail } from "@/services/auth";
import type { SignInFormValues } from "../schemas/sign-in-schema";

/** Relative-path guard: same-origin paths only, no protocol-relative URLs. */
function sanitizeRedirect(redirectTo: string | undefined): string | undefined {
  return redirectTo && /^\/(?!\/)/.test(redirectTo) ? redirectTo : undefined;
}

/**
 * Sign-in mutation (decision 13): pending state from `isPending`, form errors
 * flow back through RHF, success side-effects (navigation) live here —
 * components only call `mutate`.
 *
 * Destination (decision 07, returning user): the `redirectTo` URL param when
 * present (proxy-composed), otherwise the first reachable workspace.
 */
export function useSignInMutation(form: UseFormReturn<SignInFormValues>, redirectTo?: string) {
  const t = useTranslations("Auth.signIn");
  const router = useRouter();

  return useMutation({
    mutationFn: (values: SignInFormValues) =>
      signInWithEmail({ email: values.email, password: values.password }),
    onSuccess: async () => {
      const destination = sanitizeRedirect(redirectTo);
      if (destination) {
        router.replace(destination);
        return;
      }
      try {
        const { data } = await listReachableWorkspaces();
        const workspace = data.workspaces[0];
        if (workspace) {
          router.replace(`/${workspace.organization.id}/${workspace.workspace.id}`);
          return;
        }
      } catch {
        // Destination resolution is best-effort — the locale root still works.
      }
      router.replace({ pathname: "/" });
    },
    onError: (error: unknown) => {
      const apiError = error instanceof ApiError ? error : null;
      form.setError("root", {
        message: apiError?.status === 401 ? t("error.invalidCredentials") : t("error.generic"),
      });
    },
  });
}
