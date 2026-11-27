import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  // Arabic is added in the next stage.
  locales: ["en"],
  defaultLocale: "en",
});

export type Locale = (typeof routing.locales)[number];
