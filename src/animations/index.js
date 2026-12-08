import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import { Flip } from "gsap/Flip";
gsap.registerPlugin(ScrollTrigger, Flip);
export const motion = {
  duration: 0.85,
  stagger: 0.12,
  ease: "power3.out",
  parallax: 8,
};

// Each bundled SIL Open Font License face connects through a matching initial or letter.
const teamTypefaces = [
  { name: "Josivaldo", family: "Josefin Sans" },
  { name: "Piedoso", family: "Playfair Display" },
  { name: "Sandra", family: "Space Grotesk" },
  { name: "Stelvio", family: "Teko" },
  { name: "Graciano", family: "Gabarito" },
  { name: "Zarine", family: "Zilla Slab" },
  { name: "Nelca", family: "Nunito Sans" },
];

function splitReveal(element, { hero = false, animate = true } = {}) {
  if (!element) return null;
  const originalLabel = element.textContent.trim();
  element.setAttribute("aria-label", originalLabel);
  element.setAttribute("aria-live", "off");
  const split = new SplitType(element, { types: "lines,words" });
  split.lines?.forEach((line) => line.classList.add("epik-split-line"));
  split.words?.forEach((word) => {
    word.setAttribute("aria-hidden", "true");
    word.classList.add("epik-split-word");
  });
  if (!animate) return split;
  if (hero && split.words?.length) {
    gsap.fromTo(split.words,
      { yPercent: 115, rotateX: -8, autoAlpha: 0 },
      { yPercent: 0, rotateX: 0, autoAlpha: 1, duration: 0.9, stagger: 0.045, ease: "power4.out", clearProps: "transform,opacity,visibility" },
    );
  } else if (split.lines?.length) {
    gsap.fromTo(split.lines,
      { y: 24, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.72, stagger: 0.08, ease: "power3.out", clearProps: "transform,opacity,visibility",
        scrollTrigger: { trigger: element, start: "top 88%", once: true } },
    );
  }
  return split;
}

function initTeamWord(hero) {
  const word = hero?.querySelector(".epik-word");
  if (!word) return () => {};
  const defaultColor = getComputedStyle(word).color;
  const accentColor = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
  let active = true;
  let timeline;
  let trigger;
  // Download all local font faces before the first switch to avoid a late font flash.
  Promise.all(teamTypefaces.map(({ family }) => document.fonts.load(`600 1em "${family}"`)))
    .then(() => {
      if (!active) return;
      word.style.fontFamily = `"${teamTypefaces[0].family}", sans-serif`;
      timeline = gsap.timeline({ repeat: -1, paused: true });
      timeline.to({}, { duration: 1.42 });
      const cycle = teamTypefaces.slice(1).concat(teamTypefaces[0]);
      cycle.forEach(({ family }, index) => {
        timeline.to(word, { yPercent: -105, autoAlpha: 0, duration: 0.18, ease: "power2.in" });
        timeline.call(() => { word.style.fontFamily = `"${family}", sans-serif`; });
        timeline.fromTo(word,
          { yPercent: 105, autoAlpha: 0, color: accentColor },
          { yPercent: 0, autoAlpha: 1, duration: 0.28, ease: "power3.out" },
        );
        timeline.to(word, { color: defaultColor, duration: 0.32, ease: "power2.out" }, "<+0.08");
        if (index < cycle.length - 1) timeline.to({}, { duration: 1.42 });
      });
      trigger = ScrollTrigger.create({
        trigger: hero,
        start: "top bottom",
        end: "bottom top",
        onEnter: () => timeline?.play(),
        onEnterBack: () => timeline?.play(),
        onLeave: () => timeline?.pause(),
        onLeaveBack: () => timeline?.pause(),
      });
      if (hero.getBoundingClientRect().bottom > 0 && hero.getBoundingClientRect().top < innerHeight) timeline.play();
    })
    .catch(() => {});
  return () => { active = false; timeline?.kill(); trigger?.kill(); };
}

