import { defineConfig } from "oxlint";

import { config as baseConfig } from "@zaptoastjs/oxlint-config";

export default defineConfig({
  extends: [baseConfig],
  plugins: ["eslint", "typescript", "unicorn", "oxc", "react", "jsx-a11y", "vitest"],
  env: {
    browser: true,
  },
  rules: {
    "react/jsx-key": "error",
    "react/no-danger-with-children": "error",
    "jsx-a11y/alt-text": "error",
  },
});
