import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// 1. Richiamo il componente Footer appena creato
import Footer from '@/components/Footer';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// 2. Metadati aggiornati per la SEO di Boscolo Circo Massimo
export const metadata: Metadata = {
  title: "Boscolo Circo Massimo | Eventi a Roma",
  description: "Il vostro partner per eventi di qualità ed eleganza, nel vero centro di Roma.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="it" // Cambiato da "en" a "it"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        
        {/* Questo rappresenta il contenuto di ogni singola pagina */}
        {children}
        
        {/* 3. Il Footer globale posizionato a fine pagina */}
        <Footer />
        
      </body>
    </html>
  );
}