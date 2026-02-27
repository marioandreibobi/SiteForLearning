'use client';

import { useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { Button, Input, Select } from '@/components/ui';
import { CATEGORIES } from '@/lib/constants';
import { cn } from '@/lib/utils';

export interface ProductFilterValues {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

interface ProductFiltersProps {
  onFilterChange: (filters: ProductFilterValues) => void;
  className?: string;
}

const categoryOptions = [
  { value: '', label: 'Toate categoriile' },
  ...CATEGORIES.map((cat) => ({ value: cat, label: cat })),
];

const sortOptions = [
  { value: '', label: 'Implicit' },
  { value: 'price-asc', label: 'Pret crescator' },
  { value: 'price-desc', label: 'Pret descrescator' },
  { value: 'name-asc', label: 'Nume A-Z' },
  { value: 'createdAt-desc', label: 'Cele mai noi' },
];

export default function ProductFilters({
  onFilterChange,
  className,
}: ProductFiltersProps) {
  const [category, setCategory] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sort, setSort] = useState('');

  function handleApply() {
    const [sortBy, sortOrder] = sort ? sort.split('-') : [undefined, undefined];

    onFilterChange({
      category: category || undefined,
      minPrice: minPrice ? Number(minPrice) : undefined,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
      sortBy: sortBy || undefined,
      sortOrder: (sortOrder as 'asc' | 'desc') || undefined,
    });
  }

  function handleClear() {
    setCategory('');
    setMinPrice('');
    setMaxPrice('');
    setSort('');

    onFilterChange({});
  }

  return (
    <aside className={cn('space-y-6', className)}>
      <div className="flex items-center gap-2 text-slate-900">
        <SlidersHorizontal className="h-5 w-5" />
        <h3 className="text-lg font-semibold">Filtre</h3>
      </div>

      {/* Category */}
      <Select
        label="Categorie"
        options={categoryOptions}
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      {/* Price range */}
      <div className="space-y-3">
        <span className="block text-sm font-medium text-slate-700">
          Interval pret (RON)
        </span>
        <div className="flex items-center gap-2">
          <Input
            type="number"
            placeholder="Min"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            min={0}
          />
          <span className="text-slate-400">-</span>
          <Input
            type="number"
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            min={0}
          />
        </div>
      </div>

      {/* Sort */}
      <Select
        label="Sorteaza dupa"
        options={sortOptions}
        value={sort}
        onChange={(e) => setSort(e.target.value)}
      />

      {/* Actions */}
      <div className="flex flex-col gap-2 pt-2">
        <Button onClick={handleApply} size="md">
          Aplica filtre
        </Button>
        <Button onClick={handleClear} variant="ghost" size="md">
          <X className="h-4 w-4" />
          Sterge filtre
        </Button>
      </div>
    </aside>
  );
}
