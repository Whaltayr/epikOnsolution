import { site } from '../data/site.js';
import { escapeHTML, icon } from './ui.js';

// Entrance, scroll tilt and hover each own a separate layer and never compete.
export function projectCards(t, { featured = false } = {}) {
  return site.projects.filter(project => !featured || project.featured).map(project => {
    const index = site.projects.indexOf(project);
    const copy = t.portfolio.projects[project.translationKey];
    return `<article class="project-card" id="project-${project.id}" data-category="${project.category}" data-project-index="${index}">
      <div class="project-motion"><div class="project-surface" data-flip-id="${project.id}">
        <div class="project-image"><img src="${project.image}" alt="${escapeHTML(copy.title)}" loading="lazy" decoding="async" width="1338" height="929"></div>
        <div class="project-card-copy">
          <div class="card-top"><span class="eyebrow mono">${String(index + 1).padStart(2, '0')} / ${escapeHTML(copy.type)}</span>${icon('arrow-up-right')}</div>
          <h3><button class="project-open" data-project="${project.id}" aria-haspopup="dialog" aria-label="${t.portfolio.viewProject}: ${escapeHTML(copy.title)}">${escapeHTML(copy.title)}</button></h3>
          <p>${escapeHTML(copy.body)}</p>
          <span class="project-action mono">${t.home.projects.view}${icon('arrow-up-right')}</span>
        </div>
      </div></div>
    </article>`;
  }).join('');
}
export function projectDialog() {
  return '<dialog class="project-dialog" aria-labelledby="project-dialog-title"><div id="project-dialog-content"></div></dialog>';
}
