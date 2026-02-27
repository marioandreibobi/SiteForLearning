'use client';

import { useState, useEffect } from 'react';
import type { Product, ProductQuery } from '@/types';
import productService from '@/services/productService';

interface UseProductsReturn {
  products: Product[];
  total: number;
  totalPages: number;
  isLoading: boolean;
  error: string | null;
}

export function useProducts(query: ProductQuery): UseProductsReturn {
  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const fetchProducts = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await productService.getProducts(query);
        if (!cancelled) {
          setProducts(response.data);
          setTotal(response.total);
          setTotalPages(response.totalPages);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'A aparut o eroare la incarcarea produselor');
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    fetchProducts();

    return () => {
      cancelled = true;
    };
  }, [
    query.page,
    query.limit,
    query.category,
    query.search,
    query.minPrice,
    query.maxPrice,
    query.sortBy,
    query.sortOrder,
  ]);

  return { products, total, totalPages, isLoading, error };
}
