import Link from 'next/link';
import { APP_NAME } from '@/lib/constants';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background-alt flex flex-col items-center justify-center px-4">
      <div className="mb-8">
        <Link
          href="/"
          className="text-2xl font-bold text-primary hover:text-primary-dark transition-colors"
        >
          {APP_NAME}
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-soft p-8 w-full max-w-md">
        {children}
      </div>

      <p className="mt-6 text-sm text-slate-400">
        &copy; {new Date().getFullYear()} {APP_NAME}. Toate drepturile rezervate.
      </p>
    </div>
  );
}
