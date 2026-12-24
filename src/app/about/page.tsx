
'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Gem, Target, Eye, HeartHandshake, ShieldCheck, Users, Award } from 'lucide-react';
import Image from "next/image";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { HeroCarousel } from "@/components/layout/hero-carousel";

const values = [
    {
      icon: <ShieldCheck className="w-10 h-10 text-primary" />,
      title: "Honestidad",
      description: "Transparencia en cada venta y diagnóstico.",
      testimonial: '"Encontré exactamente lo que necesitaba a un precio justo. Totalmente transparentes."',
    },
    {
      icon: <Gem className="w-10 h-10 text-primary" />,
      title: "Responsabilidad",
      description: "Garantizamos la calidad de nuestras piezas.",
      testimonial: '"La calidad de los repuestos es increíble. Mi auto funciona como nuevo."',
    },
    {
      icon: <HeartHandshake className="w-10 h-10 text-primary" />,
      title: "Compromiso",
      description: "Tu satisfacción es nuestra prioridad.",
      testimonial: '"Se nota que la satisfacción del cliente es su prioridad. Volveré sin dudarlo."',
    },
    {
      icon: <Users className="w-10 h-10 text-primary" />,
      title: "Cercanía",
      description: "Atención personalizada para encontrar tu solución.",
      testimonial: '"La atención fue excelente, me ayudaron a encontrar la pieza correcta para mi modelo."',
    },
];

const metrics = [
    { value: "15+", label: "Años de Experiencia" },
    { value: "10.000+", label: "Vehículos Desarmados" },
    { value: "95%", label: "Clientes Satisfechos" },
]

const galleryImages = [
    "/images/quienes_somos/WhatsApp Image 2025-11-08 at 11.08.53_resultado.webp",
    "/images/quienes_somos/WhatsApp Image 2025-11-10 at 13.36.37_resultado.webp",
    "/images/quienes_somos/WhatsApp Image 2025-11-11 at 10.57.51 (2)_resultado.webp",
    "/images/quienes_somos/WhatsApp Image 2025-11-12 at 11.04.13_resultado.webp",
    "/images/quienes_somos/WhatsApp Image 2025-11-12 at 11.04.14_resultado.webp",
    "/images/quienes_somos/WhatsApp Image 2025-11-12 at 11.04.15 (1)_resultado.webp",
    "/images/quienes_somos/WhatsApp Image 2025-11-12 at 11.04.15 (2)_resultado.webp",
    "/images/quienes_somos/WhatsApp Image 2025-11-12 at 11.04.15_resultado.webp",
    "/images/quienes_somos/WhatsApp Image 2025-11-12 at 11.04.16 (1)_resultado.webp",
    "/images/quienes_somos/WhatsApp Image 2025-11-12 at 11.04.16 (2)_resultado.webp",
    "/images/quienes_somos/WhatsApp Image 2025-11-12 at 11.04.16 (3)_resultado.webp",
    "/images/quienes_somos/WhatsApp Image 2025-11-12 at 11.04.16 (4)_resultado.webp",
    "/images/quienes_somos/WhatsApp Image 2025-11-12 at 11.04.16_resultado.webp",
    "/images/quienes_somos/WhatsApp Image 2025-11-12 at 13.30.26_resultado.webp"
];


