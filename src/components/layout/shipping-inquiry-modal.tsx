'use client';

import { useState, useMemo } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { WhatsappIcon } from '@/components/icons';
import { WHATSAPP_NUMBER } from '@/lib/config';
import { categories, parts as allParts, type Part } from '@/lib/data';
import { chileanRegions } from '@/lib/chile-data';

interface ShippingInquiryModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export function ShippingInquiryModal({ isOpen, onOpenChange }: ShippingInquiryModalProps) {
  // Step 1 states
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [region, setRegion] = useState('');
  
  // Step 2 states
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedSubcategory, setSelectedSubcategory] = useState('');
  const [selectedPart, setSelectedPart] = useState('');

  // Step 3 states
  const [make, setMake] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState('');
  const [engineSize, setEngineSize] = useState('');

  const availableSubcategories = useMemo(() => {
    if (!selectedCategory) return [];
    const mainCategory = categories.find(c => c.name === selectedCategory);
    return mainCategory?.subtypes.sort((a, b) => a.localeCompare(b)) || [];
  }, [selectedCategory]);

  const availableParts = useMemo(() => {
    if (!selectedCategory || !selectedSubcategory) return [];
    return allParts
      .filter(p => p.category === selectedCategory && p.subcategory === selectedSubcategory)
      .sort((a, b) => a.name.localeCompare(b));
  }, [selectedCategory, selectedSubcategory]);

  const resetForm = () => {
    setAddress('');
    setCity('');
    setRegion('');
    setSelectedCategory('');
    setSelectedSubcategory('');
    setSelectedPart('');
    setMake('');
    setModel('');
    setYear('');
    setEngineSize('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    let message = `Hola, necesito información sobre envíos.\n\n*Datos de Despacho:*\n- Dirección: ${address}\n- Ciudad: ${city}\n- Región: ${region}`;
    
    if (selectedPart) {
      message += `\n\n*Sobre el producto:*\n- Categoría: ${selectedCategory}\n- Subcategoría: ${selectedSubcategory}\n- Repuesto: ${selectedPart}`;
      message += `\n\n*Datos del Vehículo:*\n- Marca: ${make}\n- Modelo: ${model}\n- Año: ${year}`;
      if (selectedPart === 'Motores' && engineSize) {
        message += `\n- Cilindrada: ${engineSize}`;
      }
    } else {
      message += `\n\nNo he seleccionado un producto específico, pero me gustaría saber más sobre las opciones de envío.`;
    }

    message += '\n\nAgradezco toda la información. ¡Gracias!';

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    
    resetForm();
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-headline">Consultar por Envío</DialogTitle>
          <DialogDescription>
            Completa tus datos y el repuesto que te interesa para cotizar el envío.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="max-h-[80vh] overflow-y-auto pr-2">
          <div className="grid gap-4 py-4">
            <h3 className="font-semibold text-foreground">1. Datos de Despacho</h3>
            <div className="space-y-2">
              <Label htmlFor="address">Dirección</Label>
              <Input id="address" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Ej: Av. Siempre Viva 742" required />
            </div>
             <div className="space-y-2">
              <Label htmlFor="city">Ciudad</Label>
              <Input id="city" value={city} onChange={(e) => setCity(e.target.value)} placeholder="Ej: Springfield" required />
            </div>
            <div className="space-y-2">
                <Label htmlFor="region-select">Región</Label>
                <Select value={region} onValueChange={setRegion} required>
                    <SelectTrigger id="region-select">
                        <SelectValue placeholder="Selecciona tu región..." />
                    </SelectTrigger>
                    <SelectContent>
                        {chileanRegions.map((r) => (
                            <SelectItem key={r} value={r}>{r}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            <hr className="my-4"/>

            <h3 className="font-semibold text-foreground">2. Repuesto de Interés</h3>
            <div className="space-y-2">
                <Label htmlFor="category-select">Categoría</Label>
                <Select value={selectedCategory} onValueChange={(val) => { setSelectedCategory(val); setSelectedSubcategory(''); setSelectedPart(''); }} required>
                    <SelectTrigger id="category-select"><SelectValue placeholder="Selecciona categoría..." /></SelectTrigger>
                    <SelectContent>
                        {categories.map((cat) => <SelectItem key={cat.id} value={cat.name}>{cat.name}</SelectItem>)}
                    </SelectContent>
                </Select>
            </div>
             {selectedCategory && (
                <div className="space-y-2">
                    <Label htmlFor="subcategory-select">Subcategoría</Label>
                    <Select value={selectedSubcategory} onValueChange={(val) => { setSelectedSubcategory(val); setSelectedPart(''); }} disabled={availableSubcategories.length === 0} required>
                        <SelectTrigger id="subcategory-select"><SelectValue placeholder="Selecciona subcategoría..." /></SelectTrigger>
                        <SelectContent>
                            {availableSubcategories.map((sub) => <SelectItem key={sub} value={sub}>{sub}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>
            )}
            {selectedSubcategory && (
                <div className="space-y-2">
                    <Label htmlFor="part-select">Repuesto</Label>
                    <Select value={selectedPart} onValueChange={setSelectedPart} disabled={availableParts.length === 0} required>
                        <SelectTrigger id="part-select"><SelectValue placeholder="Selecciona el repuesto..." /></SelectTrigger>
                        <SelectContent>
                            {availableParts.map((part) => <SelectItem key={part.id} value={part.name}>{part.name}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>
            )}
            
            {selectedPart && (
              <>
                <hr className="my-4"/>
                <h3 className="font-semibold text-foreground">3. Datos del Vehículo</h3>
                 <div className="space-y-2">
                    <Label htmlFor="make">Marca</Label>
                    <Input id="make" value={make} onChange={(e) => setMake(e.target.value)} required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="model">Modelo</Label>
                    <Input id="model" value={model} onChange={(e) => setModel(e.target.value)} required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="year">Año</Label>
                    <Input id="year" type="number" value={year} onChange={(e) => setYear(e.target.value)} required />
                </div>
                {selectedPart === 'Motores' && (
                  <div className="space-y-2">
                    <Label htmlFor="engineSize">Cilindrada</Label>
                    <Input id="engineSize" value={engineSize} onChange={(e) => setEngineSize(e.target.value)} placeholder="Ej: 1.6cc" required />
                  </div>
                )}
              </>
            )}

          </div>
          <Button type="submit" className="w-full bg-green-500 hover:bg-green-600 text-white mt-4">
            <WhatsappIcon className="h-4 w-4 mr-2" />
            Consultar Envío por WhatsApp
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
