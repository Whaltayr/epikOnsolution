import {
  createIcons,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Plus,
  Menu,
  X,
  ChevronDown,
  Download,
  Mail,
  Send,
  Search,
  PenTool,
  Code2,
  TrendingUp,
  PanelsTopLeft,
  ChartNoAxesCombined,
  Blocks,
  Sun,
  Moon,
} from "lucide";
import { translations } from "./render.js";
import { site, href } from "./data/site.js";
import { eyebrow, button, escapeHTML, icon } from "./components/ui.js";
import { initAnimations, refreshAnimations, Flip } from "./animations/index.js";
import { mountHeroTopography } from "./animations/hero-topography.js";
import { smoothScroll, syncScrollLock } from "./animations/smooth-scroll.js";
import { gsap } from "gsap";
import { gridMask } from "./components/mask.js";
const icons = {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Plus,
  Menu,
  X,
  ChevronDown,
  Download,
  Mail,
  Send,
  Search,
  PenTool,
  Code2,
  TrendingUp,
  PanelsTopLeft,
  ChartNoAxesCombined,
  Blocks,
  Sun,
  Moon,
};
const drawIcons = () => createIcons({ icons, attrs: { "stroke-width": 1.6 } });
function initializePage({ entrance = true } = {}) {
const unmountTopography = mountHeroTopography();
const lang = document.documentElement.lang;
const t = translations[lang] || translations.en;
drawIcons();
const header = document.querySelector(".site-header");
const themeToggle = header?.querySelector("[data-theme-toggle]");
if (themeToggle) {
  const setTheme = (mode) => {
    document.documentElement.dataset.theme = mode;
    themeToggle.setAttribute("aria-checked", String(mode === "light"));
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", mode === "light" ? "#f7f1e6" : "#0a192f");
    try { localStorage.setItem("epik-theme", mode); } catch {}
  };
  themeToggle.setAttribute("aria-checked", String(document.documentElement.dataset.theme === "light"));
  themeToggle.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (themeToggle.dataset.changing) return;
      themeToggle.dataset.changing = "true";
      document.documentElement.classList.add("theme-changing");
      document.startViewTransition(() => setTheme(next)).finished.finally(() => {
        document.documentElement.classList.remove("theme-changing");
        delete themeToggle.dataset.changing;
      });
    } else {
      document.documentElement.classList.add("theme-changing");
      setTheme(next);
      window.setTimeout(() => document.documentElement.classList.remove("theme-changing"), 500);
    }
  }, { signal: pageEvents.signal });
}
const magneticCta = header?.querySelector(".button--audit");
let stopMagnetic = () => {};
if (magneticCta && matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) {
  const x = gsap.quickTo(magneticCta, "x", { duration: 0.42, ease: "power3.out" });
  const y = gsap.quickTo(magneticCta, "y", { duration: 0.42, ease: "power3.out" });
  let bounds;
  magneticCta.addEventListener("pointerenter", () => { bounds = magneticCta.getBoundingClientRect(); }, { signal: pageEvents.signal });
  magneticCta.addEventListener("pointermove", (event) => {
    if (!bounds) return;
    x(gsap.utils.clamp(-10, 10, (event.clientX - bounds.left - bounds.width / 2) * 0.16));
    y(gsap.utils.clamp(-7, 7, (event.clientY - bounds.top - bounds.height / 2) * 0.16));
  }, { signal: pageEvents.signal });
  magneticCta.addEventListener("pointerleave", () => { bounds = null; x(0); y(0); }, { signal: pageEvents.signal });
  stopMagnetic = () => { x.tween.kill(); y.tween.kill(); gsap.set(magneticCta, { clearProps: "x,y" }); };
}
let previousScroll = window.scrollY;
let scrollFrame = false;
const updateHeaderOnScroll = () => {
  if (scrollFrame) return;
  scrollFrame = true;
  requestAnimationFrame(() => {
    const currentScroll = window.scrollY;
    document.body.classList.toggle("header-scrolled", currentScroll > 40);
    if (currentScroll < 40 || currentScroll < previousScroll - 4 || document.body.classList.contains("menu-open")) {
      header?.classList.remove("is-hidden");
    } else if (currentScroll > previousScroll + 5 && currentScroll > 120) {
      header?.classList.add("is-hidden");
    }
    previousScroll = currentScroll;
    scrollFrame = false;
  });
};
window.addEventListener("scroll", updateHeaderOnScroll, { passive: true, signal: pageEvents.signal });
updateHeaderOnScroll();
try {
  localStorage.setItem("epik-language", lang);
} catch {}
// Language links preserve enquiry parameters and section anchors.
document.querySelectorAll("[data-language]").forEach((link) => {
  link.href += location.search + location.hash;
});
const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector(".mobile-nav");
let menuCloseTimer;
let menuOpenFrame;
function setMenu(open) {
  window.clearTimeout(menuCloseTimer);
  window.cancelAnimationFrame(menuOpenFrame);
  if (open) {
    menu.hidden = false;
    menu.inert = false;
    menu.setAttribute("aria-hidden", "false");
    menuOpenFrame = requestAnimationFrame(() => menu.classList.add("is-open"));
  } else {
    menu.classList.remove("is-open");
    menu.inert = true;
    menu.setAttribute("aria-hidden", "true");
    menuCloseTimer = window.setTimeout(() => { menu.hidden = true; }, 380);
  }
  menuButton.classList.toggle("is-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? t.nav.close : t.nav.menu);
  document.body.classList.toggle("menu-open", open);
  syncScrollLock();
  document.querySelector("main").inert = open;
  document.querySelector("footer").inert = open;
}
menuButton?.addEventListener("click", () => setMenu(menuButton.getAttribute("aria-expanded") !== "true"));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu && menuButton.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menuButton.focus();
  }
  if (e.key === "Tab" && menu && menuButton.getAttribute("aria-expanded") === "true") {
    const links = [menuButton, ...menu.querySelectorAll("a")];
    const first = links[0],
      last = links.at(-1);
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
}, { signal: pageEvents.signal });
menu
  ?.querySelectorAll("a")
  .forEach((a) => a.addEventListener("click", () => setMenu(false)));
