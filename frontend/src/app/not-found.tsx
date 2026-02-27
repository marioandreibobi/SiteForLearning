import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-8xl font-bold text-slate-200">404</h1>

        <h2 className="text-2xl font-bold text-slate-900 mt-4 mb-2">
          Pagina nu a fost gasita
        </h2>

        <p className="text-slate-500 mb-8 max-w-md mx-auto">
          Ne pare rau, pagina pe care o cauti nu exista sau a fost mutata.
          Verifica adresa URL sau intoarce-te la pagina principala.
        </p>

        <Link
          href="/"
          className="inline-flex items-center justify-center px-6 py-3 bg-primary text-white font-medium rounded-xl hover:bg-primary-dark transition-colors duration-200"
        >
          Inapoi la pagina principala
        </Link>
      </div>
    </div>
  );
}
