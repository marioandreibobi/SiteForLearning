'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Package, MapPin, CreditCard, XCircle } from 'lucide-react';
import { Container } from '@/components/layout';
import { Breadcrumbs } from '@/components/layout';
import { Button, Badge, Card, CardHeader, CardContent, Separator } from '@/components/ui';
import { LoadingSpinner, ErrorMessage } from '@/components/shared';
import { useAuth } from '@/hooks';
import { orderService } from '@/services';
import { formatDate, formatCurrency } from '@/lib/format';
import { ORDER_STATUSES } from '@/lib/constants';
import type { Order, OrderStatus } from '@/types';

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

export default function OrderDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const { isAuthenticated, isLoading: authLoading } = useAuth();

  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isCancelling, setIsCancelling] = useState(false);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push(`/login?redirect=/orders/${id}`);
    }
  }, [authLoading, isAuthenticated, router, id]);

  useEffect(() => {
    if (!isAuthenticated) return;

    let cancelled = false;

    const fetchOrder = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const data = await orderService.getOrder(id);
        if (!cancelled) {
          setOrder(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'A aparut o eroare la incarcarea comenzii');
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    fetchOrder();

    return () => {
      cancelled = true;
    };
  }, [id, isAuthenticated]);

  const handleCancelOrder = async () => {
    if (!order) return;

    const confirmed = window.confirm('Esti sigur ca doresti sa anulezi aceasta comanda?');
    if (!confirmed) return;

    setIsCancelling(true);
    try {
      await orderService.cancelOrder(order.id);
      setOrder((prev) => prev ? { ...prev, status: 'CANCELLED' as OrderStatus } : null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'A aparut o eroare la anularea comenzii');
    } finally {
      setIsCancelling(false);
    }
  };

  if (authLoading || (!isAuthenticated)) {
    return (
      <Container className="py-8">
        <div className="flex items-center justify-center py-20">
          <LoadingSpinner size="lg" />
        </div>
      </Container>
    );
  }

  if (isLoading) {
    return (
      <Container className="py-8">
        <div className="flex items-center justify-center py-20">
          <LoadingSpinner size="lg" />
        </div>
      </Container>
    );
  }

  if (error && !order) {
    return (
      <Container className="py-8">
        <ErrorMessage message={error} />
      </Container>
    );
  }

  if (!order) {
    return (
      <Container className="py-8">
        <ErrorMessage message="Comanda nu a fost gasita" />
      </Container>
    );
  }

  const { label: statusLabel, variant: statusVariant } = getStatusBadge(order.status);
  const subtotal = order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const breadcrumbs = [
    { label: 'Acasa', href: '/' },
    { label: 'Comenzile mele', href: '/orders' },
    { label: `Comanda #${order.id.substring(0, 8)}` },
  ];

  return (
    <Container className="py-8">
      <Breadcrumbs items={breadcrumbs} />

      {/* Header */}
      <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-slate-900">
              Comanda #{order.id.substring(0, 8)}
            </h1>
            <Badge variant={statusVariant}>{statusLabel}</Badge>
          </div>
          <p className="mt-1 text-sm text-slate-500">
            Plasata pe {formatDate(order.createdAt)}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/orders">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4" />
              Inapoi la comenzi
            </Button>
          </Link>

          {order.status === 'PENDING' && (
            <Button
              variant="danger"
              size="sm"
              onClick={handleCancelOrder}
              isLoading={isCancelling}
            >
              <XCircle className="h-4 w-4" />
              Anuleaza comanda
            </Button>
          )}
        </div>
      </div>

      {error && (
        <div className="mt-4">
          <ErrorMessage message={error} />
        </div>
      )}

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Order items */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Package className="h-5 w-5 text-slate-500" />
                <h2 className="text-lg font-semibold text-slate-900">
                  Produse comandate
                </h2>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 py-3 border-b border-slate-100 last:border-0"
                  >
                    {/* Product image */}
                    <div className="w-16 h-16 flex-shrink-0 rounded-xl overflow-hidden bg-slate-100">
                      {item.product.images?.[0] ? (
                        <Image
                          src={item.product.images[0]}
                          alt={item.product.name}
                          width={64}
                          height={64}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Package className="h-6 w-6 text-slate-300" />
                        </div>
                      )}
                    </div>

                    {/* Product details */}
                    <div className="flex-1 min-w-0">
                      <Link
                        href={`/products/${item.productId}`}
                        className="text-sm font-medium text-slate-900 hover:text-[#2563EB] transition-colors truncate block"
                      >
                        {item.product.name}
                      </Link>
                      <p className="text-sm text-slate-500 mt-0.5">
                        {item.quantity} x {formatCurrency(item.price)}
                      </p>
                    </div>

                    {/* Item total */}
                    <div className="text-sm font-semibold text-slate-900 flex-shrink-0">
                      {formatCurrency(item.quantity * item.price)}
                    </div>
                  </div>
                ))}
              </div>

              <Separator className="my-4" />

              {/* Totals */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Subtotal</span>
                  <span className="text-slate-900">{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Livrare</span>
                  <span className="text-green-600 font-medium">Gratuita</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span className="text-slate-900">Total</span>
                  <span className="text-slate-900">{formatCurrency(order.totalAmount)}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right: Order info */}
        <div className="space-y-6">
          {/* Shipping address */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-slate-500" />
                <h3 className="text-sm font-semibold text-slate-900">
                  Adresa de livrare
                </h3>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-700 whitespace-pre-line">
                {order.shippingAddress}
              </p>
            </CardContent>
          </Card>

          {/* Payment method */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-slate-500" />
                <h3 className="text-sm font-semibold text-slate-900">
                  Metoda de plata
                </h3>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-700">
                {order.paymentMethod === 'card' ? 'Card bancar' : 'Ramburs la livrare'}
              </p>
              <div className="mt-2">
                <Badge
                  variant={order.paymentStatus === 'PAID' ? 'success' : order.paymentStatus === 'FAILED' ? 'danger' : 'warning'}
                >
                  {order.paymentStatus === 'PAID' ? 'Platit' :
                   order.paymentStatus === 'FAILED' ? 'Esuat' :
                   order.paymentStatus === 'REFUNDED' ? 'Rambursat' : 'In asteptare'}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Container>
  );
}
