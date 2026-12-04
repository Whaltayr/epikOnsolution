import { projectCards, projectDialog } from "../components/projects.js";
import { site, href } from "../data/site.js";
import { pageHero, eyebrow, button, cta, icon, escapeHTML } from "../components/ui.js";

export function portfolio(t, lang) {
  const cards = projectCards(t);

  return `${pageHero(t, lang, { ...t.portfolio, url: href(lang, "contact") })}<section class="section portfolio-section"><div class="container"><p class="portfolio-note">${t.portfolio.notice}</p><div class="filters" role="group" aria-label="${t.nav.portfolio}">${Object.entries(t.portfolio.categories).map(([key, label]) => `<button data-filter="${key}" aria-pressed="${key === "all"}">${label}</button>`).join("")}</div><div class="cards portfolio-grid" data-project-grid>${cards}</div><p class="filter-status sr-only" aria-live="polite"></p></div></section><section class="section tone-panel"><div class="container cta-layout"><div data-reveal>${eyebrow(t.portfolio.nextLabel)}<h2>${t.portfolio.nextTitle}</h2><p>${t.portfolio.nextBody}</p></div>${button(t.portfolio.nextCta, href(lang, "contact"), "outline")}</div></section>${cta(t, lang)}${projectDialog()}`;
}
