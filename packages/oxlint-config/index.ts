import { defineConfig } from "oxlint";

export const config = defineConfig({
  categories: {
    correctness: "error",
  },
  rules: {
    "typescript/no-unused-vars": [
      "warn",
      {
        argsIgnorePattern: "^_",
        varsIgnorePattern: "^_",
      },
    ],
    "typescript/no-explicit-any": "warn",
  },
  ignorePatterns: [
    "**/*.cjs",
    "**/dist/**",
    "**/build/**",
    "**/node_modules/**",
  ],
});

export default config;
