import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from '@/components/icons'
import { CLINIC_ADDRESS, CLINIC_AREA, CLINIC_MAPS_URL, EMAIL, PHONE_DISPLAY, PHONE_HREF, SHOW_CLINIC, WHATSAPP_HREF } from '@/components/site'

const serviceLinks = ['Back & Neck Pain', 'Knee & Joint Pain', 'Sports Injuries', 'Post-Surgery Rehab', 'Neurological Rehab', 'Elderly Care']

const quickLinks = [
  { href: '/#about', label: 'About Dr. Anurag' },
  { href: '/#testimonials', label: 'Patient Reviews' },
  { href: '/#contact', label: 'Book Appointment' },
  ...(SHOW_CLINIC ? [{ href: '/#clinic', label: 'Clinic Location' }] : []),
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms of Service' },
]

export default function Footer() {
  return (
    <>
      <footer className="bg-navy-950 px-4 pb-24 pt-16 text-navy-100 sm:px-6 lg:px-8 lg:pb-10">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <h3 className="text-xl font-bold text-white">DrFitz Physiotherapy</h3>
              <p className="mt-4 text-sm leading-relaxed text-navy-200">
                Expert physiotherapy services at your doorstep across Delhi NCR. Professional, convenient, and effective treatment.
              </p>
              <div className="mt-6 flex gap-3">
                <a href={WHATSAPP_HREF} aria-label="WhatsApp" className="grid h-11 w-11 place-items-center rounded-full bg-leaf-500 text-white transition hover:bg-leaf-600">
                  <WhatsAppIcon className="h-5 w-5" />
                </a>
                <a href={PHONE_HREF} aria-label="Call" className="grid h-11 w-11 place-items-center rounded-full bg-aqua-500 text-white transition hover:bg-aqua-600">
                  <PhoneIcon className="h-5 w-5" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-white">Services</h4>
              <ul className="mt-4 space-y-3 text-sm">
                {serviceLinks.map((title) => (
                  <li key={title}>
                    <a href="/#services" className="text-navy-200 transition hover:text-white">{title}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white">Quick Links</h4>
              <ul className="mt-4 space-y-3 text-sm">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="text-navy-200 transition hover:text-white">{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white">Contact Info</h4>
              <ul className="mt-4 space-y-3 text-sm text-navy-200">
                {SHOW_CLINIC ? (
                  <li className="flex items-start gap-2.5"><MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-leaf-400" /><a href={CLINIC_MAPS_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white">Clinic: {CLINIC_ADDRESS || CLINIC_AREA}<br />Home visits: Delhi NCR (All Areas)</a></li>
                ) : (
                  <li className="flex items-center gap-2.5"><MapPinIcon className="h-4 w-4 shrink-0 text-leaf-400" />Delhi NCR (All Areas)</li>
                )}
                <li className="flex items-center gap-2.5"><PhoneIcon className="h-4 w-4 shrink-0 text-leaf-400" /><a href={PHONE_HREF} className="hover:text-white">{PHONE_DISPLAY}</a></li>
                <li className="flex items-center gap-2.5"><MailIcon className="h-4 w-4 shrink-0 text-leaf-400" /><a href={`mailto:${EMAIL}`} className="break-all hover:text-white">{EMAIL}</a></li>
                <li className="flex items-center gap-2.5"><ClockIcon className="h-4 w-4 shrink-0 text-leaf-400" />7 AM to 9 PM (7 Days)</li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-navy-200">
            © {new Date().getFullYear()} DrFitz Physiotherapy. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Sticky WhatsApp button - mobile only */}
      <a
        href={WHATSAPP_HREF}
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-leaf-500 text-white shadow-lift ring-4 ring-white transition hover:scale-105 hover:bg-leaf-600 lg:hidden"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </>
  )
}
