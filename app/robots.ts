import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*', // Consente l'accesso a TUTTI i motori di ricerca (Google, Bing, Yahoo, Yandex, Baidu, ecc.)
      allow: '/',     // Permette di scansionare l'intero sito
      disallow: '/api/', // Evita che Google perda tempo a leggere le chiamate di sistema interne
    },
    // Diciamo a Google esattamente dove trovare la mappa del tesoro!
    sitemap: 'https://www.boscolocircomassimo.com/sitemap.xml', 
  }
}