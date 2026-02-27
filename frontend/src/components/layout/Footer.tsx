import Link from 'next/link';
import { APP_NAME } from '@/lib/constants';
import { Container } from './Container';

const footerLinks = {
  company: {
    title: 'Companie',
    links: [
      { label: 'Despre', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  shop: {
    title: 'Magazin',
    links: [
      { label: 'Produse', href: '/products' },
      { label: 'Categorii', href: '/categories' },
    ],
  },
  support: {
    title: 'Suport',
    links: [
      { label: 'FAQ', href: '/faq' },
      { label: 'Livrare', href: '/shipping' },
      { label: 'Retururi', href: '/returns' },
    ],
  },
  legal: {
    title: 'Legal',
    links: [
      { label: 'Confidentialitate', href: '/privacy' },
      { label: 'Termeni', href: '/terms' },
    ],
  },
};

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <Container>
        <div className="py-12 md:py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {Object.values(footerLinks).map((section) => (
              <div key={section.title}>
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
                  {section.title}
                </h3>
                <ul className="mt-4 space-y-3">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-slate-400 hover:text-white transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800 py-6">
          <p className="text-sm text-slate-400 text-center">
            &copy; {new Date().getFullYear()} {APP_NAME}. Toate drepturile rezervate.
          </p>
        </div>
      </Container>
    </footer>
  );
}
