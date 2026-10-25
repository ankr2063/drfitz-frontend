import type { Metadata } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import '../globals.css'
import { PhoneIcon, WhatsAppIcon } from '@/components/icons'
import {
  CLINIC_ADDRESS,
  CLINIC_AREA,
  CLINIC_LAT,
  CLINIC_LNG,
  CLINIC_MAPS_URL,
  CLINIC_NAME,
  EMAIL,
  PHONE_HREF,
  SHOW_CLINIC,
  SITE_URL,
  WHATSAPP_HREF,
} from '@/components/site'
import Footer from '@/components/Footer'

const sans = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-sans' })

export const metadata: Metadata = {
  title: 'DrFitz Physiotherapy Delhi NCR | Home Physiotherapy Services | Pain Relief at Home',
  description: 'Expert physiotherapy at home in Delhi NCR. Certified physiotherapists for back pain, sports injuries, post-surgery rehab. Call now for same-day appointments.',
}

// Business details for Google search results
const businessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Physiotherapy',
  name: CLINIC_NAME,
  alternateName: 'DrFitz Physiotherapy',
  url: SITE_URL,
  image: `${SITE_URL}/dr-anurag.jpg`,
  logo: `${SITE_URL}/logo.png`,
  telephone: PHONE_HREF.replace('tel:', ''),
  email: EMAIL,
  ...(SHOW_CLINIC ? { hasMap: CLINIC_MAPS_URL } : {}),
  address: {
    '@type': 'PostalAddress',
    ...(CLINIC_ADDRESS ? { streetAddress: CLINIC_ADDRESS } : {}),
    addressLocality: CLINIC_AREA,
    addressRegion: 'Delhi',
    addressCountry: 'IN',
  },
  ...(SHOW_CLINIC ? { geo: { '@type': 'GeoCoordinates', latitude: CLINIC_LAT, longitude: CLINIC_LNG } } : {}),
  areaServed: ['Delhi', 'Gurgaon', 'Noida', 'Faridabad', 'Ghaziabad'],
  priceRange: '₹₹',
}

const navLinks = [
  { href: '/#services', label: 'Services' },
  { href: '/#about', label: 'About' },
  { href: '/#testimonials', label: 'Reviews' },
  ...(SHOW_CLINIC ? [{ href: '/#clinic', label: 'Clinic' }] : []),
  { href: '/#faq', label: 'FAQ' },
]

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={sans.variable}>
      <body className="font-sans antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }} />
        <header className="sticky top-0 z-50 border-b border-navy-100/70 bg-white/85 backdrop-blur-lg">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-8">
            <a href="/" aria-label="DrFitz Physiotherapy home">
              <img src="/logo.png" alt="DrFitz Physiotherapy" className="h-10 w-auto lg:h-12" />
            </a>

            <nav className="hidden items-center gap-8 md:flex">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} className="text-sm font-medium text-navy-700 transition hover:text-leaf-600">
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2 sm:gap-3">
              <a href={PHONE_HREF} className="btn-outline px-3 py-2.5 text-sm sm:px-5" aria-label="Call us">
                <PhoneIcon className="h-4 w-4" />
                <span className="hidden sm:inline">Call</span>
              </a>
              <a href={WHATSAPP_HREF} className="btn-whatsapp px-4 py-2.5 text-sm sm:px-5">
                <WhatsAppIcon className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </header>
        {children}
        <Footer />
      </body>
    </html>
  )
}
