
'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, Phone, MapPin, Facebook, Instagram, Truck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { WhatsappIcon } from '@/components/icons';
import { Skeleton } from '@/components/ui/skeleton';
import dynamic from 'next/dynamic';
import { ShippingInquiryModal } from '@/components/layout/shipping-inquiry-modal';

const ProductSearchBar = dynamic(() => import('@/components/product-search-bar').then(mod => mod.ProductSearchBar), { 
    ssr: false,
    loading: () => <ProductSearchBarSkeleton />
});


const navLinks = [
  { href: '/', label: 'Inicio' },
  { href: '/products', label: 'Catálogo' },
  { href: '/about', label: 'Nosotros' },
  { href: '/contact', label: 'Contacto' },
];

const NavLink = ({ href, label, closeSheet }: { href: string; label: string; closeSheet?: () => void }) => {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      onClick={closeSheet}
      className={cn(
        'relative transition-colors duration-300 px-3 py-2 text-white font-medium text-sm uppercase tracking-wider group',
        isActive ? 'text-yellow-400' : 'hover:text-yellow-400'
      )}
    >
      {label}
      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-yellow-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"></span>
      {isActive && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-yellow-400"></span>}
    </Link>
  );
};


function ProductSearchBarSkeleton() {
  return (
    <div className="bg-yellow-400 shadow-md py-3">
      <div className="container mx-auto">
          <div className="flex flex-col md:flex-row gap-2">
              <div className="flex-shrink-0 grid grid-cols-2 gap-1 bg-gray-800/10 p-1 rounded-lg">
                  <Skeleton className="h-9 w-full" />
                  <Skeleton className="h-9 w-full" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2 flex-grow">
                  <Skeleton className="h-10 w-full" />
                  <Skeleton className="h-10 w-full" />
                  <Skeleton className="h-10 w-full" />
              </div>
          </div>
      </div>
    </div>
  );
}


export default function Header() {
  const [isSheetOpen, setIsSheetOpen] = React.useState(false);
  const [isShippingModalOpen, setIsShippingModalOpen] = React.useState(false);
  
  return (
    <>
    <header className="w-full bg-white shadow-md z-40">
      {/* Top Bar */}
      <div className="text-gray-700 text-xs md:text-sm">
        {/* Fraud Warning Bar */}
        <div className="bg-red-600 text-white">
            <div className="container mx-auto px-4 py-1 overflow-hidden">
                <div className="w-full animate-marquee whitespace-nowrap">
                  <p className="text-base">
                    Cuídate de las estafas, NO utilizamos cuentas personales. 
                    <Link href="/legal/cuentas-oficiales" className="font-bold underline hover:text-blue-300 ml-1 text-blue-200">Más información aquí</Link>
                  </p>
                </div>
            </div>
        </div>
        {/* Contact Info Bar */}
        <div className="bg-gray-100 border-b border-gray-200">
            <div className="container mx-auto px-4 py-2 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex flex-col md:flex-row items-center gap-x-4 gap-y-2 text-center md:text-left flex-wrap justify-center">
                  <div className="flex items-center gap-1">
                      <Phone className="h-4 w-4 text-gray-500" />
                      <span>+56 32 343 0667</span>
                  </div>
                   <div className="flex items-center gap-1">
                      <WhatsappIcon className="h-4 w-4 text-green-500" />
                      <span>+56 32 343 0667</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4 text-gray-500" />
                    <span>Pasaje Los Troncos 1, Viña del Mar</span>
                  </div>
                </div>
                <div className="flex flex-col md:flex-row items-center gap-x-4 gap-y-2">
                    <div className="flex items-center gap-1 bg-blue-100 px-3 py-1 rounded-full">
                        <Truck className="h-4 w-4 text-primary" />
                        <span className="font-semibold text-primary">Envíos a todo Chile, </span>
                        <button onClick={() => setIsShippingModalOpen(true)} className="underline hover:text-blue-700 text-primary">más información aquí.</button>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="font-medium">Síguenos:</span>
                        <a href="https://www.facebook.com/desarmaduria.marcosilva" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                            <Facebook className="h-5 w-5 text-gray-600 hover:text-blue-600 transition-colors" />
                        </a>
                        <a href="https://www.instagram.com/desarmaduriamarcosilva/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                            <Instagram className="h-5 w-5 text-gray-600 hover:text-pink-500 transition-colors" />
                        </a>
                    </div>
                </div>
            </div>
        </div>
      </div>
      
      {/* Main Bar */}
      <div className="bg-black">
        <div className="container mx-auto px-4 flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center gap-4">
            <Image src="/images/logo/logo.webp" alt="Marco Silva Auto Parts Logo" width={220} height={62} priority />
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <NavLink key={link.href} {...link} />
            ))}
          </nav>
          
          <div className="flex items-center md:hidden">
            <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-white hover:bg-gray-800 hover:text-white">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle navigation menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="bg-black text-white border-gray-800">
                  <SheetTitle className="sr-only">Menú de Navegación</SheetTitle>
                  <Link href="/" className="flex items-center mb-8" onClick={() => setIsSheetOpen(false)}>
                      <Image src="/images/logo/logo.webp" alt="Marco Silva Auto Parts Logo" width={180} height={51} />
                  </Link>
                <nav className="grid gap-4">
                  {navLinks.map((link) => (
                      <Link key={link.href} href={link.href} onClick={() => setIsSheetOpen(false)} className="text-lg py-2 hover:text-yellow-400 transition-colors">
                        {link.label}
                      </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      <ProductSearchBar />

      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee {
          display: inline-block;
          animation: marquee 30s linear infinite;
          white-space: nowrap;
        }
         @media (max-width: 768px) {
            .animate-marquee {
                animation: marquee 20s linear infinite;
            }
        }
      `}</style>
    </header>
    <ShippingInquiryModal isOpen={isShippingModalOpen} onOpenChange={setIsShippingModalOpen} />
    </>
  );
}
