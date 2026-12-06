// Premi e riconoscimenti, dal vecchio sito e dalla lista di Andreja. `inEvidenza` = mostrati in home.
// `anni`: un premio ricevuto più volte ha più anni; nella pagina Chi è ogni anno diventa una riga.
// Civitas e Medaglia: anno da confermare con Andreja.
// `titoloBreve` e `breve`: versioni corte per la home su telefono, una riga per premio.
export interface Premio { titolo: string; titoloBreve?: string; dettaglio?: string; breve?: string; anni?: string[]; inEvidenza: boolean }

export const premi: Premio[] = [
  { titolo: 'Medaglia del Presidente della Repubblica', dettaglio: 'per la mostra “Exodos”', breve: 'Exodos', inEvidenza: true },
  { titolo: 'Premio Internazionale di Giornalismo Vitaliano Brancati', titoloBreve: 'Premio Vitaliano Brancati', anni: ['2006', '2017'], inEvidenza: true },
  { titolo: 'Premio Civitas in Europa', dettaglio: 'Sezione Terrorismo e Rifugiati', breve: 'Rifugiati', inEvidenza: true },
  { titolo: "Donna fotografa dell'anno", dettaglio: 'Torino', anni: ['2014', '2015'], inEvidenza: true },
  { titolo: 'Tessere onorarie di diversi circoli fotografici', inEvidenza: false },
];
