'use client';

import React from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUIContext } from '@/contexts';
import { useAuthContext } from '@/contexts';

const mobileNavLinks = [
  { label: 'Acasa', href: '/' },
  { label: 'Produse', href: '/products' },
  { label: 'Cos', href: '/cart' },
  { label: 'Comenzi', href: '/orders' },
  { label: 'Cont', href: '/profile' },
];

export function MobileNav() {
  const { isMobileMenuOpen, toggleMobileMenu } = useUIContext();
  const { isAuthenticated } = useAuthContext();

  if (!isMobileMenuOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* Dark overlay */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={toggleMobileMenu}
        aria-hidden="true"
      />

      {/* White panel */}
      <div className={cn(
        'absolute left-0 top-0 h-full w-80 bg-white shadow-xl',
        'transform transition-transform duration-300 ease-in-out',
      )}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-200">
          <span className="text-lg font-semibold text-slate-900">Meniu</span>
          <button
            type="button"
            onClick={toggleMobileMenu}
            className="flex items-center justify-center w-10 h-10 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            aria-label="Inchide meniu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Links */}
        <nav className="p-4">
          <ul className="space-y-1">
            {mobileNavLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={toggleMobileMenu}
                  className="flex items-center px-4 py-3 text-sm font-medium text-slate-700 rounded-xl hover:bg-slate-100 transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Auth links for unauthenticated users */}
          {!isAuthenticated && (
            <div className="mt-6 pt-6 border-t border-slate-200 space-y-2">
              <Link
                href="/login"
                onClick={toggleMobileMenu}
                className="flex items-center justify-center w-full px-4 py-3 text-sm font-medium text-slate-700 rounded-xl border border-slate-300 hover:bg-slate-50 transition-colors"
              >
                Conectare
              </Link>
              <Link
                href="/register"
                onClick={toggleMobileMenu}
                className="flex items-center justify-center w-full px-4 py-3 text-sm font-medium text-white rounded-xl bg-[#2563EB] hover:bg-blue-700 transition-colors"
              >
                Inregistrare
              </Link>
            </div>
          )}
        </nav>
      </div>
    </div>
  );
}
