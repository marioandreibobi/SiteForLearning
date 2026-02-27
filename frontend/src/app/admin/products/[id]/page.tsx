'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Trash2 } from 'lucide-react';
import { Button, Dialog } from '@/components/ui';
import { ProductForm } from '@/app/_components/admin/ProductForm';
import { LoadingSpinner, ErrorMessage } from '@/components/shared';
import productService from '@/services/productService';
import type { Product, CreateProductData } from '@/types';

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams();
  const productId = params.id as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const data = await productService.getProduct(productId);
        setProduct(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'A aparut o eroare la incarcarea produsului',
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  const handleSubmit = async (data: CreateProductData) => {
    setIsSaving(true);
    try {
      await productService.updateProduct(productId, data);
      router.push('/admin/products');
    } catch (err) {
      setIsSaving(false);
      throw err;
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await productService.deleteProduct(productId);
      router.push('/admin/products');
    } catch (err) {
      setIsDeleting(false);
      setShowDeleteDialog(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  if (!product) {
    return <ErrorMessage message="Produsul nu a fost gasit." />;
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/admin/products">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4" />
              Inapoi
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Editeaza produs
            </h1>
            <p className="mt-1 text-sm text-slate-500">{product.name}</p>
          </div>
        </div>
        <Button
          variant="danger"
          size="sm"
          onClick={() => setShowDeleteDialog(true)}
        >
          <Trash2 className="h-4 w-4" />
          Sterge produs
        </Button>
      </div>

      {/* Form */}
      <div className="mx-auto max-w-2xl">
        <ProductForm
          initialData={product}
          onSubmit={handleSubmit}
          isLoading={isSaving}
        />
      </div>

      {/* Delete Confirmation Dialog */}
      <Dialog
        isOpen={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
        title="Sterge produs"
      >
        <div className="space-y-4">
          <p className="text-sm text-slate-600">
            Esti sigur ca vrei sa stergi produsul{' '}
            <span className="font-semibold">&ldquo;{product.name}&rdquo;</span>?
            Aceasta actiune nu poate fi anulata.
          </p>
          <div className="flex justify-end gap-3">
            <Button
              variant="outline"
              onClick={() => setShowDeleteDialog(false)}
            >
              Anuleaza
            </Button>
            <Button
              variant="danger"
              onClick={handleDelete}
              isLoading={isDeleting}
            >
              Sterge definitiv
            </Button>
          </div>
        </div>
      </Dialog>
    </div>
  );
}
