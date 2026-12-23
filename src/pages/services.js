import { href, site } from "../data/site.js";
import { pageHero, eyebrow, artImage, serviceCards, cta, icon } from "../components/ui.js";

const processArt = ["processDiscovery", "serviceWeb", "serviceTechnology", "serviceMarketing"];
const processIcons = ["search", "pen-tool", "code-2", "trending-up"];

export function services(t, lang) {
  const art = `<div class="services-art hero-art" aria-hidden="true">${["serviceWeb", "serviceMarketing", "serviceTechnology"].map((name, i) => `
    <div class="stack-card stack-card--${i}">
      <span class="stack-icon">${icon(["panels-top-left", "chart-no-axes-combined", "blocks"][i])}</span>
      ${eyebrow(`0${i + 1} / ${t.services.artLabels[i]}`)}
      <div class="stack-visual">${artImage(name)}</div>
    </div>`).join("")}</div>`;

  const process = `<section class="section tone-panel process-section" id="process">
    <div class="container">
      <div class="process-intro" data-reveal>
        <div>${eyebrow(t.services.processLabel)}<h2>${t.services.processTitle}</h2></div>
        <p>${t.services.processBody}</p>
      </div>
      <div class="process-layout" data-process>
        <div class="process-visual" aria-hidden="true">
          <div class="process-visual-frame">
            ${processArt.map((name, i) => `<div class="process-photo ${i === 0 ? "is-active" : ""}" data-process-image="${i}">${artImage(name)}</div>`).join("")}
            <div class="process-visual-shade"></div>
            <span class="process-emblem">${processIcons.map((name, i) => `<span class="process-emblem-icon ${i === 0 ? "is-active" : ""}" data-process-icon="${i}">${icon(name)}</span>`).join("")}</span>
            <span class="process-visual-progress mono" data-process-progress>01 / 04</span>
          </div>
        </div>
        <ol class="process-steps">
          ${t.services.steps.map(([title, body], i) => `<li><button class="process-step ${i === 0 ? "is-active" : ""}" type="button" data-process-step="${i}" ${i === 0 ? 'aria-current="step"' : ""}>
            <span class="process-step-icon">${icon(processIcons[i])}</span>
            <span class="process-step-content"><span class="process-step-heading"><span class="process-step-index mono">0${i + 1}</span><span class="process-step-title">${title}</span></span><span class="process-step-body">${body}</span></span>
            <span class="process-step-arrow">${icon("arrow-up-right")}</span>
          </button></li>`).join("")}
        </ol>
      </div>
    </div>
  </section>`;

  return `${pageHero(t, lang, { ...t.services, cta: t.common.start, url: href(lang, "contact"), art, bottom: t.common.scroll, background: site.images.art.servicesHero })}
    <section class="section service-detail"><div class="container">${serviceCards(t, lang, true)}</div></section>
    ${process}${cta(t, lang)}`;
}
