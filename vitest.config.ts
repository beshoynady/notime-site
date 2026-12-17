import path from "node:path";
import { defineConfig } from "vitest/config";

// Unit tests cover pure logic only (CLAUDE.md): no DOM, no React.
export default defineConfig({
  resolve: { alias: { "@": path.resolve(__dirname, "src") } },
  test: { include: ["src/**/*.test.ts"], environment: "node" },
});
