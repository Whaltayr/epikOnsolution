import { projects } from "./projects.js";
// All business-specific settings live here. Empty contacts are intentional.
export const site = {
  name: "Epik Solutions",
  origin: "https://epik-solutions-studio.fusion16.chatgpt.site",
  defaultLanguage: "en",
  contact: {
    email: "epiksolutionsone@gmail.com ",
    phone: "+264 81 664 4475",
    bookingUrl: "",
    formEndpoint: "",
  },
  social: { instagram: "", linkedin: "" },
  images: {
    hero: "/assets/images/home-hero-installation.webp",
    social: "/assets/images/social-placeholder.webp",
    art: {
      wave: "/assets/images/art/contour-wave.webp",
      horizon: "/assets/images/art/blue-horizon.webp",
      sculpture: "/assets/images/art/silver-sculpture.webp",
      serviceWeb: "/assets/images/services/web-design.webp",
      serviceMarketing: "/assets/images/services/digital-marketing.webp",
      serviceTechnology: "/assets/images/services/technology.webp",
      servicesHero: "/assets/images/services/hero-studio.webp",
      processDiscovery: "/assets/images/services/discovery.webp",
      aboutHero: "/assets/images/about/hero-planning.webp",
      aboutCollaboration: "/assets/images/about/collaboration.webp",
      placeNamibia: "/assets/images/about/namibia.webp",
      placeAngola: "/assets/images/about/angola.webp",
      placePortugal: "/assets/images/about/portugal.webp",
      connections: "/assets/images/art/places-connections.webp",
      growthSearch: "/assets/images/growth/local-search.webp",
      growthWebsite: "/assets/images/growth/website-design.webp",
      growthFollowup: "/assets/images/growth/customer-followup.webp",
    },
  },
  // Business totals supplied by the owner; independent of the selected gallery.
  stats: { clients: 100, projects: 60, team: 7 },
  projects,
};
export const routes = [
  "home",
  "about",
  "services",
  "portfolio",
  "contact",
  "privacy",
];
export const slugs = {
  home: "",
  about: "about",
  services: "services",
  portfolio: "portfolio",
  contact: "contact",
  privacy: "privacy",
};
export function href(lang, page, hash = "") {
  return `/${lang}/${slugs[page] || ""}${slugs[page] ? "/" : ""}${hash}`;
}
