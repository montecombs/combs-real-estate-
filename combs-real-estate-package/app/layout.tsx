import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Combs Real Estate & Holding',
  description: 'Rental properties, investments, and portfolio growth in Oklahoma.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
