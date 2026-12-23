import { projectCards, projectDialog } from "../components/projects.js";
import { site, href } from "../data/site.js";
import { eyebrow, button, cta, icon, escapeHTML } from "../components/ui.js";

export function portfolio(t, lang) {
  const cards = projectCards(t);

  const slideIds = ["velvet", "ballkutz", "maweza", "el-vayon"];
  const slides = slideIds.map((id) => site.projects.find((project) => project.id === id));
  const firstName = t.portfolio.projects[slides[0].translationKey].title;
  return `<section class="portfolio-cinema" aria-labelledby="portfolio-heading">
    <div class="portfolio-cinema-photo" aria-hidden="true">
      ${slides.map((project, index) => `<div class="portfolio-cinema-slide ${index === 0 ? "is-active" : ""}" data-cinema-slide data-cinema-title="${escapeHTML(t.portfolio.projects[project.translationKey].title)}" aria-hidden="true">
        <img src="${escapeHTML(project.image)}" alt="" width="1333" height="926" loading="${index === 0 ? "eager" : "lazy"}" ${index === 0 ? 'fetchpriority="high"' : ""} decoding="async">
      </div>`).join("")}
    </div>
    <div class="portfolio-cinema-shade" aria-hidden="true"></div>
    <div class="container portfolio-cinema-inner">
      <div class="portfolio-cinema-top mono">${eyebrow(t.portfolio.eyebrow)}<span data-cinema-name>${escapeHTML(firstName)} / 01</span></div>
      <div class="portfolio-cinema-copy">
        <h1 id="portfolio-heading">${t.portfolio.title}</h1>
        <p>${t.portfolio.body}</p>
        ${button(t.portfolio.cta, href(lang, "contact"))}
      </div>
      <div class="portfolio-cinema-bottom mono">
        <span>${t.portfolio.scrollCue} ${icon("arrow-down")}</span>
        <div class="portfolio-cinema-controls" role="group" aria-label="${t.portfolio.sliderLabel}">
          <span class="portfolio-cinema-credit" data-cinema-credit data-label="${escapeHTML(t.portfolio.imageCredit)}">${t.portfolio.imageCredit}: ${escapeHTML(firstName)}</span>
          <span class="portfolio-cinema-count" data-cinema-count>01 / ${String(slides.length).padStart(2, "0")}</span>
          <button type="button" class="portfolio-cinema-control" data-cinema-prev aria-label="${t.portfolio.sliderPrevious}">${icon("arrow-left")}</button>
          <button type="button" class="portfolio-cinema-control" data-cinema-next aria-label="${t.portfolio.sliderNext}">${icon("arrow-right")}</button>
        </div>
      </div>
    </div>
    <div class="portfolio-cinema-progress" aria-hidden="true"><span data-cinema-progress></span></div>
    <span class="sr-only" role="status" aria-live="polite" data-cinema-announcement></span>
    <svg class="portfolio-cinema-lines" viewBox="0 0 1000 700" preserveAspectRatio="none" aria-hidden="true">
      <rect class="portfolio-draw-line" x="95" y="85" width="810" height="530" rx="2"></rect>
      <circle class="portfolio-draw-line" cx="830" cy="160" r="58"></circle>
      <line class="portfolio-draw-line" x1="95" y1="615" x2="275" y2="615"></line>
    </svg>
  </section><section class="section portfolio-section" id="projects"><div class="container"><p class="portfolio-note">${t.portfolio.notice}</p><div class="filters" role="group" aria-label="${t.nav.portfolio}">${Object.entries(t.portfolio.categories).map(([key, label]) => `<button data-filter="${key}" aria-pressed="${key === "all"}">${label}</button>`).join("")}</div><div class="cards portfolio-grid" data-project-grid>${cards}</div><p class="filter-status sr-only" aria-live="polite"></p></div></section><section class="section tone-panel"><div class="container cta-layout"><div data-reveal>${eyebrow(t.portfolio.nextLabel)}<h2>${t.portfolio.nextTitle}</h2><p>${t.portfolio.nextBody}</p></div>${button(t.portfolio.nextCta, href(lang, "contact"), "outline")}</div></section>${cta(t, lang)}${projectDialog()}`;
}
