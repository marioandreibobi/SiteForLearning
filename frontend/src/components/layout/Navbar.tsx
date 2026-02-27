'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search, ShoppingCart, User, Menu, ChevronDown, LogOut, Package, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';
import { APP_NAME } from '@/lib/constants';
import { generateInitials } from '@/lib/utils';
import { useAuthContext } from '@/contexts';
import { useCartContext } from '@/contexts';
import { useUIContext } from '@/contexts';
import { Container } from './Container';
import { Avatar, DropdownMenu, Button } from '@/components/ui';
import { Role } from '@/types';

export function Navbar() {
  const { user, isAuthenticated, logout } = useAuthContext();
  const { totalItems } = useCartContext();
  const { toggleMobileMenu } = useUIContext();
  const router = useRouter();

  const userMenuItems = [
    {
      label: 'Profil',
      onClick: () => router.push('/profile'),
      icon: <User className="h-4 w-4" />,
    },
    {
      label: 'Comenzi',
      onClick: () => router.push('/orders'),
      icon: <Package className="h-4 w-4" />,
    },
    ...(user?.role === Role.ADMIN
      ? [
          {
            label: 'Admin',
            onClick: () => router.push('/admin'),
            icon: <Settings className="h-4 w-4" />,
          },
        ]
      : []),
    {
      label: 'Logout',
      onClick: logout,
      icon: <LogOut className="h-4 w-4" />,
    },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200">
      <Container>
        <div className="flex items-center justify-between h-16">
          {/* Left - Logo */}
          <div className="flex items-center gap-8">
            <Link href="/" className="text-xl font-bold text-slate-900">
              {APP_NAME}
            </Link>

            {/* Center - Nav Links (desktop) */}
            <nav className="hidden md:flex items-center gap-6">
              <Link
                href="/products"
                className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
              >
                Produse
              </Link>
              <Link
                href="/categories"
                className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
              >
                Categorii
              </Link>
            </nav>
          </div>

          {/* Right - Actions */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <button
              type="button"
              onClick={() => router.push('/products?focus=search')}
              className="hidden sm:flex items-center justify-center w-10 h-10 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              aria-label="Cauta"
            >
              <Search className="h-5 w-5" />
            </button>

            {/* Cart */}
            <Link
              href="/cart"
              className="relative flex items-center justify-center w-10 h-10 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              aria-label="Cos de cumparaturi"
            >
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 flex items-center justify-center h-5 min-w-[20px] px-1 rounded-full bg-[#2563EB] text-white text-xs font-medium">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* User Menu */}
            {isAuthenticated && user ? (
              <DropdownMenu
                trigger={
                  <div className="flex items-center gap-2">
                    <Avatar
                      alt={`${user.firstName} ${user.lastName}`}
                      fallback={generateInitials(user.firstName, user.lastName)}
                      size="sm"
                    />
                    <ChevronDown className="hidden sm:block h-4 w-4 text-slate-400" />
                  </div>
                }
                items={userMenuItems}
              />
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Link href="/login">
                  <Button variant="ghost" size="sm">
                    Conectare
                  </Button>
                </Link>
                <Link href="/register">
                  <Button size="sm">
                    Inregistrare
                  </Button>
                </Link>
              </div>
            )}

            {/* Mobile hamburger */}
            <button
              type="button"
              onClick={toggleMobileMenu}
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              aria-label="Meniu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </Container>
    </header>
  );
}
