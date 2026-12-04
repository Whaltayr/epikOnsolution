import { href, site } from "../data/site.js";
import { button, icon, escapeHTML } from "./ui.js";
export function header(t, lang, page) {
  return `<a class="skip-link" href="#main">${t.nav.skip}</a><header class="site-header"><div class="container header-inner"><a class="brand" href="${href(lang, "home")}" aria-label="Epik Solutions"><span>epik</span><small>Solutions</small></a><nav class="desktop-nav" aria-label="${t.common.navigation}">${["home", "about", "services", "portfolio", "contact"].map((p) => `<a href="${href(lang, p)}" ${p === page ? 'aria-current="page"' : ""}>${t.nav[p]}</a>`).join("")}</nav><div class="header-actions"><div class="language-switch ${lang === "pt" ? "lang-pt" : ""}" role="group" aria-label="${t.nav.language}">${["en", "pt"].map((l) => `<a href="${href(l, page)}" lang="${l}" hreflang="${l}" data-language="${l}" ${l === lang ? 'aria-current="true"' : ""}>${l.toUpperCase()}</a>`).join("")}</div><button class="theme-toggle icon-button" type="button" data-theme-toggle role="switch" aria-label="${t.nav.lightMode}" aria-checked="false"><span class="theme-toggle-icons" aria-hidden="true">${icon("sun", "theme-sun")}${icon("moon", "theme-moon")}</span></button>${button(t.nav.audit, href(lang, "contact", "?intent=audit"), "audit")}<button class="menu-toggle icon-button" aria-label="${t.nav.menu}" aria-expanded="false" aria-controls="mobile-menu"><span class="hamburger-lines" aria-hidden="true"><span></span><span></span><span></span></span></button></div></div></header><nav class="mobile-nav" id="mobile-menu" aria-label="${t.common.navigation}" hidden>${["home", "about", "services", "portfolio", "contact"].map((p) => `<a href="${href(lang, p)}" ${p === page ? 'aria-current="page"' : ""}>${t.nav[p]}</a>`).join("")}${button(t.nav.audit, href(lang, "contact", "?intent=audit"))}</nav>`;
}
export function footer(t, lang) {
  return `<footer class="site-footer"><div class="container"><div class="footer-top"><div class="footer-brand"><a class="wordmark" href="${href(lang, "home")}" aria-label="Epik Solutions">epik</a><p>${t.common.tagline}</p><span class="mono">${t.common.countries}</span></div><div class="footer-column"><p class="eyebrow">${t.common.navigation}</p>${["home", "about", "portfolio"].map((p) => `<a href="${href(lang, p)}">${t.nav[p]}</a>`).join("")}</div><div class="footer-column"><p class="eyebrow">${t.nav.services}</p>${t.common.footerServices.map((s, i) => `<a href="${href(lang, "services", "#" + t.services.cards[i].id)}">${s}</a>`).join("")}</div><div class="footer-column"><p class="eyebrow">${t.common.connect}</p><a href="${href(lang, "contact")}">${t.nav.contact}</a><a href="${href(lang, "contact", "?intent=consultation")}">${t.common.consult}</a><a href="${href(lang, "contact", "?intent=audit")}">${t.nav.audit}</a>${Object.entries(
    site.social,
  )
    .filter(([, u]) => u)
    .map(
      ([n, u]) =>
        `<a href="${escapeHTML(u)}" target="_blank" rel="noopener noreferrer">${n}</a>`,
    )
    .join(
      "",
    )}</div></div><div class="footer-bottom mono"><span>© ${new Date().getFullYear()} ${t.common.rights}</span><div><a href="${href(lang, "privacy")}">${t.nav.privacy}</a><a href="#top">${t.common.back} ${icon("arrow-up")}</a></div></div></div></footer>`;
}
