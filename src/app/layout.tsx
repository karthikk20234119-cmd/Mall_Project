import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  themeColor: '#0a0f1c',
};

export const metadata: Metadata = {
  metadataBase: new URL('http://localhost:3000'),
  title: 'MISE — American Dream Mall | Interactive Sales Experience',
  description:
    'Explore American Dream — 3 million square feet of immersive retail, dining, and world-class entertainment in East Rutherford, NJ. The future of destination retail.',
  keywords: [
    'American Dream Mall',
    'retail leasing',
    'luxury retail',
    'entertainment venue',
    'East Rutherford NJ',
    'shopping mall',
    'event venue',
    'brand activation',
  ],
  authors: [{ name: 'MISE — Mall Interactive Sales Experience' }],
  openGraph: {
    title: 'MISE — American Dream Mall',
    description:
      '3 million sq ft of immersive retail, dining, and entertainment. Explore leasing and event opportunities.',
    type: 'website',
    locale: 'en_US',
    siteName: 'MISE',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MISE — American Dream Mall',
    description:
      '3 million sq ft of immersive retail, dining, and entertainment.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="font-body antialiased bg-mise-navy text-mise-pearl">
        {/* Skip to content for accessibility */}
        <a
          href="#hero"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-mise-gold focus:text-mise-navy focus:rounded-lg focus:font-semibold"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
