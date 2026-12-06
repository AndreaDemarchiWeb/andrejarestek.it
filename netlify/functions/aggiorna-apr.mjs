// Funzione programmata di Netlify: una volta al giorno controlla se su APR News
// c'è un articolo che il sito non mostra ancora. Solo in quel caso chiede a Netlify
// di ripubblicare il sito, così la home riporta sempre gli ultimi titoli
// senza consumare minuti di build quando non serve.
//
// L'indirizzo del build hook è una variabile d'ambiente impostata su Netlify
// (APR_BUILD_HOOK): non sta nel codice perché chi lo conosce può avviare build.

const API = 'https://public-api.wordpress.com/rest/v1.1/sites/aprnews.net/posts?number=1&fields=URL';

/** true se l'articolo più recente di APR News non compare ancora nella home. */
export function serveAggiornare(json, html) {
  const url = json?.posts?.[0]?.URL;
  if (typeof url !== 'string') return false;
  return !String(html).includes(url.replace(/^http:\/\//, 'https://'));
}

export default async () => {
  const hook = process.env.APR_BUILD_HOOK;
  const sito = process.env.URL;
  if (!hook || !sito) {
    console.warn('[aggiorna-apr] manca APR_BUILD_HOOK o URL: nessun controllo');
    return;
  }
  try {
    const [api, home] = await Promise.all([
      fetch(API, { signal: AbortSignal.timeout(10000) }).then((r) => r.json()),
      fetch(sito, { signal: AbortSignal.timeout(10000) }).then((r) => r.text()),
    ]);
    if (!serveAggiornare(api, home)) {
      console.log('[aggiorna-apr] nessun articolo nuovo');
      return;
    }
    const res = await fetch(hook, { method: 'POST', body: '{}' });
    console.log(`[aggiorna-apr] articolo nuovo: build richiesta (HTTP ${res.status})`);
  } catch (err) {
    console.warn(`[aggiorna-apr] controllo non riuscito: ${err.message}`);
  }
};

// Ogni giorno alle 6:00 UTC (7:00 in inverno, 8:00 in estate in Italia).
export const config = { schedule: '0 6 * * *' };
