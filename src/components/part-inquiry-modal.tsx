
'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { WhatsappIcon } from '@/components/icons';
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE_PART } from '@/lib/config';
import type { Part } from '@/lib/data';

interface PartInquiryModalProps {
  part: Part | null;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export function PartInquiryModal({ part, isOpen, onOpenChange }: PartInquiryModalProps) {
  const [make, setMake] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState('');
  const [engineSize, setEngineSize] = useState('');

  if (!part) return null;

  const isEngine = part.name === 'Motores';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const vehicleData = { make, model, year, engineSize };
    const message = WHATSAPP_MESSAGE_PART(part.name, vehicleData);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    
    // Reset form and close modal
    setMake('');
    setModel('');
    setYear('');
    setEngineSize('');
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle className="font-headline">Consultar por {part.name}</DialogTitle>
          <DialogDescription>
            Completa los datos de tu vehículo para darte una cotización precisa.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="make">
                Marca
              </Label>
              <Input id="make" value={make} onChange={(e) => setMake(e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="model">
                Modelo
              </Label>
              <Input id="model" value={model} onChange={(e) => setModel(e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="year">
                Año
              </Label>
              <Input id="year" type="number" value={year} onChange={(e) => setYear(e.target.value)} required />
            </div>
            {isEngine && (
              <div className="space-y-2">
                <Label htmlFor="engineSize">
                  Cilindrada
                </Label>
                <Input id="engineSize" value={engineSize} onChange={(e) => setEngineSize(e.target.value)} placeholder="Ej: 1.6cc" required />
              </div>
            )}
          </div>
          <Button type="submit" className="w-full bg-green-500 hover:bg-green-600 text-white">
            <WhatsappIcon className="h-4 w-4 mr-2" />
            Consultar por WhatsApp
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
