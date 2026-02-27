'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { Button, Badge } from '@/components/ui';
import { ImageWithFallback, PriceDisplay } from '@/components/shared';
import { useCart } from '@/hooks';
import { formatCurrency } from '@/lib/format';
import { cn } from '@/lib/utils';

export default function CartWidget() {
  const { items, totalItems, totalPrice } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const widgetRef = useRef<HTMLDivElement>(null);

  const previewItems = items.slice(0, 3);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        widgetRef.current &&
        !widgetRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div ref={widgetRef} className="relative">
      {/* Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="relative inline-flex items-center justify-center rounded-xl p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
        aria-label={`Cos de cumparaturi, ${totalItems} produse`}
        aria-expanded={isOpen}
      >
        <ShoppingCart className="h-5 w-5" />
        {totalItems > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-[#2563EB] px-1 text-[10px] font-bold text-white">
            {totalItems}
          </span>
        )}
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div
          className={cn(
            'absolute right-0 top-full z-50 mt-2 w-80 rounded-2xl border border-slate-200 bg-white shadow-lg',
            'animate-in fade-in slide-in-from-top-2 duration-200',
          )}
        >
          <div className="p-4">
            <h3 className="mb-3 text-sm font-semibold text-slate-900">
              Cos de cumparaturi
            </h3>

            {items.length === 0 ? (
              <p className="py-6 text-center text-sm text-slate-400">
                Cosul tau e gol
              </p>
            ) : (
              <>
                {/* Items preview */}
                <div className="space-y-3">
                  {previewItems.map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                      <div className="relative h-10 w-10 flex-shrink-0 overflow-hidden rounded-lg bg-slate-50">
                        <ImageWithFallback
                          src={item.product.images?.[0] || ''}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                          sizes="40px"
                        />
                      </div>
                      <div className="flex-1 overflow-hidden">
                        <p className="truncate text-sm font-medium text-slate-900">
                          {item.product.name}
                        </p>
                        <p className="text-xs text-slate-400">
                          {item.quantity} x {formatCurrency(item.product.price)}
                        </p>
                      </div>
                    </div>
                  ))}

                  {items.length > 3 && (
                    <p className="text-xs text-slate-400">
                      + {items.length - 3} alte produse
                    </p>
                  )}
                </div>

                {/* Total */}
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                  <span className="text-sm font-medium text-slate-500">
                    Total
                  </span>
                  <span className="text-sm font-bold text-slate-900">
                    {formatCurrency(totalPrice)}
                  </span>
                </div>

                {/* Link to cart */}
                <Link
                  href="/cart"
                  onClick={() => setIsOpen(false)}
                  className="mt-3 block"
                >
                  <Button size="sm" className="w-full">
                    Vezi cosul
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
