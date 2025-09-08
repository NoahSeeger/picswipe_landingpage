import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PicSwipe - Clean up your photo gallery',
  description: 'PicSwipe helps you clean up your gallery – easily, quickly, and without stress. Swipe through your photos just like Tinder.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon2.ico', sizes: '32x32' }
    ]
  }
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
