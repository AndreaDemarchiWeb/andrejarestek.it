# Redesign andrejarestek.com in Astro — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the site as a fast static Astro site in the approved "Reportage" direction, on branch `redesign`, without touching `main` until Andrea approves the finished site.

**Architecture:** Astro static output at the repo root (`src/`, `public/`), deployed by Netlify (`netlify.toml`). Content (galleries, Fine Art, awards, exhibitions, publications, site settings) lives in data files separate from components; photos live next to their gallery data so Astro optimises them. Tests are `node:test` files that build the site and inspect `dist/` HTML.

**Tech Stack:** Node 22 LTS (Homebrew `node@22`), Astro (latest stable), `@astrojs/sitemap`, `@fontsource-variable/fraunces`, `@fontsource/inter-tight`, `node-html-parser` + `smol-toml` (dev, tests only).

**Spec:** `docs/superpowers/specs/2026-12-05-redesign-astro-design.md`. Visual reference: `.superpowers/brainstorm/35107-1796490540/content/reportage-v3.html`.

## Global Constraints

- Language `it`; canonical origin `https://andrejarestek.com`.
- Colours: ink `#0e0e0e`, paper `#ece9e2`, muted paper `rgba(236,233,226,.62)`, line `#2a2a2a`. Fonts: Fraunces (300/400, italic) for headings and quotes, Inter Tight (400/500) for text, self-hosted.
- No Bootstrap, Font Awesome, AOS, Lottie, jQuery, Google Fonts. No loader screen.
- Animations are welcome but only enhance: every element is visible in its default CSS state; motion lives inside `@media (prefers-reduced-motion: no-preference)` (and `@supports` for scroll-driven animation).
- Tone: no pushy CTAs ("Invitala", "Prenota"). Contact copy: "Collaborazioni, incontri, mostre, interviste."
- No invented facts: awards, years, places, numbers are copied from the current pages (`index.html`, `pages/articles/index.html`, `pages/contacts/index.html`, `pages/fine-art/index.html`). Headline copy from the mockup is marked as a proposal to confirm.
- Galleries show photos only, no text. Default alt: `Fotografia di Andreja Restek, <Luogo>`.
- Menu: Galleria · Fine Art · Pubblicazioni · Chi è · Contatti, plus external APR News link.
- TEDx video `j14e2cqF4D0` loads only on click, from `youtube-nocookie.com`.
- Contact form posts to `https://formsubmit.co/andrejarestek@yahoo.it` with honeypot `_honey`.
- Nothing is pushed or merged to `main` without Andrea's explicit go-ahead. Commits stay local on `redesign`.
- After each page task, show the page to Andrea in the Browser pane before moving on.

## Review Focus

1. Browsers without scroll-driven animations or with "reduce motion" on → all content visible, nothing stuck at opacity 0. Test in Task 2.
2. `/contatti/?oggetto=<script>…` → subject filled as plain text, never parsed as HTML. Test in Task 9.
3. Old URLs in any form (`/pages/gallery/sub-gallery/syria/`, `.../syria/index.html`, `/index.html`) → 301 to the new page. Test in Task 10.
4. Lightbox: Esc closes and focus returns to the clicked photo; arrows wrap from last to first; with JavaScript off each thumbnail is still a link to the full photo. Test in Task 4.
5. Portrait-orientation photos → grid thumbnails crop centrally but the lightbox shows the whole photo (`object-fit: contain`). Test in Task 4.

---

## File Structure

```
astro.config.mjs            site, integrations (sitemap), trailingSlash 'always'
netlify.toml                build cmd, publish dir, NODE_VERSION, 301 redirects
package.json                scripts: dev, build, preview, test (= build + node --test tests/)
tests/helpers.mjs           loadPage(path) -> parsed HTML from dist; allPages()
tests/*.test.mjs            one file per task area
scripts/importa-gallerie.mjs  one-off import from old pages into src/content/gallerie/
src/styles/global.css       tokens, base typography, reveal utilities
src/layouts/Base.astro      <head> SEO, fonts, ClientRouter, Header, Footer, slot
src/components/Header.astro, Footer.astro, Lightbox.astro, TedxPlayer.astro
src/components/home/*.astro  Hero, Forme, Tedx, Citazione, Libro, Riconoscimenti, Contatto
src/content.config.ts       collection `gallerie`
src/content/gallerie/<slug>/index.yaml + photos
src/data/sito.ts            email, social, external URLs, tedxId
src/data/premi.ts, mostre.ts, pubblicazioni.ts, testate.ts, fineart.ts
src/assets/                 portrait, book cover, press logos, Fine Art photos, ADCF photo
src/pages/index.astro, galleria/index.astro, galleria/[luogo].astro, fine-art.astro,
          pubblicazioni.astro, chi-e.astro, contatti.astro, privacy.astro, 404.astro
public/                     favicon.ico, favicon-32.png, apple-touch-icon.png, robots.txt
```

