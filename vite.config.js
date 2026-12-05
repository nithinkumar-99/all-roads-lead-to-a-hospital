import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages serves from /all-roads-lead-to-a-hospital/
export default defineConfig({
  plugins: [react()],
  base: "/all-roads-lead-to-a-hospital/",
});
