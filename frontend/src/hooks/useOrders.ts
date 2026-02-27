'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Order } from '@/types';
import orderService from '@/services/orderService';

interface UseOrdersReturn {
  orders: Order[];
  total: number;
  totalPages: number;
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useOrders(page: number = 1): UseOrdersReturn {
  const [orders, setOrders] = useState<Order[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const refetch = useCallback(() => {
    setRefreshKey((prev) => prev + 1);
  }, []);

  useEffect(() => {
    let cancelled = false;

    const fetchOrders = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await orderService.getOrders(page);
        if (!cancelled) {
          setOrders(response.data);
          setTotal(response.total);
          setTotalPages(response.totalPages);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'A aparut o eroare la incarcarea comenzilor');
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    fetchOrders();

    return () => {
      cancelled = true;
    };
  }, [page, refreshKey]);

  return { orders, total, totalPages, isLoading, error, refetch };
}
