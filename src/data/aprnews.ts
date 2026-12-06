// Ultimi articoli di APR News, letti durante la build dall'API pubblica di WordPress.com.
// Nessuna richiesta parte dal browser dei visitatori: i titoli finiscono nell'HTML statico,
// quindi si aggiornano a ogni nuova pubblicazione del sito.
// Se l'API non risponde, la build non si ferma: la sezione mostra solo il link al giornale.

export type Articolo = { titolo: string; url: string; data: string };

const API = 'https://public-api.wordpress.com/rest/v1.1/sites/aprnews.net/posts';

const nominate: Record<string, string> = {
  amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', nbsp: ' ',
  hellip: '…', laquo: '«', raquo: '»', ndash: '–', mdash: '—', rsquo: '’', lsquo: '‘',
};

function decodifica(testo: string): string {
  return testo
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => nominate[n.toLowerCase()] ?? m);
}

/** Dalla risposta dell'API ai primi `n` articoli, puliti. */
export function pulisci(json: unknown, n: number): Articolo[] {
  const posts = (json as { posts?: unknown })?.posts;
  if (!Array.isArray(posts)) return [];
  return posts
    .filter((p) => p && typeof p.title === 'string' && typeof p.URL === 'string' && typeof p.date === 'string')
    .slice(0, n)
    .map((p) => ({
      titolo: decodifica(p.title).replace(/\s+/g, ' ').trim(),
      url: p.URL.replace(/^http:\/\//, 'https://'),
      data: p.date.slice(0, 10),
    }));
}

/** Gli ultimi `n` articoli; lista vuota se APR News non risponde. */
export async function ultimiArticoli(n = 3, carica: typeof fetch = fetch): Promise<Articolo[]> {
  try {
    const res = await carica(`${API}?number=${n}&fields=title,URL,date&order_by=date&order=DESC`, {
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return pulisci(await res.json(), n);
  } catch (err) {
    console.warn(`[aprnews] articoli non disponibili, mostro solo il link: ${(err as Error).message}`);
    return [];
  }
}
