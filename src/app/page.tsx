
'use client';

import { useState } from 'react';
import { PartInquiryModal } from '@/components/part-inquiry-modal';
import type { Part } from '@/lib/data';
import { HeroCarousel } from '@/components/layout/hero-carousel';
import { Button } from '@/components/ui/button';
import { RecentlyArrivedCarousel } from '@/components/layout/recently-arrived-carousel';

const features = [
    {
      image: '/images/tarjetas/Sello-calidad.webp',
      title: "Calidad Garantizada",
      description: "Repuestos revisados para asegurar su funcionamiento."
    },
    {
      image: '/images/tarjetas/amplio_stock.webp',
      title: "Amplio Stock",
      description: "Extenso inventario de piezas para diversas marcas y modelos."
    },
    {
      image: '/images/tarjetas/asesoria_experta_1.webp',
      title: "Asesoría Experta",
      description: "Años de experiencia para ayudarte a encontrar el repuesto exacto."
    },
    {
      image: '/images/tarjetas/precios_justos.webp',
      title: "Precios Justos",
      description: "Precios competitivos para que repares tu auto sin gastar de más."
    },
    {
      image: '/images/tarjetas/envios_2.webp',
      title: "Envíos a todo Chile",
      description: "Recibe tus repuestos en la puerta de tu casa, estés donde estés."
    },
    {
      image: '/images/tarjetas/eficiencia.webp',
      title: "Rapidez y Eficiencia",
      description: "Procesamos tu pedido rápidamente para que no pierdas tiempo."
    }
];

const FeatureCard = ({ image, title, description }: { image: string; title: string; description: string; }) => (
    <div 
        className="relative text-center p-6 rounded-lg text-white shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center justify-center min-h-[200px] overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: `url(${image})` }}
    >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10">
            <h3 className="text-xl font-bold font-headline mb-2">{title}</h3>
            <p className="text-gray-200 text-sm">{description}</p>
        </div>
    </div>
);

export default function HomePage() {
  const [selectedPart, setSelectedPart] = useState<Part | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  return (
    <div>
      <HeroCarousel />
      
      <div className="container mx-auto px-4 md:px-6 py-16 space-y-20">
        
        {/* Recently Arrived Section */}
        <section>
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-gray-800">Autos Recién Llegados para Desarme</h2>
            <p className="max-w-3xl mx-auto text-base text-gray-600 mt-2">
                Estos son los últimos vehículos que hemos recibido. Piezas en excelente estado y al mejor precio del mercado. Consulta por WhatsApp.
            </p>
          </div>
          <RecentlyArrivedCarousel />
        </section>
        
        {/* Features Section */}
        <section 
            className="py-20 bg-fixed bg-cover bg-center"
            style={{backgroundImage: "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('/images/fondo/fondo.webp')"}}
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {features.map((feature) => (
                    <FeatureCard 
                        key={feature.title}
                        image={feature.image}
                        title={feature.title}
                        description={feature.description}
                    />
                ))}
            </div>
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="bg-white p-8 md:p-12 rounded-2xl shadow-lg text-center border">
            <h2 className="text-3xl font-bold mb-4 font-headline text-primary">¿No encuentras lo que buscas?</h2>
            <p className="max-w-2xl mx-auto text-lg text-gray-700 mb-8">
                Nuestro inventario rota constantemente. Contáctanos directamente por WhatsApp para una atención personalizada y rápida.
            </p>
            <Button asChild size="lg" className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-xl shadow-lg transition-transform hover:scale-105">
                <a href="https://wa.me/56323430667?text=Hola,%20estoy%20buscando%20un%20repuesto" target="_blank" rel="noopener noreferrer">
                    Consultar por WhatsApp
                </a>
            </Button>
        </section>

      </div>
      
      {selectedPart && (
        <PartInquiryModal
          part={selectedPart}
          isOpen={isModalOpen}
          onOpenChange={setIsModalOpen}
        />
      )}
    </div>
  );
}
