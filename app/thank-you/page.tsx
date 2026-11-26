import type { Metadata } from 'next';
import Link from 'next/link';

const bookingUrl = 'https://go.oncehub.com/StealthAgentsTeam?brdr=1pxd8d8d8&dt=&em=1&Si=1';

export const metadata: Metadata = {
  title: 'Contact request recorded',
  description: 'Your contact request was recorded through lead attribution. Choose an available consultation time if you would like to continue.',
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return <main id="main-content">
    <section className="thank-you-compact" aria-labelledby="thank-you-title"><div><p className="eyebrow">Contact request recorded</p><h1 id="thank-you-title">Thanks. Your inquiry is in.</h1><p>Your contact and organization fields were recorded through our lead attribution service. The workflow description is not sent to an external inquiry inbox.</p></div></section>
    <section id="booking" className="section booking-section booking-first-fold"><div className="section-heading"><p className="eyebrow">Optional scheduling</p><h2>Choose an available time.</h2><p>Availability and booking confirmation are managed by the scheduling provider.</p><p><a className="button primary" href={bookingUrl} target="_blank" rel="noopener noreferrer">Open booking calendar in a new tab</a></p></div><iframe className="booking-frame" title="Choose an available consultation time" src={bookingUrl} loading="eager"/><p className="booking-preparation-link"><Link className="quiet-link" href="#prepare">Review preparation notes</Link></p></section>
    <section className="conversion-onward thank-you-preparation" id="prepare"><div><p className="eyebrow">Prepare for the conversation</p><h2>Bring one administrative queue and its current owner.</h2><p className="thank-you-note">A conversation is optional. This request does not guarantee a meeting, match, placement, or service delivery.</p><p>Note what a complete handoff should show. Keep patient names, dates of birth, diagnoses, appointment details, record contents, and other protected health information out of general inquiries and preparation notes. Use hypothetical or deidentified examples instead.</p></div><Link className="button primary" href="/services">Review services</Link></section>
  </main>;
}
