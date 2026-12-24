
'use client';

import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import useEmblaCarousel, { EmblaCarouselType } from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { cn } from '@/lib/utils';

const slides = [
  {
    image: '/images/inicio/WhatsApp Image 2025-11-17 at 12.40.03_resultado.webp',
    slogan: 'Desarmaduría Marco Silva – Confianza y calidad',
    alt: 'Taller de Desarmaduría Marco Silva',
    hint: 'auto workshop'
  },
  {
    image: '/images/inicio/WhatsApp Image 2025-11-08 at 11.08.53_resultado.webp',
    slogan: 'La pasión de las pistas en cada pieza',
    alt: 'Piloto Marco Silva celebrando en el podio',
    hint: 'race car driver podium'
  },
  {
    image: '/images/inicio/WhatsApp Image 2025-11-10 at 13.36.37_resultado.webp',
    slogan: 'Calidad de campeón para tu auto',
    alt: 'Vehículos en el patio de desarme',
    hint: 'junkyard cars'
  },
  {
    image: '/images/inicio/WhatsApp Image 2025-11-12 at 11.04.13_resultado.webp',
    slogan: 'Cotiza por WhatsApp ahora y ahorra tiempo',
    alt: 'Mecánico inspeccionando una pieza',
    hint: 'mechanic inspection'
  },
  {
    image: '/images/inicio/WhatsApp Image 2025-11-12 at 11.04.14_resultado.webp',
    slogan: 'Despacho a todo Chile o retiro gratis en local',
    alt: 'Estanterías llenas de repuestos',
    hint: 'parts shelf'
  }
];

export function HeroCarousel({ customContent }: { customContent?: React.ReactNode }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 5000, stopOnInteraction: false, stopOnMouseEnter: true })
  ]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = (emblaApi: EmblaCarouselType) => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };
    emblaApi.on('select', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi]);

  return (
    <section className="relative w-full overflow-hidden bg-black">
        <div className="overflow-hidden aspect-video" ref={emblaRef}>
            <div className="flex h-full">
                {slides.map((slide, index) => (
                    <div
                      key={index}
                      className="relative flex-[0_0_100%] h-full"
                    >
                        <Image
                            src={slide.image}
                            alt={slide.alt}
                            data-ai-hint={slide.hint}
                            fill
                            className="object-cover object-center"
                            priority={index === 0}
                            sizes="100vw"
                        />
                    </div>
                ))}
            </div>
        </div>
        <div className="absolute inset-0 bg-black/60 z-10" />

        <div className="absolute inset-0 z-20 flex justify-center items-start pt-20 md:items-center md:pt-0 px-4">
             {customContent ? customContent : slides.map((slide, index) => (
                <div 
                    key={index}
                    className={cn(
                        "absolute w-full text-center transition-opacity duration-700 ease-in-out",
                        index === selectedIndex ? "opacity-100" : "opacity-0"
                    )}
                >
                    <h1 className="text-3xl md:text-4xl font-semibold font-headline tracking-tight text-white [text-shadow:_0_1px_10px_rgb(0_0_0_/_0.5)]">
                       {slide.slogan}
                    </h1>
                </div>
            ))}
        </div>
    </section>
  );
}
