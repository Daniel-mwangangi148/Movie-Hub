import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Enable React support and Tailwind styling in Vite's development and production builds.
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
});
