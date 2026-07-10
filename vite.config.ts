import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Relative base so assets load correctly when served from a
  // GitHub Pages project subpath (e.g. /interview-assets/).
  base: "./",
  plugins: [react(), tailwindcss()],
});
