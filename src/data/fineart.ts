import type { ImageMetadata } from 'astro';
import albero from '../assets/fine-art/al1030622a-iraq.webp';
import etiopia from '../assets/fine-art/img-9832-etiopia.webp';
import benzinaio from '../assets/fine-art/l1030142-iraq.webp';
import siria from '../assets/fine-art/syria-rovine.webp';
import libano from '../assets/fine-art/campi-rifugiati-libano.webp';

export interface Opera {
  titolo: string;
  luogo: string;
  testo: string;
  tecnica?: { modello: string; focale: string; esposizione: string };
  img: ImageMetadata;
}

const leica = { modello: 'Leica Camera AG', focale: '28 mm', esposizione: '1/500' };

// Testi e dati tecnici dalla vecchia pagina Fine Art. I titoli numerati sono neutri finché Andreja non ne sceglie altri.
export const fineart: Opera[] = [
  {
    titolo: 'N. 1 – Iraq', luogo: 'Iraq', img: albero, tecnica: leica,
    testo: "Un albero rimasto solitario accanto a un garage è un simbolo della resilienza della natura: anche quando tutto sembra perduto, c'è sempre la possibilità di un nuovo inizio. Il netto contrasto tra il bianco e il nero crea un senso di drammaticità, e il campo vuoto sottolinea l'isolamento dell'albero.",
  },
  {
    titolo: 'N. 2 – Etiopia', luogo: 'Etiopia', img: etiopia, tecnica: leica,
    testo: "Un uomo cavalca un asino lungo una strada sterrata, il volto riparato da un cappello: un lungo viaggio di ritorno dal mercato di Addis Abeba, nell'Etiopia rurale. La linea dell'orizzonte divide l'immagine in due metà uguali, che si fondono grazie al bianco e nero.",
  },
  {
    titolo: 'N. 3 – Iraq', luogo: 'Iraq', img: benzinaio, tecnica: leica,
    testo: "Un benzinaio dissestato nel mezzo del deserto iracheno, un edificio di mattoni circondato da sabbia e terra. Le nuvole sottili rendono l'atmosfera ancora più aspra e desolata: la cruda bellezza del deserto, e le dure condizioni di chi lo abita.",
  },
  {
    titolo: 'N. 4 – Siria', luogo: 'Siria', img: siria,
    testo: "Un edificio in rovina, con pochi muri ancora in piedi: un promemoria della devastazione della guerra civile siriana. La donna che passa davanti alle macerie ricorda che, anche in mezzo alla distruzione, la vita continua.",
  },
  {
    titolo: 'N. 5 – Libano', luogo: 'Campo rifugiati, Libano', img: libano,
    testo: "Una donna e un bambino sull'uscio di una baracca di legno con il tetto coperto di plastica. Lo sguardo della madre è rassegnato, quello del bambino incuriosito, rivolto all'obiettivo: il costo umano della guerra e dello sfollamento.",
  },
];
