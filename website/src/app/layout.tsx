import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { LanguageProvider } from '@/lib/language-context'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://noblaze.app'),
  title: {
    default: 'NoBlaze - Quit Cannabis, Find Clarity | Free 7-Day Trial',
    template: '%s | NoBlaze',
  },
  description:
    'NoBlaze helps you quit weed. Breathing exercises, yoga and guided sessions for the moment when cravings hit. Try 7 days free.',
  keywords: [
    'quit cannabis',
    'quit weed',
    'stop smoking weed',
    'craving help',
    'breathing exercises',
    'yoga app',
    'addiction app',
    'cannabis aufhoren',
    'weed aufhoren',
    'kiffen aufhoren',
  ],
  authors: [{ name: 'Studio Sen' }],
  creator: 'Studio Sen',
  publisher: 'Studio Sen',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    alternateLocale: 'en_US',
    url: 'https://noblaze.app',
    siteName: 'NoBlaze',
    title: 'NoBlaze - Quit Cannabis, Find Clarity',
    description:
      'NoBlaze helps you quit weed. Breathing exercises, yoga and guided sessions for the moment when cravings hit.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'NoBlaze - Clear Mind. Free Life.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NoBlaze - Quit Cannabis, Find Clarity',
    description:
      'NoBlaze helps you quit weed. Breathing exercises, yoga and guided sessions for the moment when cravings hit.',
    images: ['/twitter-image.png'],
    creator: '@studiosen',
  },
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/site.webmanifest',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#0A0A0A' },
    { media: '(prefers-color-scheme: dark)', color: '#0A0A0A' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="de" className="dark">
      <head>
        {/* Preconnect to important origins */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* hreflang for multilingual SEO */}
        <link rel="alternate" hrefLang="de" href="https://noblaze.app" />
        <link rel="alternate" hrefLang="en" href="https://noblaze.app" />
        <link rel="alternate" hrefLang="x-default" href="https://noblaze.app" />
      </head>
      <body className={`${inter.variable} font-sans antialiased bg-[#0A0A0A] text-white`}>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  )
}
