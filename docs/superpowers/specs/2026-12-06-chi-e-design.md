# Chi è – nuova pagina (design)

Approvato dall'utente il 2026-12-06 sul mockup `.superpowers/brainstorm/66254-1796555500/content/chi-e-tre-atti.html`.

## Ordine
1. **Apertura** (header sovrapposto come in home): testo a sinistra (kicker, h1, lead), video in b/n a destra con etichetta "Lo studio, Torino" e pulsante "Guarda con l'audio".
2. **Contatori**: 20+ anni, 31.000+ visitatori, 150 testate, 2013 ADCF.
3. **Biografia**: foto Siria ferma a sinistra, lead + blocchi 01–03 a destra. Nessun numero ripetuto dai contatori.
4. **Riconoscimenti** (`#premi`): due foto affiancate (Medaglia/Exodos, Civitas) + albo di tutti i premi per anno; quelli senza anno in fondo con "—".
5. **Mostre e libri** (`#mostre`, `#pubblicazioni`): elenchi compatti; mostre: le 4 in evidenza + le altre in un `<details>` "Mostra tutte"; libri: i primi 4 + link a /pubblicazioni/.
6. **Sul campo**: foto + citazione "cuore forte", poi "Dove ha lavorato" con i luoghi (link alle gallerie, anteprima al passaggio).
7. **Ha collaborato con**: foto con i microfoni a striscia (21/9) + titolo + loghi testate.
8. **Contatti**: riga discreta come in home, link a /contatti/.

Tolto: "Per chi la presenta" (biografia da copiare).

## Video
- `public/video/chi-e.mp4`, 3,3 MB (da 31 MB, avconvert PresetAppleM4VWiFi), con audio.
- `muted loop playsinline preload="none"` + poster. Parte solo quando è sullo schermo, mai con "riduci movimento" (lì resta il poster). Il pulsante attiva/disattiva l'audio.

## Dati
- `premi.ts`: `anni` diventa una lista; la pagina espande ogni anno in una riga dell'albo. Civitas e Medaglia senza anno finché Andreja non li conferma.
