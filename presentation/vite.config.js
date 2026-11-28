// Two decks: index.html and nasa.html (English submission decks).
// Written with AI assistance (Claude).
import { defineConfig } from "vite";

export default defineConfig({
  build: {
    rollupOptions: { input: { main: "index.html", nasa: "nasa.html" } },
  },
});
