'use client';

import React, { useState, useEffect } from 'react';
import { Users } from 'lucide-react';
import {
  Card,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  Badge,
} from '@/components/ui';
import { LoadingSpinner, ErrorMessage, EmptyState } from '@/components/shared';
import { formatDate } from '@/lib/format';
import { ROLES } from '@/lib/constants';
import { apiGet } from '@/lib/api';
import type { User, Role } from '@/types';

interface UserWithDate extends User {
  createdAt?: string;
}

const roleVariantMap: Record<string, 'default' | 'success' | 'danger' | 'warning' | 'secondary'> = {
  ADMIN: 'danger',
  MANAGER: 'warning',
  CUSTOMER: 'secondary',
};

export default function AdminUsersPage() {
  const [users, setUsers] = useState<UserWithDate[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const data = await apiGet<UserWithDate[]>('/admin/users');
        setUsers(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'A aparut o eroare la incarcarea utilizatorilor',
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const getRoleLabel = (role: Role | string): string => {
    const found = ROLES.find((r) => r.value === role);
    return found ? found.label : String(role);
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Utilizatori</h1>
          <p className="mt-1 text-sm text-slate-500">
            Gestioneaza utilizatorii magazinului
          </p>
        </div>
        <div className="flex items-center justify-center py-20">
          <LoadingSpinner size="lg" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Utilizatori</h1>
        <p className="mt-1 text-sm text-slate-500">
          Gestioneaza utilizatorii magazinului ({users.length} total)
        </p>
      </div>

      {/* Content */}
      {error ? (
        <ErrorMessage message={error} />
      ) : users.length === 0 ? (
        <EmptyState
          icon={Users}
          title="Niciun utilizator gasit"
          description="Nu exista utilizatori inregistrati in sistem."
        />
      ) : (
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nume</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Rol</TableHead>
                <TableHead>Data inregistrarii</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium text-slate-900">
                    {user.firstName} {user.lastName}
                  </TableCell>
                  <TableCell className="text-slate-600">
                    {user.email}
                  </TableCell>
                  <TableCell>
                    <Badge variant={roleVariantMap[user.role] || 'secondary'}>
                      {getRoleLabel(user.role)}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-slate-600">
                    {user.createdAt ? formatDate(user.createdAt) : '-'}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      )}
    </div>
  );
}
