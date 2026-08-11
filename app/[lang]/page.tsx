import { getDictionary, Locale } from '@/getDictionary';
import Link from 'next/link'; // IMPORTANTE: Usiamo il Link di Next.js per la super velocità
import { Metadata } from 'next';

// =========================================
// SUPER SCUDO SEO DINAMICO
// =========================================
export async function generateMetadata({ params: { lang } }: { params: { lang: Locale } }): Promise<Metadata> {
  const dict = await getDictionary(lang);
  
  // Definiamo l'URL base (l'inglese va sulla root, le altre nelle sottocartelle)
  const baseUrl = "https://www.romeweddingvenue.com";
  const urlPath = lang === 'en' ? '' : `/${lang}`;
  const fullUrl = `${baseUrl}${urlPath}`;

  // Mappatura automatica delle localizzazioni per i social (Facebook, WhatsApp)
  const ogLocales: Record<string, string> = {
    en: 'en_US',
    it: 'it_IT',
    de: 'de_DE',
    fr: 'fr_FR',
    es: 'es_ES',
    ja: 'ja_JP'
  };

  return {
    title: dict.seo.title,
    description: dict.seo.description,
    keywords: dict.seo.keywords,
    openGraph: {
      title: dict.seo.title,
      description: dict.seo.description,
      url: fullUrl,
      siteName: "Rome Wedding Venue",
      locale: ogLocales[lang] || 'en_US',
      type: "website",
    },
    // IL VERO MOTORE GLOBALE: Hreflang automatico per tutte le 6 lingue!
    alternates: {
      canonical: fullUrl,
      languages: {
        'en-US': `${baseUrl}`,
        'it-IT': `${baseUrl}/it`,
        'de-DE': `${baseUrl}/de`,
        'fr-FR': `${baseUrl}/fr`,
        'es-ES': `${baseUrl}/es`,
        'ja-JP': `${baseUrl}/ja`,
      },
    },
  };
}

