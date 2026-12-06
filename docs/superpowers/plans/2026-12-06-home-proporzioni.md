# Home: ordine e proporzioni (variante A) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Riordinare la home e ribilanciarne gli spazi: il libro sale al 3° posto, il TEDx diventa video e titolo affiancati (circa 0,6 schermate), la citazione resta sola ma compatta (circa 0,4 schermate).

**Architecture:** Si tocca solo la home Astro: l'ordine dei componenti in `src/pages/index.astro` e gli stili scoped di `Tedx.astro`, `Citazione.astro` e `Libro.astro`. Niente nuovi componenti né dati. I test esistenti (node:test sul `dist` compilato) coprono la struttura, mentre le proporzioni si misurano nel browser.

**Tech Stack:** Astro 7, CSS scoped, `node --test` + `node-html-parser` su `dist/`.

**Spec:** `docs/superpowers/specs/2026-12-06-home-proporzioni-design.md`

## Global Constraints

- Branch `home-v2` (già creato da `redesign`). Non toccare `redesign` né `main`.
- Niente cambi di stile: colori, caratteri, foto e testi restano identici.
- Nessuna sezione aggiunta o tolta.
- Ordine finale: Ritratto → Molte forme → Libro → APR News → TEDx → Citazione → Riconoscimenti → Contatti.
- Il TEDx resta un video ben visibile, mai una scheda piccola. Il click per caricare YouTube (`TedxPlayer.astro`) resta com'è.
- La citazione resta un blocco a sé.
- Le animazioni non bloccano mai il contenuto e rispettano `prefers-reduced-motion`.
- Proporzioni misurate a 1440×900 (altezza della sezione / `innerHeight`): TEDx 0,50–0,75, Citazione 0,30–0,50, Libro ≥ APR News.

## Review Focus

- **Tablet stretto (~900–1024px):** con video e titolo affiancati, il titolo del TEDx a destra non deve andare a capo parola per parola. Sotto una soglia, i due si impilano.
- **Mobile (375px):** il TEDx si impila con il titolo sopra e il video a tutta larghezza, e il video non deve risultare minuscolo.
- **Citazione con meno margine:** tutte le parole devono essere accese prima che la citazione esca dallo schermo, anche su schermi bassi (1024×768).
- **Movimento ridotto:** con `prefers-reduced-motion: reduce` il TEDx è visibile subito, senza animazioni residue.
- **Click su "Guarda il talk"** nel nuovo layout: l'iframe sostituisce il poster mantenendo il 16:9 e la larghezza della colonna.

---

### Task 1: Nuovo ordine della home

**Files:**
- Modify: `src/pages/index.astro` (ordine dei componenti)
- Modify: `src/components/home/Tedx.astro` (aggiungere `data-talk` alla `<section>`)
- Modify: `src/components/home/Contatto.astro` (aggiungere `data-contatto` alla `<section>`)
- Test: `tests/home.test.mjs`

