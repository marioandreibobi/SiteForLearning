'use client';

import { useMemo } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Search, Package } from 'lucide-react';
import { Container } from '@/components/layout';
import { Breadcrumbs } from '@/components/layout';
import { LoadingSpinner, ErrorMessage, EmptyState } from '@/components/shared';
import ProductGrid from '@/app/_components/products/ProductGrid';
import ProductPagination from '@/app/_components/products/ProductPagination';
import { useProducts } from '@/hooks';
import type { ProductQuery } from '@/types';

export default function SearchPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const queryString = searchParams.get('q') || '';
  const page = Number(searchParams.get('page')) || 1;

  const query: ProductQuery = useMemo(() => ({
    search: queryString,
    page,
    limit: 12,
  }), [queryString, page]);

  const { products, total, totalPages, isLoading, error } = useProducts(query);

  const breadcrumbs = [
    { label: 'Acasa', href: '/' },
    { label: `Cautare: "${queryString}"` },
  ];

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', String(newPage));
    router.push(`/search?${params.toString()}`);
  };

  return (
    <Container className="py-8">
      <Breadcrumbs items={breadcrumbs} />

      <div className="mt-6">
        <div className="flex items-center gap-3">
          <Search className="h-6 w-6 text-slate-400" />
          <h1 className="text-3xl font-bold text-slate-900">
            Rezultate cautare
          </h1>
        </div>
        {queryString && (
          <p className="mt-2 text-slate-500">
            {isLoading ? (
              'Se cauta...'
            ) : (
              <>
                {total} {total === 1 ? 'rezultat' : 'rezultate'} pentru{' '}
                <span className="font-semibold text-slate-700">&ldquo;{queryString}&rdquo;</span>
              </>
            )}
          </p>
        )}
      </div>

      <div className="mt-8">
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
        ) : !queryString ? (
          <EmptyState
            icon={Search}
            title="Introdu un termen de cautare"
            description="Foloseste bara de cautare pentru a gasi produsele dorite."
          />
        ) : products.length === 0 ? (
          <EmptyState
            icon={Package}
            title="Niciun rezultat"
            description={`Nu am gasit produse pentru "${queryString}". Incearca un alt termen de cautare.`}
            actionLabel="Vezi toate produsele"
            onAction={() => router.push('/products')}
          />
        ) : (
          <>
            <ProductGrid products={products} />

            {totalPages > 1 && (
              <div className="mt-10">
                <ProductPagination
                  currentPage={page}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              </div>
            )}
          </>
        )}
      </div>
    </Container>
  );
}
