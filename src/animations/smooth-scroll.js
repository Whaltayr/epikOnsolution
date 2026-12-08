import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Keep the wheel distance unchanged and add only a short interpolation tail.
// Touch stays native, while Lenis handles anchors and respects reduced motion.
export const smoothScroll = new Lenis({
  lerp: 0.18,
  wheelMultiplier: 1,
  smoothWheel: true,
  syncTouch: false,
  anchors: { offset: -100 },
  stopInertiaOnNavigate: true,
  prevent: (node) => Boolean(node.closest(".mobile-nav, .project-dialog")),
});

smoothScroll.on("scroll", ScrollTrigger.update);
gsap.ticker.add((time) => smoothScroll.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

export function syncScrollLock() {
  if (document.body.classList.contains("menu-open") || document.body.classList.contains("dialog-open")) {
    smoothScroll.stop();
  } else {
    smoothScroll.start();
  }
}
