# Home: ordine e proporzioni (variante A)

Data: 2026-12-06 · Dimensione: piccola modifica · Base: branch `redesign`

## Perché

La home "piatta" non è un problema di stile ma di pesi. Misurata a 1440×900, il TEDx occupa 1,2 schermate (con un'animazione di apertura che allo scorrimento fa un effetto strano) e la citazione 0,8, quasi tutta margine vuoto. Il libro nuovo arriva al 6° posto ed è più piccolo di entrambi, quindi sembra secondario. Gli spazi non riflettono quello che conta.

## Obiettivi

- Il libro "La solitudine della verità" in evidenza: sale al 3° posto, subito dopo "Molte forme".
- Il TEDx resta un vero video, riconoscibile e visivo, ma più contenuto (circa 0,6 schermate).
- La citazione resta da sola (piace molto), ma con meno vuoto attorno (circa 0,4 schermate).
- APR News e Riconoscimenti restano, perché sono utili e importanti.

## Non obiettivi

- Niente cambi di stile: colori, caratteri, foto e testi restano come ora.
- Nessuna sezione aggiunta o tolta.

## Anti-obiettivi

- Il TEDx non deve diventare una scheda piccola: deve restare il video, ben visibile.
- La citazione non va fusa con altri blocchi.

## Approcci considerati

- **A · Riordina e ridimensiona** (scelto): ordine nuovo, TEDx con il video e il titolo affiancati, citazione compatta. Tiene tutto quello che piace e sistema i tre punti.
- B · TEDx e citazione insieme: risparmia una schermata, ma la citazione perde il suo spazio da sola.
- C · Vetrina subito (libro e TEDx affiancati dopo il ritratto): più immediata, ma il TEDx diventa una scheda.

Mockup: `.superpowers/brainstorm/66254-1796555500/content/home-proporzioni-v3.html`

## Cosa cambia

Ordine nuovo: Ritratto → Molte forme → **Libro** → APR News → **TEDx** → **Citazione** → Riconoscimenti → Contatti.

- **Libro:** stessa composizione (foto promozionale grande e testo accanto), con più respiro: pesa circa quanto "APR News" o un po' di più, non meno.
- **TEDx:** su desktop il video sta a sinistra (circa il 60% della larghezza) e kicker, titolo e frase stanno a destra. Su mobile si impilano: titolo, poi video. Il click per caricare YouTube resta com'è.
- **Citazione:** margini verticali molto ridotti. Le parole continuano ad accendersi una alla volta durante lo scorrimento.

## Scelte mie (correggibili)

- L'animazione "lo schermo si apre" del TEDx viene tolta e sostituita dalla stessa comparsa morbida degli altri blocchi, perché era lei a dare l'effetto strano.
- Se con meno margine l'accensione delle parole della citazione diventa troppo rapida, regolo la velocità invece di ridare spazio vuoto.
- Il lavoro avviene sul branch `home-v2` creato da `redesign`. Per vederlo si apre una pull request verso `redesign`: Netlify crea un'anteprima con il suo indirizzo e andrejarestek.netlify.app resta com'è finché non si unisce.

## Lasciato a chi costruisce

Valori esatti di margini e larghezze, da tarare guardando la pagina a 1440, 1024 e su mobile, mantenendo le proporzioni indicate sopra.
