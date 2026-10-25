import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

type Booking = {
  name: string
  phone: string
  address: string
  painArea: string
  time: string
  notes: string
}

// Best-effort limit per server instance: 5 requests per IP every 10 minutes
const RATE_LIMIT = 5
const RATE_WINDOW_MS = 10 * 60 * 1000
const recentRequests = new Map<string, number[]>()

function isRateLimited(ip: string) {
  const now = Date.now()
  const hits = (recentRequests.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS)
  hits.push(now)
  recentRequests.set(ip, hits)
  return hits.length > RATE_LIMIT
}

function clean(value: unknown, maxLength: number) {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : ''
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
}

function formatDate() {
  return new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' })
}

async function sendEmail(b: Booking) {
  const user = process.env.GMAIL_USER
  const pass = process.env.GMAIL_APP_PASSWORD
  if (!user || !pass) throw new Error('Gmail is not configured')

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user, pass },
  })

  const rows: [string, string][] = [
    ['Name', b.name],
    ['Phone', b.phone],
    ['Address', b.address],
    ['Pain area', b.painArea || 'Not given'],
    ['Preferred time', b.time || 'Not given'],
    ['Condition', b.notes || 'Not given'],
    ['Received', formatDate()],
  ]

  const telHref = `tel:${b.phone.replace(/[^\d+]/g, '')}`

  await transporter.sendMail({
    from: `"DrFitz Website" <${user}>`,
    to: process.env.BOOKING_NOTIFY_EMAIL || user,
    subject: `New booking request: ${b.name}${b.painArea ? ` (${b.painArea})` : ''}`,
    text: rows.map(([k, v]) => `${k}: ${v}`).join('\n'),
    html: `
      <div style="font-family:Arial,sans-serif;color:#1d3b4f;max-width:560px">
        <h2 style="margin:0 0 16px">New booking request</h2>
        <table style="border-collapse:collapse;width:100%">
          ${rows
            .map(
              ([k, v]) => `
            <tr>
              <td style="padding:8px 12px;border-bottom:1px solid #e1eaef;font-weight:bold;white-space:nowrap;vertical-align:top">${k}</td>
              <td style="padding:8px 12px;border-bottom:1px solid #e1eaef">${escapeHtml(v).replace(/\n/g, '<br>')}</td>
            </tr>`,
            )
            .join('')}
        </table>
        <p style="margin-top:20px">
          <a href="${escapeHtml(telHref)}" style="background:#5aa548;color:#fff;padding:10px 18px;border-radius:999px;text-decoration:none;font-weight:bold">Call ${escapeHtml(b.name)}</a>
        </p>
      </div>`,
  })
}

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
  if (isRateLimited(ip)) {
    return NextResponse.json({ error: 'Too many requests. Please try again in a few minutes.' }, { status: 429 })
  }

  let data: Record<string, unknown>
  try {
    data = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  // Honeypot filled in: pretend success so bots don't retry
  if (clean(data.company, 100)) {
    return NextResponse.json({ ok: true })
  }

  const booking: Booking = {
    name: clean(data.name, 100),
    phone: clean(data.phone, 20),
    address: clean(data.address, 300),
    painArea: clean(data.painArea, 50),
    time: clean(data.time, 100),
    notes: clean(data.notes, 1000),
  }

  const digits = booking.phone.replace(/\D/g, '')
  if (!booking.name || !booking.address) {
    return NextResponse.json({ error: 'Please fill in your name and address.' }, { status: 400 })
  }
  if (digits.length < 10 || digits.length > 13) {
    return NextResponse.json({ error: 'Please enter a valid mobile number.' }, { status: 400 })
  }

  try {
    await sendEmail(booking)
  } catch (err) {
    console.error('[booking] email failed:', err)
    return NextResponse.json({ error: 'We could not send your request right now.' }, { status: 502 })
  }

  return NextResponse.json({ ok: true })
}
