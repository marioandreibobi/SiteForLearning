'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui';
import { ProductForm } from '@/app/_components/admin/ProductForm';
import productService from '@/services/productService';
import type { CreateProductData } from '@/types';

export default function NewProductPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (data: CreateProductData) => {
    setIsLoading(true);
    try {
      await productService.createProduct(data);
      router.push('/admin/products');
    } catch (err) {
      setIsLoading(false);
      throw err;
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center gap-4">
        <Link href="/admin/products">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4" />
            Inapoi
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Produs nou</h1>
          <p className="mt-1 text-sm text-slate-500">
            Adauga un produs nou in magazin
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="mx-auto max-w-2xl">
        <ProductForm onSubmit={handleSubmit} isLoading={isLoading} />
      </div>
    </div>
  );
}
