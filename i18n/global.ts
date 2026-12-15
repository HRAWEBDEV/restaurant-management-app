import type { routing } from "@/i18n/routing";
import type commonMessages from "@/messages/en/common.json";
import type authMessages from "@/messages/en/auth.json";

/**
 * next-intl type augmentation (decision 01) — typed locale + typed message keys.
 * The engine serves the contract; these types serve the copy.
 */
declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: typeof commonMessages & typeof authMessages;
  }
}
