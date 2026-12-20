import type { Metadata } from 'next';
import { Inter, Noto_Naskh_Arabic, Scheherazade_New } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const notoNaskh = Noto_Naskh_Arabic({
  subsets: ['arabic'],
  weight: ['400', '600', '700'],
  variable: '--font-noto-naskh',
});
const scheherazade = Scheherazade_New({
  subsets: ['arabic'],
  weight: ['400', '600', '700'],
  variable: '--font-scheherazade',
});

export const metadata: Metadata = {
  title: 'Kiwi Market — Residential Supermarket Delivery',
  description: 'Fast grocery delivery to your apartment or house in Sulaymaniyah.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${inter.variable} ${notoNaskh.variable} ${scheherazade.variable}`}
    >
      <body className="bg-slate-50 text-slate-900 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
