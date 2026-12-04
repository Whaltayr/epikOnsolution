import en from "./i18n/en.js";
import pt from "./i18n/pt.js";
import { header, footer } from "./components/layout.js";
import { home } from "./pages/home.js";
import { about } from "./pages/about.js";
import { services } from "./pages/services.js";
import { portfolio } from "./pages/portfolio.js";
import { contact } from "./pages/contact.js";
import { privacy } from "./pages/privacy.js";
export const translations = { en, pt };
export function renderPage(page, lang) {
  const t = translations[lang];
  return `${header(t, lang, page)}<main id="main">${{ home, about, services, portfolio, contact, privacy }[page](t, lang)}</main>${footer(t, lang)}`;
}
