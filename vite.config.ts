import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import { defineConfig } from "vite";
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { coreFallback, createManifest } from "./src/data/manifest.ts";

const mediaFiles = ["images", "posters", "videos"].flatMap((folder) =>
  readdirSync(join("public", "assets", folder))
    .filter((file) => /\.(webp|webm|mp4)$/.test(file))
    .map((file) => `/assets/${folder}/${file}`)
);

const manifest = createManifest(mediaFiles);
const heroPreloads = manifest.hero.poster
  ? [{ href: manifest.hero.poster, media: "all" }]
  : [
      { href: coreFallback.mobile, media: coreFallback.media },
      { href: coreFallback.desktop, media: "not all and " + coreFallback.media },
    ];

export default defineConfig({
  define: { __MEDIA_MANIFEST__: JSON.stringify(manifest) },
  plugins: [
    {
      name: "preload-hero",
      transformIndexHtml() {
        return heroPreloads.map(source => ({
          tag: "link",
          attrs: { rel: "preload", as: "image", fetchpriority: "high", ...source },
        }));
      },
    },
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
