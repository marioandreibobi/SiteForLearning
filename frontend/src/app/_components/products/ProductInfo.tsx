'use client';

import { useState } from 'react';
import { Badge } from '@/components/ui';
import { PriceDisplay, QuantitySelector } from '@/components/shared';
import AddToCartButton from './AddToCartButton';
import type { Product } from '@/types';

interface ProductInfoProps {
  product: Product;
}

export default function ProductInfo({ product }: ProductInfoProps) {
  const [quantity, setQuantity] = useState(1);
  const inStock = product.stock > 0;

  return (
    <div className="space-y-6">
      {/* Category */}
      <Badge>{product.category}</Badge>

      {/* Name */}
      <h1 className="text-3xl font-bold text-slate-900">{product.name}</h1>

      {/* Price */}
      <PriceDisplay price={product.price} size="lg" />

      {/* Description */}
      {product.description && (
        <p className="leading-relaxed text-slate-500">{product.description}</p>
      )}

      {/* Stock status */}
      <div>
        {inStock ? (
          <Badge variant="success">In stoc</Badge>
        ) : (
          <Badge variant="danger">Stoc epuizat</Badge>
        )}
      </div>

      {/* Quantity + Add to cart */}
      <div className="flex flex-wrap items-center gap-4 pt-2">
        <QuantitySelector
          quantity={quantity}
          onQuantityChange={setQuantity}
          min={1}
          max={product.stock}
        />
        <AddToCartButton
          productId={product.id}
          stock={product.stock}
          quantity={quantity}
        />
      </div>
    </div>
  );
}
