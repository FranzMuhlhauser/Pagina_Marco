
'use client';

import { useState, useEffect, useMemo } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { categories as allCategories } from '@/lib/data';

export default function ProductFilters() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const [category, setCategory] = useState(searchParams.get('category') || 'all');
    const [subcategory, setSubcategory] = useState(searchParams.get('subcategory') || 'all');

    const handleCategoryChange = (newCategory: string) => {
        const params = new URLSearchParams();
        if (newCategory !== 'all') {
            params.set('category', newCategory);
        }
        router.push(`/products?${params.toString()}`);
    };

    const handleSubcategoryChange = (newSubcategory: string) => {
        const params = new URLSearchParams(window.location.search);
        if (newSubcategory !== 'all') {
            params.set('subcategory', newSubcategory);
        } else {
            params.delete('subcategory');
        }
        router.push(`/products?${params.toString()}`);
    };

    useEffect(() => {
        const currentCategory = searchParams.get('category') || 'all';
        const currentSubcategory = searchParams.get('subcategory') || 'all';
        setCategory(currentCategory);
        setSubcategory(currentSubcategory);
    }, [searchParams]);

    const availableSubcategories = useMemo(() => {
        if (category === 'all') return [];
        const mainCategory = allCategories.find(c => c.name === category);
        return mainCategory?.subtypes.sort((a, b) => a.localeCompare(b)) || [];
    }, [category]);
    
    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <Label htmlFor="category-select" className="text-lg font-headline font-semibold text-foreground">Categoría</Label>
                <Select value={category} onValueChange={handleCategoryChange}>
                    <SelectTrigger id="category-select" className="w-full text-base py-5 border-2 bg-gray-100 border-gray-300">
                        <SelectValue placeholder="Selecciona una categoría..." />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">Todas las Categorías</SelectItem>
                        {allCategories.map((cat) => (
                            <SelectItem key={cat.id} value={cat.name}>{cat.name}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            {category !== 'all' && (
                <div className="space-y-2 animate-in fade-in duration-500">
                    <Label htmlFor="subcategory-select" className="text-lg font-headline font-semibold text-foreground">Subcategoría</Label>
                    <Select value={subcategory} onValueChange={handleSubcategoryChange} disabled={availableSubcategories.length === 0}>
                        <SelectTrigger id="subcategory-select" className="w-full text-base py-5 border-2 bg-gray-100 border-gray-300">
                            <SelectValue placeholder="Selecciona una subcategoría..." />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">Todas las Subcategorías</SelectItem>
                            {availableSubcategories.map((sub) => (
                                <SelectItem key={sub} value={sub}>{sub}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            )}
        </div>
    );
}