---

### Task 1: Environment, branch, Astro skeleton, test harness

**Files:**
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `netlify.toml`, `src/pages/index.astro` (placeholder), `tests/helpers.mjs`, `tests/base.test.mjs`
- Modify: `.gitignore` (add `node_modules/`, `dist/`, `.astro/`)
- Move: `favicon.ico`, `favicon-32.png`, `apple-touch-icon.png`, `robots.txt` → `public/`

**Interfaces:**
- Produces: `npm run build` (writes `dist/`), `npm test` (build + `node --test tests/`); `loadPage(path: string): HTMLElement` and `allPages(): string[]` in `tests/helpers.mjs`.

- [ ] **Step 1:** `brew install node@22`, put it first on PATH for this project (`brew link --overwrite node@22` after asking Andrea, or prefix commands with `/opt/homebrew/opt/node@22/bin`). Verify: `node -v` prints `v22.x`.
- [ ] **Step 2:** `git switch -c redesign` from `fase-1-quick-wins`. Verify: `git branch --show-current` → `redesign`.
- [ ] **Step 3:** `npm create astro@latest -- --template minimal --no-install --no-git` into a temp dir, copy `package.json`, `astro.config.mjs`, `tsconfig.json`, `src/` into the repo root; `npm install`; add dev deps `node-html-parser smol-toml`; add `@astrojs/sitemap`. Config: `site: 'https://andrejarestek.com'`, `trailingSlash: 'always'`, `build.format: 'directory'`.
- [ ] **Step 4: Write the failing test** `tests/base.test.mjs`:
  - `home exists and is Italian`: `loadPage('/')` has `html[lang="it"]`.
  - `public files copied`: `dist/favicon.ico`, `dist/robots.txt` exist; `robots.txt` contains `Sitemap: https://andrejarestek.com/sitemap-index.xml`.
- [ ] **Step 5:** Run `npm test` → FAIL (no lang, robots sitemap line points to old `sitemap.xml`).
- [ ] **Step 6:** Set `lang="it"` in the placeholder page; update `public/robots.txt` sitemap line. `netlify.toml`: `[build] command = "npm run build"`, `publish = "dist"`, `[build.environment] NODE_VERSION = "22"`.
- [ ] **Step 7:** `npm test` → PASS.
- [ ] **Step 8:** Commit `chore: astro skeleton, test harness, netlify config`.

### Task 2: Design system, layout, header, footer, motion

**Files:**
- Create: `src/styles/global.css`, `src/layouts/Base.astro`, `src/components/Header.astro`, `src/components/Footer.astro`, `src/data/sito.ts`, `tests/layout.test.mjs`

**Interfaces:**
- Produces: `<Base title: string, description: string, image?: ImageMetadata, path: string>`; CSS utility class `.reveal` (fades/rises in on scroll); `sito` export `{ email, aprNewsUrl, adcfUrl, tedxId: 'j14e2cqF4D0', social: {facebook, instagram, linkedin} }` with URLs copied from the current pages.

