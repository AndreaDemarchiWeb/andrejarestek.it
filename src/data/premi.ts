// Premi e riconoscimenti, dal vecchio sito e dalla lista di Andreja. `inEvidenza` = mostrati in home.
// `anni`: un premio ricevuto più volte ha più anni; nella pagina Chi è ogni anno diventa una riga.
// Civitas e Medaglia: anno da confermare con Andreja.
export interface Premio { titolo: string; dettaglio?: string; anni?: string[]; inEvidenza: boolean }

export const premi: Premio[] = [
  { titolo: 'Medaglia del Presidente della Repubblica', dettaglio: 'per la mostra “Exodos”', inEvidenza: true },
  { titolo: 'Premio Internazionale di Giornalismo Vitaliano Brancati', anni: ['2006', '2017'], inEvidenza: true },
  { titolo: 'Premio Civitas in Europa', dettaglio: 'Sezione Terrorismo e Rifugiati', inEvidenza: true },
  { titolo: "Donna fotografa dell'anno", dettaglio: 'Torino', anni: ['2014', '2015'], inEvidenza: true },
  { titolo: 'Tessere onorarie di diversi circoli fotografici', inEvidenza: false },
];
