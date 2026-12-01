import { configDefaults, defineConfig } from "vitest/config";

export const config = defineConfig({
  test: {
    environment: "node",
    clearMocks: true,
    restoreMocks: true,
    exclude: [
      ...configDefaults.exclude,
      "**/build/**",
      "**/dist/**",
      "**/coverage/**",
    ],
  },
});

export default config;
