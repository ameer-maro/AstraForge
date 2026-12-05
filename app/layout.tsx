import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { IBM_Plex_Mono, Manrope, Michroma } from 'next/font/google'
import './globals.css'

// Display: Michroma (wide, engineered caps). Text: Manrope. Telemetry: IBM Plex Mono.
const michroma = Michroma({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-michroma',
  display: 'swap',
})
const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
})
const plexMono = IBM_Plex_Mono({
  weight: ['400', '500'],
  subsets: ['latin'],
  variable: '--font-plex-mono',
  display: 'swap',
})

const title = 'Astraforge — Watch the Earth rise'
const description =
  'Astraforge is a concept for lunar expeditions: six to twenty-eight days, one view nobody forgets — the Earth rising over the Moon.'

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : 'http://localhost:3000',
  ),
  title,
  description,
  generator: 'v0.app',
  applicationName: 'Astraforge',
  openGraph: {
    title,
    description: 'A concept for lunar expeditions.',
    type: 'website',
    images: ['/media/og.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description: 'A concept for lunar expeditions.',
    images: ['/media/og.jpg'],
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  colorScheme: 'dark',
  themeColor: '#05070c',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${michroma.variable} ${manrope.variable} ${plexMono.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
