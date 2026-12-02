import { defineConfig } from "vite";
export default defineConfig({
  base: "/tropestudioretro/",
  build: {
    outDir: "../tropestudioretro",
    emptyOutDir: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.endsWith("hebrew-glyphs.json")) return "hebrew-glyphs";
          if (id.includes("node_modules/@hebcal/")) return "calendar";
        },
      },
    },
  },
});
