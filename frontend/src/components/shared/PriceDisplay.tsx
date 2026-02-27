import { cn } from '@/lib/utils';
import { formatCurrency } from '@/lib/format';

interface PriceDisplayProps {
  price: number;
  originalPrice?: number;
  size?: 'sm' | 'md' | 'lg';
}

const sizeClasses = {
  sm: 'text-sm',
  md: 'text-lg font-semibold',
  lg: 'text-2xl font-bold',
};

export function PriceDisplay({ price, originalPrice, size = 'md' }: PriceDisplayProps) {
  const discountPercent = originalPrice
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0;

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className={cn('text-slate-900', sizeClasses[size])}>
        {formatCurrency(price)}
      </span>

      {originalPrice && originalPrice > price && (
        <>
          <span className="text-slate-400 line-through text-sm">
            {formatCurrency(originalPrice)}
          </span>
          <span className="text-xs font-medium text-red-600 bg-red-50 px-1.5 py-0.5 rounded">
            -{discountPercent}%
          </span>
        </>
      )}
    </div>
  );
}
