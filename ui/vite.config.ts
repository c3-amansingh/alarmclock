/// <reference types="vitest/config" />
import path from "path"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
  base: "./",                                        // assets resolve under the app path prefix
  test: { globals: true, environment: "jsdom", setupFiles: "./src/test-setup.ts" },
  build: { outDir: "content", emptyOutDir: true },   // build into the served ui/content
})
