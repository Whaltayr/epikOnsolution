// Lightweight 2D interpretation for browsers where the WebGL2 shader cannot run.
export function mountTopographyFallback(hero) {
  const canvas = document.createElement('canvas');
  canvas.className = 'hero-topography-2d';
  canvas.setAttribute('aria-hidden', 'true');
  hero.append(canvas);
  const context = canvas.getContext('2d');
  if (!context) { canvas.remove(); return () => {}; }

  let width = 0;
  let height = 0;
  let visible = true;
  let frameId = 0;
  let last = 0;

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    width = hero.clientWidth;
    height = hero.clientHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    draw(performance.now());
  }

  function draw(now) {
    if (!width || !height) return;
    const time = now * 0.00022;
    context.fillStyle = '#0a192f';
    context.fillRect(0, 0, width, height);

    const glow = context.createRadialGradient(width * .76, height * .48, 4, width * .76, height * .48, width * .65);
    glow.addColorStop(0, 'rgba(45, 107, 129, .28)');
    glow.addColorStop(.55, 'rgba(23, 53, 84, .16)');
    glow.addColorStop(1, 'rgba(10, 25, 47, 0)');
    context.fillStyle = glow;
    context.fillRect(0, 0, width, height);

    const fade = context.createLinearGradient(0, 0, width, 0);
    fade.addColorStop(0, 'rgba(241, 144, 63, 0)');
    fade.addColorStop(.3, 'rgba(241, 144, 63, .06)');
    fade.addColorStop(.68, 'rgba(241, 144, 63, .32)');
    fade.addColorStop(1, 'rgba(248, 184, 120, .55)');
    context.lineWidth = 1;

    for (let row = -4; row < 43; row++) {
      const baseline = (row / 38) * height;
      context.beginPath();
      for (let x = 0; x <= width + 12; x += 12) {
        const ridge = Math.exp(-Math.pow((x - width * .75) / (width * .27), 2));
        const y = baseline
          + Math.sin(x * .007 + row * .22 + time) * (12 + 55 * ridge)
          + Math.sin(x * .018 - row * .14 - time * .7) * (4 + 22 * ridge)
          - ridge * Math.sin(row * .17 + time * .6) * height * .105;
        if (x === 0) context.moveTo(x, y);
        else context.lineTo(x, y);
      }
      context.strokeStyle = fade;
      context.stroke();
    }
    hero.classList.add('topography-fallback-ready');
  }

  function tick(now) {
    frameId = requestAnimationFrame(tick);
    if (visible && !document.hidden && !hero.classList.contains('topography-ready') && now - last >= 33) {
      last = now;
      draw(now);
    }
  }

  const observer = new IntersectionObserver(entries => {
    visible = entries.some(entry => entry.isIntersecting);
  });
  observer.observe(hero);
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(hero);
  resize();
  frameId = requestAnimationFrame(tick);

  return () => {
    cancelAnimationFrame(frameId);
    observer.disconnect();
    resizeObserver.disconnect();
    hero.classList.remove('topography-fallback-ready');
    canvas.remove();
  };
}
