import { mountTopographyFallback } from './topography-fallback.js';

// Load the WebGL background only on the homepage; the image covers reduced motion.
export function mountHeroTopography() {
  const host = document.querySelector('[data-hero-topography]');
  if (!host || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return () => {};
  }

  let active = true;
  let root;
  const hero = host.closest('.home-hero');
  const unmountFallback = mountTopographyFallback(hero);

  if (window.WebGL2RenderingContext) Promise.all([
    import('react'),
    import('react-dom/client'),
    import('../components/Topography.jsx'),
    import('../components/Topography.css'),
  ]).then(([React, { createRoot }, { default: Topography }]) => {
    if (!active || !host.isConnected) return;
    root = createRoot(host);
    root.render(React.createElement(Topography, {
      color: '#f1903f',
      lineCount: innerWidth < 640 ? 22 : 32,
      lineWidth: 1.2,
      elevation: 1.35,
      foreground: 0.2,
      tilt: 32,
      speed: 0.14,
      direction: 'forward',
      glow: 0.75,
      depthOfField: 0.4,
      fog: 0.35,
      hoverEffect: 'lift',
      clickEffect: 'pulse',
      scale: 1.2,
      detail: 0.55,
      dpr: Math.min(window.devicePixelRatio || 1, 1.3),
      intro: false,
      onReady: () => { if (active) hero?.classList.add('topography-ready'); },
    }));
  }).catch(() => {
    // WebGL and module errors leave the existing static hero image visible.
  });

  return () => {
    active = false;
    hero?.classList.remove('topography-ready');
    unmountFallback();
    root?.unmount();
  };
}
