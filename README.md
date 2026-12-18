# TWT. — Personal space

A monochrome, mobile-first creative developer portfolio. A new visual system based on experimental graphic design, editorial typography, and the original TWT ASCII art.

## Stack
- Astro (static output) and TypeScript
- GSAP / ScrollTrigger for local motion
- Native Canvas 2D for the simulated XY vector display and procedural waveform
- Locally bundled Unbounded and Space Grotesk variable fonts
- No framework hydration, external runtime API, or server functions. All media is local.

## Run locally

Use Node.js 24.24.0 (the tested version).

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

## Cloudflare Pages

Use the existing project and custom domain. Preview a branch before deploying production.

| Setting | Value |
| --- | --- |
| Framework preset | Astro (or None / custom) |
| Root directory | Repository root |
| Build command | npm run build |
| Build output directory | dist |
| Environment variable NODE_VERSION | 24.24.0 |
| Production branch | Existing production branch |

Astro builds five static HTML documents into `dist/`, including a custom 404. No @astrojs/cloudflare adapter, Workers, Pages Functions, database, or server-side rendering is used. The built `dist/` folder can also be uploaded directly to Pages when using a Direct Upload project. The native `_redirects` and `_headers` are copied from public/ to dist/; legacy hash routes are mapped in motion.ts. Test those with a Pages preview, since a plain Python server does not implement the Pages rules.

## Routes

- / — animated editorial cover, featured project, archive and about previews
- /work/ — jianyin and other repositories
- /archive/ — literature, music and animation, in an editorial layout
- /about/ — introduction, procedural waveform, toolkit
- /404.html — missing-page fallback

## Implementation

`src/data/scope-traces.ts` contains the original hero.png pixel trace, rather than a redrawn character. The Canvas renderer preserves the original outline, uses white phosphor strokes, beam replay and a restrained persistence sweep, without click, touch, or mouse-hover distortion. It caps backing resolution, limits frame rate, and pauses when hidden or offscreen. It provides a static picture fallback with no JavaScript and a settled frame with reduced motion. No audio or microphone is used.

`src/styles/global.css` provides distinct mobile and desktop art direction, shared typography and layout tokens, and responsive grid rules. `src/scripts/motion.ts` handles entrance and scroll choreography, with reduced-motion support. Navigation links are ordinary HTML anchors. Browser-default blue touch highlight is suppressed; monochrome pressed feedback and visible keyboard focus are preserved. Lightweight page-entry animation enhances normal document navigation without requiring an SPA. Cross-document View Transitions were intentionally left out because they produced an abort in Chromium navigation tests.

## Credits / licenses

The newly selected archive photographs are real, openly licensed photographs from Wikimedia Commons, stored locally as optimized WebP files. See [image credits and license links](public/licenses/IMAGE-CREDITS.txt) for authors, sources and changes. The EVA and Hellsing illustrations were supplied by the site author and included without changing their source image bytes. The existing Kaguya image and jianyin screenshots were retained from the previous version. Verify permission for third-party artwork before public deployment. The bundled Unbounded and Space Grotesk fonts are available under their respective SIL Open Font License 1.1 files in public/licenses/. GSAP is used under its upstream license, documented in the package at https://gsap.com/standard-license/.

Design references (inspiration only, original layout): Romain Avalle, Creative Tech.wtf, black-and-white editorial and experimental typography.
