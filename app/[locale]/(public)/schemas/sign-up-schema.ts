import { z } from "zod";
import {
  createEmailField,
  createNameField,
  createOrganizationNameField,
  createPasswordField,
  createUsernameField,
  type Translator,
} from "@/utils/validation/auth";

/**
 * Sign-up form schemas (decision 13): one two-step form. Step 1 collects the
 * user (the `/auth/account` `user` part), step 2 the organization (+ optional
 * default workspace name). Every message comes from the `Auth.validation`
 * namespace; field rules mirror the engine contract (`POST /auth/account`).
 *
 * The step schemas validate one step at a time (the form swaps its resolver
 * by step); the full schema is the final-submit contract.
 */

/** Fields validated to advance to the organization step. */
export const SIGN_UP_USER_FIELDS = [
  "firstName",
  "lastName",
  "username",
  "email",
  "password",
  "confirmPassword",
] as const;

/** Treats an all-whitespace optional input as absent (engine wants `undefined`). */
const optionalText = (schema: z.ZodType<string, unknown>) =>
  z.preprocess(
    (value) => (typeof value === "string" && value.trim() === "" ? undefined : value),
    schema.optional(),
  );

function userFields(t: Translator) {
  return {
    firstName: createNameField(t),
    lastName: createNameField(t),
    username: optionalText(createUsernameField(t)),
    email: createEmailField(t),
    password: createPasswordField(t),
    confirmPassword: z.string().min(1, t("required")),
  };
}

export function createSignUpUserSchema(t: Translator) {
  return z.object(userFields(t)).refine((values) => values.password === values.confirmPassword, {
    path: ["confirmPassword"],
    message: t("passwordMismatch"),
  });
}

function organizationFields(t: Translator) {
  return {
    organizationName: createOrganizationNameField(t),
    workspaceName: optionalText(z.string().max(100, t("nameMaxLength", { max: 100 }))),
    organizationDescription: optionalText(z.string()),
  };
}

export function createSignUpSchema(t: Translator) {
  return z
    .object({ ...userFields(t), ...organizationFields(t) })
    .refine((values) => values.password === values.confirmPassword, {
      path: ["confirmPassword"],
      message: t("passwordMismatch"),
    });
}

export type SignUpFormValues = z.infer<ReturnType<typeof createSignUpSchema>>;
