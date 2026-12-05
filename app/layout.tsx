import React from 'react';
import type { Metadata } from 'next';
import { Inter, Cinzel, Montserrat } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const cinzel = Cinzel({ subsets: ['latin'], variable: '--font-cinzel' });
const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat' });

export const metadata: Metadata = {
  title: 'Bone Battle Creator',
  description: 'Create your Bone Battle TCG cards',
  icons: {
    icon: '/bb_logo_t.png',
    apple: '/bb_logo_t.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${cinzel.variable} ${montserrat.variable}`}>
      <body className={`${inter.className} bg-neutral-950 text-neutral-100 antialiased selection:bg-bone-500 selection:text-white`}>
        {children}
      </body>
    </html>
  );
}
