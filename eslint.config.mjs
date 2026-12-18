import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-unused-vars": "warn",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "agent-skills-/**",
    "KIMX-Wed-main/**",
    "ui-ux-pro-max-skill-main/**",
    "public/~partytown/**",
    "scripts/**",
    "claude-seo/**",
    "tools/**",
    "superpowers-main/**",
    "ponytail-main/**",
    "skills-seo-google/**",
    ".agent/**",
    ".claude/**",
    "data/**",
    "evidence/**",
    "reports/**"
  ]),
]);

export default eslintConfig;