// =========================================
// LA PAGINA
// =========================================
export default async function Home({ params: { lang } }: { params: { lang: Locale } }) {
  const dict = await getDictionary(lang);

  return (
    <main className="w-full font-sans">
      
      {/* 1. PRIMA HERO */}
      <section 
        className="relative h-screen w-full flex flex-col bg-cover bg-center bg-fixed"
        style={{ backgroundImage: "url('/seconda-hero.jpeg')" }}
      >
        <div className="absolute inset-0 bg-black/50 z-0"></div>

        <header className="relative z-10 w-full flex items-center justify-between px-4 md:px-8 py-4 md:py-6">
          
          {/* SELETTORE MULTILINGUA (Ottimizzato con Link) */}
          <div className="w-auto md:w-1/4 flex justify-start gap-2 md:gap-3 text-white/70 text-xs font-bold tracking-widest">
            <Link href="/it" className={`transition ${lang === 'it' ? 'text-orange-500 scale-110' : 'hover:text-white'}`}>IT</Link>
            <Link href="/en" className={`transition ${lang === 'en' ? 'text-orange-500 scale-110' : 'hover:text-white'}`}>EN</Link>
            <Link href="/de" className={`transition ${lang === 'de' ? 'text-orange-500 scale-110' : 'hover:text-white'}`}>DE</Link>
            <Link href="/fr" className={`transition ${lang === 'fr' ? 'text-orange-500 scale-110' : 'hover:text-white'}`}>FR</Link>
            <Link href="/es" className={`transition ${lang === 'es' ? 'text-orange-500 scale-110' : 'hover:text-white'}`}>ES</Link>
            <Link href="/ja" className={`transition ${lang === 'ja' ? 'text-orange-500 scale-110' : 'hover:text-white'}`}>JA</Link>
          </div>

          {/* LOGO CENTRALE */}
          <div className="flex w-auto md:w-2/4 justify-center">
            <img src="/logo.png" alt={dict.seo.title} className="h-16 md:h-24 mx-4" />
          </div>

          {/* PULSANTE CONTATTI */}
          <div className="w-auto md:w-1/4 flex justify-end">
            <Link href={`/${lang}/contatti`} className="bg-orange-500 text-white text-xs md:text-sm font-bold py-2 md:py-3 px-5 md:px-8 rounded-full hover:bg-orange-600 transition shadow-lg">
              {dict.nav.contatti}
            </Link>
          </div>
        </header>

        {/* CONTENUTO CENTRALE */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 text-center max-w-4xl mx-auto">
          <h1 className="text-white text-5xl md:text-6xl font-bold mb-6 tracking-tight drop-shadow-lg leading-tight">
            {dict.hero1.h1}
          </h1>
          <p className="text-gray-200 text-lg md:text-xl leading-relaxed mb-10 drop-shadow-md">
            {dict.hero1.p}
          </p>
        </div>
      </section>

      {/* 2. SECONDA HERO */}
      <section className="relative h-screen w-full flex items-center justify-center bg-cover bg-center bg-fixed border-t-4 border-orange-500" style={{ backgroundImage: "url('/sfondo-hero.png')" }}>
        <div className="absolute inset-0 bg-black/50 z-0"></div>
        <div className="relative z-10 text-center px-4 max-w-4xl flex flex-col items-center">
          <h2 className="text-white text-4xl md:text-5xl font-bold mb-6 tracking-tight drop-shadow-lg leading-tight">{dict.hero2.h2}</h2>
          <p className="text-gray-200 text-lg md:text-xl leading-relaxed mb-10 drop-shadow-md">{dict.hero2.p}</p>
        </div>
      </section>

      {/* 3. TERZA HERO */}
      <section className="relative h-screen w-full flex items-center justify-center bg-cover bg-center bg-fixed border-t-4 border-orange-500" style={{ backgroundImage: "url('/terza-hero.jpg')" }}>
        <div className="absolute inset-0 bg-black/40 z-0"></div>
        <div className="relative z-10 text-center px-4 max-w-4xl flex flex-col items-center">
          <h2 className="text-white text-4xl md:text-5xl font-bold mb-6 tracking-tight drop-shadow-lg leading-tight">{dict.hero3.h2}</h2>
          <p className="text-gray-200 text-lg md:text-xl leading-relaxed mb-10 drop-shadow-md">{dict.hero3.p}</p>
        </div>
      </section>

      {/* 4. QUARTA HERO */}
      <section className="relative h-screen w-full flex items-center justify-center bg-cover bg-center bg-fixed border-t-4 border-orange-500" style={{ backgroundImage: "url('/quarta-hero.jpg')" }}>
        <div className="absolute inset-0 bg-black/50 z-0"></div>
        <div className="relative z-10 text-center px-4 max-w-4xl flex flex-col items-center">
          <h2 className="text-white text-4xl md:text-5xl font-bold mb-6 tracking-tight drop-shadow-lg leading-tight">{dict.hero4.h2}</h2>
          <p className="text-gray-200 text-lg md:text-xl leading-relaxed mb-10 drop-shadow-md">{dict.hero4.p}</p>
        </div>
      </section>

      {/* 5. QUINTA HERO */}
      <section className="relative h-screen w-full flex items-center justify-center bg-cover bg-center bg-fixed border-t-4 border-orange-500" style={{ backgroundImage: "url('/quinta-hero.jpg')" }}>
        <div className="absolute inset-0 bg-black/60 z-0"></div>
        <div className="relative z-10 text-center px-4 max-w-4xl flex flex-col items-center">
          <h2 className="text-white text-4xl md:text-5xl font-bold mb-6 tracking-tight drop-shadow-lg leading-tight">{dict.hero5.h2}</h2>
          <p className="text-gray-200 text-lg md:text-xl leading-relaxed mb-10 drop-shadow-md">{dict.hero5.p}</p>
        </div>
      </section>

      {/* 6. SESTA HERO CONCLUSIVA (Con il Bottone!) */}
      <section className="relative h-screen w-full flex items-center justify-center bg-cover bg-center bg-fixed border-t-4 border-orange-500" style={{ backgroundImage: "url('/sesta-hero.jpg')" }}>
        <div className="absolute inset-0 bg-black/50 z-0"></div>
        <div className="relative z-10 text-center px-4 max-w-4xl flex flex-col items-center">
          <h2 className="text-white text-4xl md:text-5xl font-bold mb-6 tracking-tight drop-shadow-lg leading-tight">{dict.hero6.h2}</h2>
          <p className="text-gray-200 text-lg md:text-xl leading-relaxed mb-10 drop-shadow-md">{dict.hero6.p}</p>
          <div className="flex gap-4 mt-4">
            <Link href={`/${lang}/contatti`} className="bg-orange-500 text-white font-bold py-4 px-12 rounded-full hover:bg-orange-600 hover:scale-105 transition transform duration-300 shadow-xl">
              {dict.hero6.cta}
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================
          DATI STRUTTURATI JSON-LD (SEO DINAMICA)
          ========================================= */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "EventVenue",
            "name": "Rome Wedding Venue - Boscolo Circo Massimo",
            "description": dict.seo.description,
            "url": `https://www.romeweddingvenue.com${lang === 'en' ? '' : `/${lang}`}`,
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Via dei Cerchi, 87",
              "addressLocality": "Roma",
              "postalCode": "00186",
              "addressCountry": "IT"
            }
          })
        }}
      />
    </main>
  );
}