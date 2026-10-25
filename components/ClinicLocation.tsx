import { ArrowRightIcon, MapPinIcon, PhoneIcon } from '@/components/icons'
import {
  CLINIC_ADDRESS,
  CLINIC_AREA,
  CLINIC_DIRECTIONS_URL,
  CLINIC_EMBED_URL,
  CLINIC_MAPS_URL,
  CLINIC_NAME,
  PHONE_DISPLAY,
  PHONE_HREF,
} from '@/components/site'

export default function ClinicLocation() {
  return (
    <section id="clinic" className="px-4 pb-20 sm:px-6 lg:px-8 lg:pb-28">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[2rem] border border-navy-100 bg-white shadow-soft lg:grid-cols-5">
        <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-2">
          <span className="eyebrow self-start">Visit Our Clinic</span>
          <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">{CLINIC_NAME}</h2>
          <p className="mt-3 text-navy-600">
            Prefer to come to us? Visit our clinic, or book a home visit anywhere in Delhi NCR.
          </p>

          <ul className="mt-8 space-y-4 text-navy-700">
            <li className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-leaf-50 text-leaf-600">
                <MapPinIcon className="h-5 w-5" />
              </span>
              <span className="pt-2">{CLINIC_ADDRESS || CLINIC_AREA}</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-aqua-50 text-aqua-600">
                <PhoneIcon className="h-5 w-5" />
              </span>
              <a href={PHONE_HREF} className="pt-2 font-medium hover:text-leaf-600">{PHONE_DISPLAY}</a>
            </li>
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={CLINIC_DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="btn bg-navy-800 text-white shadow-soft hover:bg-navy-900 focus-visible:ring-navy-200">
              Get Directions
              <ArrowRightIcon className="h-5 w-5" />
            </a>
            <a href={CLINIC_MAPS_URL} target="_blank" rel="noopener noreferrer" className="btn-outline">
              Open in Google Maps
            </a>
          </div>
        </div>

        <div className="relative min-h-[320px] lg:col-span-3 lg:min-h-[440px]">
          <iframe
            src={CLINIC_EMBED_URL}
            title={`Map showing ${CLINIC_NAME}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0"
          />
        </div>
      </div>
    </section>
  )
}
