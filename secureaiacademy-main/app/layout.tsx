import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/lib/auth-context';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  metadataBase: new URL('https://www.ai.india-consultants.com'),
  title: 'Secure AI Academy — AI Security Certification',
  description: 'The definitive certification platform for AI security professionals. 8 chapters, 31 modules, hands-on labs, interview prep, and the Certified AI Security Professional (CAISP) certification.',
  icons: {
    icon: '/favicon.svg',
    apple: '/favicon.svg',
  },
  openGraph: {
    title: 'Secure AI Academy — AI Security Certification',
    description: 'The definitive certification platform for AI security professionals.',
    images: ['/favicon.svg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={inter.className}>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
