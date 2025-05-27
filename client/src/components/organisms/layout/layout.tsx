import type { ReactNode } from 'react';
import Header from '../../molecules/header/header';
import { Footer } from '../../molecules';

interface LayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 max-w-7xl mx-auto px-2 sm:px-4 lg:px-3 py-8 w-full">{children}</main>
      <Footer />
    </div>
  );
};
