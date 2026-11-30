import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

// Single sources of truth:
//   ../tokens                        token CSS (primitives / semantic / components)
//   ../packages/ics-design-system    React components + component styles (the npm package)
// The explorer imports the package *source*, so edits show up live without a rebuild.
const tokensDir = path.resolve(__dirname, "../tokens");
const pkgDir = path.resolve(__dirname, "../packages/ics-design-system");

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      { find: "@tokens", replacement: tokensDir },
      { find: /^ics-design-system$/, replacement: path.join(pkgDir, "src/index.js") },
      { find: /^ics-design-system\/components\.css$/, replacement: path.join(pkgDir, "src/styles/components.css") },
    ],
    // Package source lives outside this app; resolve React from here so there is one copy.
    dedupe: ["react", "react-dom"],
  },
  server: {
    fs: { allow: [path.resolve(__dirname), tokensDir, pkgDir] },
  },
});
