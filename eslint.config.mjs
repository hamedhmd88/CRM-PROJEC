import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["src/shared/**/*.{ts,tsx}", "src/components/ui/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": ["error", {
        patterns: [{ group: ["@/server/**", "@/app/**", "@/features/**"], message: "Shared contracts and UI must not depend on routes, server policy or feature internals." }],
      }],
    },
  },
  {
    files: ["src/components/layouts/**/*.{ts,tsx}", "src/components/templates/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": ["error", {
        patterns: [{ group: ["@/features/**", "@/server/**"], message: "Shell and templates consume shared UI and locale contracts, not feature internals or server policy." }],
      }],
    },
  },
  {
    files: ["src/features/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": ["error", {
        patterns: [{ group: ["@/server/**"], message: "Feature UI must call authorized server boundaries, not import server implementation." }],
      }],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "design/CRM Design Generator/**",
  ]),
]);

export default eslintConfig;
