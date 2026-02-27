'use client';

import Link from 'next/link';
import { Monitor, Headphones, Keyboard, Watch, Gamepad2 } from 'lucide-react';
import { Container, Section } from '@/components/layout';
import { cn } from '@/lib/utils';

const categories = [
  { name: 'Electronics', icon: Monitor, slug: 'Electronics' },
  { name: 'Audio', icon: Headphones, slug: 'Audio' },
  { name: 'Peripherals', icon: Keyboard, slug: 'Peripherals' },
  { name: 'Accessories', icon: Watch, slug: 'Accessories' },
  { name: 'Gaming', icon: Gamepad2, slug: 'Gaming' },
] as const;

export default function CategoriesSection() {
  return (
    <Section
      title="Categorii Populare"
      subtitle="Gaseste produsele potrivite pentru tine"
    >
      <Container>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5 md:gap-6">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.slug}
                href={`/products?category=${category.slug}`}
                className={cn(
                  'group flex flex-col items-center gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm',
                  'transition-all duration-200',
                  'hover:border-[#2563EB]/30 hover:shadow-md',
                )}
              >
                <div
                  className={cn(
                    'flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50',
                    'transition-colors duration-200 group-hover:bg-[#2563EB]/10',
                  )}
                >
                  <Icon className="h-7 w-7 text-[#2563EB]" />
                </div>
                <span className="text-sm font-medium text-slate-700 group-hover:text-[#2563EB]">
                  {category.name}
                </span>
              </Link>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
