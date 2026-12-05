# Redesign di andrejarestek.com — documento di progetto

Data: 5 dicembre 2026 · Stato: rivisto con gli appunti di Andrea

## 1. Perché lo rifacciamo

Il sito di Andreja Restek (giornalista, fotoreporter, autrice) ha contenuti molto forti: circa 250 fotografie scattate in 17 luoghi, una biografia ricca, premi e mostre importanti, un libro nuovo, un talk TEDx. Però:

- **sembra lento**: c'è una schermata di caricamento, ci sono librerie esterne pesanti (Bootstrap, Font Awesome, AOS, Lottie) e il codice, scritto a mano e copiato da una pagina all'altra, non è ottimizzato;
- **ha un design datato**, basato su un template, e non trasmette il livello del lavoro di Andreja;
- **è difficile da mantenere**: menu e footer sono copiati in circa 20 pagine, i nomi delle pagine non corrispondono al loro contenuto (`/pages/articles/` è la biografia, `/pages/contacts/` è la pagina del libro) e si accumulano link rotti.

Andrea, che cura il sito, vuole un redesign completo e moderno, "da web designer esperto". Il lavoro si farà d'ora in poi solo con Claude Code. Niente verrà unito a `main` finché il risultato non sarà considerato perfetto.

## 2. Per chi è il sito e cosa deve fare

**Pubblico principale:** organizzatori di eventi, conferenze, festival, scuole e istituzioni; persone che hanno sentito Andreja parlare e vogliono saperne di più; chi la vuole promuovere (stampa, partner).

**Obiettivo:** il sito è una vetrina che deve far capire in pochi secondi chi è Andreja e renderla la persona da contattare, senza dirlo in modo sfacciato. Andreja è timida: **niente call-to-action aggressive** come "Invitala a parlare" o "Prenota ora". Deve parlare il lavoro: foto, premi, mostre, libri, il talk.

**Il nodo da sciogliere:** Andreja fa molte cose (giornalismo e geopolitica, fotografia, libri, mostre, conferenze, impegno umanitario). Il sito non sceglie una sola etichetta. Le presenta come **"Un solo sguardo, molte forme"**.

### Obiettivi
- Prima impressione forte e professionale, con Andreja subito riconoscibile (il suo ritratto in apertura).
- Il profilo poliedrico è chiaro a colpo d'occhio.
- Credibilità costruita con i fatti: premi, mostre, testate, TEDx.
- Il libro nuovo ha una presenza evidente, accanto alle pubblicazioni precedenti.
- Contatto facile ma discreto, aperto a qualsiasi collaborazione.
- Sito percepito come istantaneo, su telefono e computer.
- Un sito che sia bello da usare: animazioni moderne ed eleganti sono benvenute.
- Facile da aggiornare tramite Claude Code: una nuova galleria o una correzione di testo deve toccare un solo file.

### Non-obiettivi
- **Niente articoli sul sito.** Il giornalismo di Andreja vive su APR News: il sito ci rimanda con un link.
- Niente CMS né area di amministrazione: il sito si modifica tramite Claude Code.
- Niente e-commerce interno: l'acquisto del libro passa da un link esterno.
- Niente versione inglese in questa fase (il sito resta in italiano).
- Niente testi di accompagnamento per le gallerie: oggi non esistono, quindi ogni galleria mostra solo le foto di un luogo.

### Anti-obiettivi (cose che lo renderebbero un fallimento anche se "funziona")
- Toni da venditore o da "personal brand" urlato.
- Animazioni che **tengono in ostaggio** il contenuto: una schermata di caricamento davanti a tutto, o testi illeggibili finché un'animazione non è finita.
- Foto di guerra usate come decorazione, senza rispetto per i soggetti. Ogni foto ha un contesto (luogo) e le gallerie non vengono tagliate in modo sensazionalistico.
- Contenuti inventati: premi, date e numeri vengono solo dai testi esistenti o da Andrea/Andreja.

## 3. Direzione visiva (approvata nelle bozze)

Direzione **"Reportage"**, bozza v3 in `.superpowers/brainstorm/35107-1796490540/content/reportage-v3.html`.