**Interfaces:**
- Produces: marcatori di sezione usati dai test e dalle misure: `[data-hero]`, `[data-forme]` (l'`<ul>` dentro `.forme`), `[data-libro]`, `[data-apr]`, `[data-talk]`, `[data-citazione]` (il `<blockquote>`), `[data-riconoscimenti]`, `[data-contatto]`.

- [ ] **Step 1: Scrivere il test che fallisce**

In `tests/home.test.mjs`:

```js
test('home sections follow the new order: book right after "molte forme"', () => {
  const html = home().querySelector('main').toString();
  const marks = ['data-hero', 'data-forme', 'data-libro', 'data-apr', 'data-talk', 'data-citazione', 'data-riconoscimenti', 'data-contatto'];
  const pos = marks.map((m) => html.indexOf(m));
  assert.ok(pos.every((p) => p >= 0), `markers missing: ${marks.filter((_, i) => pos[i] < 0)}`);
  assert.deepEqual([...pos].sort((a, b) => a - b), pos);
});
```

- [ ] **Step 2: Lanciarlo e vederlo fallire**

Run: `npm test`
Expected: FAIL sul nuovo test (marcatori `data-talk`/`data-contatto` mancanti oppure ordine errato), tutti gli altri PASS.

- [ ] **Step 3: Implementare**

Aggiungere `data-talk` e `data-contatto` alle due `<section>`. In `index.astro`, ordinare i componenti così: `<Hero /> <Forme /> <Libro /> <AprNews /> <Tedx /> <Citazione /> <Riconoscimenti /> <Contatto />`.

- [ ] **Step 4: Lanciare i test**

Run: `npm test`
Expected: tutti PASS.

- [ ] **Step 5: Commit**

```bash
git add src/pages/index.astro src/components/home/Tedx.astro src/components/home/Contatto.astro tests/home.test.mjs
git commit -m "feat(home): book moves up right after 'molte forme'"
```

### Task 2: TEDx con video e titolo affiancati

**Files:**
- Modify: `src/components/home/Tedx.astro` (markup e `<style>`)
- Test: `tests/home.test.mjs`

**Interfaces:**
- Consumes: `[data-talk]` da Task 1. `TedxPlayer.astro` resta invariato (il suo `sizes="(max-width: 900px) 92vw, 60vw"` è già giusto per una colonna al 60%).

- [ ] **Step 1: Scrivere i test che falliscono**

```js
test('TEDx: no "screen opens" scroll animation any more', () => {
  const css = readdirSync(join(DIST, '_astro')).filter((f) => f.endsWith('.css')).map((f) => read(`_astro/${f}`)).join('');
  assert.doesNotMatch(css + read('index.html'), /keyframes apri\b/);
});

test('TEDx: title and player sit side by side in one block, title first in source', () => {
  const talk = home().querySelector('[data-talk]');
  const h2 = talk.querySelector('h2');
  const player = talk.querySelector('[data-tedx]');
  assert.ok(h2 && player);
  assert.ok(talk.toString().indexOf('<h2') < talk.toString().indexOf('data-tedx'), 'title before video (mobile stacks title on top)');
});
```

(Importare `readdirSync` da `node:fs`, `join` da `node:path`, e `DIST` e `read` da `./helpers.mjs`.)

- [ ] **Step 2: Lanciarli e vederli fallire**

Run: `npm test`
Expected: FAIL su "no screen opens" (il `keyframes apri` esiste ancora). Il secondo test può già passare, perché l'ordine nel sorgente è già giusto, e resta come protezione.

- [ ] **Step 3: Implementare**

In `Tedx.astro`:
- Togliere il blocco `@keyframes apri` / `.schermo { animation… }` e dare a `.schermo` la classe `reveal` (la comparsa globale di `src/styles/global.css`).
- Layout: `.talk` diventa una griglia a due colonne con il video a sinistra, circa il 60% (`grid-template-columns: 1.55fr 1fr`, con `.schermo` nella colonna 1 e `.head` nella colonna 2 via `grid-column`/`order`, così il sorgente resta titolo→video), centrate verticalmente. `.head` diventa una colonna verticale (kicker, h2, frase) invece di `flex` orizzontale. La dimensione dell'`h2` si riduce in proporzione alla colonna più stretta, per esempio `clamp(28px, 2.6vw, 44px)`.
- Sotto i 900px torna a una colonna: titolo sopra, video a tutta larghezza.
- Ridurre i padding verticali di `.talk` quanto serve per stare nell'intervallo dei Global Constraints.

- [ ] **Step 4: Lanciare i test**

Run: `npm test`
Expected: tutti PASS.

- [ ] **Step 5: Verificare nel browser**

`preview_start` con `{name: "redesign"}` (astro preview su :4321, dopo `npm run build`). Su `/`:
- a 1440×900: `document.querySelector('[data-talk]').getBoundingClientRect().height / innerHeight` deve stare tra 0,50 e 0,75, con il video a sinistra e il titolo a destra;
- a 1024×768: il titolo non va a capo parola per parola (se succede, alzare la soglia di impilamento);
- a 375×812: titolo sopra e video a tutta larghezza;
- click su "Guarda il talk": compare l'iframe 16:9 nella stessa colonna;
- emulando `prefers-reduced-motion: reduce`, il blocco è visibile subito.

- [ ] **Step 6: Commit**

```bash
git add src/components/home/Tedx.astro tests/home.test.mjs
git commit -m "feat(home): TEDx video and title side by side, no screen-opening animation"
```

### Task 3: Citazione compatta e libro con più respiro

**Files:**
- Modify: `src/components/home/Citazione.astro` (`.quote` padding; eventualmente la formula di `--p` nello script)
- Modify: `src/components/home/Libro.astro` (`.libro` padding-block)

Nessun test automatico: sono valori di spazio, verificati con le misure qui sotto.

- [ ] **Step 1: Citazione**

Ridurre `padding-block` di `.quote` (oggi `clamp(96px, 22vh, 240px)`), per esempio a `clamp(40px, 8vh, 96px)`, finché a 1440×900 `section.quote` misura 0,30–0,50 schermate. Lasciare invariati dimensione del testo e virgoletta sospesa.

- [ ] **Step 2: Libro**

Nella nuova posizione, subito dopo "Molte forme", rendere simmetrico il padding di `.libro` (oggi `clamp(32px,6vh,72px) clamp(80px,14vh,160px)`), per esempio `clamp(64px, 12vh, 140px)` sopra e sotto, così che a 1440×900 l'altezza di `[data-libro]` sia ≥ quella di `[data-apr]`.

- [ ] **Step 3: Verificare nel browser**

`npm run build`, poi `preview_start {name: "redesign"}`. A 1440×900 e a 1024×768:
- misurare le altezze come in Task 2 e controllare gli intervalli dei Global Constraints;
- scorrere lentamente la citazione: l'ultima parola deve accendersi prima che il blocco esca dalla parte alta dello schermo. Se non succede, nello script di `Citazione.astro` ridurre il denominatore `vh * 0.42` (per esempio a `vh * 0.32`) e riverificare.

- [ ] **Step 4: Test e commit**

Run: `npm test`, con tutti PASS.

```bash
git add src/components/home/Citazione.astro src/components/home/Libro.astro
git commit -m "feat(home): compact quote, more room for the new book"
```

### Task 4: Controllo finale e anteprima Netlify

- [ ] **Step 1: Misura completa**

Con la preview a 1440×900, ripetere la misura di tutte le `main section` (altezza / `innerHeight`) e confrontarla con il mockup `home-proporzioni-v3.html`, colonna A. Fare uno screenshot di tutta la home a 1440 e a 375.

- [ ] **Step 2: Suite completa**

Run: `npm test`, con tutti PASS.

- [ ] **Step 3: Anteprima (solo dopo l'ok dell'utente a pubblicare il branch)**

```bash
git push -u origin home-v2
gh pr create --base redesign --head home-v2 --title "Home: ordine e proporzioni (variante A)" --body "…"
```

Netlify crea la Deploy Preview della PR, e andrejarestek.netlify.app (branch `redesign`) non cambia. Se la Deploy Preview non compare, nel progetto Netlify "andrejarestek" vanno abilitate le Deploy Previews: lo fa l'utente.
