'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { notFound } from 'next/navigation';
import { Container } from '@/components/layout';
import { Breadcrumbs } from '@/components/layout';
import { LoadingSpinner, ErrorMessage } from '@/components/shared';
import ProductImageGallery from '@/app/_components/products/ProductImageGallery';
import ProductInfo from '@/app/_components/products/ProductInfo';
import RelatedProducts from '@/app/_components/products/RelatedProducts';
import { productService } from '@/services';
import type { Product } from '@/types';

export default function ProductDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const fetchProduct = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const data = await productService.getProduct(id);
        if (!cancelled) {
          setProduct(data);
        }
      } catch (err) {
        if (!cancelled) {
          if (err instanceof Error && err.message.includes('404')) {
            notFound();
          }
          setError(err instanceof Error ? err.message : 'A aparut o eroare la incarcarea produsului');
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    fetchProduct();

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (isLoading) {
    return (
      <Container className="py-8">
        <div className="flex items-center justify-center py-20">
          <LoadingSpinner size="lg" />
        </div>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="py-8">
        <ErrorMessage message={error} />
      </Container>
    );
  }

  if (!product) {
    notFound();
  }

  const breadcrumbs = [
    { label: 'Acasa', href: '/' },
    { label: 'Produse', href: '/products' },
    { label: product.name },
  ];

  return (
    <Container className="py-8">
      <Breadcrumbs items={breadcrumbs} />

      {/* Product detail: two columns */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Left: Image gallery */}
        <div>
          <ProductImageGallery images={product.images} />
        </div>

        {/* Right: Product info */}
        <div>
          <ProductInfo product={product} />
        </div>
      </div>

      {/* Related products */}
      <div className="mt-16">
        <RelatedProducts
          currentProductId={product.id}
          category={product.category}
        />
      </div>
    </Container>
  );
}
