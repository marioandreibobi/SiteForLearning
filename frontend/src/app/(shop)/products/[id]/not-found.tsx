import Link from 'next/link';
import { PackageX } from 'lucide-react';
import { Container } from '@/components/layout';
import { Button } from '@/components/ui';

export default function ProductNotFound() {
  return (
    <Container className="py-8">
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="flex items-center justify-center w-20 h-20 rounded-full bg-slate-100 mb-6">
          <PackageX className="h-10 w-10 text-slate-400" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900 mb-2">
          Produsul nu a fost gasit
        </h1>
        <p className="text-slate-500 max-w-md mb-8">
          Ne pare rau, dar produsul pe care il cauti nu exista sau a fost eliminat din catalogul nostru.
        </p>
        <Link href="/products">
          <Button>Inapoi la produse</Button>
        </Link>
      </div>
    </Container>
  );
}
