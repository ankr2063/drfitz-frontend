import type { Metadata } from 'next'
import LegalPage from '@/components/LegalPage'
import { EMAIL, PHONE_DISPLAY, PHONE_HREF } from '@/components/site'

export const metadata: Metadata = {
  title: 'Privacy Policy | DrFitz Physiotherapy',
  description: 'How DrFitz Physiotherapy collects, uses and protects your personal and health information.',
}

export default function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy" updated="25 October 2026">
      <p>
        DrFitz Physiotherapy (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) provides home physiotherapy services across Delhi NCR. This policy explains what personal information we collect when you use this website or book a session with us, why we collect it, and the choices you have. It is written in line with the Digital Personal Data Protection Act, 2023 and the Information Technology Act, 2000.
      </p>

      <h2>1. Information we collect</h2>
      <p>When you fill in our appointment form, message us on WhatsApp, call or email us, we may collect:</p>
      <ul>
        <li><strong>Contact details</strong> &mdash; your name, mobile number and email address.</li>
        <li><strong>Visit details</strong> &mdash; your address or area in Delhi NCR and your preferred date and time.</li>
        <li><strong>Health information</strong> &mdash; the pain area or condition you tell us about, and any notes you choose to share. During treatment we also keep clinical notes about your assessment and progress.</li>
      </ul>
      <p>
        We do not ask for payment card details on this website. We do not knowingly collect information from children except through a parent or guardian who books on their behalf.
      </p>

      <h2>2. How we use your information</h2>
      <ul>
        <li>To respond to your enquiry and confirm, schedule or reschedule your appointment.</li>
        <li>To plan and deliver your treatment and track your recovery.</li>
        <li>To contact you about your sessions by phone, SMS, WhatsApp or email.</li>
        <li>To meet our legal, regulatory and record-keeping obligations.</li>
      </ul>
      <p>We do not sell your personal information, and we do not use your health information for advertising.</p>

      <h2>3. Your consent</h2>
      <p>
        By submitting the appointment form or contacting us, you consent to us using your information for the purposes above. You can withdraw your consent at any time by contacting us. Withdrawing consent will not affect anything we did before, but we may not be able to continue providing treatment without the information we need.
      </p>

      <h2>4. Who we share it with</h2>
      <p>We share your information only when needed to provide our service:</p>
      <ul>
        <li>With the physiotherapist assigned to your care.</li>
        <li>With service providers we use to run our business, such as our email, messaging (including WhatsApp) and website hosting providers. They may only use your information to provide their service to us.</li>
        <li>When required by law, or to protect someone&apos;s health or safety in an emergency.</li>
      </ul>

      <h2>5. Cookies and third-party content</h2>
      <p>
        This website does not use advertising or tracking cookies. Some images on the site are loaded from a third-party image service, which may receive basic technical information such as your IP address and browser type when your browser loads them. Links to WhatsApp open WhatsApp, which is governed by its own privacy policy.
      </p>

      <h2>6. How long we keep it</h2>
      <p>
        We keep enquiry details for as long as needed to respond and arrange your care. Treatment records are kept for as long as required for continuity of care and by applicable law, and are then deleted or anonymised.
      </p>

      <h2>7. How we protect it</h2>
      <p>
        We use reasonable technical and organisational safeguards to protect your information from unauthorised access, loss or misuse. No method of transmission over the internet is completely secure, so we cannot guarantee absolute security.
      </p>

      <h2>8. Your rights</h2>
      <p>You can ask us to:</p>
      <ul>
        <li>Tell you what personal information we hold about you.</li>
        <li>Correct or update information that is inaccurate or incomplete.</li>
        <li>Delete your information, unless we are required to keep it by law.</li>
        <li>Nominate another person to exercise these rights on your behalf.</li>
      </ul>

      <h2>9. Grievances and contact</h2>
      <p>
        For any question, request or complaint about your personal information, contact us at <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>. We aim to respond within 7 working days. If you are not satisfied with our response, you may approach the Data Protection Board of India.
      </p>

      <h2>10. Changes to this policy</h2>
      <p>
        We may update this policy from time to time. The latest version will always be on this page, with the date it was last updated shown at the top.
      </p>
    </LegalPage>
  )
}
