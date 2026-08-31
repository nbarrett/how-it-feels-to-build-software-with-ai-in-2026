import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig(({ command }) => ({
  base: command === "build" ? "/how-it-feels-to-build-software-with-ai-in-2026/" : "/",
  build: {
    outDir: "pages-dist",
  },
  plugins: [react()],
}));
