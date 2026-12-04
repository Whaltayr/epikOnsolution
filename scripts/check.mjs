import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import { translations } from "../src/render.js";
import { routes, href, site } from "../src/data/site.js";
function shape(value) {
  if (Array.isArray(value)) return value.map(shape);
  if (value && typeof value === "object")
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, shape(v)]),
    );
  return typeof value;
}
assert.deepEqual(
  shape(translations.en),
  shape(translations.pt),
  "Translation keys or list lengths differ",
);
let links = 0;
for (const lang of ["en", "pt"])
  for (const page of routes) {
    const path = "." + href(lang, page) + "index.html";
    const html = await readFile(path, "utf8");
    assert.equal(
      (html.match(/<h1[ >]/g) || []).length,
      1,
      `${path}: expected one h1`,
    );
    assert(html.includes(`<html lang="${lang}">`));
    assert(html.includes('rel="canonical"'));
    assert(html.includes('hreflang="pt"'));
    assert(html.includes('hreflang="en"'));
    assert(
      !/undefined|\[object Object\]/.test(html),
      `${path}: unresolved data`,
    );
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(new Set(ids).size, ids.length, `${path}: duplicate IDs`);
    for (const [, url] of html.matchAll(/href="([^"]+)"/g)) {
      if (
        url.startsWith("http") ||
        url.startsWith("mailto:") ||
        url.startsWith("tel:")
      )
        continue;
      const target = new URL(url, "https://check.local" + href(lang, page));
      const local = target.pathname.endsWith("/")
        ? "." + target.pathname + "index.html"
        : target.pathname.startsWith("/src/")
          ? "." + target.pathname
          : "public" + target.pathname;
      await access(local);
      links++;
      if (target.hash) {
        const content = await readFile(local, "utf8");
        assert(
          content.includes(`id="${target.hash.slice(1)}"`),
          `${path}: missing anchor ${url}`,
        );
      }
    }
  }
for (const asset of Object.values(site.images).flatMap(value => typeof value === "string" ? [value] : Object.values(value)))
  await access("public" + asset);
if (site.contact.email)
  assert.match(
    site.contact.email,
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    "Invalid contact email",
  );
console.log(
  `PASS: 12 localized pages, translation parity, unique IDs, headings, metadata, ${links} local links/anchors and local images.`,
);

// Guard the real portfolio against broken assets, missing locales and duplicate URLs.
assert.equal(new Set(site.projects.map(p => p.id)).size, site.projects.length);
assert.equal(new Set(site.projects.map(p => p.url)).size, site.projects.length);
for (const project of site.projects) {
  assert.equal(new URL(project.url).protocol, 'https:');
  await access('public' + project.image);
  for (const lang of ['en', 'pt']) {
    const copy = translations[lang].portfolio.projects[project.translationKey];
    assert(copy?.title && copy?.type && copy?.body, `Missing ${lang} copy for ${project.id}`);
    assert(translations[lang].portfolio.categories[project.category]);
    const html = await readFile(`./${lang}/portfolio/index.html`, 'utf8');
    assert(html.includes(`data-project="${project.id}"`));
    assert(html.includes(project.image));
  }
}
assert(Object.values(site.stats).every(value => Number.isSafeInteger(value) && value >= 0));
for (const lang of ['en', 'pt']) {
  const html = await readFile(`./${lang}/index.html`, 'utf8');
  assert.equal((html.match(/data-project="/g) || []).length, site.projects.filter(p => p.featured).length);
  for (const value of Object.values(site.stats)) assert(html.includes(`data-count="${value}"`));
}
console.log(`PASS: ${site.projects.length} real project URLs, local captures, localized copy, featured cards and business totals.`);
