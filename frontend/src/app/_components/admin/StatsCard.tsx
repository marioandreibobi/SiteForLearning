'use client';

import React from 'react';
import type { LucideIcon } from 'lucide-react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { Card } from '@/components/ui';
import { cn } from '@/lib/utils';

interface StatsCardProps {
  icon: LucideIcon;
  title: string;
  value: string | number;
  change?: number;
  changeType?: 'positive' | 'negative';
}

export function StatsCard({ icon: Icon, title, value, change, changeType }: StatsCardProps) {
  return (
    <Card className="p-6">
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="text-2xl font-bold text-slate-900">{value}</p>
          {change !== undefined && changeType && (
            <div className="flex items-center gap-1">
              {changeType === 'positive' ? (
                <TrendingUp className="h-4 w-4 text-green-600" />
              ) : (
                <TrendingDown className="h-4 w-4 text-red-600" />
              )}
              <span
                className={cn(
                  'text-sm font-medium',
                  changeType === 'positive' ? 'text-green-600' : 'text-red-600',
                )}
              >
                {changeType === 'positive' ? '+' : ''}
                {change}%
              </span>
              <span className="text-sm text-slate-400">vs luna trecuta</span>
            </div>
          )}
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50">
          <Icon className="h-6 w-6 text-[#2563EB]" />
        </div>
      </div>
    </Card>
  );
}
