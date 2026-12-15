import { defineRouting } from "next-intl/routing";

/** Locales and routing behavior — decision 01 (fa default, URL-prefixed). */
export const routing = defineRouting({
  locales: ["en", "fa"],
  defaultLocale: "fa",
});
