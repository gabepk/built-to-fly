import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // GitHub Pages serves project sites from /<repo-name>/
  base: "/built-to-fly/",
  build: {
    outDir: "docs",
  },
  plugins: [react(), tailwindcss()],
});
