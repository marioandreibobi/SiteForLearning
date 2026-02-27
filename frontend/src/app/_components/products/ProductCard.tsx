import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { Card } from '@/components/ui';
import { Badge, Button } from '@/components/ui';
import { ImageWithFallback, PriceDisplay } from '@/components/shared';
import { cn } from '@/lib/utils';
import type { Product } from '@/types';
import AddToCartButton from './AddToCartButton';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export default function ProductCard({ product, className }: ProductCardProps) {
  return (
    <Card
      className={cn(
        'group flex flex-col overflow-hidden transition-all duration-200',
        'hover:-translate-y-1 hover:shadow-lg',
        className,
      )}
    >
      {/* Image */}
      <Link href={`/products/${product.id}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-slate-50">
          <ImageWithFallback
            src={product.images?.[0] || ''}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        </div>
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        <Badge className="mb-2 w-fit">{product.category}</Badge>

        <Link
          href={`/products/${product.id}`}
          className="block truncate font-semibold text-slate-900 transition-colors hover:text-[#2563EB]"
        >
          {product.name}
        </Link>

        <div className="mt-2">
          <PriceDisplay price={product.price} />
        </div>

        <div className="mt-auto pt-4">
          <AddToCartButton productId={product.id} stock={product.stock} />
        </div>
      </div>
    </Card>
  );
}
