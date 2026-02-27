import * as React from 'react';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export type ToastType = 'success' | 'error' | 'info';

export interface ToastProps {
  message: string;
  type?: ToastType;
  onClose: () => void;
}

const toastStyles: Record<ToastType, string> = {
  success: 'border-l-green-500',
  error: 'border-l-red-500',
  info: 'border-l-[#2563EB]',
};

const toastIcons: Record<ToastType, React.ReactNode> = {
  success: <CheckCircle className="h-5 w-5 text-green-500" aria-hidden="true" />,
  error: <XCircle className="h-5 w-5 text-red-500" aria-hidden="true" />,
  info: <Info className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />,
};

function Toast({ message, type = 'info', onClose }: ToastProps) {
  return (
    <div
      className={cn(
        'flex items-start gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-lg',
        'border-l-4',
        'animate-in slide-in-from-right-full fade-in duration-300',
        toastStyles[type],
      )}
      role="alert"
      aria-live="assertive"
    >
      <span className="mt-0.5 flex-shrink-0">{toastIcons[type]}</span>
      <p className="flex-1 text-sm text-slate-700">{message}</p>
      <button
        onClick={onClose}
        className="flex-shrink-0 rounded-lg p-0.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
        aria-label="Dismiss notification"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

Toast.displayName = 'Toast';

export { Toast };
