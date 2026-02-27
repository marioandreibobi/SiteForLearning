'use client';

import { Container } from '@/components/layout';
import { Breadcrumbs } from '@/components/layout';
import { LoadingSpinner } from '@/components/shared';
import CartItem from '@/app/_components/cart/CartItem';
import CartSummary from '@/app/_components/cart/CartSummary';
import CartEmpty from '@/app/_components/cart/CartEmpty';
import { useCart } from '@/hooks';

export default function CartPage() {
  const { items, totalItems, totalPrice, isLoading } = useCart();

  const breadcrumbs = [
    { label: 'Acasa', href: '/' },
    { label: 'Cosul de cumparaturi' },
  ];

  return (
    <Container className="py-8">
      <Breadcrumbs items={breadcrumbs} />

      <h1 className="mt-6 text-3xl font-bold text-slate-900">
        Cosul de cumparaturi
      </h1>

      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <LoadingSpinner size="lg" />
        </div>
      ) : items.length === 0 ? (
        <div className="mt-8">
          <CartEmpty />
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Cart items list */}
          <div className="lg:col-span-2 space-y-4">
            <p className="text-sm text-slate-500 mb-4">
              {totalItems} {totalItems === 1 ? 'produs' : 'produse'} in cos
            </p>
            {items.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          {/* Right: Cart summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <CartSummary subtotal={totalPrice} />
            </div>
          </div>
        </div>
      )}
    </Container>
  );
}
