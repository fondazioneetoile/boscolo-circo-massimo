import { Metadata } from 'next';

// 1. I METADATI SEO: Arricchiti con Palatino e Circo Massimo
export const metadata: Metadata = {
  title: "Location per Matrimoni a Roma Centro | Boscolo Circo Massimo",
  description: "Cerchi una location esclusiva e mozzafiato? Boscolo Circo Massimo è la cornice perfetta per un ricevimento di matrimonio indimenticabile nel cuore di Roma, tra il Palatino e il Circo Massimo.",
  keywords: "location matrimoni roma, dove sposarsi a roma, ricevimento matrimonio roma, location nozze roma centro, villa matrimoni roma, boscolo circo massimo matrimoni, location matrimoni palatino, terrazza panoramica matrimoni roma",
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

        {/* HEADER TRASPARENTE */}
        <header className="relative z-10 w-full flex items-center justify-between px-8 py-6">
          
          {/* Sinistra: Spazio vuoto per mantenere centrato il Menu */}
          <div className="w-1/4 flex justify-start"></div>

          <nav className="w-2/4 flex items-center justify-center gap-10 text-white font-bold text-base tracking-widest">
            <a href="#" className="text-orange-500 hover:text-white transition">HOME</a>
            <a href="https://www.boscolocircomassimo.com/eventi/" className="hover:text-orange-500 transition">EVENTI</a>
            
            <img 
              src="/logo.png" 
              alt="Boscolo Circo Massimo, il Tuo Evento al Centro di Roma" 
              className="h-24 mx-4" 
            />
            
            <a href="https://www.boscolocircomassimo.com/eventi-museo-garum/" className="hover:text-orange-500 transition">MUSEO</a>
            <a href="https://www.boscolocircomassimo.com/showcooking/" className="hover:text-orange-500 transition">SHOWCOOKING</a>
          </nav>

          <div className="w-1/4 flex justify-end">
            <a href="https://www.boscolocircomassimo.com/contatti/" className="bg-orange-500 text-white text-sm font-bold py-3 px-8 rounded-full hover:bg-orange-600 transition">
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
            Sposarsi con Vista sul Palatino
          </h2>
          <p className="text-gray-200 text-lg md:text-xl leading-relaxed mb-10 drop-shadow-md">
            La nostra <strong>terrazza panoramica per matrimoni</strong> offre una vista senza eguali direttamente sulle rovine imperiali. Un palcoscenico unico al mondo per incorniciare il tuo matrimonio nel centro storico.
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
            "url": "https://www.boscolocircomassimo.com",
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