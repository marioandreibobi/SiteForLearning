'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle, Package, ShoppingBag } from 'lucide-react';
import { Container } from '@/components/layout';
import { Button } from '@/components/ui';

export default function CheckoutSuccessPage() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');

  return (
    <Container className="py-8">
      <div className="flex flex-col items-center justify-center py-16 text-center max-w-lg mx-auto">
        <div className="flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-6">
          <CheckCircle className="h-10 w-10 text-green-600" />
        </div>

        <h1 className="text-3xl font-bold text-slate-900 mb-3">
          Comanda a fost plasata cu succes!
        </h1>

        <p className="text-slate-500 mb-2">
          Multumim pentru comanda ta. Vei primi un email de confirmare in curand.
        </p>

        {orderId && (
          <p className="text-sm text-slate-500 mb-8">
            ID comanda:{' '}
            <span className="font-mono font-semibold text-slate-700">
              {orderId}
            </span>
          </p>
        )}

        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <Link href="/orders">
            <Button variant="primary" className="w-full sm:w-auto">
              <Package className="h-4 w-4" />
              Vezi comenzile mele
            </Button>
          </Link>
          <Link href="/products">
            <Button variant="outline" className="w-full sm:w-auto">
              <ShoppingBag className="h-4 w-4" />
              Continua cumparaturile
            </Button>
          </Link>
        </div>
      </div>
    </Container>
  );
}
