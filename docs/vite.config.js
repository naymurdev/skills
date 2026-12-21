import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";
import adapter from "@sveltejs/adapter-static";
export default defineConfig({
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
