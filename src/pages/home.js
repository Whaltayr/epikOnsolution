import { projectCards, projectDialog } from "../components/projects.js";
import { href, site } from "../data/site.js";
import {
  button,
  eyebrow,
  icon,
  serviceCards,
  places,
  cta,
  illustration,
  artImage,
  sectionArt,
} from "../components/ui.js";
export function home(t, lang) {
  const projects = projectCards(t, { featured: true });
  const stats = `<section class="section stats-section" aria-labelledby="stats-heading"><div class="container"><div class="section-heading"><div>${eyebrow(t.home.stats.label)}<h2 id="stats-heading">${t.home.stats.title}</h2></div></div><dl class="stats-grid">${Object.entries(site.stats).map(([key, value]) => `<div class="stat-item"><dt>${t.home.stats.labels[key]}</dt><dd><span class="stat-number" data-count="${value}" aria-hidden="true">${value}</span><span class="sr-only">${value}</span></dd></div>`).join("")}</dl></div></section>`;
  return `<section class="home-hero"><div class="hero-image-wrap" aria-hidden="true"><img class="hero-image" src="${site.images.hero}" alt="" width="1920" height="1080" fetchpriority="high" decoding="async"></div><div class="container home-hero-inner"><div class="hero-copy">${eyebrow(t.home.eyebrow)}<h1><span class="home-title-copy">${t.home.title}</span> <span class="epik-word" aria-label="EPIK">epik</span>.</h1><p class="hero-description">${t.home.body}</p><div class="hero-actions">${button(t.home.cta, href(lang, "contact", "?intent=audit"))}${button(t.common.explore, href(lang, "services"), "outline")}</div></div><div class="hero-bottom mono"><div><span>${t.home.built}</span><p>${t.common.countries}</p></div><a href="#growth">${t.common.scroll} ${icon("arrow-down")}</a></div></div></section><section class="section growth" id="growth"><div class="container"><div class="section-heading">${eyebrow(t.home.growthLabel)}<div data-reveal><h2>${t.home.growthTitle}</h2><p>${t.home.growthBody}</p></div></div><div class="cards growth-grid" data-stagger>${t.home.growth.map(([title, body], i) => `<article class="growth-card card"><div class="growth-card-media" aria-hidden="true">${artImage(["growthSearch", "growthWebsite", "growthFollowup"][i])}</div><span class="eyebrow">0${i + 1}</span><div class="growth-card-copy"><h3>${title}</h3><p>${body}</p></div></article>`).join("")}</div></div></section>${stats}<section class="section home-projects textured-section">${sectionArt("horizon")}<div class="container"><div class="section-heading"><div>${eyebrow(t.home.projects.eyebrow)}<h2>${t.home.projects.title}</h2></div><p>${t.home.projects.body}</p></div><div class="home-project-grid" data-project-grid>${projects}</div><div class="home-project-footer">${button(t.home.projects.all, href(lang, "portfolio"), "outline")}</div></div></section><section class="section tone-panel"><div class="container"><div class="section-heading"><div data-reveal>${eyebrow(t.services.label)}<h2>${t.home.servicesTitle}</h2></div><p data-reveal>${t.home.servicesBody}</p></div>${serviceCards(t, lang)}</div></section>${places(t, lang)}<section class="section faq-section"><div class="container split"><div data-reveal>${eyebrow(t.home.faqLabel)}<h2>${t.home.faqTitle}</h2><p>${t.home.faqBody}</p><a class="text-link mono" href="${href(lang, "contact")}">${t.home.faqLink}${icon("arrow-up-right")}</a></div><div class="accordion">${t.home.faqs.map(([q, a], i) => `<details ${i === 0 ? "open" : ""}><summary>${q}${icon("plus")}</summary><div class="accordion-content"><p>${a}</p></div></details>`).join("")}</div></div></section>${cta(t, lang, t.home.nextTitle)}${projectDialog()}`;
}
