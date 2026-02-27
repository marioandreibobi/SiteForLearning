import { Truck, ShieldCheck, Headphones } from 'lucide-react';
import { Container, Section } from '@/components/layout';
import { cn } from '@/lib/utils';

const features = [
  {
    icon: Truck,
    title: 'Livrare Rapida',
    description:
      'Comenzile plasate pana la ora 14:00 sunt expediate in aceeasi zi. Livrare gratuita pentru comenzi peste 500 RON.',
  },
  {
    icon: ShieldCheck,
    title: 'Garantie 2 Ani',
    description:
      'Toate produsele beneficiaza de garantie standard de 2 ani. Retur gratuit in primele 30 de zile.',
  },
  {
    icon: Headphones,
    title: 'Suport 24/7',
    description:
      'Echipa noastra de suport este disponibila non-stop prin chat, email sau telefon pentru orice intrebare.',
  },
] as const;

export default function WhyChooseUs() {
  return (
    <Section
      title="De Ce Sa Alegi TechShop"
      subtitle="Ne dedicam sa oferim cea mai buna experienta de cumparaturi online"
    >
      <Container>
        <div
          id="why-choose-us"
          className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8"
        >
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className={cn(
                  'flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm',
                  'transition-shadow duration-200 hover:shadow-md',
                )}
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50">
                  <Icon className="h-7 w-7 text-[#2563EB]" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-slate-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
