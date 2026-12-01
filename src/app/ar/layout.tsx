import type { Metadata } from 'next'
import '../globals.css'

const description =
  'بولي فيكس شركة متخصصة في تصنيع الآلات الصناعية والمنتجات الكيميائية الاحترافية: معجون البوليستر متعدد الاستخدامات، وراتنج البوليستر، ومانع التسرب للحشوات — بفرعين في الرياض بالمملكة العربية السعودية وجبل لبنان.'

export const metadata: Metadata = {
  title: {
    default: 'بولي فيكس — آلات صناعية ومنتجات كيميائية احترافية',
    template: '%s | بولي فيكس',
  },
  description,
  alternates: {
    canonical: '/ar',
    languages: { en: '/', ar: '/ar' },
  },
  openGraph: {
    title: 'بولي فيكس — آلات صناعية ومنتجات كيميائية احترافية',
    description,
    url: 'https://polyfixglobal.com/ar',
    siteName: 'بولي فيكس',
    type: 'website',
    locale: 'ar_SA',
    alternateLocale: ['en_GB'],
    images: [{ url: '/hero.jpg', width: 1200, height: 630, alt: 'بولي فيكس' }],
  },
}

export default function ArLayout({ children }: { children: React.ReactNode }) {
  return (
    <div dir="rtl" lang="ar" style={{ fontFamily: "'Tajawal', sans-serif" }}>
      {children}
    </div>
  )
}
