'use client';

import { useState, useMemo } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { SlidersHorizontal, X, Package } from 'lucide-react';
import { Container } from '@/components/layout';
import { Breadcrumbs } from '@/components/layout';
import { Button } from '@/components/ui';
import { LoadingSpinner, ErrorMessage, EmptyState } from '@/components/shared';
import ProductGrid from '@/app/_components/products/ProductGrid';
import ProductFilters, { type ProductFilterValues } from '@/app/_components/products/ProductFilters';
import ProductSort from '@/app/_components/products/ProductSort';
import ProductPagination from '@/app/_components/products/ProductPagination';
import { useProducts } from '@/hooks';
import type { ProductQuery } from '@/types';

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [filtersOpen, setFiltersOpen] = useState(false);

  const query: ProductQuery = useMemo(() => ({
    page: Number(searchParams.get('page')) || 1,
    limit: 12,
    category: searchParams.get('category') || undefined,
    search: searchParams.get('search') || undefined,
    minPrice: searchParams.get('minPrice') ? Number(searchParams.get('minPrice')) : undefined,
    maxPrice: searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : undefined,
    sortBy: searchParams.get('sortBy') || undefined,
    sortOrder: (searchParams.get('sortOrder') as 'asc' | 'desc') || undefined,
  }), [searchParams]);

  const { products, total, totalPages, isLoading, error } = useProducts(query);

  const updateParams = (updates: Record<string, string | undefined>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([key, value]) => {
      if (value === undefined || value === '') {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });
    // Reset to page 1 when changing filters
    if (!updates.page) {
      params.delete('page');
    }
    router.push(`/products?${params.toString()}`);
  };

  const breadcrumbs = [
    { label: 'Acasa', href: '/' },
    { label: 'Produse' },
  ];

  return (
    <Container className="py-8">
      <Breadcrumbs items={breadcrumbs} />

      <div className="mt-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Produse</h1>
          {!isLoading && (
            <p className="mt-1 text-sm text-slate-500">
              {total} {total === 1 ? 'produs gasit' : 'produse gasite'}
            </p>
          )}
        </div>

        {/* Mobile filter toggle */}
        <Button
          variant="outline"
          size="sm"
          className="lg:hidden"
          onClick={() => setFiltersOpen(!filtersOpen)}
        >
          {filtersOpen ? (
            <>
              <X className="h-4 w-4" />
              Inchide filtre
            </>
          ) : (
            <>
              <SlidersHorizontal className="h-4 w-4" />
              Filtre
            </>
          )}
        </Button>
      </div>

      <div className="mt-8 flex gap-8">
        {/* Sidebar filters */}
        <aside
          className={`
            w-full lg:w-64 lg:flex-shrink-0
            ${filtersOpen ? 'block' : 'hidden'} lg:block
            ${filtersOpen ? 'absolute inset-x-0 z-30 bg-white px-4 pb-6 pt-2 shadow-lg lg:relative lg:inset-auto lg:z-auto lg:bg-transparent lg:px-0 lg:pb-0 lg:pt-0 lg:shadow-none' : ''}
          `}
        >
          <ProductFilters
            onFilterChange={(filters: ProductFilterValues) => {
              updateParams({
                category: filters.category,
                minPrice: filters.minPrice !== undefined ? String(filters.minPrice) : undefined,
                maxPrice: filters.maxPrice !== undefined ? String(filters.maxPrice) : undefined,
                sortBy: filters.sortBy,
                sortOrder: filters.sortOrder,
              });
            }}
          />
        </aside>

        {/* Main content */}
        <div className="flex-1 min-w-0">
          <div className="mb-6">
            <ProductSort
              value={query.sortBy && query.sortOrder ? `${query.sortBy}-${query.sortOrder}` : 'createdAt-desc'}
              onChange={(value) => {
                const [sortBy, sortOrder] = value.split('-');
                updateParams({ sortBy, sortOrder });
              }}
            />
          </div>

          {error && (
            <ErrorMessage
              message={error}
              onRetry={() => router.refresh()}
            />
          )}

          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <LoadingSpinner size="lg" />
            </div>
          ) : products.length === 0 ? (
            <EmptyState
              icon={Package}
              title="Niciun produs gasit"
              description="Nu am gasit produse care sa corespunda criteriilor tale de cautare. Incearca sa modifici filtrele."
              actionLabel="Reseteaza filtre"
              onAction={() => router.push('/products')}
            />
          ) : (
            <>
              <ProductGrid products={products} />

              {totalPages > 1 && (
                <div className="mt-10">
                  <ProductPagination
                    currentPage={query.page || 1}
                    totalPages={totalPages}
                    onPageChange={(page) => updateParams({ page: String(page) })}
                  />
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </Container>
  );
}
