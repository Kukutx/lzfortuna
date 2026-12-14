import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import globals from "globals";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // Intentional: exact parity requires the reference site's native <img> DOM and
    // loading semantics. next/image changes generated markup and request behavior.
    rules: {
      "@next/next/no-img-element": "off",
    },
  },
  {
    // TypeScript reports undefined names in .ts files; plain JavaScript (the
    // scripts, QA and shared .mjs modules) has only this rule to catch a name
    // a rename left behind, which would otherwise fail at run time.
    files: ["**/*.{js,mjs,cjs}"],
    languageOptions: {
      globals: { ...globals.node, ...globals.browser },
    },
    rules: {
      "no-undef": "error",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next plus project-local generated QA/build state.
    ".next/**",
    ".generated/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
