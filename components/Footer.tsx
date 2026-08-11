export default function Footer() {
  return (
    <footer className="w-full flex flex-col font-sans">
      
      {/* 1. FASCIA ARANCIONE CTA (Testo SEO Matrimonio) */}
      <div className="bg-orange-500 py-8 px-8 md:px-20 flex justify-center items-center text-center">
        <h3 className="text-white text-3xl font-bold">
          Organizza il tuo Matrimonio Esclusivo a Roma Centro
        </h3>
      </div>

      {/* 2. COLONNE MENU E CONTATTI (Ora incapsulate e centrate) */}
      <div className="bg-white py-20 px-8 w-full flex justify-center">
        
        {/* max-w-7xl limita l'espansione e items-start allinea tutto in alto perfettamente */}
        <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-16 items-start text-gray-500 text-sm">
          
          {/* Colonna 1: Logo e Descrizione Ottimizzata */}
          <div className="flex flex-col gap-6">
            <img 
              src="/logo-black.png" 
              alt="Boscolo Circo Massimo - Location Matrimoni Roma" 
              className="w-full max-w-[260px] h-auto object-contain object-left" 
            />
            <p className="leading-relaxed pr-4">
              La cornice ideale per matrimoni da sogno e ricevimenti esclusivi nel vero centro di Roma.
            </p>
          </div>

          {/* Colonna 2: Services (Focalizzati sul Wedding) */}
          <div className="flex flex-col">
            <h4 className="text-black text-lg font-medium mb-8">Services</h4>
            <ul className="flex flex-col gap-5">
              <li><a href="#" className="hover:text-orange-500 transition">Matrimoni e Cerimonie</a></li>
              <li><a href="#" className="hover:text-orange-500 transition">Ricevimenti Nuziali</a></li>
              <li><a href="#" className="hover:text-orange-500 transition">Feste Private Esclusive</a></li>
              <li><a href="#" className="hover:text-orange-500 transition">Showcooking e Degustazioni</a></li>
            </ul>
          </div>

          {/* Colonna 3: Quick Link CON I NUOVI URL */}
          <div className="flex flex-col">
            <h4 className="text-black text-lg font-medium mb-8">Quick Link</h4>
            <ul className="flex flex-col gap-5 uppercase tracking-wider text-xs">
              <li><a href="https://www.boscolocircomassimo.com/eventi/" className="hover:text-orange-500 transition">EVENTI</a></li>
              <li><a href="https://www.boscolocircomassimo.com/showcooking/" className="hover:text-orange-500 transition">SHOWCOOKING</a></li>
              <li><a href="https://www.boscolocircomassimo.com/eventi-museo-garum/" className="hover:text-orange-500 transition">MUSEO</a></li>
              <li><a href="https://www.boscolocircomassimo.com/contatti/" className="hover:text-orange-500 transition">CONTATTI</a></li>
            </ul>
          </div>

          {/* Colonna 4: Contatti */}
          <div className="flex flex-col">
            <h4 className="text-black text-lg font-medium mb-8">Contatti</h4>
            <div className="flex flex-col gap-5 leading-relaxed">
              <p>Domus Circense Srl</p>
              <p>Via dei Cerchi, 87</p>
              <p>00186 | Roma</p>
              <p>P.IVA 13467811009</p>
            </div>
          </div>

        </div>
      </div>

      {/* 3. COPYRIGHT */}
      <div className="bg-white py-8 border-t border-gray-100 flex flex-col items-center justify-center text-xs text-gray-400 gap-2">
        <p>© 2026 Boscolo Circo Massimo | Domus Circense Srl P.IVA 13467811009 | Powered by <a href="https://buonvecchio.it" target="_blank" rel="noopener noreferrer" className="hover:text-gray-600 transition">BUONVECCHIO</a></p>
        <a href="#" className="hover:text-gray-600 transition">Privacy Policy</a>
      </div>

    </footer>
  );
}