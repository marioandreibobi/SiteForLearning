import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/layout';
import { Button } from '@/components/ui';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-20 md:py-32">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          {/* Left - Copy */}
          <div className="max-w-xl">
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Descopera{' '}
              <span className="bg-gradient-to-r from-[#2563EB] to-blue-400 bg-clip-text text-transparent">
                Tehnologia Viitorului
              </span>
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-slate-500">
              Exploreaza cele mai noi gadgeturi si electronice la preturi
              competitive. Livrare rapida, garantie extinsa si suport dedicat
              pentru fiecare comanda.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link href="/products">
                <Button size="lg">
                  Vezi Produsele
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="#why-choose-us">
                <Button variant="outline" size="lg">
                  Afla Mai Mult
                </Button>
              </Link>
            </div>
          </div>

          {/* Right - Decorative blob */}
          <div className="relative hidden lg:flex lg:items-center lg:justify-center">
            <div
              aria-hidden="true"
              className="absolute h-72 w-72 rounded-full bg-gradient-to-tr from-[#2563EB]/30 to-blue-300/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="absolute -right-10 top-10 h-56 w-56 rounded-full bg-gradient-to-bl from-blue-400/25 to-indigo-300/15 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-8 left-6 h-44 w-44 rounded-full bg-gradient-to-r from-sky-300/20 to-[#2563EB]/10 blur-2xl"
            />
            {/* Central accent circle */}
            <div
              aria-hidden="true"
              className="relative z-10 flex h-48 w-48 items-center justify-center rounded-full border border-blue-200/50 bg-white/60 shadow-lg backdrop-blur-sm"
            >
              <div className="h-24 w-24 rounded-full bg-gradient-to-br from-[#2563EB] to-blue-400 opacity-80" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
