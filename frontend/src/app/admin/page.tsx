'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Package, ShoppingBag, DollarSign, Users, Plus, ArrowRight } from 'lucide-react';
import { Card, CardHeader, CardContent, Button } from '@/components/ui';
import { LoadingSpinner, ErrorMessage } from '@/components/shared';
import { StatsCard } from '@/app/_components/admin/StatsCard';
import { OrdersTable } from '@/app/_components/admin/OrdersTable';
import { RevenueChart } from '@/app/_components/admin/RevenueChart';
import { formatCurrency } from '@/lib/format';
import productService from '@/services/productService';
import orderService from '@/services/orderService';
import type { Order } from '@/types';

interface DashboardStats {
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number;
  newUsers: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    newUsers: 0,
  });
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const revenueData = [
    { label: 'Luni', value: 1250 },
    { label: 'Marti', value: 1890 },
    { label: 'Miercuri', value: 2100 },
    { label: 'Joi', value: 1680 },
    { label: 'Vineri', value: 2450 },
    { label: 'Sambata', value: 3200 },
    { label: 'Duminica', value: 2800 },
  ];

  useEffect(() => {
    const fetchDashboardData = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const [productsRes, ordersRes] = await Promise.all([
          productService.getProducts({ page: 1, limit: 1 }),
          orderService.getAdminOrders(1, 5),
        ]);

        const totalRevenue = ordersRes.data.reduce(
          (sum, order) => sum + order.totalAmount,
          0,
        );

        setStats({
          totalProducts: productsRes.total,
          totalOrders: ordersRes.total,
          totalRevenue,
          newUsers: 24,
        });

        setRecentOrders(ordersRes.data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'A aparut o eroare la incarcarea dashboard-ului',
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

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

  return (
    <div className="space-y-8">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="mt-1 text-sm text-slate-500">
          Privire de ansamblu asupra magazinului tau
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          icon={Package}
          title="Total Produse"
          value={stats.totalProducts}
          change={12}
          changeType="positive"
        />
        <StatsCard
          icon={ShoppingBag}
          title="Total Comenzi"
          value={stats.totalOrders}
          change={8}
          changeType="positive"
        />
        <StatsCard
          icon={DollarSign}
          title="Venit Total"
          value={formatCurrency(stats.totalRevenue)}
          change={15}
          changeType="positive"
        />
        <StatsCard
          icon={Users}
          title="Utilizatori Noi"
          value={stats.newUsers}
          change={-3}
          changeType="negative"
        />
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Recent Orders */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">
                Comenzi recente
              </h2>
              <Link href="/admin/orders">
                <Button variant="ghost" size="sm">
                  Vezi toate
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            {recentOrders.length > 0 ? (
              <OrdersTable orders={recentOrders} showCustomer />
            ) : (
              <p className="py-8 text-center text-sm text-slate-500">
                Nu exista comenzi recente.
              </p>
            )}
          </CardContent>
        </Card>

        {/* Revenue Chart + Quick Actions */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <h2 className="text-lg font-semibold text-slate-900">
                Venituri (ultimele 7 zile)
              </h2>
            </CardHeader>
            <CardContent>
              <RevenueChart data={revenueData} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="text-lg font-semibold text-slate-900">
                Actiuni rapide
              </h2>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link href="/admin/products/new" className="block">
                <Button variant="outline" className="w-full justify-start">
                  <Plus className="h-4 w-4" />
                  Adauga produs nou
                </Button>
              </Link>
              <Link href="/admin/orders" className="block">
                <Button variant="outline" className="w-full justify-start">
                  <ShoppingBag className="h-4 w-4" />
                  Gestioneaza comenzi
                </Button>
              </Link>
              <Link href="/admin/users" className="block">
                <Button variant="outline" className="w-full justify-start">
                  <Users className="h-4 w-4" />
                  Gestioneaza utilizatori
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
