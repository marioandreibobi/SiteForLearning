'use client';

import * as React from 'react';
import {
  Info,
  CheckCircle,
  AlertTriangle,
  XCircle,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const alertVariants = {
  info: {
    container: 'border-blue-200 bg-blue-50 text-blue-800',
    icon: <Info className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />,
  },
  success: {
    container: 'border-green-200 bg-green-50 text-green-800',
    icon: <CheckCircle className="h-5 w-5 text-green-600" aria-hidden="true" />,
  },
  warning: {
    container: 'border-yellow-200 bg-yellow-50 text-yellow-800',
    icon: (
      <AlertTriangle className="h-5 w-5 text-yellow-600" aria-hidden="true" />
    ),
  },
  error: {
    container: 'border-red-200 bg-red-50 text-red-800',
    icon: <XCircle className="h-5 w-5 text-red-600" aria-hidden="true" />,
  },
};

export interface AlertProps {
  variant?: keyof typeof alertVariants;
  children: React.ReactNode;
  onClose?: () => void;
  className?: string;
}

function Alert({
  variant = 'info',
  children,
  onClose,
  className,
}: AlertProps) {
  const styles = alertVariants[variant];

  return (
    <div
      className={cn(
        'flex items-start gap-3 rounded-xl border px-4 py-3',
        styles.container,
        className,
      )}
      role="alert"
    >
      <span className="mt-0.5 flex-shrink-0">{styles.icon}</span>
      <div className="flex-1 text-sm">{children}</div>
      {onClose && (
        <button
          onClick={onClose}
          className="flex-shrink-0 rounded-lg p-0.5 opacity-70 transition-opacity hover:opacity-100"
          aria-label="Dismiss alert"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

Alert.displayName = 'Alert';

export { Alert, alertVariants };
