import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Brainrot - Take back control',
  description: 'Your screen is stealing your life. Let\'s take it back.',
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
