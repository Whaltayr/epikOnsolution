import { eyebrow } from "../components/ui.js";
export function privacy(t) {
  return `<section class="section container privacy-page">${eyebrow(t.privacy.eyebrow)}<h1>${t.privacy.title}</h1><p class="lead">${t.privacy.intro}</p>${t.privacy.sections.map(([h, p]) => `<section><h2>${h}</h2><p>${p}</p></section>`).join("")}</section>`;
}
