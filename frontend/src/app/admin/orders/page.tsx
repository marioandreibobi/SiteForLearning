'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { ShoppingBag, Filter } from 'lucide-react';
import { Card, Select, Pagination } from '@/components/ui';
import { LoadingSpinner, ErrorMessage, EmptyState } from '@/components/shared';
import { OrdersTable } from '@/app/_components/admin/OrdersTable';
import { ORDER_STATUSES } from '@/lib/constants';
import orderService from '@/services/orderService';
import type { Order } from '@/types';

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchOrders = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await orderService.getAdminOrders(
        page,
        10,
        statusFilter || undefined,
      );
      setOrders(response.data);
      setTotal(response.total);
      setTotalPages(response.totalPages);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'A aparut o eroare la incarcarea comenzilor',
      );
    } finally {
      setIsLoading(false);
    }
  }, [page, statusFilter]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const statusOptions = [
    { value: '', label: 'Toate statusurile' },
    ...ORDER_STATUSES.map((s) => ({ value: s.value, label: s.label })),
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Comenzi</h1>
        <p className="mt-1 text-sm text-slate-500">
          Gestioneaza comenzile din magazin ({total} total)
        </p>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex items-center gap-4">
          <Filter className="h-4 w-4 text-slate-400" />
          <div className="w-64">
            <Select
              options={statusOptions}
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              placeholder="Filtreaza dupa status"
            />
          </div>
        </div>
      </Card>

      {/* Content */}
      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <LoadingSpinner size="lg" />
        </div>
      ) : error ? (
        <ErrorMessage message={error} onRetry={fetchOrders} />
      ) : orders.length === 0 ? (
        <EmptyState
          icon={ShoppingBag}
          title="Nicio comanda gasita"
          description={
            statusFilter
              ? 'Nu exista comenzi cu statusul selectat.'
              : 'Nu exista comenzi in magazin inca.'
          }
        />
      ) : (
        <>
          <Card>
            <OrdersTable orders={orders} showCustomer />
          </Card>

          {totalPages > 1 && (
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          )}
        </>
      )}
    </div>
  );
}
