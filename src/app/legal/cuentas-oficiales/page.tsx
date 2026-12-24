'use client';

import { ShieldAlert, Info, Banknote, Mail, User, Phone } from 'lucide-react';
import Image from 'next/image';
import { HeroCarousel } from '@/components/layout/hero-carousel';

const accounts = [
  {
    name: "Compra Venta Repuestos Marco Silva",
    rut: "76.568.341-6",
    accountType: "Cuenta Corriente",
    accountNumber: "23500114991",
    bank: "Banco Estado",
    email: "marcosilvavald@gmail.com"
  },
  {
    name: "Desarmaduría Marco Silva",
    rut: "78.154.812-K",
    accountType: "Cuenta Corriente",
    accountNumber: "97805326",
    bank: "Banco Santander",
    email: "marcosilvavald@gmail.com"
  }
];


export default function OfficialAccountsPage() {
  const customHeroContent = (
    <div className="relative z-20 text-center px-4 text-white">
      <h1 className="text-4xl md:text-5xl font-bold font-headline">Cuentas Oficiales</h1>
      <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-gray-200">
        Información de seguridad para realizar tus pagos.
      </p>
    </div>
  );

  return (
    <>
      <HeroCarousel customContent={customHeroContent} />
      
      <div className="container mx-auto max-w-4xl px-4 md:px-6 py-12 md:py-20">
        <div className="bg-background text-foreground rounded-lg p-6 md:p-8 border shadow-lg">
            <div className="text-center mb-8">
              <h2 className="text-3xl sm:text-4xl font-bold font-headline flex items-center justify-center gap-3 text-primary">
                <ShieldAlert className="h-8 w-8 sm:h-10 sm:w-10 text-yellow-500"/>
                ¡No te dejes engañar!
              </h2>
              <p className="text-lg sm:text-xl text-muted-foreground mt-2">
                Nuestras únicas cuentas oficiales son:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {accounts.map((acc, index) => (
                <div key={index} className="bg-card p-4 rounded-lg border">
                  <h3 className="font-bold text-lg mb-3 text-primary font-headline">{acc.name}</h3>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p className="flex items-center gap-2"><User className="h-4 w-4 text-accent flex-shrink-0" /> <span className="font-semibold text-foreground break-all">{acc.rut}</span></p>
                    <p className="flex items-center gap-2"><Banknote className="h-4 w-4 text-accent flex-shrink-0" /> {acc.accountType}</p>
                    <p className="flex items-center gap-2"><Info className="h-4 w-4 text-accent flex-shrink-0" /> <span className="font-bold text-foreground text-base break-all">{acc.accountNumber}</span></p>
                    <p className="flex items-center gap-2"><Info className="h-4 w-4 text-accent flex-shrink-0" /> <span className="font-semibold text-foreground">{acc.bank}</span></p>
                    <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-accent flex-shrink-0" /> <span className="break-all">{acc.email}</span></p>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center space-y-4">
               <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-800 p-4 rounded-md text-left">
                  <p className="font-bold flex items-center gap-2 text-base"><Phone className="h-5 w-5 flex-shrink-0"/> Único Teléfono Válido: +56 32 343 0667</p>
               </div>
               <div className="bg-red-100 border-l-4 border-red-500 text-red-800 p-4 rounded-md text-left">
                <p className="font-bold text-base">Importante: Los depósitos se realizan solo a estas cuentas. No usamos cuentas personales de vendedores.</p>
               </div>
            </div>
        </div>
      </div>
    </>
  );
}
