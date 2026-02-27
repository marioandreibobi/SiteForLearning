'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { User, LogOut } from 'lucide-react';
import { useAuthContext } from '@/contexts';
import { generateInitials } from '@/lib/utils';
import { Avatar, DropdownMenu } from '@/components/ui';
import { Breadcrumbs } from './Breadcrumbs';

interface AdminHeaderProps {
  breadcrumbs?: { label: string; href?: string }[];
}

export function AdminHeader({ breadcrumbs = [] }: AdminHeaderProps) {
  const { user, logout } = useAuthContext();
  const router = useRouter();

  const userMenuItems = [
    {
      label: 'Profil',
      onClick: () => router.push('/profile'),
      icon: <User className="h-4 w-4" />,
    },
    {
      label: 'Inapoi la magazin',
      onClick: () => router.push('/'),
    },
    {
      label: 'Logout',
      onClick: logout,
      icon: <LogOut className="h-4 w-4" />,
    },
  ];

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200 h-16">
      <div className="flex items-center justify-between h-full px-6">
        {/* Left - Breadcrumbs */}
        <Breadcrumbs items={breadcrumbs} />

        {/* Right - User */}
        <div className="flex items-center gap-3">
          {user && (
            <DropdownMenu
              trigger={
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-slate-700 hidden sm:block">
                    {user.firstName} {user.lastName}
                  </span>
                  <Avatar
                    alt={`${user.firstName} ${user.lastName}`}
                    fallback={generateInitials(user.firstName, user.lastName)}
                    size="sm"
                  />
                </div>
              }
              items={userMenuItems}
            />
          )}
        </div>
      </div>
    </header>
  );
}
