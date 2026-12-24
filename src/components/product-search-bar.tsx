
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { categories as allCategories } from '@/lib/data';
import { motion, AnimatePresence } from 'framer-motion';

export function ProductSearchBar() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<'Carrocería' | 'Interior' | null>(null);

  const handleCategorySelect = (category: 'Carrocería' | 'Interior') => {
    setSelectedCategory(prev => (prev === category ? null : category));
  };

  const handleSubcategorySearch = (subcategory: string) => {
    if (!selectedCategory) return;
    const params = new URLSearchParams();
    params.set('category', selectedCategory);
    params.set('subcategory', subcategory);
    router.push(`/products?${params.toString()}`);
  };

  const subcategoriesToShow = selectedCategory
    ? allCategories.find(c => c.name === selectedCategory)?.subtypes.sort((a, b) => a.localeCompare(b)) || []
    : [];

  return (
    <div className="bg-yellow-400 shadow-md py-6">
      <div className="container mx-auto text-center">
        <h3 className="text-2xl font-bold text-black mb-4 font-headline">¿Qué repuesto estás buscando?</h3>
        
        {/* Step 1: Main Categories */}
        <div className="grid grid-cols-2 gap-2 max-w-md mx-auto">
          {allCategories.map((cat) => (
            <Button
              key={cat.id}
              onClick={() => handleCategorySelect(cat.name as 'Carrocería' | 'Interior')}
              variant="ghost"
              size="lg"
              className={cn(
                "text-black font-semibold h-20 text-lg md:text-xl rounded-lg transition-all duration-300 transform hover:shadow-xl hover:scale-105",
                selectedCategory === cat.name
                  ? 'bg-gray-800 text-white shadow-lg ring-2 ring-yellow-500 scale-105'
                  : 'bg-gray-100'
              )}
            >
              {cat.name}
            </Button>
          ))}
        </div>

        {/* Step 2: Subcategories (Animated) */}
        <AnimatePresence>
          {selectedCategory && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="overflow-hidden mt-4"
            >
              <div className="bg-white/80 p-4 rounded-lg shadow-inner">
                <h4 className="text-lg font-semibold text-black mb-3 font-headline">Selecciona una Subcategoría</h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
                  {subcategoriesToShow.map(sub => (
                    <Button
                      key={sub}
                      variant="outline"
                      className="bg-white/70 border-gray-400 hover:bg-gray-800 hover:text-white transition-colors text-black text-xs md:text-sm"
                      onClick={() => handleSubcategorySearch(sub)}
                    >
                      {sub}
                    </Button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
