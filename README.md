# X Clash Astro Version

Standalone Astro website for `x-clash.online`.

## Game Source

- Main game: Age of Heroes
- Provider: Playgama
- Iframe route: `/game/index.html`
- Iframe URL: `https://age-of-heroes-6214-1.games.playgama.com/cmnec3zd801xriw0hyo8woefe/index.html?platform_id=playgama`

The old reference repo was `mounirraipro/34_XClash`. Its iframe source was not used because it was not a Playgama export.

## Scripts

```bash
npm install
npm run build
npm run preview
```

## Content

Site copy, SEO, legal pages, blog articles, and related Playgama game data live in `src/data`.

GTM defaults to `GTM-5DLN4DVG` through `src/components/GoogleTags.astro`.
