import type { Metadata } from 'next'
import { DM_Mono, Inter } from 'next/font/google'
import './globals.css'
import { siteUrl } from '../lib/site'

// Fonts are downloaded at build time and served from our own domain (no requests to Google).
const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-inter', display: 'swap' })
const dmMono = DM_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-dm-mono', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'PicSwipe — Clean up your iPhone photo gallery',
    template: '%s',
  },
  description:
    'PicSwipe by Noah Seeger is an iPhone and iPad app for cleaning up and organising your photo gallery with a simple, private swipe workflow.',
  applicationName: 'PicSwipe',
  authors: [{ name: 'Noah Seeger', url: 'https://noahseeger.de' }],
  creator: 'Noah Seeger',
  publisher: 'PicSwipe',
  keywords: [
    'photo cleaner',
    'delete photos',
    'iPhone photo cleaner',
    'camera roll cleanup',
    'organize iPhone photos',
    'swipe to delete photos',
    'PicSwipe',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    title: 'PicSwipe — Clean up your iPhone photo gallery',
    description:
      'Manually clean up and organise your iPhone photo gallery with PicSwipe by Noah Seeger.',
    url: '/',
    type: 'website',
    siteName: 'PicSwipe',
    images: [{ url: '/logo.png', width: 512, height: 512, alt: 'PicSwipe app icon' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PicSwipe — Clean up your photo gallery',
    description:
      'Swipe through photos, keep the memories, and clear the rest with PicSwipe.',
  },
  other: {
    'apple-itunes-app': 'app-id=6749536503',
  },
  icons: {
    icon: [
      { url: '/favicon/favicon.ico', sizes: 'any' },
      { url: '/favicon/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      {
        url: '/favicon/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  },
  manifest: '/favicon/site.webmanifest',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${dmMono.variable}`}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
