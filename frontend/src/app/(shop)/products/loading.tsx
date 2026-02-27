import { Container } from '@/components/layout';
import { Skeleton } from '@/components/ui';

export default function ProductsLoading() {
  return (
    <Container className="py-8">
      {/* Breadcrumb skeleton */}
      <Skeleton className="h-4 w-40" />

      {/* Title skeleton */}
      <div className="mt-6">
        <Skeleton className="h-9 w-48" />
        <Skeleton className="mt-2 h-4 w-32" />
      </div>

      <div className="mt-8 flex gap-8">
        {/* Sidebar skeleton */}
        <aside className="hidden lg:block w-64 flex-shrink-0 space-y-6">
          <Skeleton className="h-6 w-24" />
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-8 w-full" />
            ))}
          </div>
          <Skeleton className="h-6 w-24" />
          <div className="space-y-3">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>
        </aside>

        {/* Grid skeleton */}
        <div className="flex-1 min-w-0">
          <Skeleton className="mb-6 h-10 w-48" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="aspect-square w-full rounded-2xl" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-4 w-1/3" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </Container>
  );
}
