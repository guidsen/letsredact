import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import type { Plugin } from "vite";
import { defineConfig } from "vitest/config";
import { securityHeaders } from "./security-headers.ts";

// The Content-Security-Policy is left out in development, because Vite's hot
// reload needs inline scripts and a websocket. `npm run preview` enforces it.
const { "Content-Security-Policy": _csp, ...devHeaders } = securityHeaders;

/** Writes `dist/_headers`, the header file several static hosts read. */
function headersFile(): Plugin {
  return {
    name: "headers-file",
    apply: "build",
    generateBundle() {
      const lines = Object.entries(securityHeaders).map(([name, value]) => `  ${name}: ${value}`);
      this.emitFile({ type: "asset", fileName: "_headers", source: `/*\n${lines.join("\n")}\n` });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), headersFile()],
  server: { headers: devHeaders },
  preview: { headers: securityHeaders },
  build: {
    rollupOptions: {
      input: ["index.html", "privacy/index.html", "terms/index.html", "sample/index.html"],
    },
  },
  test: { include: ["src/**/*.test.ts"] },
});
