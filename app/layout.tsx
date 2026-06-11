import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'EmotiX - Mood Driven Recommendations for Gen Z',
  description: 'AI-powered recommendation platform that understands your mood and suggests games, anime, movies, music, travel ideas, books, and activities.',
  keywords: ['AI', 'recommendations', 'mood', 'games', 'anime', 'movies', 'music', 'travel', 'Gen Z'],
  authors: [{ name: 'EmotiX' }],
  openGraph: {
    title: 'EmotiX - Turn Emotions Into Experiences',
    description: 'AI-powered mood-driven discovery hub for Gen Z',
    type: 'website',
    url: 'https://emotix.app',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: '#9d4edd',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
