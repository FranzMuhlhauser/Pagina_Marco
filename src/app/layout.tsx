
import type { Metadata } from 'next';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import FloatingWhatsapp from '@/components/layout/floating-whatsapp';
import { FirebaseProvider } from '@/firebase/firebase-provider';
import './globals.css';
import { Inter } from 'next/font/google';
import FraudModal from '@/components/layout/fraud-modal';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Desarmaduría Marco Silva',
  description:
    'Encuentra repuestos automotrices originales, usados y de desarme. Calidad, confianza y la mejor atención en Viña del Mar. Años de experiencia a tu servicio.',
  keywords: 'repuestos, automotrices, usados, desarmaduría, Viña del Mar, Marco Silva, autos, desarme, Chile, Quinta Región, Valparaíso',
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "AutoPartsStore",
  "name": "Desarmaduría Marco Silva",
  "image": "https://desarmaduriamarcosilva.cl/images/logo/logo.webp",
  "@id": "https://desarmaduriamarcosilva.cl/",
  "url": "https://desarmaduriamarcosilva.cl/",
  "telephone": "+56323430667",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Pasaje Los Troncos 1",
    "addressLocality": "Viña del Mar",
    "addressRegion": "Valparaíso",
    "addressCountry": "CL"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": -33.0362, // Replace with actual latitude
    "longitude": -71.5225 // Replace with actual longitude
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday"
    ],
    "opens": "09:00",
    "closes": "18:00"
  },
  "sameAs": [
    "https://www.facebook.com/desarmaduria.marcosilva",
    "https://www.instagram.com/desarmaduriamarcosilva"
  ] 
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable}`}>
      <head>
        <link rel="preload" href="/images/inicio/WhatsApp Image 2025-11-17 at 12.40.03_resultado.webp" as="image" />
         <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body className="font-body antialiased bg-transparent text-foreground">
        <FirebaseProvider>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow">{children}</main>
            <Footer />
          </div>
          <FloatingWhatsapp />
          <Toaster />
          <FraudModal />
        </FirebaseProvider>
      </body>
    </html>
  );
}
