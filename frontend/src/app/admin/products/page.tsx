'use client';

import React, { useState, useCallback } from 'react';
import Link from 'next/link';
import { Plus, Package, Search } from 'lucide-react';
import { Button, Input, Card, Dialog, Pagination } from '@/components/ui';
import { LoadingSpinner, ErrorMessage, EmptyState } from '@/components/shared';
import { ProductsTable } from '@/app/_components/admin/ProductsTable';
import { useProducts } from '@/hooks';
import { useDebounce } from '@/hooks';
import productService from '@/services/productService';

export default function AdminProductsPage() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const debouncedSearch = useDebounce(search, 300);

  const { products, totalPages, isLoading, error } = useProducts({
    page,
    limit: 10,
    search: debouncedSearch || undefined,
  });

  // Force refresh by updating the key (triggers re-render with new query ref)
  const refresh = useCallback(() => {
    setRefreshKey((prev) => prev + 1);
    setPage(1);
  }, []);

  const handleDelete = async () => {
    if (!deleteId) return;

    setIsDeleting(true);
    try {
      await productService.deleteProduct(deleteId);
      setDeleteId(null);
      refresh();
    } catch (err) {
      // Error handled silently, dialog stays open
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Produse</h1>
          <p className="mt-1 text-sm text-slate-500">
            Gestioneaza produsele din magazin
          </p>
        </div>
        <Link href="/admin/products/new">
          <Button>
            <Plus className="h-4 w-4" />
            Adauga produs
          </Button>
        </Link>
      </div>

      {/* Search */}
      <Card className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Cauta produse..."
            className="flex h-10 w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 transition-colors duration-150 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>
      </Card>

      {/* Content */}
      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <LoadingSpinner size="lg" />
        </div>
      ) : error ? (
        <ErrorMessage message={error} />
      ) : products.length === 0 ? (
        <EmptyState
          icon={Package}
          title="Niciun produs gasit"
          description={
            search
              ? 'Nu exista produse care sa corespunda cautarii tale.'
              : 'Nu ai adaugat niciun produs inca. Incepe prin a adauga primul produs.'
          }
          actionLabel={!search ? 'Adauga produs' : undefined}
          onAction={
            !search ? () => (window.location.href = '/admin/products/new') : undefined
          }
        />
      ) : (
        <>
          <Card>
            <ProductsTable products={products} onDelete={setDeleteId} />
          </Card>

          {totalPages > 1 && (
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          )}
        </>
      )}

      {/* Delete Confirmation Dialog */}
      <Dialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        title="Sterge produs"
      >
        <div className="space-y-4">
          <p className="text-sm text-slate-600">
            Esti sigur ca vrei sa stergi acest produs? Aceasta actiune nu poate fi anulata.
          </p>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setDeleteId(null)}>
              Anuleaza
            </Button>
            <Button variant="danger" onClick={handleDelete} isLoading={isDeleting}>
              Sterge
            </Button>
          </div>
        </div>
      </Dialog>
    </div>
  );
}
