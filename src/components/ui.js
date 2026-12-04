import { href, site } from "../data/site.js";
export const icon = (name, cls = "") =>
  `<i data-lucide="${name}" class="icon ${cls}" aria-hidden="true"></i>`;
export const eyebrow = (text) => `<p class="eyebrow">${text}</p>`;
export const artImage = (name, className = "") => `<img class="${className}" src="${site.images.art[name]}" alt="" loading="lazy" decoding="async" width="1280" height="960">`;
export const sectionArt = (name, { distort = false, parallax = true } = {}) => `<div class="section-art section-art--${name}" aria-hidden="true" ${parallax ? "data-parallax-art" : ""}>${artImage(name)}${distort ? artImage(name, "section-art-distortion") : ""}</div>`;
export const button = (label, url, variant = "primary", arrow = true) =>
  `<a class="button button--${variant}" href="${url}"><span>${label}</span>${arrow ? icon("arrow-up-right") : ""}</a>`;
export const escapeHTML = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
export function cta(t, lang, title = t.common.nextTitle) {
  return `<section class="cta-band textured-section">${sectionArt("sculpture", { parallax: false })}<div class="container cta-layout"><div data-reveal>${eyebrow(t.common.nextLabel)}<h2>${title}</h2><p>${t.common.nextBody}</p></div>${button(t.common.consult, href(lang, "contact", "?intent=consultation"))}</div></section>`;
}
export function places(t, lang) {
  return `<section class="section places textured-section">${sectionArt("connections")}<div class="container split"><div data-reveal>${eyebrow(t.places.label)}<h2>${t.places.title}</h2><p>${t.places.body}</p></div><div class="place-list">${t.places.names.map((n, i) => `<a href="${href(lang, "contact", `?country=${encodeURIComponent(n)}`)}" aria-label="${t.places.link} ${n}" data-reveal><span class="mono index">0${i + 1}</span><span>${n}</span>${icon("arrow-up-right")}</a>`).join("")}</div></div></section>`;
}
export function illustration(type, t) {
  if (type === "web")
    return `<div class="mini-art mini-web" aria-hidden="true"><div class="browser-dots"><b></b><b></b><b></b></div><div class="mini-web-inner"><div><span></span><span></span><span></span><b></b></div><div class="mini-logo">e.</div></div></div>`;
  if (type === "marketing")
    return `<div class="mini-art mini-chart" aria-hidden="true">${[14, 24, 36, 48, 60, 80].map((h) => `<b style="--bar-height:${h}%"></b>`).join("")}</div>`;
  return `<div class="mini-art mini-flow" aria-hidden="true">${t.services.artFlow.map((s, i) => `<span>${s}</span>${i < 2 ? icon("plus") : ""}`).join("")}</div>`;
}
export function serviceCards(t, lang, visual = false) {
  return `<div class="cards services-grid" data-stagger>${t.services.cards.map((c, i) => `<article class="service-card card ${i === 1 ? "card--teal" : ""}" id="${c.id}"><div class="service-card-media" aria-hidden="true">${artImage(["serviceWeb", "serviceMarketing", "serviceTechnology"][i])}</div><div class="card-top">${eyebrow(`0${i + 1} / ${t.services.service}`)}${icon("arrow-up-right")}</div><h3><a class="card-link" href="${href(lang, "contact", `?service=${c.id}`)}">${c.title}</a></h3><p>${c.body}</p><ul class="mono feature-list">${c.items.map((s) => `<li>${s}</li>`).join("")}</ul></article>`).join("")}</div>`;
}
export function pageHero(
  t,
  lang,
  { eyebrow: label, title, body, cta: ctaLabel, url, art = "", bottom = "", background = "" },
) {
  return `<section class="page-hero container ${background ? "page-hero--image" : ""}">${background ? `<div class="page-hero-background" aria-hidden="true" data-hero-parallax><img src="${background}" alt="" loading="eager" fetchpriority="high" decoding="async" width="1672" height="941"></div>` : ""}<div class="page-hero-grid"><div class="hero-copy">${eyebrow(label)}<h1>${title}</h1><p class="hero-description">${body}</p>${ctaLabel ? button(ctaLabel, url) : ""}</div>${art}</div>${bottom ? `<div class="hero-bottom mono"><span>${bottom}</span><span>Epik Solutions</span></div>` : ""}</section>`;
}
