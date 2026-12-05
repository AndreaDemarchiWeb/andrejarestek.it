// Mostre fotografiche, dal vecchio sito (pagina "Su di me"). `inEvidenza` = mostrate in home.
export interface Mostra { titolo: string; luogo: string; anno?: string; nota?: string; inEvidenza: boolean }

export const mostre: Mostra[] = [
  { titolo: 'In Prima Linea – Donne fotoreporter in guerra', luogo: 'Palazzo Madama, Torino', nota: 'Oltre 31.000 visitatori', inEvidenza: true },
  { titolo: 'Exodos', luogo: 'Parlamento Europeo, Bruxelles', nota: 'Mostra collettiva premiata dal Presidente della Repubblica con la medaglia d’oro', inEvidenza: true },
  { titolo: 'Aleppo Photo Festival', luogo: 'Siria', anno: '2015', inEvidenza: true },
  { titolo: 'Zooming in on Covid-19 – Unforgettable moments in the global fight against the pandemic', luogo: 'Pechino, Cina', inEvidenza: true },
  { titolo: 'Shamal soffia su Torino', luogo: 'Polo del ’900, Torino', inEvidenza: false },
  { titolo: 'Infanzia rubata – Andreja Restek con Lewis W. Hine', luogo: 'Polo del ’900, Torino', inEvidenza: false },
  { titolo: 'Diario dal mondo', luogo: 'Pino Torinese', inEvidenza: false },
  { titolo: 'Il coraggio delle donne', luogo: 'San Salvario, Torino', inEvidenza: false },
  { titolo: 'Giornata Mondiale del Rifugiato', luogo: 'Centro Interculturale, Museo della Resistenza, Torino', inEvidenza: false },
  { titolo: 'Il corpo-lavoro', luogo: 'Campus Luigi Einaudi, Torino', inEvidenza: false },
  { titolo: 'Dallo Shaleku allo Zwai (Etiopia)', luogo: 'Mausoleo della Bella Rosin, Torino', inEvidenza: false },
  { titolo: 'Siria', luogo: 'Urban Center Metropolitano, Torino', inEvidenza: false },
  { titolo: 'Mostra all’Università di Pavia', luogo: 'Pavia', inEvidenza: false },
];
