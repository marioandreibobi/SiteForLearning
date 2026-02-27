import Link from 'next/link';
import { Card, CardContent, CardFooter, Button } from '@/components/ui';
import { Separator } from '@/components/ui';
import { formatCurrency } from '@/lib/format';

interface CartSummaryProps {
  subtotal: number;
}

const FREE_SHIPPING_THRESHOLD = 500;
const SHIPPING_COST = 25;

export default function CartSummary({ subtotal }: CartSummaryProps) {
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = subtotal + shipping;

  return (
    <Card>
      <CardContent className="space-y-4 pt-6">
        <h3 className="text-lg font-semibold text-slate-900">
          Sumar comanda
        </h3>

        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500">Subtotal</span>
            <span className="font-medium text-slate-900">
              {formatCurrency(subtotal)}
            </span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500">Livrare</span>
            <span className="font-medium text-slate-900">
              {shipping === 0 ? (
                <span className="text-green-600">Gratuita</span>
              ) : (
                formatCurrency(shipping)
              )}
            </span>
          </div>

          {shipping > 0 && (
            <p className="text-xs text-slate-400">
              Livrare gratuita pentru comenzi peste{' '}
              {formatCurrency(FREE_SHIPPING_THRESHOLD)}
            </p>
          )}
        </div>

        <Separator />

        <div className="flex items-center justify-between">
          <span className="text-base font-semibold text-slate-900">Total</span>
          <span className="text-lg font-bold text-slate-900">
            {formatCurrency(total)}
          </span>
        </div>
      </CardContent>

      <CardFooter>
        <Link href="/checkout" className="w-full">
          <Button size="lg" className="w-full">
            Finalizeaza comanda
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
