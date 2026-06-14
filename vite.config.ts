import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // GitHub Pages の「ユーザー名.github.io/リポジトリ名/」でも動く相対パス
  base: "./",
});