- [ ] **Step 1: Write the failing tests** `tests/layout.test.mjs` (run over `allPages()`):
  - exactly one `<title>`, one `meta[name=description]`, `link[rel=canonical]` equal to `https://andrejarestek.com` + path, `og:title`, `og:image`.
  - header nav contains links, in order, to `/galleria/`, `/fine-art/`, `/pubblicazioni/`, `/chi-e/`, `/contatti/` and an external APR News link with `target=_blank` and `rel` containing `noopener`.
  - no element with class containing `loader`; no `<script src>` from `cdn.jsdelivr.net`, `unpkg.com`, `cdnjs`, `fonts.googleapis.com`.
  - `global.css` (read the built CSS) : every `.reveal` rule that sets `opacity: 0` sits inside `prefers-reduced-motion: no-preference`.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implement tokens, typography and layout per Global Constraints and mockup v3. Header: transparent over the hero on the home, solid on scroll and on other pages; mobile menu as a full-screen overlay (button with `aria-expanded`). Footer: social, APR News, ADCF, `/privacy/`. Enable Astro `<ClientRouter />` for page transitions. `.reveal`: CSS scroll-driven `animation-timeline: view()` inside `@supports` and the reduced-motion media query.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** Commit `feat: design system, base layout, header, footer`.

### Task 3: Import galleries into content files

**Files:**
- Create: `scripts/importa-gallerie.mjs`, `src/content.config.ts`, `src/content/gallerie/<slug>/index.yaml` (+ copied `.webp`), `tests/gallerie-data.test.mjs`

**Interfaces:**
- Produces: collection `gallerie`, entry schema `{ titolo: string, ordine: number, copertina: image(), foto: { src: image(), didascalia?: string }[] }`.
- Slug/titolo map (old folder → slug, titolo): cina→cina "Cina"; covid→covid-19 "Covid-19"; crimea→crimea "Crimea"; donne→donne "Donne"; etiopia→etiopia "Etiopia"; iraq→iraq "Iraq"; libano→libano "Libano"; mongolia→mongolia "Mongolia"; rifugiati→rifugiati "Rifugiati"; russia→russia "Russia"; sierra-leone→sierra-leone "Sierra Leone"; syria→siria "Siria"; turchia→turchia "Turchia"; ucraina→ucraina "Ucraina". `ordine` = position in the old `pages/gallery/index.html`.

- [ ] **Step 1: Write the failing test**: 14 entries; for each, `foto.length` equals the number of non-thumb `href="/assets/img/web/FOTO/…\.webp"` links in the old page (e.g. `siria` → 23, `turchia` → 3), same order; every referenced file exists.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Write the script: parse each old sub-gallery page, copy the full-size `.webp` files into `src/content/gallerie/<slug>/`, write `index.yaml` (copertina = first photo). Run it once.
- [ ] **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit `feat: gallery content imported from old pages`.

### Task 4: Galleria index, place pages, lightbox

**Files:**
- Create: `src/pages/galleria/index.astro`, `src/pages/galleria/[luogo].astro`, `src/components/Lightbox.astro`, `tests/galleria.test.mjs`

**Interfaces:**
- Consumes: collection `gallerie`, `<Base>`.
- Produces: `<Lightbox />` (reused by Fine Art): enhances any `a[data-lightbox]` inside its parent; each link's `href` is the full image.

- [ ] **Step 1: Write the failing tests**:
  - `/galleria/` has 14 links to `/galleria/<slug>/`, sorted by `ordine`, each with cover `img` and photo count text (e.g. `23 foto`).
  - `/galleria/siria/` has 23 `a[data-lightbox]` each wrapping an `img` with `alt="Fotografia di Andreja Restek, Siria"` and `loading="lazy"` (except the first two), `href` ending in an optimised image URL.
  - Lightbox markup is a `<dialog>` with buttons labelled `Chiudi`, `Foto precedente`, `Foto successiva`; its image style uses `object-fit: contain`.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement. Thumbnails via `<Image>` (widths 400/800, `object-fit: cover`), full image via `getImage` at width 2000. Lightbox: `dialog.showModal()`, arrows and ←/→ keys wrap around, Esc closes, swipe on touch, focus returns to the opener, counter "3 / 23". Grid with staggered `.reveal`. Prev/next place links at the bottom.
- [ ] **Step 4:** Run → PASS. In the Browser pane: open a place, use keyboard only (Tab, Enter, →, Esc), check a portrait photo is shown whole.
- [ ] **Step 5:** Commit `feat: gallery pages with lightbox`; show Andrea.

### Task 5: Home

