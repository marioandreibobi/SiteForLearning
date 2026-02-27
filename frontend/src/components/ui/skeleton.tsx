import * as React from 'react';
import { cn } from '@/lib/utils';

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {}

function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <div
      className={cn(
        'animate-pulse rounded-xl bg-slate-200',
        className,
      )}
      aria-hidden="true"
      role="presentation"
      {...props}
    />
  );
}

Skeleton.displayName = 'Skeleton';

export { Skeleton };
