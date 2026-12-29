import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

/** robots.txt and sitemap.xml follow VITE_SITE_URL, so a domain change is one line in client/.env. */
function seoFiles(): Plugin {
  let site = "";
  return {
    name: "seo-files",
    configResolved(config) {
      site = loadEnv(config.mode, config.root, "VITE_").VITE_SITE_URL.replace(/\/$/, "");
    },
    generateBundle() {
      this.emitFile({ type: "asset", fileName: "robots.txt", source: `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n` });
      this.emitFile({ type: "asset", fileName: "sitemap.xml", source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${site}/</loc></url>\n</urlset>\n` });
    },
  };
}

export default defineConfig({
  root: "client",
  base: process.env.VITE_BASE || "/",
  plugins: [react(), seoFiles()],
  build: {
    outDir: "../dist/client",
    emptyOutDir: true,
    chunkSizeWarningLimit: 600,
    rollupOptions: { input: ["client/index.html", "client/privacy.html", "client/404.html"] },
  },
});
