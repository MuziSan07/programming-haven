import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = defineConfig([
  ...nextVitals,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Third-party code vendored as-is
    "src/lib/vendor/**",
    // Copied from node_modules by scripts/setup-proctoring.mjs
    "public/mediapipe/**",
  ]),
]);

export default eslintConfig;
