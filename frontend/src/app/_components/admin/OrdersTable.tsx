'use client';

import React from 'react';
import Link from 'next/link';
import { Eye } from 'lucide-react';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  Button,
} from '@/components/ui';
import { StatusBadge } from './StatusBadge';
import { formatDate, formatCurrency } from '@/lib/format';
import type { Order } from '@/types';

interface OrdersTableProps {
  orders: Order[];
  showCustomer?: boolean;
}

export function OrdersTable({ orders, showCustomer = true }: OrdersTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>ID Comanda</TableHead>
          {showCustomer && <TableHead>Client</TableHead>}
          <TableHead>Data</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Total</TableHead>
          <TableHead>Plata</TableHead>
          <TableHead className="text-right">Actiuni</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {orders.map((order) => (
          <TableRow key={order.id}>
            <TableCell className="font-medium">
              #{order.id.slice(0, 8)}
            </TableCell>
            {showCustomer && (
              <TableCell className="text-slate-600">
                {order.userId}
              </TableCell>
            )}
            <TableCell className="text-slate-600">
              {formatDate(order.createdAt)}
            </TableCell>
            <TableCell>
              <StatusBadge status={order.status} type="order" />
            </TableCell>
            <TableCell className="font-medium">
              {formatCurrency(order.totalAmount)}
            </TableCell>
            <TableCell>
              <StatusBadge status={order.paymentStatus} type="payment" />
            </TableCell>
            <TableCell className="text-right">
              <Link href={`/admin/orders/${order.id}`}>
                <Button variant="ghost" size="sm">
                  <Eye className="h-4 w-4" />
                  Detalii
                </Button>
              </Link>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