- **Fondo scuro** (quasi nero `#0e0e0e`), testo color carta (`#ece9e2`). Alcune sezioni, come premi e mostre, vanno "in negativo" su fondo carta per dare ritmo.
- **Tipografia:** un serif editoriale per titoli e citazioni (Fraunces, light, anche corsivo) e un sans-serif pulito per il testo (Inter Tight). Etichette piccole in maiuscolo spaziato.
- **La fotografia comanda:** immagini grandi, a tutta larghezza, con didascalie sobrie (luogo).
- **Pochi elementi grafici:** linee sottili, nessuna icona decorativa, nessuna ombra.
- **Movimento moderno ma elegante (richiesto da Andrea):** ad esempio comparsa morbida delle sezioni e delle foto mentre si scorre, transizioni fluide tra le pagine (View Transitions), leggero effetto di profondità sulle foto grandi, passaggi curati nel visualizzatore delle foto. Regole: il movimento accompagna e non fa aspettare (testo d'apertura e ritratto visibili subito); animazioni fluide anche su telefono; con l'impostazione "riduci movimento" del sistema si spengono.

## 4. Struttura del sito

| Pagina | URL proposto | Contenuto |
|---|---|---|
| Home | `/` | Vedi §5 |
| Galleria (indice) | `/galleria/` | Tutti i luoghi, ognuno con foto di copertina, nome e numero di foto |
| Galleria di un luogo | `/galleria/<luogo>/` | Solo foto, senza testo: nome del luogo, griglia di foto, visualizzazione a schermo intero con frecce, tastiera e swipe |
| Fine Art | `/fine-art/` | Le foto che Andreja ha selezionato come più adatte alla stampa d'autore, con il testo e i dati tecnici esistenti e i materiali scelti da lei (carta Hahnemühle, pigmenti di carbone). Niente prezzi: per ogni foto c'è un "Richiedi una stampa" che porta ai contatti con l'oggetto già compilato |
| Pubblicazioni | `/pubblicazioni/` | In evidenza il nuovo libro "La solitudine della verità" (copertina, sinossi, link d'acquisto). Sotto, i libri fotografici e i cataloghi precedenti (es. "Siria dove dio ha finito le lacrime", i cataloghi di "In Prima Linea" e "Shamal", "Vite sospese"), segnati "fuori catalogo" se non più in vendita. Nome della sezione proposto: "Pubblicazioni" (alternativa: "Libri") |
| Chi è | `/chi-e/` | Biografia completa, APR News, ADCF, premi, mostre, libri e film, testate |
| Contatti | `/contatti/` | Form di contatto e canali social |

**Menu:** Galleria · Fine Art · Pubblicazioni · Chi è · Contatti, più un link esterno ad APR News, segnalato come tale.

**Gallerie da includere:** Cina, Covid-19, Crimea, Donne, Etiopia, Iraq, Libano, Mongolia, Rifugiati, Russia, Sierra Leone, Siria, Turchia, Ucraina, più quelli che oggi hanno una card ma nessuna pagina (Croazia, Iran, Kurdistan, con 3 foto ciascuno nell'archivio). Si pubblicano solo se Andrea conferma (vedi §9).

**Vecchi indirizzi:** tutti gli URL attuali (`/pages/gallery/...`, `/pages/articles/`, `/pages/contacts/`, `/pages/fine-art/`, `/index.html`) devono reindirizzare in modo permanente (301) ai nuovi, per non perdere link esterni e posizionamento su Google.

## 5. La home, sezione per sezione

1. **Apertura:** ritratto in bianco e nero di Andreja a tutto schermo (`sfondo-big-2`; su telefono la versione verticale `mobile-bg-prova`). Accanto, il nome grande, "Giornalista, fotoreporter, autrice." e una riga su cosa racconta. Un invito discreto a scorrere.
2. **Un solo sguardo, molte forme:** breve introduzione e cinque riquadri con foto. Giornalismo (APR News, link esterno), Fotografia (17 luoghi → `/galleria/`, e la selezione Fine Art), Pubblicazioni (→ `/pubblicazioni/`), Mostre (→ `/chi-e/#mostre`), Impegno (ADCF, link esterno a adcf).
3. **Sul palco, il talk TEDx:** "Raccontare la guerra e proteggere la verità", TEDxTorinoStudio (YouTube `j14e2cqF4D0`). Al posto del video c'è un'anteprima statica: il video si carica solo quando si preme play, da `youtube-nocookie.com`.
4. **Citazione** di Andreja: "Non ci è dovuto niente, né storia, né foto…".
5. **Il nuovo libro:** copertina, titolo, sottotitolo, sinossi breve, link d'acquisto e link a `/pubblicazioni/`.
6. **Riconoscimenti e mostre:** i più importanti, con un link a "Chi è" per l'elenco completo. Sotto, i loghi delle testate con cui ha collaborato.
7. **Contatti, in modo discreto:** "Collaborazioni, incontri, mostre, interviste. Per qualsiasi proposta, scrivi ad Andreja." → `/contatti/`.
8. **Footer:** social, APR News, ADCF, note legali e privacy.

## 6. Approccio tecnico

### Strade considerate
1. **Astro, generatore di siti statici (scelta).** Le parti comuni si scrivono una volta. Ogni galleria è una cartella di foto con un piccolo file di dati. L'uscita è HTML statico velocissimo, con le immagini ottimizzate in automatico.
2. **HTML e CSS a mano, rifatti da zero.** Zero strumenti, ma menu e footer vanno duplicati in circa 20 pagine e ogni modifica va ripetuta ovunque. È la causa dei problemi attuali.
3. **CMS (WordPress o simili).** Andreja potrebbe modificarlo da sola, ma è più lento, costa di più da mantenere ed è inutile: lei pubblica su APR News e questo sito cambia raramente.

Andrea ha scelto **Astro**, anche perché lavorerà solo con Claude Code: le modifiche toccano un file solo e il comando di build segnala gli errori (immagini mancanti, link rotti) prima della pubblicazione.

### Decisioni
- **Astro**, ultima versione stabile, con **Node.js aggiornato** sul Mac (oggi c'è la 18.14, troppo vecchia).
- **Pubblicazione su Netlify**, dove il sito è già ospitato. Netlify compila il sito a ogni aggiornamento del branch di produzione. Prima di pubblicare, Andrea deve controllare che il sito Netlify sia collegato a questo repository GitHub.
- **Niente librerie pesanti lato visitatore**: niente Bootstrap, Font Awesome, AOS, Lottie, jQuery. Le animazioni si fanno con CSS moderno (animazioni legate allo scorrimento, View Transitions) e poco JavaScript; una piccola libreria di animazione è ammessa solo se un effetto non si può ottenere altrimenti.
- **Font serviti dal sito stesso**, senza Google Fonts, e solo i pesi necessari.
- **Immagini:** gli originali restano nel repository e Astro genera le versioni WebP/AVIF ridimensionate. Le foto si caricano solo quando servono, tranne quella d'apertura.
- **Contenuti in file separati dal codice**: un file per galleria (nome del luogo, ordine e didascalie facoltative delle foto), uno per i premi, uno per le mostre e così via, così le modifiche ai testi non toccano il design.
- **Form di contatto:** si mantiene il servizio attuale (formsubmit.co, che inoltra alla casella di Andreja), con un campo anti-spam nascosto. In alternativa si può passare a Netlify Forms (vedi §9).
- **SEO:** titolo, descrizione, canonical e Open Graph per ogni pagina; sitemap generata in automatico; `lang="it"`; dati strutturati `Person` per Andreja e `Book` per i libri.
- **Accessibilità:** contrasto AA, testo alternativo per tutte le foto (almeno il luogo), visualizzatore di foto usabile da tastiera, rispetto di "riduci movimento".

### Obiettivi misurabili
- Lighthouse ≥ 95 su Performance, Accessibilità, Best Practices e SEO, su home, una galleria e la pagina pubblicazioni, in modalità mobile.
- Home sotto 1 MB al primo caricamento, escluse le foto che non sono ancora visibili.
- Nessun link interno rotto (verifica automatica in fase di build).

## 7. Come si lavora

- Nuovo branch `redesign`, creato da `fase-1-quick-wins`, che contiene già le correzioni e le immagini WebP. Il branch `fase-1-quick-wins` non viene unito separatamente: il suo lavoro confluisce nel redesign.
- Il nuovo sito sostituisce quello vecchio nello stesso repository. I file vecchi si eliminano solo quando il nuovo sito li copre tutti.
- Ogni pagina si mostra ad Andrea nel pannello Browser prima di passare alla successiva.
- Nulla va su `main` finché Andrea non approva il sito completo. Prima del merge si può usare un'anteprima Netlify della PR per vederlo online.
- Figma (piano Starter, chiamate limitate): solo eventualmente, alla fine, per archiviare le pagine definitive.

### Decisioni prese da Claude dopo la revisione (da confermare leggendo)
- **Hosting:** il 5/12/2026 `andrejarestek.com` risponde da Netlify, mentre `andrejarestek.it` non risponde. Si aggiunge un `netlify.toml` nel repository (comando di build, versione di Node, redirect 301), così la configurazione non dipende solo dal pannello Netlify. Il file `CNAME` è un residuo di GitHub Pages e si elimina.
- **Didascalie:** ogni foto ha nel file di contenuto un campo didascalia facoltativo. Se è vuoto, si mostra il nome del luogo (es. "Siria") e il testo alternativo diventa "Fotografia di Andreja Restek, Siria". Le didascalie vere si aggiungono quando arrivano, senza bloccare il lavoro.
- **Selezione e ordine delle foto:** di partenza si pubblicano tutte le foto esistenti, nell'ordine delle pagine attuali. Andreja può poi riordinarle o toglierne modificando solo il file della galleria.
- **Privacy:** si aggiunge una pagina `/privacy/` con un'informativa standard (form di contatto tramite formsubmit.co, video YouTube in modalità no-cookie, nessun cookie di profilazione), scritta come bozza da far approvare. Sotto il form c'è una riga con il link all'informativa, senza casella da spuntare.
- **Testi della bozza v3:** titoli e testi della bozza sono **proposte**. Prima di andare online, ogni fatto (anni, luoghi, numeri) va verificato contro la biografia attuale, e la selezione dei premi e delle mostre "in evidenza" in home va confermata da Andrea.

## 8. Lasciato a chi costruisce

- Spaziature, griglie, dimensioni esatte e comportamento responsive, nel rispetto della bozza v3.
- La scelta della libreria per il visualizzatore delle foto, o una soluzione scritta su misura, purché leggera e accessibile.
- La struttura delle cartelle e dei file di contenuto di Astro.
- I microtesti dell'interfaccia (etichette, pulsanti), in tono sobrio.
- Quali foto usare come copertina delle gallerie, se non indicate, da far confermare ad Andrea.

## 9. Domande aperte (servono risposte da Andrea o Andreja)

1. **Netlify:** Andrea ha accesso al pannello Netlify del sito? Quale repository e quale branch pubblica oggi? Serve per impostare le anteprime delle PR e il passaggio al nuovo sito.
2. **Privacy:** chi è il titolare del trattamento da indicare nell'informativa (Andreja come persona fisica? con quale indirizzo o email)?
3. **Pubblicazioni:** per il nuovo libro, il link d'acquisto (editore, Amazon, libreria?), la sinossi ufficiale, l'editore, l'anno, il prezzo (oggi 22 €) e una foto della copertina vera oltre al mockup. Per i libri precedenti: quali sono ancora in vendita, e ci sono le copertine?
4. **Croazia, Iran, Kurdistan:** pubblicarli come gallerie con le 3 foto disponibili, oppure lasciarli fuori?
5. **Contatti:** l'indirizzo che riceve i messaggi resta `andrejarestek@yahoo.it`? Va bene continuare con formsubmit.co?
6. **Social:** quali canali mostrare (Facebook, Instagram, LinkedIn, X/Twitter)?
7. **Dominio:** il file `CNAME` indica `andrejarestek.it`, ma il sito vive su `andrejarestek.com`. Il `.it` va reindirizzato al `.com`, o è abbandonato?
