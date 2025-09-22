import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Himachal Hydro-Resilience | Flood Prevention & Community Safety',
  description: 'Building flood resilience through open data and community collaboration in Himachal Pradesh. AI-powered early warning systems to save lives and protect communities.',
  keywords: 'flood prevention, himachal pradesh, disaster management, early warning system, community safety, AI prediction, flood resilience',
  authors: [{ name: 'STED Studio & CyberCubes' }],
  metadataBase: new URL('https://himachal-hydro-resilience.vercel.app'),
  openGraph: {
    title: 'Himachal Hydro-Resilience | Saving Lives Through Technology',
    description: 'AI-powered flood prediction and community coordination system for Himachal Pradesh. Join us in building a safer future.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Himachal Hydro-Resilience',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Himachal Hydro-Resilience | Flood Prevention & Community Safety',
    description: 'Building flood resilience through open data and community collaboration in Himachal Pradesh.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
