# Bombyx web

Next.js App Router + TypeScript + Tailwind CSS. Six acts show threads gathering into a cocoon, opening, then rising and dispersing. Canvas 2D draws the scene; all page text and links remain real DOM content.

```bash
cd web
npm install
npm run dev
```

```bash
npm run typecheck
npm run build
npm start
```

- `components/metamorphosis.tsx`: canvas lifecycle, DOM narrative, reduced-motion preference changes, and debug query parameters.
- `lib/metamorphosis/`: thread geometry, scroll progress, cocoon opening, light, and thread release. No animation or 3D dependencies.
- `app/globals.css`: the black / silk-white visual system, Archivo font, responsive layout, and readable static fallback.
- `/developer-guide`: returns a permanent 301 redirect to `${NEXT_PUBLIC_DOCS_URL || "https://docs.bombyx.network"}/guides/quickstart`.

`/?p=0.56` locks the scene to a progress value for reproducible inspection. `/?debug` displays frame rate, progress, and active thread count in development only. Reduced motion renders the thread release as a still with flowing text; without JavaScript all narrative text and links remain readable.

## Independent websites

Each website has its own application, dependencies, assets, lockfile and build output. There are no source imports between projects.

| Directory | Purpose | Local URL |
| --- | --- | --- |
| `web/` | Brand homepage | http://127.0.0.1:3000 |
| `ecosystem/` | Project directory, search and project details | http://127.0.0.1:3001 |
| `docs-site/` | Searchable developer documentation | http://127.0.0.1:3002 |
| `explorer/` | Read-only block explorer | http://127.0.0.1:3004 |

Run `npm ci` and `npm run dev` from each desired directory. Port 3003 is deliberately unused by these websites because another local service occupies it. Each project can be built and started separately.

The header links to Ecosystem, Docs, Explorer, the Apps menu, and the White Paper. Share `/whitepaper` for the HTML reader with a social preview. The embedded PDF is served at `/whitepaper.pdf` from `../docs/whitepaper/bombyx-whitepaper.pdf`. In the last scene, the same threads rise from the cocoon and gather into a gold ribbon that keeps moving when scrolling stops. A still image replaces the ribbon when reduced motion is enabled or Canvas is unavailable. The footer groups links under Network, Apps, and Resources. X and GitHub appear below the brand description. Explorer, Wallet, Faucet, Compute console, Provider, Docs, Join the devnet, White Paper, X, GitHub and Privacy Policy open in a new tab. Unreleased apps and tools open `/building` in the current tab.

The launch links are controlled by `siteLink` in `lib/sites.ts`. The same settings generate the Cloudflare Pages `_redirects` file during export. Status, Developers and Ecosystem default to `/building`. The Join the devnet link uses `NEXT_PUBLIC_DOCS_URL` and opens `/guides/public-devnet`.

## Building page

Use `/building` for pages that have not opened yet. In this site, a route can re-export the page and its metadata with `export { default, metadata } from "@/app/building/page";`. For an independent site, temporarily redirect only the unopened page to `https://bombyx.network/building` with HTTP 307. Keep unknown URLs on the normal 404 page.

## Search and social metadata

This is an independent site at `https://bombyx.network`. `NEXT_PUBLIC_HOME_URL` overrides its public origin at build time; use a full URL with protocol and no subpath. Local navigation can be configured through `.env.example`. Canonical URLs, Open Graph URLs, image URLs, robots.txt, and sitemap.xml use this site's origin.

The homepage uses `/og.png` for Open Graph and X/Twitter large-image cards. The white paper and app sites use the 1200×630 PNGs hosted here under `/og/`. Regenerate the cards with `node scripts/generate-og.mjs` from this project directory. The script uses the existing Archivo font, final logo, and Sharp supplied by Next.js; no new dependency is required. The official X profile is [@bombyxnet](https://x.com/bombyxnet).
