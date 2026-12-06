import type { ImageMetadata } from 'astro';
import solitudine from '../assets/libri/la-solitudine-della-verita-promo.webp';
import shamal from '../assets/libri/shamal.jpg';
import viteSospese from '../assets/libri/vite-sospese.jpg';
import siria from '../assets/libri/siria.jpg';
import inPrimaLinea from '../assets/libri/in-prima-linea.jpg';
import fotoFilm from '../assets/libri/film-in-prima-linea.jpg';

export interface Pubblicazione {
  titolo: string;
  sottotitolo?: string;
  tipo: 'libro' | 'libro fotografico' | 'catalogo' | 'volume collettivo' | 'film';
  editore?: string;
  anno?: string;
  copertina?: ImageMetadata;
  sinossi?: string;
  acquistaUrl?: string;
  isbn?: string;
  inCatalogo: boolean;
  nota?: string;
}

export interface Film {
  titolo: string;
  anno: string;
  regia: string;
  descrizione: string;
  premio?: { nome: string; dove: string };
  trailerUrl?: string;
  immagine: ImageMetadata;
  didascalia: string;
}

// Il primo elemento è il libro in evidenza; le altre sono le pubblicazioni precedenti, tutte fuori catalogo.
export const pubblicazioni: Pubblicazione[] = [
  {
    titolo: 'La solitudine della verità',
    sottotitolo: 'In viaggio tra le ombre delle guerre',
    tipo: 'libro',
    copertina: solitudine,
    editore: 'Youcanprint',
    anno: '2024',
    isbn: '9791222712352',
    // Bozza scritta dalla descrizione dell'editore: da far confermare ad Andreja.
    sinossi:
      'Dall’infanzia in un piccolo paese al lavoro di fotoreporter di guerra: Andreja racconta in prima persona il suo percorso, l’onestà e il senso critico che il mestiere chiede, e ciò che la guerra lascia nelle persone.',
    // Il prezzo non si mostra: quello aggiornato è sulla pagina Amazon.
    acquistaUrl: 'https://www.amazon.it/dp/B0CV71Z2TT',
    inCatalogo: true,
  },
  // Copertine dal sito dell'editore (edizionieffedi.it), ritagliate. ISBN 9788898913602.
  { titolo: 'Siria, dove Dio ha finito le lacrime', tipo: 'libro fotografico', copertina: siria, editore: 'Edizioni Effedì', anno: '2016', inCatalogo: false },
  // Catalogo della mostra a Palazzo Madama (ottobre 2016 – gennaio 2017). ISBN 9788898913824, 96 pagine.
  { titolo: 'In Prima Linea – Donne fotoreporter in luoghi di guerra', tipo: 'catalogo', copertina: inPrimaLinea, nota: 'Mostra a Palazzo Madama', editore: 'Edizioni Effedì', anno: '2016', inCatalogo: false },
  // Dal catalogo PDF: Polo del ’900, Torino, 3–18 ottobre 2018.
  { titolo: 'Shamal – soffia su Torino', tipo: 'catalogo', copertina: shamal, nota: 'Mostra al Polo del ’900, Torino', anno: '2018', inCatalogo: false },
  { titolo: 'Costruiamo la speranza', tipo: 'volume collettivo', nota: 'Associazione Piccolo Fiore', inCatalogo: false },
  // A cura di Enrico Miletto e Stefano Tallia. Anno da confermare.
  { titolo: 'Vite sospese', tipo: 'volume collettivo', copertina: viteSospese, nota: 'Il capitolo “Scatti”, con Aurora Iannello', editore: 'FrancoAngeli', inCatalogo: false },
  { titolo: 'In prima linea', tipo: 'film', anno: '2021', nota: 'Regia di Matteo Balsamo e Francesco Del Grosso', inCatalogo: false },
];

export const libroInEvidenza = pubblicazioni[0];
export const altrePubblicazioni = pubblicazioni.slice(1).filter((p) => p.tipo !== 'film');

// Uscito al cinema in Italia il 10 giugno 2021 (Trent Film). Fonti: Sky TG24, La Voce di New York, Cineuropa.
export const film: Film = {
  titolo: 'In prima linea',
  anno: '2021',
  regia: 'Matteo Balsamo e Francesco Del Grosso',
  descrizione: 'Il documentario di Matteo Balsamo e Francesco Del Grosso racconta la guerra attraverso tredici fotoreporter italiani. Andreja è una di loro.',
  premio: { nome: 'Miglior documentario', dove: 'International Filmmaker Festival of New York, 2021' },
  trailerUrl: 'https://cineuropa.org/en/video/rdid/405278',
  immagine: fotoFilm,
  didascalia: 'Siria. Foto di Andreja Restek',
};
