import { Analytics } from '@vercel/analytics/next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Makkutty Clothings | Style Together. Stand Apart.',
  description:
    'Hand-illustrated botanical mulberry silks, Belgian flax resortwear, and coordinated couple edits from the Makkutty Clothings Atelier.',
  keywords: [
    'Makkutty Clothings',
    'luxury printed shirts',
    'silk maxi dresses',
    'couple outfits',
    'Indian luxury resortwear',
  ],
  openGraph: {
    title: 'Makkutty Clothings — Style Together. Stand Apart.',
    description: 'Hand-illustrated botanical prints and coordinated luxury silhouettes.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f8f5ef',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${dmSans.variable} ${cormorant.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
