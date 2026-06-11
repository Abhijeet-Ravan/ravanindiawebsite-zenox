import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";

export default defineConfig([
  ...nextVitals,
  prettier,

  {
    rules: {
      // Too noisy for legal/content-heavy pages. Not worth blocking commits.
      "react/no-unescaped-entities": "off",

      // Good advice, but not a commit blocker during a theme migration.
      "@next/next/no-img-element": "warn",

      // Good advice, but not worth blocking this repo right now.
      "@next/next/no-html-link-for-pages": "warn",

      // React 19 rule. Useful sometimes, too aggressive for existing code cleanup.
      "react-hooks/set-state-in-effect": "warn",
    },
  },

  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "dist/**",
    "coverage/**",
    "node_modules/**",

    // This folder is literally named unused. Let us not invite ghosts to code review.
    "app/_components/unused/**",
  ]),
]);
