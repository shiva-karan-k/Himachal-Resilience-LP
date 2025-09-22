import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Himachal Hydro-Resilience - Crowdfunding Proposal | STED Studio',
  description: 'Predict sooner. Respond faster. Rebuild smarter. Open data + open funding with local partners for Himachal Pradesh flood resilience.',
  keywords: [
    'Himachal Pradesh',
    'flood resilience',
    'early warning system',
    'crowdfunding',
    'disaster management',
    'open data',
    'community sensors',
    'STED Studio'
  ],
  authors: [{ name: 'STED Studio' }],
  openGraph: {
    title: 'Himachal Hydro-Resilience - Crowdfunding Proposal',
    description: 'A fast, open, and accountable collaboration to predict floods/landslides sooner, coordinate relief faster, and rebuild smarter across Himachal.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Himachal Hydro-Resilience',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Himachal Hydro-Resilience - Crowdfunding Proposal',
    description: 'Open data + open funding for flood resilience in Himachal Pradesh',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  alternates: {
    canonical: '/proposal',
  },
};

export default function ProposalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}