function initProjectVelocity() {
  const grids = gsap.utils.toArray('[data-project-grid]');
  const stops = [];
  grids.forEach(grid => {
    const layers = [...grid.querySelectorAll('.project-motion')];
    const setters = layers.map((layer, index) => ({
      layer,
      skew: gsap.quickTo(layer, 'skewY', { duration: 0.6 + (index % 2) * 0.05, ease: 'power3.out' }),
      rotate: gsap.quickTo(layer, 'rotationX', { duration: 0.65, ease: 'power3.out' }),
    }));
    const settle = () => setters.forEach(({ skew, rotate }) => { skew(0); rotate(0); });
    const release = gsap.delayedCall(0.12, settle).pause();
    const trigger = ScrollTrigger.create({
      trigger: grid, start: 'top bottom', end: 'bottom top',
      onUpdate(self) {
        const strength = matchMedia('(pointer: coarse)').matches ? 0.5 : 1;
        const tilt = gsap.utils.clamp(-3, 3, self.getVelocity() / 850) * strength;
        setters.forEach(({layer, skew, rotate}, index) => {
          const rect = layer.getBoundingClientRect();
          if (rect.bottom < 0 || rect.top > innerHeight || layer.closest('[hidden]')) return;
          skew(tilt * (index % 2 ? 0.85 : 1));
          rotate(-tilt * 0.65);
        });
        release.restart(true);
      },
      onLeave: settle, onLeaveBack: settle,
    });
    stops.push(() => {
      trigger.kill(); release.kill();
      setters.forEach(({ skew, rotate }) => { skew.tween.kill(); rotate.tween.kill(); });
      gsap.set(layers, { clearProps: 'transform' });
    });
  });
  return () => stops.forEach(stop => stop());
}

