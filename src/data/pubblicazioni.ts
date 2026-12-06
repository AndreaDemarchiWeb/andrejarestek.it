import type { ImageMetadata } from 'astro';
import solitudine from '../assets/libri/la-solitudine-della-verita-promo.webp';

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

// Il primo elemento è il libro in evidenza. Dati dal vecchio sito; da completare (vedi spec §9).
export const pubblicazioni: Pubblicazione[] = [
  {
    titolo: 'La solitudine della verità',
    sottotitolo: 'In viaggio tra le ombre delle guerre',
    tipo: 'libro',
    copertina: solitudine,
    editore: 'Youcanprint',
    anno: '2024',
    isbn: '9791222712352',
    // Il prezzo non si mostra: quello aggiornato è sulla pagina Amazon.
    acquistaUrl: 'https://www.amazon.it/dp/B0CV71Z2TT',
    inCatalogo: true,
  },
  { titolo: 'Siria dove dio ha finito le lacrime', tipo: 'libro fotografico', nota: 'Libro fotografico sulla guerra in Siria', inCatalogo: false },
  { titolo: 'In Prima Linea – Donne fotoreporter di guerra', tipo: 'catalogo', nota: 'Catalogo della mostra a Palazzo Madama', inCatalogo: false },
  { titolo: 'Shamal', tipo: 'catalogo', nota: 'Catalogo della mostra', inCatalogo: false },
  { titolo: 'Costruiamo la speranza', tipo: 'volume collettivo', nota: 'Redatto dall’associazione Piccolo Fiore', inCatalogo: false },
  { titolo: 'Vite sospese', tipo: 'volume collettivo', editore: 'FrancoAngeli', inCatalogo: false },
  { titolo: 'In Prima Linea', tipo: 'film', nota: 'Regia di Del Grosso & Balsamo. Selezionato in festival nazionali e internazionali', inCatalogo: false },
];

export const libroInEvidenza = pubblicazioni[0];
