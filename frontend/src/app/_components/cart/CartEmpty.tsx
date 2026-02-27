import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { EmptyState } from '@/components/shared';
import { Button } from '@/components/ui';

export default function CartEmpty() {
  return (
    <div className="py-12">
      <EmptyState
        icon={ShoppingCart}
        title="Cosul tau e gol"
        description="Adauga produse pentru a continua"
      />
      <div className="mt-2 text-center">
        <Link href="/products">
          <Button>Vezi produsele</Button>
        </Link>
      </div>
    </div>
  );
}
