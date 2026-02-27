'use client';

import { AlertTriangle } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-md w-full bg-white rounded-2xl shadow-soft p-8">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center">
            <AlertTriangle className="w-8 h-8 text-red-500" />
          </div>
        </div>

        <h1 className="text-2xl font-bold text-slate-900 mb-2">
          A aparut o eroare
        </h1>

        <p className="text-slate-500 mb-6">
          {error.message || 'Ceva nu a functionat corect. Te rugam sa incerci din nou.'}
        </p>

        <button
          onClick={reset}
          className="inline-flex items-center justify-center px-6 py-3 bg-primary text-white font-medium rounded-xl hover:bg-primary-dark transition-colors duration-200"
        >
          Incearca din nou
        </button>
      </div>
    </div>
  );
}
