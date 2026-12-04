import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
  ],
  build: {
    chunkSizeWarningLimit: 750,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: "react-vendor",
              test: /[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/,
              priority: 30,
            },
            {
              name: "three-core",
              test: /[\\/]node_modules[\\/]three[\\/]/,
              priority: 20,
            },
            {
              name: "r3f-drei",
              test: /[\\/]node_modules[\\/](@react-three|three-stdlib)[\\/]/,
              priority: 15,
            },
            {
              name: "motion-vendor",
              test: /[\\/]node_modules[\\/]framer-motion[\\/]/,
              priority: 10,
            },
          ],
        },
      },
    },
  },
});
