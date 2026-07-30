import type { Metadata } from 'next';
import './globals.css';
import { AppProviders } from '@/src/theme/app-providers';

export const metadata: Metadata = {
  title: 'Recipe — Craft Culinary Masterpieces',
  description: 'Discover, create, and share delicious recipes with step-by-step guides and ingredients.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
