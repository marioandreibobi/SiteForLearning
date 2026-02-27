'use client';

import Link from 'next/link';
import { Trash2 } from 'lucide-react';
import { ImageWithFallback, PriceDisplay, QuantitySelector } from '@/components/shared';
import { Button } from '@/components/ui';
import { useCart } from '@/hooks';
import { formatCurrency } from '@/lib/format';
import type { CartItem as CartItemType } from '@/types';

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { updateItem, removeItem } = useCart();
  const lineTotal = item.product.price * item.quantity;

  function handleQuantityChange(quantity: number) {
    updateItem(item.id, quantity);
  }

  function handleRemove() {
    removeItem(item.id);
  }

  return (
    <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-4">
      {/* Image */}
      <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl bg-slate-50">
        <ImageWithFallback
          src={item.product.images?.[0] || ''}
          alt={item.product.name}
          fill
          className="object-cover"
          sizes="80px"
        />
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col gap-2">
        <Link
          href={`/products/${item.productId}`}
          className="font-semibold text-slate-900 transition-colors hover:text-[#2563EB]"
        >
          {item.product.name}
        </Link>

        <PriceDisplay price={item.product.price} size="sm" />

        <div className="flex flex-wrap items-center gap-4 pt-1">
          <QuantitySelector
            quantity={item.quantity}
            onQuantityChange={handleQuantityChange}
            min={1}
            max={item.product.stock}
          />

          <span className="text-sm font-medium text-slate-700">
            Total: {formatCurrency(lineTotal)}
          </span>
        </div>
      </div>

      {/* Remove */}
      <Button
        variant="ghost"
        size="sm"
        onClick={handleRemove}
        aria-label={`Sterge ${item.product.name}`}
        className="flex-shrink-0 text-slate-400 hover:text-red-600"
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
}
