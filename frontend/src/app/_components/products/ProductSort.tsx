'use client';

import { Select } from '@/components/ui';
import { cn } from '@/lib/utils';

const sortOptions = [
  { value: 'createdAt-desc', label: 'Cele mai noi' },
  { value: 'price-asc', label: 'Pret crescator' },
  { value: 'price-desc', label: 'Pret descrescator' },
  { value: 'name-asc', label: 'Nume A-Z' },
];

interface ProductSortProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export default function ProductSort({
  value,
  onChange,
  className,
}: ProductSortProps) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <span className="whitespace-nowrap text-sm font-medium text-slate-600">
        Sorteaza:
      </span>
      <Select
        options={sortOptions}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-48"
      />
    </div>
  );
}
