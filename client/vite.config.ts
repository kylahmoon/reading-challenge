import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // lets your phone connect over Wi-Fi
    proxy: { "/api": "http://localhost:3001" },
  },
});