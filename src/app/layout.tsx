import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import '@/styles/globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'Zaklada Dr. Viktor Ružić',
    template: '%s | Zaklada Dr. Viktor Ružić',
  },
  description: 'Zaklada posvećena promociji znanosti, obrazovanja i kulture u čast dr. Viktora Ružića.',
  keywords: ['zaklada', 'obrazovanje', 'stipendije', 'Viktor Ružić', 'Hrvatska'],
  authors: [{ name: 'Zaklada Dr. Viktor Ružić' }],
  openGraph: {
    type: 'website',
    locale: 'hr_HR',
    url: 'https://zaklada-ruzic.hr',
    siteName: 'Zaklada Dr. Viktor Ružić',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hr" className="scroll-smooth">
      <body className={inter.className}>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
