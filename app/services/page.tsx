import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { CircleCheckIcon, ClipboardCheckIcon, InboxIcon, RouteIcon } from '@/components/Icons';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Administrative care coordination services',
  description: 'Compare six focused remote coordination roles for scheduling, referrals, outreach, records, messages, and care team administration.',
  alternates: { canonical: '/services' },
};

const model = [
  ['Define the queue', 'Name the approved source, current owner, completion evidence, and exceptions before work moves.'],
  ['Prepare and coordinate', 'A remote coordinator follows the documented path and keeps status, source, and next action visible.'],
  ['Review and improve', 'Your accountable team samples outputs, resolves escalations, and approves any change in scope.'],
];

const comparison = [
  {
    slug: 'patient-scheduling',
    fit: 'Appointment requests, confirmations, or reminders are accumulating across approved channels.',
    coordinator: 'Enter requests, offer permitted times, send approved reminders, and record responses or barriers.',
    team: 'Own visit type rules, clinical urgency, exceptions, and decisions requiring professional authorization.',
    handoff: 'A dated appointment status or contact attempt, with any exception assigned to a named owner.',
  },
  {
    slug: 'referral-coordination',
    fit: 'Referrals stall while teams wait on receipt confirmation or listed documents.',
    coordinator: 'Create queue records, check receipt through approved channels, request listed items, and route delays.',
    team: 'Choose clinical destination and priority, assess referral appropriateness, and interpret clinical material.',
    handoff: 'Source-linked status, receipt evidence, visible missing items, and an acknowledged next owner.',
  },
  {
    slug: 'care-gap-outreach',
    fit: 'An authorized outreach list needs consistent, approved administrative follow-up.',
    coordinator: 'Use the approved population, channel, and script; record attempt and response states; route questions.',
    team: 'Define eligibility and care gaps, make recommendations, and assess symptoms, risk, or urgency.',
    handoff: 'A traceable attempt record and, when needed, the original question routed to its authorized owner.',
  },
  {
    slug: 'records-coordination',
    fit: 'Requests, authorizations, receipts, and missing documents need a shared status trail.',
    coordinator: 'Track approved request fields, authorization checkpoints, dates, receipts, and reconciliation items.',
    team: 'Make legal or privacy determinations, approve out-of-scope disclosure, and interpret record content.',
    handoff: 'A dated request ledger and receipt inventory, with gaps or authorization questions assigned for review.',
  },
  {
    slug: 'patient-communication',
    fit: 'Routine nonclinical messages need acknowledgement and reliable routing.',
    coordinator: 'Use approved topics and templates, preserve the original message, and track transfer and receipt.',
    team: 'Handle clinical meaning, triage, symptoms, advice, care instructions, and safety concerns.',
    handoff: 'The original context, a traceable transfer, and evidence that the named recipient acknowledged it.',
  },
  {
    slug: 'care-team-administration',
    fit: 'Meeting preparation and follow-through are taking time away from team operations.',
    coordinator: 'Prepare approved agendas, maintain action registers, record owners and due dates, and surface blockers.',
    team: 'Approve decisions, assign professional accountability, interpret discussion, and create or approve care plans.',
    handoff: 'A reviewable action record that distinguishes decisions from tasks and names an owner and due point.',
  },
];

const workflow = [
  { icon: InboxIcon, title: 'Receive', copy: 'A referral arrives through an approved channel and is entered with its source and current status.' },
  { icon: ClipboardCheckIcon, title: 'Check', copy: 'The coordinator checks the defined receipt signal and marks only the listed missing items.' },
  { icon: RouteIcon, title: 'Route', copy: 'A stalled transfer or unclear destination pauses for the named team owner, with the source context intact.' },
  { icon: CircleCheckIcon, title: 'Close', copy: 'The record shows the receipt evidence or the owner who accepted the unresolved next action.' },
];

