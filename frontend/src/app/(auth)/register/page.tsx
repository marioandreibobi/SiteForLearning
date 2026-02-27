import type { Metadata } from 'next';
import Link from 'next/link';
import { RegisterForm } from '@/components/forms';

export const metadata: Metadata = {
  title: 'Inregistrare',
};

export default function RegisterPage() {
  return (
    <div>
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Creeaza un cont</h1>
        <p className="text-slate-500 mt-1">
          Inregistreaza-te pentru a incepe cumparaturile
        </p>
      </div>

      <RegisterForm />

      <p className="mt-6 text-center text-sm text-slate-500">
        Ai deja un cont?{' '}
        <Link
          href="/login"
          className="text-primary font-medium hover:text-primary-dark transition-colors"
        >
          Conecteaza-te
        </Link>
      </p>
    </div>
  );
}
