import type { Metadata } from 'next';
import { Press_Start_2P, Nunito } from 'next/font/google';
import './globals.css';

const pressStart2P = Press_Start_2P({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-pixel',
});

const nunito = Nunito({
  weight: ['700', '900'],
  subsets: ['latin'],
  variable: '--font-nunito',
});

export const metadata: Metadata = {
  title: 'Pokémon Adivinanzas',
  description: 'Quiz de Pokémon con PokéAPI',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${pressStart2P.variable} ${nunito.variable}`}>
      <body>{children}</body>
    </html>
  );
}
