import type { Metadata } from 'next';
import Link from 'next/link';
import { LoginForm } from '@/components/forms';

export const metadata: Metadata = {
  title: 'Conectare',
};

export default function LoginPage() {
  return (
    <div>
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Conectare</h1>
        <p className="text-slate-500 mt-1">Intra in contul tau</p>
      </div>

      <LoginForm />

      <div className="mt-6 text-center space-y-2">
        <Link
          href="/forgot-password"
          className="text-sm text-primary hover:text-primary-dark transition-colors"
        >
          Ai uitat parola?
        </Link>

        <p className="text-sm text-slate-500">
          Nu ai un cont?{' '}
          <Link
            href="/register"
            className="text-primary font-medium hover:text-primary-dark transition-colors"
          >
            Inregistreaza-te
          </Link>
        </p>
      </div>
    </div>
  );
}
