// A compact random-grid SVG mask, inspired by the user's Codrops reference.
// The local images stay ordinary <img> elements elsewhere for lazy loading.
export function gridMask(src, id, columns = 8, rows = 5) {
  const width = 800 / columns;
  const height = 500 / rows;
  const cells = Array.from({ length: columns * rows }, (_, index) => {
    const x = (index % columns) * width;
    const y = Math.floor(index / columns) * height;
    return `<rect class="mask-cell" x="${x}" y="${y}" width="${width + 0.4}" height="${height + 0.4}" fill="white"/>`;
  }).join("");
  return `<svg class="project-mask-svg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><defs><mask id="${id}"><rect width="800" height="500" fill="black"/>${cells}</mask></defs><image href="${src}" x="0" y="0" width="800" height="500" preserveAspectRatio="xMidYMid slice" mask="url(#${id})"/></svg>`;
}
