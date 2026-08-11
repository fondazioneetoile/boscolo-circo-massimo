import { getDictionary, Locale } from '@/getDictionary';

// METADATI SEO DINAMICI (Pescano le Keyword dal JSON della lingua scelta!)
export async function generateMetadata({ params: { lang } }: { params: { lang: Locale } }) {
  const dict = await getDictionary(lang);
  return {
    title: dict.seo.title,
    description: dict.seo.description,
    keywords: dict.seo.keywords,
  };
}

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

        <header className="relative z-10 w-full flex items-center justify-between px-8 py-6">
          
          {/* SELETTORE MULTILINGUA (Elegante e minimale) */}
          <div className="w-1/4 flex justify-start gap-3 text-white/70 text-xs font-bold tracking-widest">
            <a href="/it" className={lang === 'it' ? 'text-orange-500' : 'hover:text-white'}>IT</a>
            <a href="/en" className={lang === 'en' ? 'text-orange-500' : 'hover:text-white'}>EN</a>
            <a href="/de" className={lang === 'de' ? 'text-orange-500' : 'hover:text-white'}>DE</a>
            <a href="/fr" className={lang === 'fr' ? 'text-orange-500' : 'hover:text-white'}>FR</a>
            <a href="/es" className={lang === 'es' ? 'text-orange-500' : 'hover:text-white'}>ES</a>
            <a href="/ja" className={lang === 'ja' ? 'text-orange-500' : 'hover:text-white'}>JA</a>
          </div>

          {/* MENU TRADOTTO DINAMICAMENTE */}
          <nav className="w-2/4 flex items-center justify-center gap-10 text-white font-bold text-base tracking-widest">
            <a href={`/${lang}/`} className="text-orange-500 hover:text-white transition">{dict.nav.home}</a>
            <a href={`/${lang}/eventi`} className="hover:text-orange-500 transition">{dict.nav.eventi}</a>
            <img src="/logo.png" alt={dict.seo.title} className="h-24 mx-4" />
            <a href={`/${lang}/museo`} className="hover:text-orange-500 transition">{dict.nav.museo}</a>
            <a href={`/${lang}/showcooking`} className="hover:text-orange-500 transition">{dict.nav.showcooking}</a>
          </nav>

          <div className="w-1/4 flex justify-end">
            <a href={`/${lang}/contatti`} className="bg-orange-500 text-white text-sm font-bold py-3 px-8 rounded-full hover:bg-orange-600 transition">
              {dict.nav.contatti}
            </a>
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
          <div className="flex gap-4">
            <a href={`/${lang}/contatti`} className="bg-orange-500 text-white font-bold py-4 px-12 rounded-full hover:bg-orange-600 hover:scale-105 transition transform duration-300 shadow-xl">
              {dict.hero6.cta}
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}