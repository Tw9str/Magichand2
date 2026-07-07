import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { fontClassName } from '../fonts';
import '../globals.css';

export const metadata: Metadata = {
  title: 'Admin | Magic Hand',
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={fontClassName}>
      <body>{children}</body>
    </html>
  );
}
