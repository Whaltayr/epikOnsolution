import { site } from "./data/site.js";
let lang = site.defaultLanguage;
try {
  const stored = localStorage.getItem("epik-language");
  if (["en", "pt"].includes(stored)) lang = stored;
  else if (navigator.language.toLowerCase().startsWith("pt")) lang = "pt";
} catch {}
location.replace(`/${lang}/${location.search}${location.hash}`);
