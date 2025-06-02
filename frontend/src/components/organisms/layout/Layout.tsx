import type { ReactNode } from 'react';
import { Footer, Header } from '../../molecules';

interface LayoutProps {
  children: ReactNode;
}

/**
 * Layout component providing a page structure with a fixed Header, Footer,
 * and a main content area that grows to fill the viewport height.
 */
export const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full min-h-[calc(100vh-200px)]">
        {children}
      </main>
      <Footer />
    </div>
  );
};
