import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";
import adapter from "@sveltejs/adapter-static";
export default defineConfig({
  oxc: { jsx: { runtime: "automatic" } },
  build: {
    rolldownOptions: {
      // Base UI's "use client" directives are redundant in the lab's browser-only bundle.
      checks: { moduleLevelDirective: false },
    },
  },
  plugins: [
    sveltekit({
      adapter: adapter(),
      paths: {
        base: process.env.BASE_PATH
          ? `/${process.env.BASE_PATH.replace(/^\/+|\/+$/g, "")}`
          : "",
      },
    }),
  ],
});
