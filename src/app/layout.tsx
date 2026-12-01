import type { Metadata } from 'next'
import './globals.css'

const description =
  'PolyFix manufactures industrial machinery and professional chemical products — general-purpose polyester putty, polyester resin and metal-tube gasket maker — with branches in Riyadh, KSA and Mount Lebanon.'

export const metadata: Metadata = {
  metadataBase: new URL('https://polyfixglobal.com'),
  title: {
    default: 'PolyFix — Industrial Machinery & Chemical Products',
    template: '%s | PolyFix',
  },
  description,
  keywords: [
    'PolyFix', 'polyester putty', 'body filler', 'polyester resin', 'gasket maker',
    'industrial machinery', 'mixing machines', 'filling machines',
    'Riyadh', 'Saudi Arabia', 'KSA', 'Lebanon',
  ],
  alternates: {
    canonical: '/',
    languages: { en: '/', ar: '/ar' },
  },
  openGraph: {
    title: 'PolyFix — Industrial Machinery & Chemical Products',
    description,
    url: 'https://polyfixglobal.com',
    siteName: 'PolyFix',
    type: 'website',
    locale: 'en_GB',
    alternateLocale: ['ar_SA'],
    images: [{ url: '/hero.jpg', width: 1200, height: 630, alt: 'PolyFix industrial production' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PolyFix — Industrial Machinery & Chemical Products',
    description,
    images: ['/hero.jpg'],
  },
  icons: { icon: '/logo.png', apple: '/logo.png' },
  robots: { index: true, follow: true },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
