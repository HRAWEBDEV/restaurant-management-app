import { z } from "zod";
import { createEmailField, type Translator } from "@/utils/validation/auth";

/**
 * Sign-in form schema (decision 13): user input only, every message from the
 * `Auth.validation` namespace. The engine rejects wrong credentials with 401 —
 * the local rule is presence, not strength (that would leak the password
 * policy on the wrong surface).
 */
export function createSignInSchema(t: Translator) {
  return z.object({
    email: createEmailField(t),
    password: z.string().min(1, t("required")),
  });
}

export type SignInFormValues = z.infer<ReturnType<typeof createSignInSchema>>;
