import { href, site } from "../data/site.js";
import { pageHero, eyebrow, cta, icon } from "../components/ui.js";

const principleIcons = ["search", "panels-top-left", "trending-up"];
const placeImages = ["placeNamibia", "placeAngola", "placePortugal"];

export function about(t, lang) {
  const art = `<div class="brand-art hero-art" aria-hidden="true"><div class="brand-art-frame"><span class="brand-art-word">epik</span><span class="brand-art-submark">solutions</span><span class="brand-art-light"></span></div><p class="eyebrow">${t.about.connected}</p></div>`;

  const approach = `<section class="section tone-panel about-approach" id="approach">
    <div class="container about-approach-grid">
      <div class="about-approach-copy" data-reveal>
        ${eyebrow(t.about.pointLabel)}<h2>${t.about.pointTitle}</h2>
        <p class="lead">${t.about.pointLead}</p><p>${t.about.pointBody}</p>
      </div>
      <figure class="about-approach-photo" data-reveal>
        <img src="${site.images.art.aboutCollaboration}" alt="${t.about.photoNote}" width="1100" height="900" loading="lazy" decoding="async">
        <figcaption class="mono">${t.about.photoNote}</figcaption>
      </figure>
    </div>
  </section>`;

  const principles = `<section class="section about-principles"><div class="container cards principles" data-stagger>${t.about.principles.map(([title, body, items], i) => `
    <article class="card principle ${["", "card--light", "card--teal"][i]}">
      <div class="principle-top">${eyebrow(`0${i + 1} / ${t.about.principle}`)}<span class="principle-number mono" aria-hidden="true">0${i + 1}</span></div>
      <span class="principle-icon" aria-hidden="true">${icon(principleIcons[i])}</span>
      <h3>${title}</h3><p>${body}</p>
      <ul class="feature-list mono">${items.map((item) => `<li>${item}</li>`).join("")}</ul>
    </article>`).join("")}</div></section>`;

  const where = `<section class="section about-places" id="where-we-work">
    <div class="container">
      <div class="about-places-intro" data-reveal>
        <div>${eyebrow(t.places.label)}<h2>${t.places.title}</h2></div>
        <p>${t.places.body}</p>
      </div>
      <div class="about-places-grid" data-about-places>
        <div class="about-places-visual">
          ${placeImages.map((name, i) => `<figure class="about-place-photo ${i === 0 ? "is-active" : ""}" data-place-image="${i}" ${i === 0 ? "" : 'aria-hidden="true"'}><img src="${site.images.art[name]}" alt="${t.places.photoAlt[i]}" width="1100" height="850" loading="lazy" decoding="async"></figure>`).join("")}
          <div class="about-place-photo-shade" aria-hidden="true"></div>
          <div class="about-place-caption mono"><span>${t.places.photoNote}</span><span data-place-caption>01 / ${t.places.names[0]}</span></div>
        </div>
        <div class="about-place-list">${t.places.names.map((name, i) => `
          <div class="about-place-row ${i === 0 ? "is-active" : ""}">
            <button type="button" data-place-link="${i}" aria-pressed="${i === 0}" aria-label="${t.places.photoAlt[i]}"><span class="mono index">0${i + 1}</span><span>${name}</span></button>
            <a href="${href(lang, "contact", `?country=${encodeURIComponent(name)}`)}" aria-label="${t.places.link} ${name}">${icon("arrow-up-right")}</a>
          </div>`).join("")}</div>
      </div>
    </div>
  </section>`;

  return `${pageHero(t, lang, { ...t.about, url: "#approach", art, bottom: t.common.countries, background: site.images.art.aboutHero })}${approach}${principles}${where}${cta(t, lang)}`;
}
