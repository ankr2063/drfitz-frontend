import {
  ArrowRightIcon,
  BoltIcon,
  CalendarIcon,
  ClockIcon,
  HomeIcon,
  MapPinIcon,
  PhoneIcon,
  PlusIcon,
  ShieldCheckIcon,
  StarIcon,
  Stars,
  UsersIcon,
  WhatsAppIcon,
} from '@/components/icons'
import { PHONE_HREF, SHOW_CLINIC, WHATSAPP_HREF } from '@/components/site'
import BookingForm from '@/components/BookingForm'
import ClinicLocation from '@/components/ClinicLocation'

const services = [
  {
    title: 'Back & Neck Pain',
    description: 'Office strain, posture issues, muscle tension',
    image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=600&h=400&fit=crop&crop=center',
  },
  {
    title: 'Knee & Joint Pain',
    description: 'Arthritis, ACL injuries, meniscus tears',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop&crop=center',
  },
  {
    title: 'Sports Injuries',
    description: 'Sprains, muscle tears, recovery',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&h=400&fit=crop&crop=center',
  },
  {
    title: 'Post-Surgery Rehab',
    description: 'Knee/hip replacements, fracture recovery',
    image: 'https://images.unsplash.com/photo-1597764690523-15bea4c581c9?w=600&h=400&fit=crop&crop=center',
  },
  {
    title: 'Neurological Rehab',
    description: 'Stroke recovery, paralysis treatment',
    image: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=600&h=400&fit=crop&crop=center',
  },
  {
    title: 'Elderly Care',
    description: 'Mobility improvement, balance training',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=400&fit=crop&crop=center',
  },
]

const stats = [
  { value: '6+', label: 'Years experience' },
  { value: '500+', label: 'Patients treated' },
  { value: '5.0★', label: 'Google rating' },
  { value: '7 days', label: '7 AM to 9 PM' },
]

const testimonials = [
  {
    name: 'Ankit Kumar',
    location: 'Vasant Kunj, Delhi',
    quote:
      "I had a fantastic experience with Anurag. After struggling with lower back pain for months, his personalized treatment plan made a noticeable difference within just a few sessions. He took the time to explain everything clearly and always ensured I was comfortable. I'm now pain-free and back to my regular workouts. Highly recommended!",
  },
  {
    name: 'Pradeep Goyal',
    location: 'Safdarjung Enclave, Delhi',
    quote:
      'Dr Anurag has been giving me physio sessions for more than 2 years. Before him, I tried several physios to get rid of my lower back pain but to no use. Amazingly, he solved my pain problem in only 7 sessions. Since then, whenever I need physio sessions, only one name comes to my mind and that is Dr Anurag. He has excellent knowledge of human anatomy and quickly understands the cause of the problem. Hats off to Dr Anurag and his in-depth knowledge. He is an expert in strengthening sessions too, for a long-term solution.',
  },
  {
    name: 'Sachin Garg',
    location: 'Malviya Nagar, Delhi',
    quote:
      'Anurag is an exceptional physiotherapist: knowledgeable, attentive, and genuinely caring. His tailored approach and constant encouragement helped me make consistent progress in recovery. Each session was purposeful and motivating. I felt truly supported throughout. Highly recommend Anurag to anyone looking for expert care with a personal touch.',
  },
]

const visitSteps = [
  { icon: CalendarIcon, title: 'Request a visit', text: 'WhatsApp, call or fill in the quick form' },
  { icon: PhoneIcon, title: 'We confirm in 15 minutes', text: 'Pick a time that suits you, same-day slots available' },
  { icon: HomeIcon, title: 'Your physio comes to you', text: 'With all the equipment needed for your treatment' },
]

const credentials = [
  { icon: ShieldCheckIcon, title: 'Licensed Physiotherapist', text: 'BPT, MPT certified' },
  { icon: MapPinIcon, title: 'Delhi NCR Coverage', text: 'All major areas covered' },
  { icon: ClockIcon, title: '6+ Years Experience', text: 'Treating all age groups' },
  { icon: UsersIcon, title: '500+ Patients Treated', text: 'Successful recoveries' },
]

