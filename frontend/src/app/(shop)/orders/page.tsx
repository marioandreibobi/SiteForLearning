'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Package, Eye } from 'lucide-react';
import { Container } from '@/components/layout';
import { Breadcrumbs } from '@/components/layout';
import { Button, Badge, Card, CardContent } from '@/components/ui';
import { LoadingSpinner, ErrorMessage, EmptyState } from '@/components/shared';
import { useAuth, useOrders } from '@/hooks';
import { formatDate, formatCurrency } from '@/lib/format';
import { ORDER_STATUSES } from '@/lib/constants';
import type { OrderStatus } from '@/types';

const statusColorMap: Record<string, 'default' | 'success' | 'danger' | 'warning' | 'secondary'> = {
  warning: 'warning',
  info: 'default',
  primary: 'default',
  success: 'success',
  danger: 'danger',
};

function getStatusBadge(status: OrderStatus) {
  const statusConfig = ORDER_STATUSES.find((s) => s.value === status);
  const label = statusConfig?.label || status;
  const variant = statusConfig ? statusColorMap[statusConfig.color] || 'secondary' : 'secondary';
  return { label, variant };
}

export default function OrdersPage() {
  const router = useRouter();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const [page, setPage] = useState(1);
  const { orders, total, totalPages, isLoading, error } = useOrders(page);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/login?redirect=/orders');
    }
  }, [authLoading, isAuthenticated, router]);

  if (authLoading) {
    return (
      <Container className="py-8">
        <div className="flex items-center justify-center py-20">
          <LoadingSpinner size="lg" />
        </div>
      </Container>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  const breadcrumbs = [
    { label: 'Acasa', href: '/' },
    { label: 'Comenzile mele' },
  ];

  return (
    <Container className="py-8">
      <Breadcrumbs items={breadcrumbs} />

      <h1 className="mt-6 text-3xl font-bold text-slate-900">
        Comenzile mele
      </h1>
      {!isLoading && (
        <p className="mt-1 text-sm text-slate-500">
          {total} {total === 1 ? 'comanda' : 'comenzi'}
        </p>
      )}

      <div className="mt-8">
        {error && (
          <ErrorMessage message={error} />
        )}

        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <LoadingSpinner size="lg" />
          </div>
        ) : orders.length === 0 ? (
          <EmptyState
            icon={Package}
            title="Nicio comanda"
            description="Nu ai plasat inca nicio comanda. Descopera produsele noastre si plaseaza prima comanda!"
            actionLabel="Vezi produse"
            onAction={() => router.push('/products')}
          />
        ) : (
          <>
            {/* Desktop table view */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">
                      ID Comanda
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">
                      Data
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">
                      Status
                    </th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-slate-500">
                      Total
                    </th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-slate-500">
                      Actiuni
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => {
                    const { label, variant } = getStatusBadge(order.status);
                    return (
                      <tr
                        key={order.id}
                        className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                      >
                        <td className="py-4 px-4">
                          <span className="font-mono text-sm text-slate-700">
                            {order.id.substring(0, 8)}...
                          </span>
                        </td>
                        <td className="py-4 px-4 text-sm text-slate-600">
                          {formatDate(order.createdAt)}
                        </td>
                        <td className="py-4 px-4">
                          <Badge variant={variant}>{label}</Badge>
                        </td>
                        <td className="py-4 px-4 text-right text-sm font-semibold text-slate-900">
                          {formatCurrency(order.totalAmount)}
                        </td>
                        <td className="py-4 px-4 text-right">
                          <Link href={`/orders/${order.id}`}>
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                              Vezi detalii
                            </Button>
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile card view */}
            <div className="md:hidden space-y-4">
              {orders.map((order) => {
                const { label, variant } = getStatusBadge(order.status);
                return (
                  <Card key={order.id}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-mono text-sm text-slate-700">
                          #{order.id.substring(0, 8)}
                        </span>
                        <Badge variant={variant}>{label}</Badge>
                      </div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm text-slate-500">
                          {formatDate(order.createdAt)}
                        </span>
                        <span className="text-sm font-semibold text-slate-900">
                          {formatCurrency(order.totalAmount)}
                        </span>
                      </div>
                      <Link href={`/orders/${order.id}`}>
                        <Button variant="outline" size="sm" className="w-full">
                          <Eye className="h-4 w-4" />
                          Vezi detalii
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-8 flex items-center justify-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => p - 1)}
                >
                  Anterior
                </Button>
                <span className="text-sm text-slate-600 px-4">
                  Pagina {page} din {totalPages}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Urmator
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </Container>
  );
}