**Files:**
- Create: `src/pages/index.astro` (replace placeholder), `src/components/home/{Hero,Forme,Tedx,Citazione,Libro,Riconoscimenti,Contatto}.astro`, `src/components/TedxPlayer.astro`, `src/data/{premi,mostre,testate,pubblicazioni}.ts`, `src/assets/…` (portrait `sfondo-big-2`, mobile `mobile-bg-prova`, facet photos, book mockup, press SVGs, ADCF photo), `tests/home.test.mjs`

**Interfaces:**
- Consumes: `sito`, `<Base>`, collection `gallerie` (count for "17 luoghi" → use the real collection length).
- Produces: `premi: {titolo, dettaglio?, anni?: string, inEvidenza: boolean}[]`, `mostre: {titolo, luogo, anno?, inEvidenza: boolean}[]`, `pubblicazioni: {titolo, sottotitolo?, tipo: 'libro'|'catalogo'|'film', editore?, anno?, copertina?: ImageMetadata, acquistaUrl?: string, prezzo?: string, inCatalogo: boolean, sinossi?: string}[]`, `testate: {nome, logo}[]`. Values copied from current pages; `inEvidenza` for the home = the 4 awards and 4 exhibitions in mockup v3, flagged in the commit message for Andrea to confirm.

- [ ] **Step 1: Write the failing tests**:
  - hero `img` (picture) has `fetchpriority="high"` and no `loading="lazy"`; `h1` text is `Andreja Restek`.
  - "Forme" section has 5 items; Giornalismo links to `sito.aprNewsUrl` (external rel), Fotografia to `/galleria/`, Pubblicazioni to `/pubblicazioni/`, Mostre to `/chi-e/#mostre`, Impegno to `sito.adcfUrl`.
  - initial HTML contains no `<iframe>`; it contains a button with accessible name `Guarda il talk` and the string `youtube-nocookie.com/embed/j14e2cqF4D0`.
  - awards list on the home shows only `inEvidenza` items and links to `/chi-e/`.
  - no text matching `/invita/i`.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement the sections per spec §5 and mockup v3, adding motion: hero name and lines rise in on load (CSS, under 600 ms, content visible without JS), subtle parallax on the hero portrait, `.reveal` on sections, facets lift on hover. Book block hides the buy link when `acquistaUrl` is missing. Synopsis: until Andrea provides one, use the existing book-page sentence only if it matches the spec's tone; otherwise subtitle only.
- [ ] **Step 4:** Run → PASS. Check mobile (375 px) and desktop (1280 px) in the Browser pane.
- [ ] **Step 5:** Commit `feat: home page`; show Andrea.

### Task 6: Fine Art

**Files:**
- Create: `src/data/fineart.ts`, `src/assets/fine-art/*.webp` (from `assets/img/web/FOTO/Z-FINE-ART/`), `src/pages/fine-art.astro`, `tests/fineart.test.mjs`

**Interfaces:**
- Produces: `fineart: {titolo, luogo, testo, tecnica: {modello?, focale?, esposizione?}, img}[]` copied from `pages/fine-art/index.html`.

- [ ] **Step 1: Write the failing tests**: 5 works; each has a link "Richiedi una stampa" with `href` `/contatti/?oggetto=` + `encodeURIComponent('Stampa Fine Art – ' + titolo)`; the materials section mentions `Hahnemühle` and `pigmenti di carbone`; images open in the lightbox.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement: intro text from the old page, one large photo per work with its text and technical data, materials block.
- [ ] **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit `feat: fine art page`; show Andrea.

### Task 7: Pubblicazioni

**Files:**
- Create: `src/pages/pubblicazioni.astro`, `tests/pubblicazioni.test.mjs`
- Modify: `src/data/pubblicazioni.ts` (complete list from `pages/articles/index.html` "Libri e Film")

- [ ] **Step 1: Write the failing tests**: first item is "La solitudine della verità"; items with `inCatalogo: false` show the label `Fuori catalogo` and no buy link; a JSON-LD `Book` for the new book.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement: featured new book (large cover, synopsis, buy link if present, "Presentazioni: scrivi ad Andreja" → `/contatti/?oggetto=Presentazione%20del%20libro`), then the others as a list with cover when available.
- [ ] **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit `feat: publications page`; show Andrea.

### Task 8: Chi è

