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

function initPortfolioCinema() {
  const hero = document.querySelector('.portfolio-cinema');
  if (!hero) return;
  const photo = hero.querySelector('.portfolio-cinema-photo');
  const lines = [...hero.querySelectorAll('.portfolio-draw-line')];
  // Native SVG stroke lengths replace a separate drawing plugin.
  lines.forEach(line => {
    const length = line.getTotalLength();
    gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });
  });
  gsap.to(lines, {
    strokeDashoffset: 0, duration: 1.45, stagger: 0.16, ease: 'power2.inOut',
    delay: 0.18,
  });
  const mobile = matchMedia('(max-width: 760px)').matches;
  gsap.timeline({
    scrollTrigger: {
      trigger: hero, start: 'top top', end: 'bottom top',
      scrub: 1.15, invalidateOnRefresh: true,
    },
  })
    .to(photo, { scale: mobile ? 1.045 : 1.12, yPercent: mobile ? -2 : -4, clipPath: mobile ? 'inset(7% 3% round 8px)' : 'inset(9% 10% round 12px)', ease: 'none' }, 0)
    .to(hero.querySelector('.portfolio-cinema-copy'), { yPercent: mobile ? -5 : -12, opacity: 0.7, ease: 'none' }, 0);
}

function initPortfolioSlider() {
  const hero = document.querySelector('.portfolio-cinema');
  if (!hero) return () => {};
  const slides = [...hero.querySelectorAll('[data-cinema-slide]')];
  const name = hero.querySelector('[data-cinema-name]');
  const credit = hero.querySelector('[data-cinema-credit]');
  const count = hero.querySelector('[data-cinema-count]');
  const announcement = hero.querySelector('[data-cinema-announcement]');
  const progress = hero.querySelector('[data-cinema-progress]');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const events = new AbortController();
  const dwell = 6.5;
  let activeIndex = 0;
  let visible = hero.getBoundingClientRect().top < innerHeight;
  let hovered = false;
  let focused = false;
  let transition;
  let progressTween;
  let switching = false;

  // Four small local captures can be decoded before their first transition.
  slides.slice(1).forEach(slide => { slide.querySelector('img').loading = 'eager'; });
  const pause = () => {
    progressTween?.kill();
    progressTween = null;
  };
  const schedule = () => {
    pause();
    gsap.set(progress, { scaleX: 0 });
    if (reducedMotion.matches || !visible || hovered || focused || document.hidden) return;
    progressTween = gsap.to(progress, {
      scaleX: 1, duration: dwell, ease: 'none',
      onComplete: () => change(activeIndex + 1, false),
    });
  };
  const change = (next, manual = true) => {
    if (switching) return;
    const index = (next + slides.length) % slides.length;
    if (index === activeIndex) return;
    pause();
    switching = true;
    const previous = slides[activeIndex];
    const incoming = slides[index];
    const finish = () => {
      previous.classList.remove('is-active');
      gsap.set(previous, { clearProps: 'opacity,visibility,zIndex,clipPath' });
      incoming.classList.add('is-active');
      gsap.set(incoming, { clearProps: 'opacity,visibility,zIndex,clipPath' });
      activeIndex = index;
      const title = incoming.dataset.cinemaTitle;
      name.textContent = `${title} / ${String(index + 1).padStart(2, '0')}`;
      credit.textContent = `${credit.dataset.label}: ${title}`;
      count.textContent = `${String(index + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
      if (manual) announcement.textContent = `${index + 1} / ${slides.length}: ${title}`;
      switching = false;
      schedule();
    };
    if (reducedMotion.matches) {
      finish();
      return;
    }
    gsap.set(incoming, { autoAlpha: 1, zIndex: 2, clipPath: 'inset(0 100% 0 0)' });
    transition = gsap.to(incoming, {
      clipPath: 'inset(0 0% 0 0)', duration: 0.85, ease: 'power3.inOut',
      onComplete: finish,
    });
  };
  hero.querySelector('[data-cinema-prev]').addEventListener('click', () => change(activeIndex - 1), { signal: events.signal });
  hero.querySelector('[data-cinema-next]').addEventListener('click', () => change(activeIndex + 1), { signal: events.signal });
  hero.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      change(activeIndex + (event.key === 'ArrowRight' ? 1 : -1));
    }
  }, { signal: events.signal });
  hero.addEventListener('pointerenter', () => { hovered = true; pause(); }, { signal: events.signal });
  hero.addEventListener('pointerleave', () => { hovered = false; schedule(); }, { signal: events.signal });
  hero.addEventListener('focusin', () => { focused = true; pause(); }, { signal: events.signal });
  hero.addEventListener('focusout', (event) => {
    if (!hero.contains(event.relatedTarget)) { focused = false; schedule(); }
  }, { signal: events.signal });
  document.addEventListener('visibilitychange', schedule, { signal: events.signal });
  reducedMotion.addEventListener('change', schedule, { signal: events.signal });
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) schedule();
    else pause();
  }, { threshold: 0.08 });
  observer.observe(hero);
  schedule();
  return () => {
    events.abort();
    observer.disconnect();
    pause();
    transition?.kill();
  };
}

export function initAnimations({ entrance = true } = {}) {
  const stopPortfolioSlider = initPortfolioSlider();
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
    initPortfolioCinema();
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
  return () => { disposed = true; stopPortfolioSlider(); media.revert(); };
}
export function refreshAnimations() {
  ScrollTrigger.refresh();
}
export { teamTypefaces, Flip };
