import { Navbar, Footer, MobileNav } from '@/components/layout';

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <MobileNav />
      <main className="min-h-screen">{children}</main>
      <Footer />
    </>
  );
}
