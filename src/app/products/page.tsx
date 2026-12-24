
'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { parts as allParts, type Part } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { WhatsappIcon } from '@/components/icons';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { cn } from '@/lib/utils';
import { PartInquiryModal } from '@/components/part-inquiry-modal';
import { Search } from 'lucide-react';
import { HeroCarousel } from '@/components/layout/hero-carousel';
import Link from 'next/link';

const popularBodyParts = allParts.filter(p => [
    'Admisión',
    'Alternador',
    'Cajas (automática / manual / 4x4)',
    'Espejos retrovisores',
    'Focos traseros',
    'Motores',
    'Óptico (foco delantero)',
    'Puertas'
].includes(p.name));

const popularInteriorParts = allParts.filter(p => [
    'Freno de mano',
    'Tablero de instrumentos',
    'Telecomando alzavidrios',
    'Volante'
].includes(p.name));

function PartCard({ part, onInquiryClick }: { part: Part; onInquiryClick: (part: Part) => void; }) {
  const isPlaceholder = (image: string) => image && image.startsWith('part-');
  const isBarraEstabilizadora = part.name === 'Barra estabilizadora';

  // Fallback for parts with no images
  if (!part.image || part.image.length === 0) {
    part.image = ['/images/placeholder.png'];
  }

  return (
    <Card className="flex flex-col overflow-hidden group transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="p-0 relative">
        {part.image_type === 'genéricas' && (
          <Badge variant="secondary" className="absolute top-2 left-2 z-10 bg-black/70 text-white border-none">Imágenes Genéricas</Badge>
        )}
        {part.image.length > 1 ? (
          <Carousel className="w-full">
            <CarouselContent>
              {part.image.map((img, index) => {
                const placeholder = !isPlaceholder(img) ? null : PlaceHolderImages.find((p) => p.id === img);
                const src = placeholder ? placeholder.imageUrl : img;
                
                return (
                  <CarouselItem key={index}>
                    <div className={cn(
                      "relative w-full overflow-hidden",
                      isBarraEstabilizadora ? "aspect-[9/16]" : "aspect-square"
                    )}>
                      <Image
                        src={src || '/images/placeholder.png'}
                        alt={`${part.name} ${index + 1}`}
                        data-ai-hint={placeholder?.imageHint}
                        fill
                        className={cn(
                          "transition-transform duration-300 group-hover:scale-105",
                          isBarraEstabilizadora ? "object-contain" : "object-cover"
                        )}
                      />
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2 z-10 opacity-0 group-hover:opacity-100 transition-opacity" />
            <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2 z-10 opacity-0 group-hover:opacity-100 transition-opacity" />
          </Carousel>
        ) : (
          <div className={cn(
              "relative w-full overflow-hidden",
              isBarraEstabilizadora ? "aspect-[9/16]" : "aspect-square"
            )}>
             {(() => {
                const img = part.image[0];
                const placeholder = !isPlaceholder(img) ? null : PlaceHolderImages.find((p) => p.id === img);
                const src = placeholder ? placeholder.imageUrl : img;
                return (
                    <Image
                        src={src || '/images/placeholder.png'}
                        alt={`${part.name} para ${part.make} - ${part.condition}`}
                        data-ai-hint={placeholder?.imageHint}
                        fill
                        className={cn(
                          "transition-transform duration-300 group-hover:scale-105",
                          isBarraEstabilizadora ? "object-contain" : "object-cover"
                        )}
                    />
                );
            })()}
          </div>
        )}
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="text-md font-headline mb-2">{part.name}</CardTitle>
        <div className="text-sm text-muted-foreground space-y-1">
          <p>Categoría: {part.category}</p>
          <p>Subcategoría: {part.subcategory}</p>
          <Badge variant={part.condition === 'Nuevo' ? 'default' : 'secondary'}>{part.condition}</Badge>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button onClick={() => onInquiryClick(part)} className="w-full" variant="outline">
          <WhatsappIcon className="h-4 w-4 mr-2" />
          Consultar
        </Button>
      </CardFooter>
    </Card>
  );
}

const PopularProductCard = ({ part, onInquiryClick }: { part: Part; onInquiryClick: (part: Part) => void; }) => {
    const isPlaceholder = (image: string) => image && image.startsWith('part-');
    const imageToShow = (part.image && part.image.length > 0) ? part.image[0] : '/images/placeholder.png';
    const placeholder = isPlaceholder(imageToShow) ? PlaceHolderImages.find((p) => p.id === imageToShow) : null;
    const src = placeholder ? placeholder.imageUrl : imageToShow;
  
    return (
       <Card className="flex flex-col overflow-hidden group transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
         <CardHeader className="p-0 relative">
            <div className="relative w-full overflow-hidden aspect-square">
                 <Image
                    src={src}
                    alt={part.name}
                    data-ai-hint={placeholder?.imageHint}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
            </div>
         </CardHeader>
         <CardContent className="p-4 flex-grow">
            <CardTitle className="text-md font-headline mb-2">{part.name}</CardTitle>
            <div className="text-sm text-muted-foreground space-y-1">
                <p>Categoría: {part.category}</p>
                <p>Subcategoría: {part.subcategory}</p>
                <Badge variant={part.condition === 'Nuevo' ? 'default' : 'secondary'}>{part.condition}</Badge>
            </div>
        </CardContent>
        <CardFooter className="p-4 pt-0">
            <Button onClick={() => onInquiryClick(part)} className="w-full" variant="outline">
              <WhatsappIcon className="h-4 w-4 mr-2" />
              Consultar
            </Button>
      </CardFooter>
       </Card>
    );
  };


function ProductsPageContent() {
  const searchParams = useSearchParams();
  const [filteredParts, setFilteredParts] = useState<Part[]>(allParts);
  const [isSearched, setIsSearched] = useState(false);
  
  const [selectedPart, setSelectedPart] = useState<Part | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const category = searchParams.get('category');
    const subcategory = searchParams.get('subcategory');
    const product = searchParams.get('product');
    
    let results = allParts;
    let searched = false;

    if (category && category !== 'all') {
      results = results.filter(p => p.category === category);
      searched = true;
    }
    if (subcategory && subcategory !== 'all') {
      results = results.filter(p => p.subcategory === subcategory);
      searched = true;
    }
    if (product && product !== 'all') {
      results = results.filter(p => p.name === product);
      searched = true;
    }
    
    setFilteredParts(results);
    setIsSearched(searched);

  }, [searchParams]);

  const handleInquiryClick = (part: Part) => {
    setSelectedPart(part);
    setIsModalOpen(true);
  };

  const showFilteredResults = isSearched;

  return (
    <div>
      <HeroCarousel />
      
      <div className="container mx-auto px-4 md:px-6 py-12">
        {showFilteredResults ? (
          <>
            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredParts.map(part => (
                <PartCard key={part.id} part={part} onInquiryClick={handleInquiryClick} />
              ))}
            </div>

            {filteredParts.length === 0 && (
              <div className="text-center py-16 border-2 border-dashed rounded-lg">
                <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-xl font-semibold text-muted-foreground">No se encontraron productos</p>
                <p className="mt-2 text-muted-foreground">
                  Intenta con otros filtros de búsqueda.
                </p>
              </div>
            )}
          </>
        ) : (
          <>
            <section className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold font-headline mb-6 text-center">Populares de Carrocería</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {popularBodyParts.map(part => (
                  <PopularProductCard key={part.id} part={part} onInquiryClick={handleInquiryClick} />
                ))}
              </div>
            </section>
            
            <section className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold font-headline mb-6 text-center">Populares de Interior</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {popularInteriorParts.map(part => (
                  <PopularProductCard key={part.id} part={part} onInquiryClick={handleInquiryClick} />
                ))}
              </div>
            </section>
          </>
        )}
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

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="py-8 text-center">Cargando...</div>}>
      <ProductsPageContent />
    </Suspense>
  );
}
