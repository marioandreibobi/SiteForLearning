'use client';

import React from 'react';
import { Badge } from '@/components/ui';
import type { BadgeProps } from '@/components/ui';
import { ORDER_STATUSES, PAYMENT_STATUSES } from '@/lib/constants';

interface StatusBadgeProps {
  status: string;
  type: 'order' | 'payment';
}

const colorToVariant: Record<string, BadgeProps['variant']> = {
  warning: 'warning',
  info: 'default',
  primary: 'default',
  success: 'success',
  danger: 'danger',
};

export function StatusBadge({ status, type }: StatusBadgeProps) {
  const statuses = type === 'order' ? ORDER_STATUSES : PAYMENT_STATUSES;
  const found = statuses.find((s) => s.value === status);

  if (!found) {
    return <Badge variant="secondary">{status}</Badge>;
  }

  const variant = colorToVariant[found.color] || 'secondary';

  return <Badge variant={variant}>{found.label}</Badge>;
}
