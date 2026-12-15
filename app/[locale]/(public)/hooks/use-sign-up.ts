"use client";

import { useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import type { UseFormReturn } from "react-hook-form";
import { useRouter } from "@/i18n/navigation";
import { ApiError } from "@/services/api-error";
import { createAccountWithOrganization } from "@/services/auth";
import type { SignUpFormValues } from "../schemas/sign-up-schema";

/** Engine error codes that identify a field (decision 13 — field-level errors). */
const USERNAME_TAKEN_CODE = "USERNAME_IS_ALREADY_TAKEN";
const EMAIL_TAKEN_CODE = "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL";

/**
 * Sign-up mutation (decision 07 onboarding, brand-new user): one-shot
 * `POST /auth/account` — sign-up + organization (owner) + default workspace
 * (admin) in a single call. The engine's required full `name` field is
 * composed from the two given name fields. On success the tenant context
 * URL is the created organization + workspace (decision 15).
 */
export function useSignUpMutation(form: UseFormReturn<SignUpFormValues>) {
  const t = useTranslations("Auth.signUp");
  const router = useRouter();

  return useMutation({
    mutationFn: (values: SignUpFormValues) =>
      createAccountWithOrganization({
        user: {
          name: `${values.firstName} ${values.lastName}`.trim(),
          firstName: values.firstName,
          lastName: values.lastName,
          username: values.username,
          email: values.email,
          password: values.password,
        },
        organization: {
          name: values.organizationName,
          description: values.organizationDescription,
        },
        workspace: values.workspaceName ? { name: values.workspaceName } : undefined,
      }),
    onSuccess: ({ data }) => {
      router.replace(`/${data.organization.id}/${data.workspace.id}`);
    },
    onError: (error: unknown) => {
      const apiError = error instanceof ApiError ? error : null;
      switch (apiError?.code) {
        case USERNAME_TAKEN_CODE:
          form.setError("username", { message: t("error.usernameTaken") });
          break;
        case EMAIL_TAKEN_CODE:
          form.setError("email", { message: t("error.emailTaken") });
          break;
        default:
          form.setError("root", { message: t("error.generic") });
      }
    },
  });
}
