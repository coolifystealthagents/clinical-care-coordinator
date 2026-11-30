import type { Metadata } from 'next';
import Link from 'next/link';

const bookingUrl = 'https://go.oncehub.com/StealthAgentsTeam?brdr=1pxd8d8d8&dt=&em=1&Si=1';

export const metadata: Metadata = {
  title: 'Request received by this site',
  description: 'Continue to optional scheduling after a business inquiry. External receipt of the lead-attribution payload is not confirmed.',
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return <main id="main-content">
    <section className="thank-you-compact" aria-labelledby="thank-you-title"><div><p className="eyebrow">Continue to optional scheduling</p><h1 id="thank-you-title">Thanks. Schedule a conversation if you choose.</h1><p>If you arrived here after submitting the inquiry form, the submission was checked by this site. Selected contact and organization fields were then passed to lead attribution and a flush was requested, but this site cannot confirm external receipt. The Website / URL and optional workflow note values were not included in that subsequent tracker payload or forwarded to an inquiry inbox.</p></div></section>
    <section id="booking" className="section booking-section booking-first-fold"><div className="section-heading"><p className="eyebrow">Optional scheduling</p><h2>Choose an available time.</h2><p>Availability and booking confirmation are managed by the scheduling provider.</p><p><a className="button primary" href={bookingUrl} target="_blank" rel="noopener noreferrer">Open booking calendar in a new tab</a></p></div><iframe className="booking-frame" title="Choose an available consultation time" src={bookingUrl} loading="eager"/><p className="booking-preparation-link"><Link className="quiet-link" href="#prepare">Review preparation notes</Link></p></section>
    <section className="conversion-onward thank-you-preparation" id="prepare"><div><p className="eyebrow">Prepare for a later conversation</p><h2>Bring one administrative queue and its current owner.</h2><p className="thank-you-note">A conversation is optional. This request does not guarantee a meeting, match, placement, or service delivery.</p><p>If you schedule a conversation, prepare what a complete handoff should show. Keep patient names, dates of birth, diagnoses, appointment details, record contents, and other protected health information out of general inquiries and preparation notes. Use hypothetical or deidentified examples instead.</p></div><Link className="button primary" href="/services">Review services</Link></section>
  </main>;
}
