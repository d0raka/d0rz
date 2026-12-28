import { copyFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig, type Plugin } from "vitest/config";

function spaFallback(): Plugin {
  return {
    name: "spa-fallback",
    closeBundle() {
      const index = resolve(process.cwd(), "dist/index.html");
      if (existsSync(index)) {
        copyFileSync(index, resolve(process.cwd(), "dist/404.html"));
      }
    },
  };
}

export default defineConfig({
  // Relative URLs work at https://d0raka.cc/ and https://d0raka.github.io/d0rz/.
  base: "./",
  plugins: [spaFallback()],
  server: {
    port: 5173,
    strictPort: false,
  },
  preview: {
    port: 4174,
  },
  test: {
    environment: "node",
  },
});
