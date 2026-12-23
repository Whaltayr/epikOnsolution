# Local image assets

- `home-hero-installation.webp`: 2200 × 1800 photograph of a blue light installation, by [Martin on Unsplash](https://unsplash.com/photos/people-watching-blue-laser-light-installation-_GZqrVAFpAY), used under the Unsplash License. The image is positioned on the right and covered by a dark gradient for headline contrast. Replace the path in `src/data/site.js` to try another photograph.
- `hero-placeholder.webp`: the former artwork from the supplied Home reference, kept as a local fallback.
- `social-placeholder.webp`: 1200 × 630 temporary social image, extracted from the same reference. Replace with a final social cover.

Change paths in `src/data/site.js`. Keep the same path to replace an image without changing code.

Project images are optional: set each project's `image` path. They render at 3:2, with descriptive translated alternative text and lazy loading. An empty path keeps the reference's text-only card layout.

These are placeholders, not invented client assets. Do not put reference screenshots into the production gallery.
