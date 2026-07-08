import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'LE MAMBO - Suivi Vacances',
  description: 'Suivi caisse, espèces, CB et produits manquants',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
