import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react(), {
    name: "offline-screen-assets",
    generateBundle(_options, bundle) {
      // Cache the split screens without eagerly parsing them on the welcome page.
      this.emitFile({
        type: "asset",
        fileName: "offline-assets.json",
        source: JSON.stringify(Object.keys(bundle).filter(name => /\.(js|css)$/.test(name)).map(name => `/${name}`)),
      });
    },
  }],
  server: {
    fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/.private-review/**'] },
    port: 5173
  }
});
