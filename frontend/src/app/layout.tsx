import type { Metadata } from 'next';
import './globals.css';

import { UIProvider } from '@/contexts';
import { AuthProvider } from '@/contexts';
import { CartProvider } from '@/contexts';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: {
    default: 'TechShop - Magazin Online de Electronice',
    template: '%s | TechShop',
  },
  description:
    'Descopera cele mai noi produse electronice la preturi competitive. Laptopuri, telefoane, accesorii si multe altele cu livrare rapida in toata Romania.',
  keywords: [
    'magazin online',
    'electronice',
    'laptopuri',
    'telefoane',
    'accesorii',
    'gaming',
    'techshop',
  ],
  authors: [{ name: 'TechShop' }],
  openGraph: {
    type: 'website',
    locale: 'ro_RO',
    siteName: 'TechShop',
    title: 'TechShop - Magazin Online de Electronice',
    description:
      'Descopera cele mai noi produse electronice la preturi competitive.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ro">
      <body className="min-h-screen antialiased">
        <UIProvider>
          <AuthProvider>
            <CartProvider>
              <Toaster>
                {children}
              </Toaster>
            </CartProvider>
          </AuthProvider>
        </UIProvider>
      </body>
    </html>
  );
}
