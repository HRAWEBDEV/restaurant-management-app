import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { SignInForm } from "../components/sign-in-form";

/** Public surface (decision 15): reachable without a session. */

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ redirectTo?: string }>;
};

/** The form suspends only on `redirectTo` — the shell renders instantly. */
async function SignInWithRedirect({
  searchParams,
}: {
  searchParams: Promise<{ redirectTo?: string }>;
}) {
  return <SignInForm redirectTo={(await searchParams).redirectTo} />;
}

export default async function SignInPage({ params, searchParams }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-muted p-6 md:p-10">
      <div className="w-full max-w-sm md:max-w-4xl">
        <Suspense fallback={<SignInForm />}>
          <SignInWithRedirect searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}
