import react from "@vitejs/plugin-react";
import { defineConfig, mergeConfig } from "vitest/config";

import { config as baseConfig } from "@zaptoastjs/vitest-config/react";

export default mergeConfig(
  baseConfig,
  defineConfig({
    plugins: [react()],
  }),
);
