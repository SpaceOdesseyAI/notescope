import { defineConfig } from "vite";
import uni from "@dcloudio/vite-plugin-uni";

// uni-app (Vue 3) + Vite. HBuilderX users do not need this file —
// HBuilderX bundles its own compiler; this is only for the CLI path
// (npm install && npm run dev:app / build:app-ios).
export default defineConfig({
  plugins: [uni()],
});
