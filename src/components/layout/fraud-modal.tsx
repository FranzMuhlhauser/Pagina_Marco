'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

export default function FraudModal() {
  const [isOpen, setIsOpen] = useState(false);
  const SESSION_STORAGE_KEY = 'fraudModalDismissed_v2';

  useEffect(() => {
    try {
      const dismissed = sessionStorage.getItem(SESSION_STORAGE_KEY);
      if (!dismissed) {
        setIsOpen(true);
      }
    } catch (error) {
      console.error("Session storage is not available.", error);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    try {
      sessionStorage.setItem(SESSION_STORAGE_KEY, 'true');
    } catch (error) {
      console.error("Session storage is not available.", error);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md p-0" onPointerDownOutside={handleClose} onEscapeKeyDown={handleClose}>
         <DialogTitle className="sr-only">Alerta de Seguridad Importante</DialogTitle>
         <button onClick={handleClose} className="absolute top-2 right-2 p-2 rounded-full text-white/70 hover:text-white hover:bg-white/20 transition-colors z-20">
          <X className="h-5 w-5 sm:h-6 sm:w-6" />
          <span className="sr-only">Cerrar</span>
        </button>
        
        <div className="bg-primary text-primary-foreground p-6 sm:p-8 rounded-lg text-center flex flex-col items-center">
            <DialogHeader className="mb-4">
              <DialogDescription className="sr-only">
                Evita fraudes y revisa nuestras cuentas y teléfonos oficiales antes de realizar cualquier pago.
              </DialogDescription>
            </DialogHeader>
            <div className="flex items-center justify-center gap-4 mb-6">
                <Image src="/images/logo/logo.webp" alt="Logo Desarmaduría Marco Silva" width={220} height={62} />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold mb-2 font-headline">Alerta de Seguridad</h2>
            <p className="max-w-md mx-auto text-base sm:text-lg text-primary-foreground/80">
              Evita fraudes y revisa nuestras cuentas y teléfonos oficiales antes de realizar cualquier pago.
            </p>
            <Button
              asChild
              onClick={handleClose}
              className="mt-6 bg-yellow-500 hover:bg-yellow-600 text-yellow-900 font-bold text-base sm:text-lg px-6 py-3 sm:px-8 sm:py-4"
            >
              <Link href="/legal/cuentas-oficiales">
                VER CUENTAS OFICIALES
              </Link>
            </Button>
          </div>
      </DialogContent>
    </Dialog>
  );
}