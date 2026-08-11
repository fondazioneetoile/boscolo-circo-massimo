import { MetadataRoute } from 'next'
import { Locale } from '@/getDictionary' // Assicurati che il percorso sia corretto in base a dove hai messo getDictionary.ts

// Il tuo dominio ufficiale
const baseUrl = 'https://www.boscolocircomassimo.com'

// Le lingue che stiamo supportando
const locales: Locale[] = ['it', 'en', 'de', 'fr', 'es', 'ja']

// Le rotte del tuo sito (le pagine che hai creato)
const routes = ['', '/eventi', '/museo', '/showcooking', '/contatti']

export default function sitemap(): MetadataRoute.Sitemap {
  const sitemapEntries: MetadataRoute.Sitemap = []

  // Per ogni rotta...
  routes.forEach((route) => {
    // ... e per ogni lingua...
    locales.forEach((locale) => {
      
      // Creiamo i link alternativi (Hreflang) per dire a Google:
      // "Questa pagina in italiano corrisponde a questa in giapponese, ecc."
      const alternates = locales.reduce((acc, currLocale) => {
        acc[currLocale] = `${baseUrl}/${currLocale}${route}`
        return acc
      }, {} as Record<string, string>)

      // Assegniamo la priorità SEO (La Home ha 1.0, le altre pagine 0.8)
      const priority = route === '' ? 1 : 0.8

      sitemapEntries.push({
        url: `${baseUrl}/${locale}${route}`,
        lastModified: new Date(),
        changeFrequency: 'monthly', // Diciamo a Google che aggiorniamo il sito circa una volta al mese
        priority: priority,
        alternates: {
          languages: alternates, // <--- QUESTO È IL SEGRETO DELLA SEO INTERNAZIONALE
        },
      })
    })
  })

  return sitemapEntries
}