export default function AboutPage() {
  return (
    <div>
      <HeroCarousel />

      <div className="container mx-auto px-4 md:px-6 py-16 md:py-24 space-y-24">
        
        <section className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h1 className="text-4xl font-bold mb-6 font-headline">Quiénes Somos en Viña del Mar</h1>
            <div className="space-y-4 text-foreground leading-relaxed">
              <p>
                Desarmaduría Marco Silva nació de una profunda pasión por el mundo automotriz y del compromiso de ofrecer una alternativa confiable, profesional y accesible para la mantención y reparación de vehículos.
              </p>
              <p>
                Su fundador, Marco Silva, destacado piloto chileno con más de dos décadas de experiencia en el deporte motor, volcó sus conocimientos técnicos y su trayectoria en las pistas para crear un servicio de excelencia al servicio de la comunidad. Gracias a su experiencia en competencias nacionales e internacionales, Silva desarrolló un entendimiento único sobre el rendimiento vehicular, la mecánica y la calidad de los componentes, conocimiento que hoy se refleja en cada repuesto y en cada servicio que ofrecemos.
              </p>
              <p>
                Con una visión basada en la confianza, la transparencia y el respeto hacia nuestros clientes, hemos crecido hasta convertirnos en un referente en la Región de Valparaíso, reconocidos por la calidad superior de nuestros repuestos, nuestra asesoría experta y una atención cercana, honesta y personalizada.
              </p>
            </div>
          </div>
          <div className="order-1 md:order-2 w-full max-w-lg mx-auto">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/quienes_somos/WhatsApp Image 2025-11-08 at 11.08.52_resultado.webp"
                alt="Marco Silva, fundador de la desarmaduría en Viña del Mar"
                width={600}
                height={800}
                className="object-cover w-full h-auto"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-4xl font-bold text-center mb-12 font-headline">Nuestras Instalaciones</h2>
           <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full max-w-5xl mx-auto"
          >
            <CarouselContent>
              {galleryImages.map((src, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <div className="relative aspect-video overflow-hidden rounded-lg group">
                        <Image 
                            src={src} 
                            alt={`Instalaciones de la desarmaduría ${index + 1}`} 
                            fill 
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                            loading="lazy"
                        />
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="ml-12 sm:flex" />
            <CarouselNext className="mr-12 sm:flex" />
          </Carousel>
        </section>

        <section>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <Card className="bg-card rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <CardHeader>
                        <Target className="w-10 h-10 text-accent" />
                        <CardTitle className="font-headline text-2xl pt-2">Misión</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">Ofrecer repuestos de calidad, confianza y a un precio justo, brindando soluciones efectivas y seguras a quienes buscan repuestos automotrices de confianza.</p>
                    </CardContent>
                </Card>
                <Card className="bg-card rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <CardHeader>
                        <Eye className="w-10 h-10 text-accent" />
                        <CardTitle className="font-headline text-2xl pt-2">Visión</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">Consolidarnos como una de las desarmadurías más confiables y recomendadas de la Región de Valparaíso, siendo sinónimo de calidad y excelente servicio.</p>
                    </CardContent>
                </Card>
                <Card className="bg-card rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <CardHeader>
                        <HeartHandshake className="w-10 h-10 text-accent" />
                        <CardTitle className="font-headline text-2xl pt-2">Compromiso</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">Nuestro compromiso es con una atención rápida, personalizada y transparente, asegurando que cada cliente reciba la mejor asesoría y el producto correcto.</p>
                    </CardContent>
                </Card>
            </div>
            <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border">
                {metrics.map((metric) => (
                    <div key={metric.label} className="py-8 sm:py-0 px-8 text-center">
                        <p className="text-5xl font-bold text-primary">{metric.value}</p>
                        <p className="mt-2 text-muted-foreground">{metric.label}</p>
                    </div>
                ))}
            </div>
        </section>
        
        <section className="bg-card p-8 md:p-12 rounded-2xl shadow-lg">
            <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-shrink-0">
                    <Award className="w-20 h-20 text-primary" />
                </div>
                <div>
                    <h2 className="text-3xl font-bold mb-4 font-headline">Nuestra Experiencia Técnica a tu Servicio</h2>
                    <p className="text-muted-foreground leading-relaxed">
                        La experiencia de más de 20 años de Marco Silva en el automovilismo de alta competencia no es solo un dato, es nuestra garantía de calidad. Cada pieza que seleccionamos pasa por un riguroso proceso de inspección basado en un profundo conocimiento mecánico. No vendemos simples repuestos; ofrecemos soluciones probadas en la pista y adaptadas para el día a día de tu vehículo. Este es el *expertise* que nos diferencia y asegura que recibas solo lo mejor.
                    </p>
                </div>
            </div>
        </section>

        <section className="text-center">
          <h2 className="text-4xl font-bold mb-12 font-headline">Nuestros Valores</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {values.map((value) => (
                <div key={value.title} className="group relative bg-card p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col items-center text-center">
                    <div className="flex items-center justify-center w-20 h-20 mb-6 rounded-full bg-primary/10">
                        {value.icon}
                    </div>
                    <h3 className="text-2xl font-bold">{value.title}</h3>
                    <p className="mt-2 text-muted-foreground">{value.description}</p>
                    <div className="absolute inset-0 bg-primary/90 text-primary-foreground p-8 rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <p className="text-lg italic">{value.testimonial}</p>
                    </div>
                </div>
              ))}
          </div>
        </section>
        
      </div>
    </div>
  );
}
