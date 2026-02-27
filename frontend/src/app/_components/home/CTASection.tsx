import Link from 'next/link';
import { Container } from '@/components/layout';
import { Button } from '@/components/ui';

export default function CTASection() {
  return (
    <section className="bg-gradient-to-br from-[#2563EB] to-blue-700 py-20 md:py-28">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Pregatit sa incepi?
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-blue-100">
            Creeaza un cont gratuit si bucura-te de oferte exclusive, livrare
            rapida si suport dedicat pentru fiecare comanda.
          </p>
          <div className="mt-10">
            <Link href="/register">
              <Button
                size="lg"
                className="bg-white text-[#2563EB] hover:bg-blue-50 focus-visible:ring-white"
              >
                Creeaza un cont
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