**Files:**
- Create: `src/pages/chi-e.astro`, `tests/chi-e.test.mjs`

- [ ] **Step 1: Write the failing tests**: sections with ids `biografia`, `premi`, `mostre`, `pubblicazioni`; all `premi` and `mostre` entries rendered; APR News and ADCF external links; JSON-LD `Person` with `name: "Andreja Restek"` and `sameAs` the social URLs.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement with the biography text from `pages/articles/index.html` (lightly restructured, no new facts), portrait photo, press logos.
- [ ] **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit `feat: about page`; show Andrea.

### Task 9: Contatti, privacy, thank-you

**Files:**
- Create: `src/pages/contatti.astro`, `src/pages/grazie.astro`, `src/pages/privacy.astro`, `tests/contatti.test.mjs`

- [ ] **Step 1: Write the failing tests**:
  - form `action="https://formsubmit.co/andrejarestek@yahoo.it"`, `method="POST"`; fields `nome` (text), `email` (type email), `oggetto`, `messaggio` (textarea), all `required` except `oggetto`; each has a `<label for>`; hidden `_honey`, `_next="https://andrejarestek.com/grazie/"`, `_subject`; a link to `/privacy/`.
  - the prefill script sets `input.value` from `URLSearchParams.get('oggetto')` and never uses `innerHTML` (assert script text).
  - `/privacy/` exists with a heading `Informativa sulla privacy` and mentions `formsubmit.co` and `YouTube`; `/grazie/` exists.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement. Copy: "Collaborazioni, incontri, mostre, interviste. Per qualsiasi proposta, scrivi ad Andreja." Privacy text: standard Italian GDPR notice, controller placeholder `[Titolare da confermare]` clearly marked (spec §9 q.2).
- [ ] **Step 4:** Run → PASS. Browser: open `/contatti/?oggetto=%3Cb%3Eciao%3C%2Fb%3E` and check the field shows the literal text.
- [ ] **Step 5:** Commit `feat: contact, privacy, thank-you pages`; show Andrea.

### Task 10: Redirects, sitemap, 404, link check

**Files:**
- Modify: `netlify.toml`, `astro.config.mjs`
- Create: `src/pages/404.astro`, `tests/seo.test.mjs`

- [ ] **Step 1: Write the failing tests**:
  - parse `netlify.toml` (smol-toml): 301 redirects exist for `/index.html`→`/`, `/pages/gallery/`→`/galleria/`, `/pages/gallery/sub-gallery/<old>/`→`/galleria/<slug>/` for all 14 (old `syria`→`siria`, `covid`→`covid-19`), `/pages/fine-art/`→`/fine-art/`, `/pages/articles/`→`/chi-e/`, `/pages/contacts/`→`/pubblicazioni/`, each also matching the `index.html` and no-trailing-slash forms.
  - `dist/sitemap-index.xml` exists and the sitemap lists every page except `/404/` and `/grazie/`.
  - every internal `href`/`src` in every page of `dist/` resolves to a file in `dist/`.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement redirects, sitemap filter, 404 page (photo + link home and to the gallery).
- [ ] **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit `feat: redirects, sitemap, 404`.

### Task 11: Remove the old site and final quality pass

**Files:**
- Delete: root `index.html`, `pages/`, `css/`, `js/`, `sitemap.xml`, `CNAME`, `assets/img/web/` (now under `src/`), `assets/img/home/`, `assets/img/icons/`, `assets/img/logo/` (after confirming every used file was copied to `src/assets/`)
- Keep: `assets/img/FOTO/` (originals archive, not part of the build)

- [ ] **Step 1:** `grep -r "assets/img/web\|/css/\|/js/" src/` → no matches; then delete the listed files.
- [ ] **Step 2:** `npm test` → PASS.
- [ ] **Step 3:** `npm run preview`, run `npx lighthouse http://localhost:4321/ --preset=mobile` (and `/galleria/siria/`, `/pubblicazioni/`) → each category ≥ 95; home transfer < 1 MB above the fold. Fix what fails.
- [ ] **Step 4:** Commit `chore: remove old site`.
- [ ] **Step 5:** Full walkthrough with Andrea in the Browser pane (desktop and mobile). Push and PR only on his explicit go-ahead.
