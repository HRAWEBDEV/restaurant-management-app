import { z } from "zod";
import type { useTranslations } from "next-intl";

/**
 * Shared validation fragments for the auth surface (decision 18): the
 * message-agnostic field rules the sign-in and sign-up schemas compose from.
 * Schema factories inject the translations (decision 13) — never raw
 * literals in UI-reachable schemas.
 *
 * Field rules mirror the engine's `auth-schema.ts` (contract at
 * `POST /auth/sign-up/email` + `POST /auth/account`): names 1–100, username
 * 3–30 `[a-zA-Z0-9_.]`, password 8–128, email format.
 */

/** A next-intl translator function over one namespace, key-loose for factories. */
export type Translator = (key: string, values?: Record<string, string | number>) => string;

/** Adapts next-intl's key-typed translator to the schema factories. */
export function asTranslator(t: ReturnType<typeof useTranslations>): Translator {
  return (key, values) => t(key as never, values as never);
}

/** Engine password bounds. */
export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_LENGTH = 128;

/** Engine username bounds + character set. */
export const USERNAME_MIN_LENGTH = 3;
export const USERNAME_MAX_LENGTH = 30;
export const USERNAME_PATTERN = /^[a-zA-Z0-9_.]+$/;

/** Engine name bounds (first, last, full name, organization name). */
export const NAME_MAX_LENGTH = 100;

export function createEmailField(t: Translator) {
  return z.email({ error: t("email") });
}

export function createPasswordField(t: Translator) {
  return z
    .string()
    .min(PASSWORD_MIN_LENGTH, t("passwordMinLength", { min: PASSWORD_MIN_LENGTH }))
    .max(PASSWORD_MAX_LENGTH, t("passwordMaxLength", { max: PASSWORD_MAX_LENGTH }));
}

export function createUsernameField(t: Translator) {
  return z
    .string()
    .min(USERNAME_MIN_LENGTH, t("usernameMinLength", { min: USERNAME_MIN_LENGTH }))
    .max(USERNAME_MAX_LENGTH, t("usernameMaxLength", { max: USERNAME_MAX_LENGTH }))
    .regex(USERNAME_PATTERN, t("usernamePattern"));
}

export function createNameField(t: Translator) {
  return z
    .string()
    .min(1, t("required"))
    .max(NAME_MAX_LENGTH, t("nameMaxLength", { max: NAME_MAX_LENGTH }));
}

export function createOrganizationNameField(t: Translator) {
  return z
    .string()
    .min(1, t("required"))
    .max(NAME_MAX_LENGTH, t("nameMaxLength", { max: NAME_MAX_LENGTH }));
}