matchMedia("(min-width: 1001px)").addEventListener("change", (e) => {
  if (e.matches && menu) setMenu(false);
}, { signal: pageEvents.signal });
document.querySelectorAll(".accordion details").forEach((detail) =>
  detail.addEventListener("toggle", () => {
    if (detail.open)
      detail.parentElement.querySelectorAll("details").forEach((d) => {
        if (d !== detail) d.open = false;
      });
    refreshAnimations();
  }),
);
const processRoot = document.querySelector("[data-process]");
let processObserver;
if (processRoot) {
  const steps = [...processRoot.querySelectorAll("[data-process-step]")];
  const photos = [...processRoot.querySelectorAll("[data-process-image]")];
  const emblems = [...processRoot.querySelectorAll("[data-process-icon]")];
  const progress = processRoot.querySelector("[data-process-progress]");
  const activate = (index) => {
    steps.forEach((step, i) => {
      step.classList.toggle("is-active", i === index);
      if (i === index) step.setAttribute("aria-current", "step");
      else step.removeAttribute("aria-current");
    });
    photos.forEach((photo, i) => photo.classList.toggle("is-active", i === index));
    emblems.forEach((emblem, i) => emblem.classList.toggle("is-active", i === index));
    progress.textContent = `0${index + 1} / 0${steps.length}`;
  };
  steps.forEach((step, index) => {
    step.addEventListener("click", () => activate(index), { signal: pageEvents.signal });
    step.addEventListener("focus", () => activate(index), { signal: pageEvents.signal });
    step.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "mouse") activate(index);
    }, { signal: pageEvents.signal });
  });
  if ("IntersectionObserver" in window) {
    processObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) activate(Number(entry.target.dataset.processStep));
      });
    }, { rootMargin: "-36% 0px -44% 0px" });
    steps.forEach((step) => processObserver.observe(step));
  }
}
const placesRoot = document.querySelector("[data-about-places]");
if (placesRoot) {
  const buttons = [...placesRoot.querySelectorAll("[data-place-link]")];
  const photos = [...placesRoot.querySelectorAll("[data-place-image]")];
  const caption = placesRoot.querySelector("[data-place-caption]");
  const activatePlace = (index) => {
    buttons.forEach((button, i) => {
      button.setAttribute("aria-pressed", String(i === index));
      button.closest(".about-place-row").classList.toggle("is-active", i === index);
    });
    photos.forEach((photo, i) => {
      photo.classList.toggle("is-active", i === index);
      if (i === index) photo.removeAttribute("aria-hidden");
      else photo.setAttribute("aria-hidden", "true");
    });
    caption.textContent = `0${index + 1} / ${t.places.names[index]}`;
  };
  buttons.forEach((button, index) => {
    button.addEventListener("click", () => activatePlace(index), { signal: pageEvents.signal });
    button.addEventListener("focus", () => activatePlace(index), { signal: pageEvents.signal });
    button.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "mouse") activatePlace(index);
    }, { signal: pageEvents.signal });
  });
}
const cleanup = initAnimations({ entrance });
const filters = document.querySelectorAll("[data-filter]");
filters.forEach((filter) =>
  filter.addEventListener("click", () => {
    filters.forEach((f) =>
      f.setAttribute("aria-pressed", String(f === filter)),
    );
    let count = 0;
    document.querySelectorAll("[data-category]").forEach((card) => {
      card.hidden =
        filter.dataset.filter !== "all" &&
        card.dataset.category !== filter.dataset.filter;
      if (!card.hidden) count++;
    });
    document.querySelector(".filter-status").textContent =
      `${count} ${t.nav.portfolio.toLowerCase()}`;
    refreshAnimations();
  }),
);
const dialog = document.querySelector(".project-dialog");
let dialogTrigger;
let dialogCard;
let modalTween;
let changeTween;
let changingProject = false;
let touchStartY = null;
let touchStartX = null;
let wheelDistance = 0;
let wheelDirection = 0;
let wheelGestureUsed = false;
let wheelIdleTimer;
const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
let activeProjectIndex = 0;
function resetInput() {
  clearTimeout(wheelIdleTimer);
  touchStartY = null;
  touchStartX = null;
  wheelDistance = 0;
  wheelDirection = 0;
  wheelGestureUsed = false;
}
function updateGalleryProgress() {
  const progress = dialog.querySelector(".lightbox-progress-track span");
  const meter = dialog.querySelector(".lightbox-progress-meter");
  if (progress) progress.style.transform = `scaleX(${(activeProjectIndex + 1) / site.projects.length})`;
  if (meter) meter.setAttribute("aria-valuenow", String(activeProjectIndex + 1));
}
function renderProjectDetails(index) {
  activeProjectIndex = (index + site.projects.length) % site.projects.length;
  const project = site.projects[activeProjectIndex];
  const nextIndex = (activeProjectIndex + 1) % site.projects.length;
  const nextProject = site.projects[nextIndex];
  const copy = t.portfolio.projects[project.translationKey];
  const nextCopy = t.portfolio.projects[nextProject.translationKey];
  const images = [...new Set([project.image, ...(project.images || [])].filter(Boolean))];
  const mainImage = images[0] || site.images.art.wave;
  const additional = images.length > 1 ? `<div class="lightbox-thumbs" aria-label="${t.portfolio.imagesLabel}">${images.map((src, i) => `<button class="lightbox-thumb" type="button" data-lightbox-image="${i}" aria-pressed="${i === 0}" aria-label="${t.portfolio.imageLabel} ${i + 1}"><img src="${escapeHTML(src)}" alt="" loading="lazy" decoding="async"></button>`).join("")}</div>` : "";
  const objectives = project.objectives?.length ? `<p class="lightbox-extra"><strong>${t.portfolio.objectives}:</strong> ${project.objectives.map(escapeHTML).join(" · ")}</p>` : "";
  const provided = project.services?.length ? project.services : copy.items;
  const services = provided?.length ? `<p class="lightbox-extra"><strong>${t.portfolio.servicesLabel}:</strong> ${provided.map(escapeHTML).join(" · ")}</p>` : "";
  const live = project.url
    ? `<a class="button button--primary" href="${escapeHTML(project.url)}" target="_blank" rel="noopener noreferrer"><span>${t.portfolio.visitLive}</span>${icon("arrow-up-right")}</a>`
    : button(t.portfolio.enquire, href(lang, "contact", `?service=${project.category}`));
  document.querySelector("#project-dialog-content").innerHTML = `<article class="lightbox-panel" data-flip-id="${project.id}">
    <div class="lightbox-gallery"><img class="lightbox-background" src="${escapeHTML(mainImage)}" alt="" aria-hidden="true" decoding="async"><img class="lightbox-main-image" src="${escapeHTML(mainImage)}" alt="${escapeHTML(copy.title)}" width="1338" height="929" fetchpriority="high" decoding="async"></div>
    <button class="dialog-close icon-button" type="button" aria-label="${t.common.close}">${icon("x")}</button>
    <div class="lightbox-caption"><div class="lightbox-caption-copy"><span class="lightbox-caption-meta mono">${String(activeProjectIndex + 1).padStart(2, "0")} / ${String(site.projects.length).padStart(2, "0")} · ${escapeHTML(copy.type)}</span><h2 id="project-dialog-title">${escapeHTML(copy.title)}</h2><p>${escapeHTML(copy.body)}</p>${objectives}${services}${project.concept ? `<p class="lightbox-extra">${t.portfolio.projectNote}</p>` : ""}${additional}</div><div class="lightbox-caption-actions">${live}<div class="lightbox-paging"><button type="button" data-project-step="-1" aria-label="${t.portfolio.previousProject}">${icon("arrow-left")}</button><button type="button" data-project-step="1" aria-label="${t.portfolio.nextProject}: ${escapeHTML(nextCopy.title)}">${icon("arrow-right")}</button></div></div></div>
    <span class="lightbox-progress-meter sr-only" role="progressbar" aria-label="${t.portfolio.galleryProgress}" aria-valuemin="0" aria-valuemax="${site.projects.length}" aria-valuenow="${activeProjectIndex + 1}"></span><div class="lightbox-progress-track" aria-hidden="true"><span></span></div>
  </article>`;
  drawIcons();
  updateGalleryProgress();
}
function openProject(trigger) {
  const card = trigger.closest(".project-card");
  dialogTrigger = trigger;
  dialogCard = card.querySelector(".project-surface");
  resetInput();
  renderProjectDetails(Number(card.dataset.projectIndex));
  const panel = dialog.querySelector(".lightbox-panel");
  const state = !reducedMotion() && Flip.getState(dialogCard);
  dialog.showModal();
  if (state && panel) modalTween = Flip.from(state, { targets: panel, duration: 0.62, ease: "power3.inOut", absolute: true, scale: true });
  document.body.classList.add("dialog-open");
  syncScrollLock();
  dialog.querySelector(".dialog-close")?.focus({ preventScroll: true });
}
function closeProject() {
  if (!dialog?.open) return;
  resetInput();
  modalTween?.kill();
  changeTween?.kill();
  dialog.querySelector(".project-change-overlay")?.remove();
  changingProject = false;
  const panel = dialog.querySelector(".lightbox-panel");
  const state = !reducedMotion() && panel && Flip.getState(panel);
  dialog.close();
  document.body.classList.remove("dialog-open");
  syncScrollLock();
  if (state && dialogCard?.isConnected) modalTween = Flip.from(state, { targets: dialogCard, duration: 0.48, ease: "power3.inOut", absolute: true, scale: true });
  dialogTrigger?.focus({ preventScroll: true });
}
function changeProject(direction) {
  if (changingProject || !dialog?.open) return;
  const index = (activeProjectIndex + direction + site.projects.length) % site.projects.length;
  const target = site.projects[index];
  if (reducedMotion()) {
    renderProjectDetails(index);
    dialog.querySelector(".dialog-close")?.focus({ preventScroll: true });
    return;
  }
  changingProject = true;
  const overlay = document.createElement("div");
  overlay.className = "project-change-overlay";
  overlay.innerHTML = `${gridMask(escapeHTML(target.image || site.images.art.wave), `project-change-${target.id}`)}<span class="project-change-title">${escapeHTML(t.portfolio.projects[target.translationKey].title)}</span>`;
  dialog.append(overlay);
  changeTween = gsap.fromTo(overlay.querySelectorAll(".mask-cell"), { scale: 0, transformOrigin: "center center" }, {
    scale: 1, duration: 0.55, stagger: { amount: 0.32, from: "random" }, ease: "power2.inOut",
    onComplete() {
      renderProjectDetails(index);
      gsap.to(overlay, { autoAlpha: 0, duration: 0.32, ease: "power2.out", onComplete() {
        overlay.remove();
        changingProject = false;
        dialog.querySelector(".dialog-close")?.focus({ preventScroll: true });
      }});
    },
  });
}
dialog?.addEventListener("wheel", event => {
  if (!dialog.open) return;
  event.preventDefault();
  clearTimeout(wheelIdleTimer);
  wheelIdleTimer = window.setTimeout(() => { wheelGestureUsed = false; wheelDistance = 0; wheelDirection = 0; }, 240);
  if (changingProject || wheelGestureUsed) return;
  const amount = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1);
  const direction = Math.sign(amount);
  if (!direction) return;
  if (direction !== wheelDirection) wheelDistance = 0;
  wheelDirection = direction;
  wheelDistance += Math.abs(amount);
  if (wheelDistance < 18) return;
  wheelGestureUsed = true;
  wheelDistance = 0;
  changeProject(direction);
}, { passive: false, signal: pageEvents.signal });
dialog?.addEventListener("touchstart", event => {
  touchStartY = event.touches.length === 1 ? event.touches[0].clientY : null;
  touchStartX = event.touches.length === 1 ? event.touches[0].clientX : null;
}, { passive: true, signal: pageEvents.signal });
dialog?.addEventListener("touchend", event => {
  if (touchStartY === null || !event.changedTouches.length) return;
  const distance = touchStartY - event.changedTouches[0].clientY;
  const horizontal = Math.abs(touchStartX - event.changedTouches[0].clientX);
  touchStartY = null;
  touchStartX = null;
  if (Math.abs(distance) > 55 && Math.abs(distance) > horizontal * 1.3) changeProject(Math.sign(distance));
}, { passive: true, signal: pageEvents.signal });
document.querySelectorAll("[data-project]").forEach(trigger => trigger.addEventListener("click", () => openProject(trigger)));
dialog?.addEventListener("click", event => {
  if (event.target === dialog || event.target.closest(".dialog-close")) closeProject();
  const step = event.target.closest("[data-project-step]");
  if (step) changeProject(Number(step.dataset.projectStep));
  const thumb = event.target.closest("[data-lightbox-image]");
  if (thumb) {
    const project = site.projects[activeProjectIndex];
    const images = [...new Set([project.image, ...(project.images || [])].filter(Boolean))];
    const src = images[Number(thumb.dataset.lightboxImage)];
    if (src) {
      dialog.querySelector(".lightbox-main-image").src = src;
      dialog.querySelector(".lightbox-background").src = src;
      dialog.querySelectorAll(".lightbox-thumb").forEach(button => button.setAttribute("aria-pressed", String(button === thumb)));
    }
  }
});
dialog?.addEventListener("cancel", event => { event.preventDefault(); closeProject(); });
dialog?.addEventListener("keydown", event => {
  if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
    event.preventDefault();
    changeProject(event.key === "ArrowRight" ? 1 : -1);
  }
  if (["ArrowDown", "ArrowUp", "PageDown", "PageUp"].includes(event.key)) {
    event.preventDefault();
    changeProject(event.key.endsWith("Down") ? 1 : -1);
  }
});
dialog?.addEventListener("close", () => {
  resetInput();
  document.body.classList.remove("dialog-open");
  syncScrollLock();
  dialogTrigger?.focus({ preventScroll: true });
});
const form = document.querySelector(".enquiry-form");
if (form) {
  const params = new URLSearchParams(location.search);
  const intent = params.get("intent");
  if (["project", "audit", "consultation"].includes(intent))
    form.elements.intent.value = intent;
  const service = t.services.cards.find((c) => c.id === params.get("service"));
  const country = params.get("country");
  if (service || country)
    form.elements.message.value =
      [service?.title, country].filter(Boolean).join(" / ") + ": ";
  const status = form.querySelector(".form-status"),
    submit = form.querySelector('[type="submit"]'),
    copy = form.querySelector(".download-copy");
  function values() {
    return Object.fromEntries(new FormData(form));
  }
  function brief() {
    const d = values();
    return `${site.name}\n\n${t.contact.name}: ${d.name}\n${t.contact.emailField}: ${d.email}\n${t.contact.company}: ${d.company}\n${t.contact.intent}: ${t.contact.intents[["project", "audit", "consultation"].indexOf(d.intent)]}\n\n${t.contact.message}\n${d.message}\n`;
  }
  function save() {
    const url = URL.createObjectURL(
      new Blob([brief()], { type: "text/plain;charset=utf-8" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = `epik-enquiry-${lang}.txt`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    status.textContent = t.contact.success;
  }
  copy.addEventListener("click", save);
  form.addEventListener("input", (e) => {
    if (e.target.checkValidity?.()) e.target.removeAttribute("aria-invalid");
  });
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (form.elements.website.value) return;
    if (
      !form.checkValidity() ||
      !form.elements.name.value.trim() ||
      !form.elements.message.value.trim()
    ) {
      form.querySelectorAll("input,textarea,select").forEach((el) => {
        if (
          !el.checkValidity() ||
          ((el.name === "name" || el.name === "message") && !el.value.trim())
        )
          el.setAttribute("aria-invalid", "true");
      });
      status.textContent = t.contact.validation;
      form.querySelector("[aria-invalid]")?.focus();
      return;
    }
    if (site.contact.formEndpoint) {
      submit.disabled = true;
      submit.querySelector("span").textContent = t.contact.busy;
      try {
        const response = await fetch(site.contact.formEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ ...values(), language: lang }),
          signal: AbortSignal.timeout(15000),
        });
        if (!response.ok) throw new Error("Form submission failed");
        status.textContent = t.contact.sent;
        form.reset();
        copy.hidden = true;
      } catch {
        status.textContent = t.contact.error;
        copy.hidden = false;
      } finally {
        submit.disabled = false;
        submit.querySelector("span").textContent = t.contact.submit;
      }
    } else if (site.contact.email) {
      location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(site.name + " / " + form.elements.intent.value)}&body=${encodeURIComponent(brief())}`;
      status.textContent = t.contact.emailSuccess;
      copy.hidden = false;
    } else save();
  });
}

return () => { unmountTopography(); stopMagnetic(); processObserver?.disconnect(); resetInput(); changeTween?.kill(); modalTween?.kill(); cleanup(); };
}

let pageEvents = new AbortController();
let cleanupAnimations = initializePage();

// The pre-rendered HTML remains the source of truth for direct visits and SEO.
// For internal links, fetch it while the current page stays visible, then swap
// the content in the existing document so the browser never paints a blank page.
const cachedPages = new Map();
const scrollPositions = new Map();
let navigationNumber = 0;
if ("scrollRestoration" in history) history.scrollRestoration = "manual";

function sitePage(url) {
  return url.origin === location.origin &&
    /^\/(en|pt)\/(?:about|services|portfolio|contact|privacy)?\/?$/.test(url.pathname);
}
function getPage(url) {
  const key = url.pathname;
  if (!cachedPages.has(key)) {
    cachedPages.set(key, fetch(key, { headers: { Accept: "text/html" } })
      .then(async (response) => {
        if (!response.ok || !response.headers.get("content-type")?.includes("text/html")) throw Error("Page unavailable");
        const doc = new DOMParser().parseFromString(await response.text(), "text/html");
        if (!doc.querySelector("main#main") || !doc.querySelector(".site-header") || !doc.querySelector(".site-footer")) throw Error("Invalid page");
        return doc;
      }).catch(error => { cachedPages.delete(key); throw error; }));
  }
  return cachedPages.get(key);
}
function updateMetadata(doc) {
  document.title = doc.title;
  for (const selector of [
    'meta[name="description"]', 'link[rel="canonical"]', 'link[rel="alternate"]',
    'meta[property="og:title"]', 'meta[property="og:description"]',
    'meta[property="og:url"]', 'meta[property="og:locale"]',
    'meta[property="og:locale:alternate"]'
  ]) {
    document.head.querySelectorAll(selector).forEach(node => node.remove());
    doc.head.querySelectorAll(selector).forEach(node => document.head.append(node.cloneNode(true)));
  }
}
async function navigate(url, { historyNavigation = false } = {}) {
  const request = ++navigationNumber;
  if (!historyNavigation) scrollPositions.set(location.href, scrollY);
  try {
    const template = await getPage(url);
    if (request !== navigationNumber) return;
    // Imported nodes leave their parsed document; keep the cached template intact.
    const doc = template.cloneNode(true);
    const updatePage = () => {
      smoothScroll.reset();
      if (!historyNavigation) history.pushState(null, "", url.href);
      pageEvents.abort();
      cleanupAnimations();
      document.body.classList.remove("menu-open", "dialog-open");
      syncScrollLock();
      document.querySelector("main").inert = false;
      document.querySelector("footer").inert = false;
      updateMetadata(doc);
      document.documentElement.lang = doc.documentElement.lang;
      document.body.dataset.page = doc.body.dataset.page;
      // Reuse the language control so its sliding indicator survives the page swap.
      const currentLanguageSwitch = document.querySelector(".language-switch");
      const incomingHeader = doc.querySelector(".site-header");
      const incomingLanguageSwitch = incomingHeader.querySelector(".language-switch");
      if (currentLanguageSwitch && incomingLanguageSwitch) {
        currentLanguageSwitch.classList.toggle("lang-pt", doc.documentElement.lang === "pt");
        currentLanguageSwitch.querySelectorAll("[data-language]").forEach((link) => {
          const incomingLink = incomingLanguageSwitch.querySelector(`[data-language="${link.dataset.language}"]`);
          if (incomingLink) {
            link.href = incomingLink.href;
            if (incomingLink.hasAttribute("aria-current")) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          }
        });
        incomingLanguageSwitch.replaceWith(currentLanguageSwitch);
      }
      // Keep the document shell and stylesheet loaded while swapping page content.
      document.querySelector(".site-header").replaceWith(incomingHeader);
      document.querySelector("#mobile-menu")?.replaceWith(doc.querySelector("#mobile-menu"));
      document.querySelector("main#main").replaceWith(doc.querySelector("main#main"));
      document.querySelector(".site-footer").replaceWith(doc.querySelector(".site-footer"));
      document.querySelector(".skip-link")?.replaceWith(doc.querySelector(".skip-link"));
      pageEvents = new AbortController();
      cleanupAnimations = initializePage({ entrance: false });
      smoothScroll.resize();
      const target = url.hash && document.getElementById(decodeURIComponent(url.hash.slice(1)));
      smoothScroll.scrollTo(target || (historyNavigation ? (scrollPositions.get(url.href) ?? 0) : 0), {
        immediate: true, force: true, offset: target ? -100 : 0,
      });
      document.querySelector("main")?.setAttribute("tabindex", "-1");
      document.querySelector("main")?.focus({ preventScroll: true });
      refreshAnimations();
    };
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.startViewTransition && !reduceMotion) {
      await document.startViewTransition(updatePage).updateCallbackDone;
    } else {
      updatePage();
    }
  } catch (error) {
    // A failed fetch still allows the visitor to reach the destination.
    if (request === navigationNumber) location.assign(url.href);
  }
}
let languageChangeTimer;
document.addEventListener("click", event => {
  const link = event.target.closest("a[href]");
  if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target || link.hasAttribute("download")) return;
  const url = new URL(link.href);
  if (!sitePage(url) || (url.pathname === location.pathname && url.search === location.search)) return;
  event.preventDefault();
  if (link.matches("[data-language]")) {
    const languageSwitch = document.querySelector(".language-switch");
    const nextIsPortuguese = url.pathname.startsWith("/pt/");
    languageSwitch?.classList.toggle("lang-pt", nextIsPortuguese);
    window.clearTimeout(languageChangeTimer);
    languageChangeTimer = window.setTimeout(() => navigate(url), 150);
    return;
  }
  navigate(url);
});
document.addEventListener("pointerover", event => {
  const link = event.target.closest("a[href]");
  if (!link) return;
  const url = new URL(link.href);
  if (sitePage(url) && url.pathname !== location.pathname) getPage(url).catch(() => {});
});
window.addEventListener("popstate", () => navigate(new URL(location.href), { historyNavigation: true }));
window.addEventListener("pagehide", () => { pageEvents.abort(); cleanupAnimations(); smoothScroll.stop(); });
window.addEventListener("pageshow", event => {
  if (event.persisted) { pageEvents = new AbortController(); cleanupAnimations = initializePage({ entrance: false }); syncScrollLock(); smoothScroll.resize(); }
});