const bookingPerks = [
  { icon: BoltIcon, title: 'Quick Response', text: 'We confirm within 15 minutes' },
  { icon: HomeIcon, title: 'Home Convenience', text: 'Treatment at your doorstep' },
  { icon: ShieldCheckIcon, title: 'Expert Care', text: 'Licensed physiotherapist' },
]

const faqs = [
  {
    q: 'Do you cover all Delhi NCR areas?',
    a: 'Yes, we provide home physiotherapy services across Delhi, Gurgaon, Noida, Faridabad, Ghaziabad and all major areas of Delhi NCR. We ensure timely visits to all locations.',
  },
  {
    q: 'How long is each session?',
    a: 'Each physiotherapy session typically lasts 45-60 minutes, depending on your specific condition and treatment requirements. We ensure adequate time for proper assessment and treatment.',
  },
  {
    q: 'What are your charges?',
    a: 'Our home visit charges start from ₹800 per session. Pricing may vary based on location, condition complexity, and treatment duration. Contact us for detailed pricing.',
  },
  {
    q: 'Do you bring equipment?',
    a: 'Yes, we bring all necessary physiotherapy equipment to your home including exercise bands, therapy balls, TENS units, and other specialized equipment as needed for your treatment.',
  },
  {
    q: 'Are home visits safe for elderly patients?',
    a: 'Absolutely. We specialize in safe, gentle care for elderly patients at home. Our treatments are designed considering age-related factors and mobility limitations.',
  },
  {
    q: 'How do I book an appointment?',
    a: 'You can book through WhatsApp, call us directly, or fill out our online form. We confirm appointments within 15 minutes and can often accommodate same-day visits.',
  },
]

function initials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
}

function SectionHeading({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center lg:mb-16">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="section-title mt-4">{title}</h2>
      {subtitle && <p className="mt-4 text-lg text-navy-600">{subtitle}</p>}
    </div>
  )
}

