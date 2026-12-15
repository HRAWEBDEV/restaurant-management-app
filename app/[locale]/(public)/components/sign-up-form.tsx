"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "@/i18n/navigation";
import { asTranslator } from "@/utils/validation/auth";
import { PasswordInput } from "./password-input";
import { useSignUpMutation } from "../hooks/use-sign-up";
import {
  createSignUpSchema,
  createSignUpUserSchema,
  SIGN_UP_USER_FIELDS,
  type SignUpFormValues,
} from "../schemas/sign-up-schema";

type Step = "user" | "organization";

type Props = {
  className?: string;
};

/**
 * Sign-up form (decision 07 onboarding): the `login-04` visual language over
 * two tabbed steps — user info, then organization info — submitted once to
 * the engine's one-shot `POST /auth/account`.
 */
export function SignUpForm({ className }: Props) {
  const t = useTranslations("Auth.signUp");
  const tField = useTranslations("Auth.signUp.field");
  const tValidation = useTranslations("Auth.validation");

  const [step, setStep] = useState<Step>("user");

  const form = useForm<SignUpFormValues>({
    // Per-step resolver: each step validates only its own fields, the final
    // submit validates the full contract (decision 13).
    resolver: async (values, context, options) => {
      const schema =
        step === "user"
          ? createSignUpUserSchema(asTranslator(tValidation))
          : createSignUpSchema(asTranslator(tValidation));
      return (zodResolver(schema) as unknown as Resolver<SignUpFormValues>)(
        values,
        context,
        options,
      );
    },
    defaultValues: {
      firstName: "",
      lastName: "",
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
      organizationName: "",
      workspaceName: "",
      organizationDescription: "",
    },
  });

  const signUp = useSignUpMutation(form);

  /** Tab guard: the organization step opens only with valid user fields. */
  async function handleTabChange(value: string) {
    if (value !== "organization") {
      setStep("user");
      return;
    }
    const valid = await form.trigger([...SIGN_UP_USER_FIELDS]);
    if (valid) setStep("organization");
  }

  const errors = form.formState.errors;

  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <Card className="overflow-hidden p-0">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form
            className="p-6 md:p-8"
            onSubmit={form.handleSubmit((values) => {
              // Enter-key submits resolve through the per-step resolver, so a
              // valid step-1 submit just advances.
              if (step === "user") {
                setStep("organization");
                return;
              }
              signUp.mutate(values);
            })}
          >
            <FieldGroup>
              <h1 className="text-center text-2xl font-bold">{t("title")}</h1>

              <Tabs value={step} onValueChange={(value) => handleTabChange(String(value))}>
                <TabsList className="w-full">
                  <TabsTrigger value="user">{t("stepUserTitle")}</TabsTrigger>
                  <TabsTrigger value="organization">{t("stepOrganizationTitle")}</TabsTrigger>
                </TabsList>

                <TabsContent value="user">
                  <FieldGroup className="pt-4">
                    <div className="grid grid-cols-2 gap-4">
                      <Field>
                        <FieldLabel htmlFor="firstName">{tField("firstName")}</FieldLabel>
                        <Input
                          id="firstName"
                          autoComplete="given-name"
                          aria-invalid={!!errors.firstName}
                          {...form.register("firstName")}
                        />
                        <FieldError errors={[errors.firstName]} />
                      </Field>
                      <Field>
                        <FieldLabel htmlFor="lastName">{tField("lastName")}</FieldLabel>
                        <Input
                          id="lastName"
                          autoComplete="family-name"
                          aria-invalid={!!errors.lastName}
                          {...form.register("lastName")}
                        />
                        <FieldError errors={[errors.lastName]} />
                      </Field>
                      <Field>
                        <FieldLabel htmlFor="username">{tField("username")}</FieldLabel>
                        <Input
                          id="username"
                          type="text"
                          autoComplete="username"
                          aria-invalid={!!errors.username}
                          {...form.register("username")}
                        />
                        <FieldDescription>{tField("usernameHint")}</FieldDescription>
                        <FieldError errors={[errors.username]} />
                      </Field>
                      <Field>
                        <FieldLabel htmlFor="email">{tField("email")}</FieldLabel>
                        <Input
                          id="email"
                          type="email"
                          autoComplete="email"
                          placeholder={tField("emailPlaceholder")}
                          aria-invalid={!!errors.email}
                          {...form.register("email")}
                        />
                        <FieldError errors={[errors.email]} />
                      </Field>
                      <Field>
                        <FieldLabel htmlFor="password">{tField("password")}</FieldLabel>
                        <PasswordInput
                          id="password"
                          autoComplete="new-password"
                          aria-invalid={!!errors.password}
                          {...form.register("password")}
                        />
                        <FieldError errors={[errors.password]} />
                      </Field>
                      <Field>
                        <FieldLabel htmlFor="confirmPassword">
                          {tField("confirmPassword")}
                        </FieldLabel>
                        <PasswordInput
                          id="confirmPassword"
                          autoComplete="new-password"
                          aria-invalid={!!errors.confirmPassword}
                          {...form.register("confirmPassword")}
                        />
                        <FieldError errors={[errors.confirmPassword]} />
                      </Field>
                    </div>
                    <Field data-invalid={!!errors.root}>
                      <FieldError errors={[errors.root]} />
                      <Button type="button" onClick={() => handleTabChange("organization")}>
                        {t("continue")}
                      </Button>
                    </Field>
                  </FieldGroup>
                </TabsContent>

                <TabsContent value="organization">
                  <FieldGroup className="pt-4">
                    <Field>
                      <FieldLabel htmlFor="organizationName">
                        {tField("organizationName")}
                      </FieldLabel>
                      <Input
                        id="organizationName"
                        aria-invalid={!!errors.organizationName}
                        {...form.register("organizationName")}
                      />
                      <FieldError errors={[errors.organizationName]} />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="workspaceName">{tField("workspaceName")}</FieldLabel>
                      <Input
                        id="workspaceName"
                        aria-invalid={!!errors.workspaceName}
                        {...form.register("workspaceName")}
                      />
                      <FieldDescription>{tField("workspaceHint")}</FieldDescription>
                      <FieldError errors={[errors.workspaceName]} />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="organizationDescription">
                        {tField("organizationDescription")}
                      </FieldLabel>
                      <Textarea
                        id="organizationDescription"
                        rows={3}
                        aria-invalid={!!errors.organizationDescription}
                        {...form.register("organizationDescription")}
                      />
                      <FieldError errors={[errors.organizationDescription]} />
                    </Field>
                    <Field data-invalid={!!errors.root}>
                      <FieldError errors={[errors.root]} />
                      <div className="grid grid-cols-2 gap-2">
                        <Button type="button" variant="outline" onClick={() => setStep("user")}>
                          {t("back")}
                        </Button>
                        <Button type="submit" disabled={signUp.isPending}>
                          {t("submit")}
                        </Button>
                      </div>
                    </Field>
                  </FieldGroup>
                </TabsContent>
              </Tabs>

              <FieldDescription className="text-center">
                {t("haveAccount")}{" "}
                <Link href="/sign-in" className="underline underline-offset-2">
                  {t("signInLink")}
                </Link>
              </FieldDescription>
            </FieldGroup>
          </form>
          <div className="relative hidden bg-muted md:block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/placeholder.svg"
              alt=""
              className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
