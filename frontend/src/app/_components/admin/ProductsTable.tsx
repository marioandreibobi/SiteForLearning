'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Pencil, Trash2 } from 'lucide-react';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  Button,
  Badge,
} from '@/components/ui';
import { formatCurrency } from '@/lib/format';
import type { Product } from '@/types';

interface ProductsTableProps {
  products: Product[];
  onDelete: (id: string) => void;
}

export function ProductsTable({ products, onDelete }: ProductsTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Produs</TableHead>
          <TableHead>Categorie</TableHead>
          <TableHead>Pret</TableHead>
          <TableHead>Stoc</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Actiuni</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {products.map((product) => (
          <TableRow key={product.id}>
            <TableCell>
              <div className="flex items-center gap-3">
                <div className="relative h-10 w-10 flex-shrink-0 overflow-hidden rounded-lg bg-slate-100">
                  {product.images[0] ? (
                    <Image
                      src={product.images[0]}
                      alt={product.name}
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
                <span className="font-medium text-slate-900">{product.name}</span>
              </div>
            </TableCell>
            <TableCell className="text-slate-600">{product.category}</TableCell>
            <TableCell className="font-medium">{formatCurrency(product.price)}</TableCell>
            <TableCell>
              <span
                className={
                  product.stock <= 5
                    ? 'font-medium text-red-600'
                    : 'text-slate-700'
                }
              >
                {product.stock}
              </span>
            </TableCell>
            <TableCell>
              <Badge variant={product.isActive ? 'success' : 'secondary'}>
                {product.isActive ? 'Activ' : 'Inactiv'}
              </Badge>
            </TableCell>
            <TableCell className="text-right">
              <div className="flex items-center justify-end gap-1">
                <Link href={`/admin/products/${product.id}`}>
                  <Button variant="ghost" size="sm">
                    <Pencil className="h-4 w-4" />
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDelete(product.id)}
                  className="text-red-600 hover:bg-red-50 hover:text-red-700"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