export default function Home() {
  return (
    <main id="top" className="overflow-x-hidden">
      {/* Hero */}
      <section className="relative isolate">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-aqua-50/70 via-white to-white" />
        <div className="absolute -left-32 -top-24 -z-10 h-96 w-96 rounded-full bg-leaf-200/40 blur-3xl" />
        <div className="absolute -right-24 top-32 -z-10 h-80 w-80 rounded-full bg-aqua-100/70 blur-3xl" />

        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:pb-24 lg:pt-20">
          <div className="text-center lg:text-left">
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-leaf-500" />
              Same-day home visits
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-navy-900 sm:text-5xl lg:text-6xl">
              Expert physiotherapy <span className="text-leaf-600">at home</span> in Delhi NCR
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-navy-600 lg:mx-0 lg:text-xl">
              Fast pain relief & recovery by certified physiotherapists. Professional treatment in the comfort of your home.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <a href={WHATSAPP_HREF} className="btn-whatsapp px-8 py-4 text-lg">
                <WhatsAppIcon className="h-5 w-5" />
                WhatsApp Chat
              </a>
              <a href={PHONE_HREF} className="btn-outline px-8 py-4 text-lg">
                <PhoneIcon className="h-5 w-5" />
                Call Now
              </a>
            </div>

            <ul className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm font-medium text-navy-700 lg:justify-start">
              <li className="flex items-center gap-2">
                <StarIcon className="h-4 w-4 text-amber-400" />
                5-Star Rated
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheckIcon className="h-4 w-4 text-leaf-600" />
                Verified Physiotherapist
              </li>
              <li className="flex items-center gap-2">
                <HomeIcon className="h-4 w-4 text-aqua-500" />
                Home Visits Available
              </li>
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="absolute -inset-3 -z-10 rotate-2 rounded-[2rem] bg-gradient-to-br from-leaf-200 to-aqua-100" />
            <div className="rounded-[1.75rem] bg-white p-6 pb-12 shadow-lift sm:p-8 sm:pb-14">
              <span className="eyebrow">
                <HomeIcon className="h-3.5 w-3.5" />
                Home visit
              </span>
              <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-navy-900">How it works</h2>

              <ol className="mt-6 space-y-5">
                {visitSteps.map(({ icon: Icon, title, text }, i) => (
                  <li key={title} className="relative flex gap-4">
                    {i < visitSteps.length - 1 && (
                      <span className="absolute left-6 top-12 h-[calc(100%-1.75rem)] w-px bg-navy-100" aria-hidden="true" />
                    )}
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-leaf-50 text-leaf-600">
                      <Icon className="h-6 w-6" />
                    </span>
                    <div className="pt-1">
                      <p className="font-semibold text-navy-900">{title}</p>
                      <p className="text-sm text-navy-600">{text}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-7 border-t border-navy-100 pt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-navy-600">We treat</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {services.map((service) => (
                    <a
                      key={service.title}
                      href="#services"
                      className="rounded-full bg-navy-50 px-3 py-1.5 text-sm font-medium text-navy-700 transition hover:bg-leaf-50 hover:text-leaf-700"
                    >
                      {service.title}
                    </a>
                  ))}
                </div>
              </div>

              <a href="#contact" className="btn mt-7 w-full bg-navy-800 text-white shadow-soft hover:bg-navy-900 hover:shadow-lift focus-visible:ring-navy-200">
                Request Appointment
                <ArrowRightIcon className="h-5 w-5" />
              </a>
            </div>
            <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-lift sm:left-6">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-leaf-50 text-leaf-600">
                <UsersIcon className="h-5 w-5" />
              </span>
              <div className="text-left">
                <p className="text-sm font-bold text-navy-900">Trusted by 100+ patients</p>
                <p className="text-xs text-navy-600">across Delhi NCR</p>
              </div>
            </div>
            <div className="absolute -top-4 right-4 hidden items-center gap-2 rounded-2xl bg-white px-4 py-3 shadow-lift sm:flex">
              <Stars className="h-4 w-4" />
              <span className="text-sm font-bold text-navy-900">5.0</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="px-4 sm:px-6 lg:px-8">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-3xl bg-navy-100 shadow-soft lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white px-6 py-6 text-center lg:py-8">
              <dt className="text-sm text-navy-600">{stat.label}</dt>
              <dd className="mt-1 text-2xl font-extrabold tracking-tight text-navy-900 lg:text-3xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Services */}
      <section id="services" className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Services"
            title="What We Treat"
            subtitle="Personalised treatment plans for every stage of recovery, delivered at your doorstep."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {services.map((service) => (
              <a
                key={service.title}
                href="#contact"
                className="group relative flex h-56 flex-col justify-end overflow-hidden rounded-3xl shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift lg:h-72"
              >
                <img
                  src={service.image}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-900/40 to-transparent" />
                <div className="relative p-6 text-white">
                  <h3 className="text-xl font-bold">{service.title}</h3>
                  <p className="mt-1 text-sm text-white/80">{service.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-leaf-200 transition group-hover:gap-2.5">
                    Book a session <ArrowRightIcon className="h-4 w-4" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="bg-navy-50/60 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="Reviews" title="Trusted by Patients Across Delhi NCR" />
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="flex flex-col rounded-3xl bg-white p-7 shadow-soft lg:p-8">
                <Stars />
                <blockquote className="mt-5 flex-1 leading-relaxed text-navy-700">“{t.quote}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-navy-100 pt-5">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-leaf-400 to-aqua-500 text-sm font-bold text-white">
                    {initials(t.name)}
                  </span>
                  <div>
                    <p className="font-semibold text-navy-900">{t.name}</p>
                    <p className="text-sm text-navy-600">{t.location}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mx-auto mt-10 flex max-w-md items-center justify-center gap-4 rounded-full bg-white px-6 py-4 shadow-soft">
            <span className="text-3xl font-extrabold text-navy-900">5.0</span>
            <div>
              <Stars />
              <p className="mt-0.5 text-sm text-navy-600">Rated 5 stars on Google</p>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative isolate mx-auto w-full max-w-sm lg:max-w-md">
            <div className="absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-[2rem] bg-leaf-100" />
            <img
              src="/dr-anurag.jpg"
              alt="Dr. Anurag Saini in his physiotherapy clinic"
              loading="lazy"
              className="aspect-[4/5] w-full rounded-[1.75rem] object-cover object-top shadow-soft"
            />
          </div>

          <div>
            <span className="eyebrow">Meet Your Physiotherapist</span>
            <h2 className="section-title mt-4">Dr. Anurag Saini</h2>
            <p className="mt-6 text-lg leading-relaxed text-navy-700">
              I&apos;m a certified physiotherapist with over 6 years of experience helping patients recover from pain, injuries, and surgeries, right in the comfort of their homes.
            </p>
            <p className="mt-4 leading-relaxed text-navy-600">
              I combine modern rehabilitation methods with personalized care to help you move better, heal faster, and stay pain-free. My goal is to provide the same quality treatment you&apos;d receive in a clinic, but with the convenience and comfort of home care.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {credentials.map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex items-start gap-3 rounded-2xl border border-navy-100 p-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-leaf-50 text-leaf-600">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-navy-900">{title}</h3>
                    <p className="text-sm text-navy-600">{text}</p>
                  </div>
                </div>
              ))}
            </div>

            <a href={WHATSAPP_HREF} className="btn-whatsapp mt-8 px-8 py-4">
              <WhatsAppIcon className="h-5 w-5" />
              Chat with Dr. Anurag
            </a>
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-navy-900 px-6 py-14 text-center sm:px-12 lg:py-20">
          <div className="absolute -left-20 -top-20 -z-10 h-72 w-72 rounded-full bg-leaf-500/30 blur-3xl" />
          <div className="absolute -bottom-24 -right-16 -z-10 h-72 w-72 rounded-full bg-aqua-500/30 blur-3xl" />
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Ready to Book Your Session?</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-navy-100">
            Home visits available today. Reach us the way that suits you best.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            <a href={WHATSAPP_HREF} className="btn-whatsapp px-8 py-4 text-lg">
              <WhatsAppIcon className="h-5 w-5" />
              Chat on WhatsApp
            </a>
            <a href={PHONE_HREF} className="btn-light px-8 py-4 text-lg">
              <PhoneIcon className="h-5 w-5" />
              Call Now
            </a>
            <a href="#contact" className="btn border border-white/30 px-8 py-4 text-lg text-white hover:bg-white/10 focus-visible:ring-white/30">
              <CalendarIcon className="h-5 w-5" />
              Book Appointment
            </a>
          </div>
        </div>
      </section>

      {/* Appointment form */}
      <section id="contact" className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="eyebrow">Quick Appointment</span>
            <h2 className="section-title mt-4">Schedule Your Home Visit</h2>
            <p className="mt-4 text-lg text-navy-600">
              Fill out this quick form and we&apos;ll get back to you within 15 minutes to confirm your appointment.
            </p>
            <ul className="mt-10 space-y-6">
              {bookingPerks.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-aqua-50 text-aqua-600">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-navy-900">{title}</h3>
                    <p className="text-navy-600">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <BookingForm />
        </div>
      </section>

      {SHOW_CLINIC && <ClinicLocation />}

      {/* FAQ */}
      <section id="faq" className="bg-navy-50/60 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" />
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details key={faq.q} className="group rounded-2xl bg-white shadow-soft open:ring-1 open:ring-leaf-200">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-left font-semibold text-navy-900 sm:p-6 sm:text-lg">
                  {faq.q}
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-navy-50 text-navy-700 transition group-open:rotate-45 group-open:bg-leaf-500 group-open:text-white">
                    <PlusIcon className="h-4 w-4" />
                  </span>
                </summary>
                <p className="px-5 pb-6 leading-relaxed text-navy-600 sm:px-6">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

    </main>
  )
}
