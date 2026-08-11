// Le lingue supportate
export type Locale = 'it' | 'en' | 'fr' | 'de' | 'es' | 'ja';

// Assicurati che questi percorsi puntino alla cartella corretta!
const dictionaries = {
  it: () => import('./dictionaries/it.json').then((module) => module.default),
  en: () => import('./dictionaries/en.json').then((module) => module.default),
  fr: () => import('./dictionaries/fr.json').then((module) => module.default),
  de: () => import('./dictionaries/de.json').then((module) => module.default),
  es: () => import('./dictionaries/es.json').then((module) => module.default),
  ja: () => import('./dictionaries/ja.json').then((module) => module.default),
};

export const getDictionary = async (lang: Locale) => {
  // 1. Peschiamo la lingua richiesta dall'utente
  const loadDictionary = dictionaries[lang];
  
  // 2. LO SCUDO ANTI-CRASH: 
  // Se l'utente digita un URL strano, o Next.js impazzisce, 
  // carichiamo sempre l'inglese di default per non far mai esplodere il sito.
  if (typeof loadDictionary !== 'function') {
    return dictionaries['en'](); 
  }
  
  // 3. Se tutto è corretto, carichiamo la lingua scelta
  return loadDictionary();
};