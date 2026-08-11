import { Metadata } from 'next';

// =========================================
// LO SCUDO SEO: Metadati ottimizzati per Google Italia + Hreflang
// =========================================
export const metadata: Metadata = {
  title: "Location per Matrimoni a Roma Centro | Un Borgo nel Palatino",
  description: "Sogni di sposarti nel cuore della Capitale? Scopri un'esclusiva dimora storica con vista mozzafiato sul Circo Massimo e Palatino. Richiedi un preventivo.",
  keywords: "location matrimoni roma, dove sposarsi a roma centro, villa matrimoni roma, ricevimento matrimonio roma, terrazza panoramica matrimoni roma",
  openGraph: {
    title: "Location per Matrimoni a Roma Centro",
    description: "Un'esclusiva dimora storica, un vero borgo privato al Circo Massimo. Il palcoscenico perfetto per le tue nozze.",
    url: "https://www.romeweddingvenue.com/it", 
    siteName: "Rome Wedding Venue",
    locale: "it_IT",
    type: "website",
  },
  alternates: {
    canonical: 'https://www.romeweddingvenue.com/it',
    languages: {
      'it-IT': 'https://www.romeweddingvenue.com/it',
      'en-US': 'https://www.romeweddingvenue.com',
    },
  },
};

export default function Home() {
  return (
    <main className="w-full font-sans">
      
      {/* =========================================
          1. PRIMA HERO (Testo SEO Matrimoni + Header)
          ========================================= */}
      <section 
        className="relative h-screen w-full flex flex-col bg-cover bg-center bg-fixed"
        style={{ backgroundImage: "url('/seconda-hero.jpeg')" }}
      >
        <div className="absolute inset-0 bg-black/50 z-0"></div>

        {/* HEADER TRASPARENTE RESPONSIVE */}
        <header className="relative z-10 w-full flex items-center justify-between px-4 md:px-8 py-4 md:py-6">
          
          {/* 1. Spazio vuoto a sinistra (Nascosto su mobile, visibile su Desktop per centrare il logo) */}
          <div className="hidden md:flex md:w-1/3"></div>

          {/* 2. Logo (A sinistra su mobile, Centrato su Desktop) */}
          <div className="flex w-auto md:w-1/3 justify-start md:justify-center">
            <img 
              src="/logo.png" 
              alt="Boscolo Circo Massimo, il Tuo Evento al Centro di Roma" 
              className="h-16 md:h-24" 
            />
          </div>

          {/* 3. Pulsante Contatti (Sempre a destra) */}
          <div className="flex w-auto md:w-1/3 justify-end">
            <a href="https://www.boscolocircomassimo.com/contatti/" className="bg-orange-500 text-white text-xs md:text-sm font-bold py-2 px-5 md:py-3 md:px-8 rounded-full hover:bg-orange-600 transition">
              CONTATTI
            </a>
          </div>

        </header>

        {/* CONTENUTO CENTRALE: H1 (Senza Bottone) */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 text-center max-w-4xl mx-auto">
          <h1 className="text-white text-5xl md:text-6xl font-bold mb-6 tracking-tight drop-shadow-lg leading-tight">
            Il Tuo Matrimonio Esclusivo al Centro di Roma
          </h1>
          <p className="text-gray-200 text-lg md:text-xl leading-relaxed mb-10 drop-shadow-md">
            Scopri la magia di organizzare il tuo giorno più bello dove nacque Roma. Circondati dall'eleganza senza tempo di una location mozzafiato, perfetta per <strong>matrimoni da sogno e ricevimenti indimenticabili</strong>.
          </p>
        </div>
      </section>

      {/* =========================================
          2. SECONDA HERO (Focus: Ricevimenti e Banchetti - Senza Bottone)
          ========================================= */}
      <section 
        className="relative h-screen w-full flex items-center justify-center bg-cover bg-center bg-fixed border-t-4 border-orange-500"
        style={{ backgroundImage: "url('/sfondo-hero.png')" }}
      >
        <div className="absolute inset-0 bg-black/50 z-0"></div>

        <div className="relative z-10 text-center px-4 max-w-4xl flex flex-col items-center">
          <h2 className="text-white text-4xl md:text-5xl font-bold mb-6 tracking-tight drop-shadow-lg leading-tight">
            L'Arte del Ricevimento Nuziale
          </h2>
          <p className="text-gray-200 text-lg md:text-xl leading-relaxed mb-10 drop-shadow-md">
            Delizia i tuoi ospiti con un'esperienza culinaria di altissimo livello. Dai grandiosi banchetti nuziali agli spettacolari <strong>showcooking dal vivo</strong>, rendiamo le tue nozze un trionfo di gusto ed eleganza.
          </p>
        </div>
      </section>

      {/* =========================================
          3. TERZA HERO (Focus SEO: Vista Palatino - Senza Bottone)
          ========================================= */}
      <section 
        className="relative h-screen w-full flex items-center justify-center bg-cover bg-center bg-fixed border-t-4 border-orange-500"
        style={{ backgroundImage: "url('/terza-hero.jpg')" }} 
      >
        <div className="absolute inset-0 bg-black/40 z-0"></div>

        <div className="relative z-10 text-center px-4 max-w-4xl flex flex-col items-center">
          <h2 className="text-white text-4xl md:text-5xl font-bold mb-6 tracking-tight drop-shadow-lg leading-tight">
            Sposarsi nel Palatino
          </h2>
          <p className="text-gray-200 text-lg md:text-xl leading-relaxed mb-10 drop-shadow-md">
            La nostra <strong>Location per matrimoni</strong> offre un'esperienza senza eguali direttamente dentro le rovine imperiali. Un palcoscenico unico al mondo per incorniciare il tuo matrimonio nel centro storico.
          </p>
        </div>
      </section>

      {/* =========================================
          4. QUARTA HERO (Focus SEO: Dimora Storica - Senza Bottone)
          ========================================= */}
      <section 
        className="relative h-screen w-full flex items-center justify-center bg-cover bg-center bg-fixed border-t-4 border-orange-500"
        style={{ backgroundImage: "url('/quarta-hero.jpg')" }} 
      >
        <div className="absolute inset-0 bg-black/50 z-0"></div>

        <div className="relative z-10 text-center px-4 max-w-4xl flex flex-col items-center">
          <h2 className="text-white text-4xl md:text-5xl font-bold mb-6 tracking-tight drop-shadow-lg leading-tight">
            Una Dimora Storica in Esclusiva
          </h2>
          <p className="text-gray-200 text-lg md:text-xl leading-relaxed mb-10 drop-shadow-md">
            Vivi il tuo giorno speciale in totale privacy. Scegliere la nostra <strong>villa per matrimoni a Roma</strong> significa avere un'intera struttura di lusso a completa disposizione tua e dei tuoi ospiti.
          </p>
        </div>
      </section>

      {/* =========================================
          5. QUINTA HERO (Focus SEO: Organizzazione - Senza Bottone)
          ========================================= */}
      <section 
        className="relative h-screen w-full flex items-center justify-center bg-cover bg-center bg-fixed border-t-4 border-orange-500"
        style={{ backgroundImage: "url('/quinta-hero.jpg')" }} 
      >
        <div className="absolute inset-0 bg-black/60 z-0"></div>

        <div className="relative z-10 text-center px-4 max-w-4xl flex flex-col items-center">
          <h2 className="text-white text-4xl md:text-5xl font-bold mb-6 tracking-tight drop-shadow-lg leading-tight">
            Rito, Ricevimento e Party in un'Unica Cornice
          </h2>
          <p className="text-gray-200 text-lg md:text-xl leading-relaxed mb-10 drop-shadow-md">
            Dallo scambio delle promesse al party serale con dj set. La nostra organizzazione curerà ogni dettaglio del tuo <strong>matrimonio a Roma centro</strong>, trasformando i tuoi desideri in pura realtà.
          </p>
        </div>
      </section>

      {/* =========================================
          6. SESTA HERO CONCLUSIVA (L'Unica con la Call To Action!)
          ========================================= */}
      <section 
        className="relative h-screen w-full flex items-center justify-center bg-cover bg-center bg-fixed border-t-4 border-orange-500"
        style={{ backgroundImage: "url('/sesta-hero.jpg')" }} 
      >
        <div className="absolute inset-0 bg-black/50 z-0"></div>

        <div className="relative z-10 text-center px-4 max-w-4xl flex flex-col items-center">
          <h2 className="text-white text-4xl md:text-5xl font-bold mb-6 tracking-tight drop-shadow-lg leading-tight">
            Un Sogno ad Occhi Aperti
          </h2>
          <p className="text-gray-200 text-lg md:text-xl leading-relaxed mb-10 drop-shadow-md">
            Immaginate il momento più atteso: il <strong>taglio della torta nuziale</strong> avvolti dalla magia del Palatino. Al Boscolo Circo Massimo, il romanticismo si fonde con la grande bellezza per regalarvi il lieto fine perfetto.
          </p>
          
          {/* IL BOTTONE FINALE: Potente, visibile ed emozionale */}
          <div className="flex gap-4">
            <a href="https://www.boscolocircomassimo.com/contatti/" className="bg-orange-500 text-white font-bold py-4 px-12 rounded-full hover:bg-orange-600 hover:scale-105 transition transform duration-300 shadow-xl">
              INIZIA A SOGNARE
            </a>
          </div>
        </div>
      </section>

      {/* =========================================
          DATI STRUTTURATI JSON-LD (SEO)
          ========================================= */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "EventVenue",
            "name": "Boscolo Circo Massimo",
            "description": "Location mozzafiato per matrimoni e ricevimenti nuziali esclusivi nel centro di Roma, con vista sul Palatino e Circo Massimo.",
            "url": "https://www.romeweddingvenue.com/it",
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