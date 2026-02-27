'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useDebounce } from '@/hooks/useDebounce';

interface SearchFormProps {
  className?: string;
  placeholder?: string;
}

export function SearchForm({ className, placeholder = 'Cauta produse...' }: SearchFormProps) {
  const [value, setValue] = useState('');
  const debouncedValue = useDebounce(value, 400);
  const router = useRouter();

  useEffect(() => {
    if (debouncedValue) {
      router.push(`/products?search=${encodeURIComponent(debouncedValue)}`);
    }
  }, [debouncedValue, router]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && value.trim()) {
      router.push(`/products?search=${encodeURIComponent(value.trim())}`);
    }
  };

  return (
    <div className={cn('relative', className)}>
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className={cn(
          'w-full h-10 pl-10 pr-4 rounded-xl border border-slate-300 bg-white text-sm text-slate-900',
          'placeholder:text-slate-400',
          'transition-colors duration-150',
          'focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-500/20',
        )}
      />
    </div>
  );
}
