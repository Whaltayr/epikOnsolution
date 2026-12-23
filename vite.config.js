import { defineConfig } from "vite";
import { routes, href } from "./src/data/site.js";
import { resolve } from "node:path";
import { execFileSync } from "node:child_process";
export default defineConfig({
  plugins: [
    {
      name: "epik-content-reload",
      handleHotUpdate({ file, server }) {
        // Regenerate static HTML when data, translations or templates change.
        if (
          /\/src\/(data|i18n|pages|components)\//.test(file) ||
          file.endsWith("/src/render.js")
        ) {
          execFileSync(process.execPath, ["scripts/generate-pages.mjs"]);
          server.ws.send({ type: "full-reload" });
          return [];
        }
      },
    },
  ],
  build: {
    rollupOptions: {
      input: [
        resolve("index.html"),
        resolve("404.html"),
        ...["en", "pt"].flatMap((l) =>
          routes.map((p) => resolve("." + href(l, p) + "index.html")),
        ),
      ],
    },
  },
  server: { host: "0.0.0.0", allowedHosts: true },
  preview: { host: "0.0.0.0" },
});