export function initAnimations({ entrance = true } = {}) {
  const media = gsap.matchMedia();
  let disposed = false;
  media.add('(prefers-reduced-motion: no-preference)', (context) => {
    const splits = [];
    let textContext;
    let resizeTimer;
    let lastWidth = innerWidth;
    const buildText = (initial = false) => {
      textContext?.revert();
      splits.splice(0).forEach(split => split?.revert());
      textContext = gsap.context(() => {
        const hero = document.querySelector('.home-title-copy') || document.querySelector('main h1');
        if (hero) splits.push(splitReveal(hero, { hero: true, animate: initial }));
        document.querySelectorAll('main h2:not(.project-dialog h2)').forEach(heading => {
          splits.push(splitReveal(heading, { animate: initial || heading.getBoundingClientRect().top > innerHeight }));
        });
      });
    };
    buildText(true);
    const resize = () => {
      if (innerWidth === lastWidth) return;
      lastWidth = innerWidth;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => { buildText(false); ScrollTrigger.refresh(); }, 200);
    };
    window.addEventListener('resize', resize, { passive: true });
    let alive = true;
    if (document.fonts.status !== 'loaded') document.fonts.ready.then(() => {
      if (alive && !disposed) { buildText(false); ScrollTrigger.refresh(); }
    });
    const homeHero = document.querySelector('.home-hero');
    const stopWord = initTeamWord(homeHero);
    const heroImage = document.querySelector('.hero-image');
    if (heroImage) gsap.to(heroImage, {
      yPercent: motion.parallax, scale: 1.045, ease: 'none',
      scrollTrigger: { trigger: homeHero, start: 'top top', end: 'bottom top', scrub: 1.2 },
    });
    const servicesBackground = document.querySelector('[data-hero-parallax] img');
    if (servicesBackground) gsap.fromTo(servicesBackground,
      { yPercent: -4, scale: 1.13 },
      { yPercent: 6, scale: 1.13, ease: 'none', scrollTrigger: { trigger: servicesBackground.closest('.page-hero'), start: 'top top', end: 'bottom top', scrub: 1.2 } },
    );
    const aboutPlaces = document.querySelector('.about-places-visual');
    if (aboutPlaces) gsap.fromTo(aboutPlaces.querySelectorAll('.about-place-photo img'),
      { yPercent: -5, scale: 1.12 },
      { yPercent: 5, scale: 1.12, ease: 'none', scrollTrigger: { trigger: aboutPlaces, start: 'top bottom', end: 'bottom top', scrub: 1.15 } },
    );
    // The art moves within clipped layers, leaving text and layout untouched.
    gsap.utils.toArray('[data-parallax-art]').forEach(art => {
      const base = art.querySelector('img:not(.section-art-distortion)');
      const distortion = art.querySelector('.section-art-distortion');
      const section = art.parentElement;
      if (base) gsap.fromTo(base,
        { yPercent: -7, scale: 1.07 },
        { yPercent: 7, scale: 1.14, ease: 'none', scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 1.1 } },
      );
      if (distortion) gsap.fromTo(distortion,
        { xPercent: -3, skewX: -2, scaleX: 1.02 },
        { xPercent: 3, skewX: 2, scaleX: 1.11, ease: 'none', scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 1.4 } },
      );
    });
    // Headings have their own masks; only animate supporting content here.
    gsap.utils.toArray('[data-reveal]').forEach(el => {
      const targets = el.querySelector('h2') ? [...el.children].filter(child => child.tagName !== 'H2') : el;
      gsap.from(targets, { y: 24, autoAlpha: 0, duration: motion.duration, ease: motion.ease,
        scrollTrigger: { trigger: el, start: 'top 91%', once: true }, clearProps: 'transform,opacity,visibility' });
    });
    gsap.utils.toArray('[data-stagger]').forEach(el => gsap.from(el.children, {
      y: 32, autoAlpha: 0, stagger: motion.stagger, duration: motion.duration, ease: motion.ease,
      scrollTrigger: { trigger: el, start: 'top 90%', once: true }, clearProps: 'transform,opacity,visibility',
    }));
    const cards = gsap.utils.toArray('.project-card');
    gsap.set(cards, { y: 40, autoAlpha: 0 });
    context.add('revealBatch', batch => gsap.to(batch, { y: 0, autoAlpha: 1, duration: 0.85, stagger: motion.stagger,
      ease: 'power3.out', clearProps: 'transform,opacity,visibility' }));
    ScrollTrigger.batch(cards, {
      start: 'top 94%', once: true, interval: 0.12, batchMax: 3,
      onEnter: batch => context.revealBatch(batch),
    });
    gsap.utils.toArray('.project-image').forEach(el => gsap.from(el, {
      clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'power3.inOut',
      scrollTrigger: { trigger: el, start: 'top 94%', once: true }, clearProps: 'clipPath',
    }));
    const counters = gsap.utils.toArray('[data-count]');
    const counterTweens = [];
    counters.forEach(el => {
      const value = Number(el.dataset.count);
      const progress = { value: 0 };
      ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter() {
        counterTweens.push(gsap.to(progress, { value, duration: 1.4, ease: 'power2.out',
          onUpdate: () => { el.textContent = String(Math.round(progress.value)); },
          onComplete: () => { el.textContent = String(value); },
        }));
      }});
    });
    const stopVelocity = initProjectVelocity();
    return () => {
      alive = false;
      clearTimeout(resizeTimer);
      window.removeEventListener('resize', resize);
      stopWord(); stopVelocity();
      counterTweens.forEach(tween => tween.kill());
      counters.forEach(el => { el.textContent = el.dataset.count; });
      textContext?.revert();
      splits.splice(0).forEach(split => split?.revert());
    };
  });
  return () => { disposed = true; media.revert(); };
}
export function refreshAnimations() {
  ScrollTrigger.refresh();
}
export { teamTypefaces, Flip };
