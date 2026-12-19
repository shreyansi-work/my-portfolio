import type { ReactNode } from 'react';
import BackToTop from './BackToTop';
import Footer from './Footer';
import Header from './Header';

/** Shared site chrome. The Header and Footer wrap both the home page and every case-study route. */
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-flare focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-bold focus:text-ink"
      >
        Skip to content
      </a>
      <div className="noise" aria-hidden />
      <Header />
      <main id="main" className="overflow-x-clip">
        {children}
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
