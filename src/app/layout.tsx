import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PicSwipe — Clean up your photo gallery',
  description:
    'PicSwipe helps you clean up your iPhone photo gallery quickly and privately. Swipe through photos, keep the memories, and delete the clutter.',
  applicationName: 'PicSwipe',
  keywords: [
    'photo cleaner',
    'delete photos',
    'iPhone photo cleaner',
    'camera roll cleanup',
    'PicSwipe',
  ],
  openGraph: {
    title: 'PicSwipe — Clean up your photo gallery',
    description:
      'Swipe through photos, keep the memories, and clear the rest with PicSwipe.',
    type: 'website',
    siteName: 'PicSwipe',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PicSwipe — Clean up your photo gallery',
    description:
      'Swipe through photos, keep the memories, and clear the rest with PicSwipe.',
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
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
