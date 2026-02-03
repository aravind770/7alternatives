import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: '7 Alternatives - Holistic Health & Traditional Medicine',
    template: '%s | 7 Alternatives',
  },
  description: 'Explore seven holistic health systems: Ayurveda, Yoga & Naturopathy, Unani, Siddha, Homoeopathy, Sowa-Rigpa, and Tribal/Folk medicines. Discover recent research on chronic diseases including neurological, heart, lung, liver, kidney, arthritis, cancer, and skin conditions.',
  keywords: ['Ayurveda', 'Yoga', 'Naturopathy', 'Unani', 'Siddha', 'Homoeopathy', 'Sowa-Rigpa', 'Traditional Medicine', 'Holistic Health', 'Chronic Diseases'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.7alternatives.com',
    siteName: '7 Alternatives',
    title: '7 Alternatives - Holistic Health & Traditional Medicine',
    description: 'Discover seven holistic health systems and their research-backed approaches to chronic diseases',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: '7 Alternatives - Holistic Health Systems',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '7 Alternatives - Holistic Health & Traditional Medicine',
    description: 'Explore holistic approaches to chronic disease management',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
