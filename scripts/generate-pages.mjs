import { mkdir, writeFile } from "node:fs/promises";
import { renderPage, translations } from "../src/render.js";
import { site, routes, href } from "../src/data/site.js";
import { escapeHTML } from "../src/components/ui.js";

// if (process.env.NODE_ENV === "development") {
//   throw new Error("Page generation is disabled during development.");
// }

const source = "/src/main.js";
// Runs before the stylesheet is parsed so a saved light preference cannot flash dark.
const themeBoot = `<script>try{if(localStorage.getItem("epik-theme")==="light"){document.documentElement.dataset.theme="light";document.querySelector('meta[name="theme-color"]')?.setAttribute("content","#f7f1e6")}}catch{}</script>`;
function shell(page, lang, body) {
  const t = translations[lang];
  const [title, description] = t.meta[page];
  const url = site.origin + href(lang, page);
  return `<!doctype html>\n<html lang="${lang}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#0a192f">${themeBoot}<title>${escapeHTML(title)} | Epik Solutions</title><meta name="description" content="${escapeHTML(description)}"><link rel="canonical" href="${url}"><link rel="alternate" hreflang="en" href="${site.origin + href("en", page)}"><link rel="alternate" hreflang="pt" href="${site.origin + href("pt", page)}"><link rel="alternate" hreflang="x-default" href="${site.origin + href("en", page)}"><meta property="og:type" content="website"><meta property="og:site_name" content="Epik Solutions"><meta property="og:title" content="${escapeHTML(title)} | Epik Solutions"><meta property="og:description" content="${escapeHTML(description)}"><meta property="og:url" content="${url}"><meta property="og:locale" content="${lang === "pt" ? "pt_PT" : "en_GB"}"><meta property="og:locale:alternate" content="${lang === "pt" ? "en_GB" : "pt_PT"}"><meta property="og:image" content="${site.origin + site.images.social}"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/src/styles/main.css">${page === "home" ? `<link rel="preload" as="image" href="${site.images.hero}" fetchpriority="high">` : ""}<script type="module" src="${source}"></script></head><body data-page="${page}" id="top">${body}</body></html>`;
}
for (const lang of ["en", "pt"])
  for (const page of routes) {
    const dir = "." + href(lang, page);
    await mkdir(dir, { recursive: true });
    await writeFile(
      dir + "index.html",
      shell(page, lang, renderPage(page, lang)),
    );
  }
// Root respects the stored preference; explicit language URLs always stay authoritative.
await writeFile(
  "index.html",
  `<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#0a192f">${themeBoot}<title>Epik Solutions</title><meta name="description" content="Digital thinking. Real-world growth."><link rel="stylesheet" href="/src/styles/main.css"><link rel="canonical" href="${site.origin}/en/"><script type="module" src="/src/entry.js"></script></head><body class="root-entry"><main><a class="wordmark" href="/en/">epik</a><p>Digital thinking. Real-world growth.</p><div class="hero-actions"><a class="button button--primary" href="/en/" lang="en">English</a><a class="button button--outline" href="/pt/" lang="pt">Português</a></div></main></body></html>`,
);
await writeFile(
  "404.html",
  shell(
    "home",
    "en",
    `<main class="container section not-found"><h1>${translations.en.notFound.title}</h1><p>${translations.en.notFound.body}</p><a class="button button--primary" href="/en/">${translations.en.notFound.cta}</a></main>`,
  ),
);
await writeFile(
  "public/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${["en", "pt"].flatMap((l) => routes.map((p) => `<url><loc>${site.origin + href(l, p)}</loc></url>`)).join("")}</urlset>`,
);
await writeFile(
  "public/robots.txt",
  `User-agent: *\nAllow: /\nSitemap: ${site.origin}/sitemap.xml\n`,
);
console.log("Generated 12 translated pages, language entry, 404 and sitemap.");
