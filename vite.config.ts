import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

// https://vite.dev/config/
export default defineConfig({
  base: "/Idris-Balogun/",
  plugins: [react()],
  server: { open: true },
});
