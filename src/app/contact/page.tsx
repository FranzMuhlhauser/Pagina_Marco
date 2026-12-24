
'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Navigation, Facebook, Instagram } from 'lucide-react';
import { WhatsappIcon } from '@/components/icons';
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE_DEFAULT } from '@/lib/config';
import Image from 'next/image';
import { HeroCarousel } from '@/components/layout/hero-carousel';


export default function ContactPage() {
    const address = "Pasaje Los Troncos 1, Viña del Mar, Región de Valparaíso, Chile";
    const gmapsQuery = encodeURIComponent(address);
    
    // Google Maps Embed URL
    const embedMapUrl = `https://www.google.com/maps/embed/v1/place?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&q=${gmapsQuery}`;

    const gmapsUrl = `https://www.google.com/maps/search/?api=1&query=${gmapsQuery}`;
    const wazeUrl = `https://waze.com/ul?q=${gmapsQuery}`;
    const facebookUrl = "https://www.facebook.com/desarmaduria.marcosilva";
    const instagramUrl = "https://www.instagram.com/desarmaduriamarcosilva?igsh=MXc5cHlzMHNkaWt5ZQ==";

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE_DEFAULT)}`;


  return (
    <div>
      <HeroCarousel />

      <div className="container mx-auto px-4 md:px-6 py-12 md:py-20">
        
        {/* Call to action Section */}
        <section className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary mb-8">
            La forma más rápida de obtener tu repuesto
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-foreground mb-10">
              Es a través de WhatsApp. Nuestro equipo de expertos te responderá a la brevedad para confirmar stock y precios.
          </p>
          <Button asChild size="lg" className="bg-orange-500 hover:bg-orange-600 text-white font-bold text-base py-3 px-8 md:px-12 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <WhatsappIcon className="h-5 w-5 mr-2" />
              ¡Escríbenos a WhatsApp!
            </a>
          </Button>
        </section>

        {/* Social Media Block */}
        <section className="text-center mb-20">
           <h2 className="text-3xl font-bold font-headline mb-8">Síguenos en Redes Sociales</h2>
           <div className="flex justify-center items-center gap-8">
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="text-[#E1306C] hover:text-[#E1306C]/80 transition-colors group">
                  <Instagram className="h-16 w-16 md:h-20 md:w-20" />
                  <p className="mt-2 font-semibold text-lg text-foreground group-hover:text-[#E1306C]">Instagram</p>
              </a>
              <a href={facebookUrl} target="_blank" rel="noopener noreferrer" className="text-[#1877F2] hover:text-[#1877F2]/80 transition-colors group">
                  <Facebook className="h-16 w-16 md:h-20 md:w-20" />
                  <p className="mt-2 font-semibold text-lg text-foreground group-hover:text-[#1877F2]">Facebook</p>
              </a>
          </div>
        </section>

        {/* Location Section */}
        <section className="max-w-4xl mx-auto space-y-12">
          <Card className="rounded-2xl shadow-lg">
               <CardContent className="p-6 md:p-8 grid md:grid-cols-2 gap-8 items-center">
                  <div className="flex items-start gap-6">
                      <MapPin className="h-10 w-10 text-primary mt-1 shrink-0" />
                      <div>
                          <h3 className="text-2xl font-bold font-headline mb-2">Nuestra Ubicación</h3>
                          <p className="text-muted-foreground text-lg">{address}</p>
                      </div>
                  </div>
                  <div className="flex flex-col gap-4">
                      <Button asChild className="flex-1 rounded-xl" variant="outline">
                          <a href={gmapsUrl} target="_blank" rel="noopener noreferrer">
                              <Navigation className="h-5 w-5 mr-2" /> Abrir en Google Maps
                          </a>
                      </Button>
                      <Button asChild className="flex-1 rounded-xl" variant="outline">
                          <a href={wazeUrl} target="_blank" rel="noopener noreferrer">
                              <Navigation className="h-5 w-5 mr-2" /> Abrir en Waze
                          </a>
                      </Button>
                  </div>
              </CardContent>
          </Card>
          
          <Card className="rounded-2xl shadow-lg overflow-hidden">
              <div className="aspect-video w-full">
                  <iframe
                      title="Ubicación de Desarmaduría Marco Silva"
                      src={embedMapUrl}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen={false}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
              </div>
          </Card>
        </section>

      </div>
    </div>
  );
}
