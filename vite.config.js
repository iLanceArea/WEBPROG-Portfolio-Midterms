import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// base: "./" makes the build work on GitHub Pages under ANY repo name
// (https://<user>.github.io/<repo>/). Routing uses HashRouter, so refreshes never 404.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "./",
});
