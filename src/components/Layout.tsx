import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { CuansBot } from './CuansBot';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
      <CuansBot />
    </div>
  );
};
