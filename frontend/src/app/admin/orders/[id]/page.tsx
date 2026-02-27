'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Save } from 'lucide-react';
import {
  Button,
  Card,
  CardHeader,
  CardContent,
  Select,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  Separator,
} from '@/components/ui';
import { LoadingSpinner, ErrorMessage } from '@/components/shared';
import { StatusBadge } from '@/app/_components/admin/StatusBadge';
import { ORDER_STATUSES, PAYMENT_STATUSES } from '@/lib/constants';
import { formatDate, formatCurrency } from '@/lib/format';
import orderService from '@/services/orderService';
import type { Order, OrderStatus } from '@/types';

export default function AdminOrderDetailPage() {
  const params = useParams();
  const router = useRouter();
  const orderId = params.id as string;

  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [newStatus, setNewStatus] = useState('');
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [statusError, setStatusError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrder = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const data = await orderService.getOrder(orderId);
        setOrder(data);
        setNewStatus(data.status);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'A aparut o eroare la incarcarea comenzii',
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrder();
  }, [orderId]);

  const handleStatusUpdate = async () => {
    if (!order || newStatus === order.status) return;

    setIsUpdatingStatus(true);
    setStatusError(null);

    try {
      await orderService.updateOrderStatus(orderId, {
        status: newStatus as OrderStatus,
      });
      setOrder({ ...order, status: newStatus as OrderStatus });
    } catch (err) {
      setStatusError(
        err instanceof Error
          ? err.message
          : 'A aparut o eroare la actualizarea statusului',
      );
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  if (!order) {
    return <ErrorMessage message="Comanda nu a fost gasita." />;
  }

  const orderStatusOptions = ORDER_STATUSES.map((s) => ({
    value: s.value,
    label: s.label,
  }));

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center gap-4">
        <Link href="/admin/orders">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4" />
            Inapoi
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Comanda #{order.id.slice(0, 8)}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Plasata pe {formatDate(order.createdAt)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="space-y-6 lg:col-span-2">
          {/* Order Items */}
          <Card>
            <CardHeader>
              <h2 className="text-lg font-semibold text-slate-900">
                Produse comandate
              </h2>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Produs</TableHead>
                    <TableHead className="text-center">Cantitate</TableHead>
                    <TableHead className="text-right">Pret unitar</TableHead>
                    <TableHead className="text-right">Subtotal</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {order.items.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="relative h-10 w-10 flex-shrink-0 overflow-hidden rounded-lg bg-slate-100">
                            {item.product?.images?.[0] ? (
                              <Image
                                src={item.product.images[0]}
                                alt={item.product.name}
                                fill
                                className="object-cover"
                                sizes="40px"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center text-xs text-slate-400">
                                N/A
                              </div>
                            )}
                          </div>
                          <span className="font-medium text-slate-900">
                            {item.product?.name || 'Produs sters'}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        {item.quantity}
                      </TableCell>
                      <TableCell className="text-right">
                        {formatCurrency(item.price)}
                      </TableCell>
                      <TableCell className="text-right font-medium">
                        {formatCurrency(item.price * item.quantity)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              <Separator className="my-4" />

              <div className="flex justify-end">
                <div className="w-64 space-y-2">
                  <div className="flex justify-between text-sm text-slate-600">
                    <span>Subtotal</span>
                    <span>{formatCurrency(order.totalAmount)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-slate-600">
                    <span>Transport</span>
                    <span>{formatCurrency(0)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-base font-semibold text-slate-900">
                    <span>Total</span>
                    <span>{formatCurrency(order.totalAmount)}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Shipping Info */}
          <Card>
            <CardHeader>
              <h2 className="text-lg font-semibold text-slate-900">
                Adresa de livrare
              </h2>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600 whitespace-pre-line">
                {order.shippingAddress}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Order Status */}
          <Card>
            <CardHeader>
              <h2 className="text-lg font-semibold text-slate-900">
                Status comanda
              </h2>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-500">Status curent:</span>
                <StatusBadge status={order.status} type="order" />
              </div>

              <Select
                label="Actualizeaza status"
                options={orderStatusOptions}
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
              />

              {statusError && (
                <ErrorMessage message={statusError} />
              )}

              <Button
                onClick={handleStatusUpdate}
                isLoading={isUpdatingStatus}
                disabled={newStatus === order.status}
                className="w-full"
              >
                <Save className="h-4 w-4" />
                Actualizeaza
              </Button>
            </CardContent>
          </Card>

          {/* Payment Info */}
          <Card>
            <CardHeader>
              <h2 className="text-lg font-semibold text-slate-900">
                Informatii plata
              </h2>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Metoda:</span>
                <span className="text-sm font-medium text-slate-900">
                  {order.paymentMethod}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Status plata:</span>
                <StatusBadge status={order.paymentStatus} type="payment" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Total:</span>
                <span className="text-sm font-bold text-slate-900">
                  {formatCurrency(order.totalAmount)}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Customer Info */}
          <Card>
            <CardHeader>
              <h2 className="text-lg font-semibold text-slate-900">
                Informatii client
              </h2>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">ID client:</span>
                <span className="text-sm font-medium text-slate-900">
                  {order.userId.slice(0, 8)}...
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
