import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "services/generated/**",
    ".agents/**",
  ]),
  {
    rules: {
      "@typescript-eslint/ban-ts-comment": [
        "error",
        { "ts-ignore": true, "ts-expect-error": "allow-with-description" },
      ],
    },
  },
  {
    files: ["**/*.{ts,tsx}"],
    ignores: ["services/**", "scripts/**"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["axios"],
              message: "Import the shared client from @/services/client instead (decision 05).",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["**/*.tsx"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector: "Literal[value=/\\b(?:[pm][lr]-|text-(?:left|right))(?!\\w)/]",
          message:
            "Use logical properties (ps-*/pe-*/ms-*/me-*, text-start/text-end) — decision 01 (RTL).",
        },
      ],
    },
  },
]);

export default eslintConfig;
