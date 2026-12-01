import { defineConfig } from "vitest/config";

import { config as baseConfig } from "@zaptoastjs/vitest-config";

export const config = defineConfig({
  ...baseConfig,
  test: {
    ...baseConfig.test,
    environment: "jsdom",
  },
});

export default config;
