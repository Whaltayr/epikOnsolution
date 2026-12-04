# Local image assets

- `hero-placeholder.webp`: 1920 × 1080 temporary background. Artwork extracted from the user-supplied Home design reference; the low-resolution source is intentionally replaceable. Use an approved, higher-resolution final image before public release. The artwork sits on the right so text remains legible on the left.
- `social-placeholder.webp`: 1200 × 630 temporary social image, extracted from the same reference. Replace with a final social cover.

Change paths in `src/data/site.js`. Keep the same path to replace an image without changing code.

Project images are optional: set each project's `image` path. They render at 3:2, with descriptive translated alternative text and lazy loading. An empty path keeps the reference's text-only card layout.

These are placeholders, not invented client assets. Do not put reference screenshots into the production gallery.
