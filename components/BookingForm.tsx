'use client'

import { useState } from 'react'
import { ArrowRightIcon, ShieldCheckIcon, WhatsAppIcon } from '@/components/icons'
import { PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from '@/components/site'

export const painAreas = [
  'Back & Neck Pain',
  'Knee & Joint Pain',
  'Sports Injury',
  'Post-Surgery Rehab',
  'Neurological Rehab',
  'Elderly Care',
  'Other',
]

type Status = 'idle' | 'sending' | 'sent' | 'error'

export default function BookingForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('sending')
    setError('')

    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Something went wrong. Please try again.')
      form.reset()
      setStatus('sent')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="rounded-[2rem] border border-navy-100 bg-white p-8 text-center shadow-lift sm:p-10" role="status">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-leaf-50 text-leaf-600">
          <ShieldCheckIcon className="h-8 w-8" />
        </span>
        <h3 className="mt-6 text-2xl font-bold text-navy-900">Request received!</h3>
        <p className="mt-3 text-navy-600">
          Thank you. We&apos;ll call you within 10-15 minutes to confirm your appointment.
        </p>
        <button type="button" onClick={() => setStatus('idle')} className="btn-outline mt-8">
          Book another session
        </button>
      </div>
    )
  }

  return (
    <div className="rounded-[2rem] border border-navy-100 bg-white p-6 shadow-lift sm:p-8">
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Honeypot: hidden from people, bots tend to fill it */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="company">Company</label>
          <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="label">Full name</label>
            <input id="name" name="name" type="text" required maxLength={100} autoComplete="name" placeholder="Your name" className="field" />
          </div>
          <div>
            <label htmlFor="phone" className="label">Mobile number</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              inputMode="tel"
              pattern="[+0-9\s\-]{10,16}"
              title="Enter a valid 10-digit mobile number"
              autoComplete="tel"
              placeholder="+91"
              className="field"
            />
          </div>
        </div>
        <div>
          <label htmlFor="address" className="label">Area & address</label>
          <input id="address" name="address" type="text" required maxLength={300} autoComplete="street-address" placeholder="Area & address in Delhi NCR" className="field" />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="pain-area" className="label">Pain area</label>
            <select id="pain-area" name="painArea" defaultValue="" className="field">
              <option value="" disabled>Select pain area</option>
              {painAreas.map((area) => (
                <option key={area}>{area}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="time" className="label">Preferred date & time</label>
            <input id="time" name="time" type="text" maxLength={100} placeholder="e.g. Tomorrow, 6 PM" className="field" />
          </div>
        </div>
        <div>
          <label htmlFor="notes" className="label">
            Your condition <span className="font-normal text-navy-600/60">(optional)</span>
          </label>
          <textarea id="notes" name="notes" rows={3} maxLength={1000} placeholder="Brief description of your condition" className="field resize-none" />
        </div>

        {status === 'error' && (
          <div className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
            {error} You can also reach us on{' '}
            <a href={WHATSAPP_HREF} className="font-semibold underline">WhatsApp</a> or call{' '}
            <a href={PHONE_HREF} className="font-semibold underline">{PHONE_DISPLAY}</a>.
          </div>
        )}

        <button
          type="submit"
          disabled={status === 'sending'}
          className="btn w-full bg-navy-800 py-4 text-lg text-white shadow-soft hover:bg-navy-900 hover:shadow-lift focus-visible:ring-navy-200 disabled:cursor-wait disabled:opacity-70"
        >
          {status === 'sending' ? 'Sending…' : 'Request Appointment'}
          {status !== 'sending' && <ArrowRightIcon className="h-5 w-5" />}
        </button>
      </form>
      <p className="mt-5 flex items-center justify-center gap-2 text-sm text-navy-600">
        <WhatsAppIcon className="h-4 w-4 text-leaf-600" />
        We respond within 10-15 minutes
      </p>
    </div>
  )
}
