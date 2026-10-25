import type { Metadata } from 'next'
import LegalPage from '@/components/LegalPage'
import { EMAIL, PHONE_DISPLAY, PHONE_HREF } from '@/components/site'

export const metadata: Metadata = {
  title: 'Terms of Service | DrFitz Physiotherapy',
  description: 'Terms for booking and receiving home physiotherapy services from DrFitz Physiotherapy.',
}

export default function TermsOfService() {
  return (
    <LegalPage title="Terms of Service" updated="25 October 2026">
      <p>
        These terms apply when you use this website or book and receive physiotherapy services from DrFitz Physiotherapy (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;). By booking a session, you agree to them.
      </p>

      <h2>1. Our services</h2>
      <p>
        We provide physiotherapy assessment and treatment at your home in Delhi NCR, delivered by qualified physiotherapists. The conditions listed on this website are examples; whether we can help with your condition will be decided after an assessment.
      </p>

      <h2>2. Not for emergencies</h2>
      <p>
        <strong>Our services are not an emergency service.</strong> If you have severe pain, a suspected fracture, chest pain, difficulty breathing, sudden weakness or any other medical emergency, call 112 or go to the nearest hospital.
      </p>

      <h2>3. Medical information on this website</h2>
      <p>
        Content on this website is general information and is not a diagnosis or a substitute for an in-person assessment. Do not start, stop or change any treatment based on it alone.
      </p>

      <h2>4. Booking an appointment</h2>
      <ul>
        <li>Submitting the form or messaging us is a request, not a confirmed booking. Your appointment is confirmed only when we confirm it by phone, WhatsApp, SMS or email.</li>
        <li>Please give accurate contact, address and health details so we can plan your session safely.</li>
        <li>Visit times are subject to availability and travel conditions. We will let you know as early as possible if we are running late or need to reschedule.</li>
      </ul>

      <h2>5. Your responsibilities</h2>
      <ul>
        <li>Tell your physiotherapist about your medical history, medicines, recent surgery, pregnancy or any other condition that may affect treatment.</li>
        <li>Provide a safe, reasonably clear space for the session. A family member or carer should be present for minors and, where needed, elderly patients.</li>
        <li>Follow the exercise and home-care advice given, and tell us promptly if your symptoms get worse.</li>
      </ul>

      <h2>6. Fees and payment</h2>
      <p>
        Home visit fees start from ₹800 per session and may vary with location, condition and session length. We will tell you the fee before your first session. Payment is due as agreed with us at the time of booking.
      </p>

      <h2>7. Cancellations and rescheduling</h2>
      <p>
        If you need to cancel or reschedule, please let us know as early as possible by phone or WhatsApp so we can offer the slot to another patient. We may charge for sessions cancelled at very short notice or where the patient is unavailable when the physiotherapist arrives.
      </p>

      <h2>8. Results</h2>
      <p>
        Recovery varies from person to person. While we always aim for the best outcome, we cannot guarantee a particular result or recovery time. Testimonials on this website reflect individual experiences.
      </p>

      <h2>9. Right to refuse or stop treatment</h2>
      <p>
        We may decline or stop treatment if we believe it is not clinically appropriate, if the environment is unsafe, or in case of abusive or inappropriate behaviour towards our staff. Where treatment is not appropriate, we will advise you to seek suitable care.
      </p>

      <h2>10. Limitation of liability</h2>
      <p>
        To the extent permitted by law, we are not liable for any indirect or consequential loss arising from the use of this website or our services. Nothing in these terms limits any liability that cannot be limited under Indian law.
      </p>

      <h2>11. Privacy</h2>
      <p>
        We handle your personal and health information as described in our <a href="/privacy">Privacy Policy</a>.
      </p>

      <h2>12. Governing law</h2>
      <p>
        These terms are governed by the laws of India. Any disputes are subject to the jurisdiction of the courts in Delhi.
      </p>

      <h2>13. Changes and contact</h2>
      <p>
        We may update these terms from time to time; the latest version will always be on this page. For any questions, contact us at <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>.
      </p>
    </LegalPage>
  )
}
