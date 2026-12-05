/// <reference types="vitest" />

import { defineConfig, Plugin } from "vite";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";

const plugins: Array<Plugin> = [vue(), ...tailwindcss()];

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  plugins,
  css: {
    transformer: "postcss",
  },
  test: {
    exclude: [".features-gen/**", "node_modules/**", "dist/**"],
    server: {
      deps: {
        inline: ["date-fns"],
      },
    },
    environment: "happy-dom",
    globals: true,
    coverage: {
      all: true,
      exclude: ["*.config.{ts,js}", "**/*.d.ts", "src/main.ts", "dist", "test"],
      functions: 80,
      branches: 80,
      statements: 80,
    },
  },
  resolve: {
    tsconfigPaths: true,
  },
  build: {
    cssMinify: "esbuild",
    sourcemap: mode === "production" ? false : "inline",
  },
  server: {
    host: "0.0.0.0",
    port: 5173,
    strictPort: true,
    allowedHosts: true,
  },
}));
