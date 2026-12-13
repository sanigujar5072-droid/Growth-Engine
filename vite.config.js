import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// All files live in one folder, so after the build we copy the
// photos, logos and video from the project folder into "dist".
function copyStaticAssets() {
  let root = "";
  let outDir = "";
  return {
    name: "copy-static-assets",
    apply: "build",
    configResolved(config) {
      root = config.root;
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const exts = new Set([".webp", ".jpg", ".jpeg", ".png", ".svg", ".mp4", ".webm"]);
      for (const file of fs.readdirSync(root)) {
        if (exts.has(path.extname(file).toLowerCase())) {
          fs.copyFileSync(path.join(root, file), path.join(outDir, file));
        }
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), copyStaticAssets()],
});
