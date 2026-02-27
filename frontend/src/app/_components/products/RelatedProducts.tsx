'use client';

import { useEffect, useState } from 'react';
import { Section } from '@/components/layout';
import { Skeleton } from '@/components/ui';
import ProductCard from './ProductCard';
import type { Product } from '@/types';
import productService from '@/services/productService';

function ProductCardSkeleton() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <Skeleton className="aspect-square w-full rounded-xl" />
      <div className="mt-4 space-y-2">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-24" />
      </div>
      <Skeleton className="mt-4 h-10 w-full rounded-xl" />
    </div>
  );
}

interface RelatedProductsProps {
  category: string;
  currentProductId: string;
}

export default function RelatedProducts({
  category,
  currentProductId,
}: RelatedProductsProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchRelated() {
      try {
        const response = await productService.getProducts({
          category,
          limit: 5,
        });
        setProducts(
          response.data
            .filter((p: Product) => p.id !== currentProductId)
            .slice(0, 4),
        );
      } catch {
        setProducts([]);
      } finally {
        setIsLoading(false);
      }
    }

    fetchRelated();
  }, [category, currentProductId]);

  if (!isLoading && products.length === 0) return null;

  return (
    <Section title="Produse Similare">
      {isLoading ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </Section>
  );
}
