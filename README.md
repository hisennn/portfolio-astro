# Gabriel Lemes Portfolio - Astro

Portfolio built with Astro and React, with Portuguese and English content.

## Typography

Body text uses [Libron v0.31](https://github.com/nicoverbruggen/libron/releases/tag/v0.31), self-hosted in `public/fonts/libron/v0.31/`. The four WOFF2 files are unmodified official release assets, with their SIL Open Font License and copyright notices stored alongside them. The regular face is preloaded; all faces use `font-display: swap`. Headings use Encode Sans Condensed from Google Fonts.

## Commands

```bash
npm install
npm run dev
npm run build
npm run preview
npm run deploy
```

## Cloudflare

The production domain `gabriellemes.com` is hosted by the Cloudflare Pages project `gabriel-lemes`. `npm run deploy` builds the site and publishes to its `main` production branch.

The build generates CSP script hashes in `dist/_headers` from the emitted HTML. Always deploy the complete build output so the policy matches the scripts. `wrangler.jsonc` describes the separate Worker deployment, not the production Pages project.