export default function ServicesPage() {
  return <main id="main-content">
    <section className="service-index-hero services-photo-hero">
      <div className="services-hero-copy"><p className="eyebrow">Administrative support scopes</p><h1>Choose the queue. Then design the handoff.</h1><p>Six focused service lines help care teams add administrative continuity without transferring clinical authority. Compare the work, the evidence, and the boundary before choosing a starting point.</p><ul className="services-scope-list" aria-label="Every service scope defines"><li>Permitted work</li><li>Inspectable evidence</li><li>Protected decisions</li></ul><div className="hero-actions"><Link className="button primary" href="/contact-us">Discuss one workflow</Link><a className="quiet-link" href="#service-comparison">Compare service lines</a></div></div>
      <figure className="services-hero-media"><Image src="/editorial/services-care-coordination.webp" alt="Two care coordinators reviewing an administrative handoff together at a workstation" fill priority sizes="(max-width: 950px) 90vw, 48vw"/></figure>
    </section>

    <section id="service-comparison" className="section ruled-section service-comparison-section">
      <div className="section-heading"><p className="eyebrow">Six focused roles</p><h2>Find the closest operational fit.</h2><p>Compare the trigger, coordinator tasks, decisions your team keeps, and the evidence that makes a handoff complete.</p></div>
      <div className="service-comparison" role="list" aria-label="Compare care coordination service lines">
        {comparison.map((item) => {
          const service = site.services.find(({ slug }) => slug === item.slug)!;
          return <article className="comparison-card" role="listitem" key={item.slug}>
            <header><p className="card-kicker">{service.theme === 'message' ? 'Communication queue' : `${service.theme} workflow`}</p><h3><Link href={`/services/${service.slug}`}>{service.name}</Link></h3><p>{service.short}</p></header>
            <div className="comparison-detail"><h4>Good fit when</h4><p>{item.fit}</p></div>
            <div className="comparison-detail"><h4>Coordinator handles</h4><p>{item.coordinator}</p></div>
            <div className="comparison-detail comparison-retained"><h4>Care team retains</h4><p>{item.team}</p></div>
            <div className="comparison-detail"><h4>Completed handoff</h4><p>{item.handoff}</p></div>
            <Link className="text-link" href={`/services/${service.slug}`}>Review full scope and controls</Link>
          </article>;
        })}
      </div>
      <p className="comparison-note">All work depends on written procedures, approved access, supervision, and local escalation rules. A coordinator does not provide clinical care or make clinical decisions.</p>
    </section>

    <section className="section service-workflow-example">
      <div className="workflow-example-copy"><p className="eyebrow">A concrete workflow</p><h2>What a referral handoff can look like.</h2><p>For example, a team can define how a routine referral enters its queue, what counts as receipt, and who owns an exception. The coordinator follows those administrative steps and records the evidence; the care team retains destination and priority decisions.</p><Link className="quiet-link" href="/services/referral-coordination">Explore referral coordination</Link></div>
      <ol className="workflow-example-list">{workflow.map(({ icon: Icon, title, copy }) => <li key={title}><span className="workflow-example-icon" aria-hidden="true"><Icon /></span><div className="workflow-example-text"><h3>{title}</h3><p>{copy}</p></div></li>)}</ol>
    </section>

    <section className="section service-card-collection" id="service-collection">
      <div className="section-heading"><p className="eyebrow">Explore each service</p><h2>Go deeper on the working scope.</h2><p>Each service page details the tasks, inputs, outputs, escalation triggers, review checks, and role boundary.</p></div>
      <div className="service-grid">{site.services.map((service) => <Link className="service-card" href={`/services/${service.slug}`} key={service.slug}><span className={`service-symbol symbol-${service.theme}`} aria-hidden="true"/><p className="card-kicker">{service.theme === 'message' ? 'Communication queue' : `${service.theme} workflow`}</p><h3>{service.name}</h3><p>{service.short}</p><p className="boundary-line"><strong>Boundary:</strong> {service.licensed[0]} stays with the authorized owner.</p><span className="text-link">Review scope and controls</span></Link>)}</div>
    </section>

    <section className="section operating-model"><div className="section-heading"><p className="eyebrow">Operating model</p><h2>Delegation that leaves a trail.</h2></div><div className="model-grid">{model.map(([title, copy]) => <article key={title}><span className="model-mark" aria-hidden="true"/><h3>{title}</h3><p>{copy}</p></article>)}</div></section>

    <section className="section boundary-panel"><div><p className="eyebrow">Licensed boundary</p><h2>The coordinator supports the path, not the clinical decision.</h2></div><div><p>Remote coordinators can prepare records, maintain approved statuses, send approved administrative messages, and route exceptions. They do not assess symptoms, determine urgency, diagnose, prescribe, create care plans, interpret clinical material, or replace licensed staff.</p><p>Your organization defines supervision, access, privacy controls, emergency procedures, and the professionals who accept escalations.</p></div></section>

    <section className="section launch-path"><div className="section-heading"><p className="eyebrow">How engagement starts</p><h2>Begin with a workflow small enough to inspect.</h2><p>A conversation starts with operational context, not patient details, and does not commit either party to a placement or launch.</p></div><div className="path-line"><article><h3>Bring the current state</h3><p>Share the administrative steps, systems, queue owner, and recurring failure points. Keep patient information out of the inquiry form.</p></article><article><h3>Set acceptance rules</h3><p>Agree on inputs, output evidence, access, response rules, and the exact point where the work transfers.</p></article><article><h3>Test and review</h3><p>Use a limited initial scope, review a sample, and revise the procedure before adding volume or adjacent tasks.</p></article></div></section>

    <section className="closing"><p className="eyebrow">Bring one recurring queue</p><h2>Turn a coordination problem into a reviewable role.</h2><p>We can discuss fit and next steps without collecting patient or clinical details.</p><Link className="button light" href="/contact-us">Start the conversation</Link></section>
  </main>;
}
