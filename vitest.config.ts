import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    testTimeout: 15_000,
    coverage: {
      provider: "v8",
      include: ["src/**/*.ts"],
      exclude: ["src/**/*.test.ts", "src/**/*.fixture.ts", "src/**/*.data.ts"],
      reporter: ["text", "html", "json-summary"],
      reportOnFailure: true,
      thresholds: { lines: 92, branches: 87, functions: 87, statements: 91 },
    },
  },
});
