// Impostazioni e link esterni del sito. Modificare qui, non nei componenti.
export const sito = {
  nome: 'Andreja Restek',
  origin: 'https://andrejarestek.com',
  email: 'andrejarestek@yahoo.it',
  // Da confermare con Andrea: indirizzo non presente nel vecchio sito.
  aprNewsUrl: 'https://www.aprnews.it/',
  adcfUrl: 'http://www.ambulanzadalcuoreforte.com/',
  tedxId: 'j14e2cqF4D0',
  social: {
    facebook: 'https://www.facebook.com/andreja.restek/',
    instagram: 'https://www.instagram.com/andrejarestek/',
    linkedin: 'https://www.linkedin.com/in/andrejarestek/',
  },
} as const;

export const menu = [
  { href: '/galleria/', label: 'Galleria' },
  { href: '/fine-art/', label: 'Fine Art' },
  { href: '/pubblicazioni/', label: 'Pubblicazioni' },
  { href: '/chi-e/', label: 'Chi è' },
  { href: '/contatti/', label: 'Contatti' },
] as const;
