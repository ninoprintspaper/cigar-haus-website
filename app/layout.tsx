import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
})

export const metadata: Metadata = {
  title: 'Cigar Haus | Premium Cigar Lounge in Fountain Valley, CA',
  description:
    'Escape to Cigar Haus in Fountain Valley, CA - an exclusive cigar lounge designed for connoisseurs. Curated selection, sophisticated atmosphere, vibrant community. Open Tue-Sat 2PM-9PM.',
  keywords: [
    'cigar lounge',
    'premium cigars',
    'Fountain Valley cigar lounge',
    'Orange County cigar bar',
    'cigar bar',
    'connoisseur',
    'cigar club',
    'luxury lounge',
  ],
  authors: [{ name: 'Cigar Haus' }],
  creator: 'Cigar Haus',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://cigarhaus.com',
    siteName: 'Cigar Haus',
    title: 'Cigar Haus | Premium Cigar Lounge in Fountain Valley, CA',
    description:
      'Escape to Cigar Haus in Fountain Valley, CA - an exclusive cigar lounge designed for connoisseurs. Curated selection, sophisticated atmosphere, vibrant community.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Cigar Haus - Premium Cigar Lounge',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cigar Haus | Premium Cigar Lounge Experience',
    description:
      'Escape to Cigar Haus, an exclusive cigar lounge designed for connoisseurs.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#D4A574',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'Cigar Haus',
              description: 'Premium cigar lounge and social club in Fountain Valley, CA. Curated selection, sophisticated atmosphere, vibrant community.',
              image: 'https://cigarhaus.com/og-image.jpg',
              url: 'https://cigarhaus.com',
              telephone: '+1-949-880-7067',
              address: {
                '@type': 'PostalAddress',
                streetAddress: '16560 Harbor Blvd # H',
                addressLocality: 'Fountain Valley',
                addressRegion: 'CA',
                postalCode: '92708',
                addressCountry: 'US',
              },
              openingHoursSpecification: [
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                  opens: '14:00',
                  closes: '21:00',
                },
              ],
              priceRange: '$$$',
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '4.9',
                reviewCount: '127',
              },
            }),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
