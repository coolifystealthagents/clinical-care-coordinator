import { ConfirmedDirectory } from './confirmed-offerings';
import './directory.css';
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

const workflowIcons = [InboxIcon, ClipboardCheckIcon, RouteIcon, CircleCheckIcon];

const serviceGroups = [
  [
    "access",
    "Access and referrals",
    [
      "patient-scheduling",
      "referral-coordination"
    ]
  ],
  [
    "follow-up",
    "Outreach and communication",
    [
      "care-gap-outreach",
      "patient-communication"
    ]
  ],
  [
    "operations",
    "Records and care operations",
    [
      "records-coordination",
      "care-team-administration"
    ]
  ]
] as const;

export default function ServicesPage() {
  return <main id="main-content">
    <section className="service-index-hero services-photo-hero">
      <div className="services-hero-copy"><p className="eyebrow">Administrative support scopes</p><h1>Choose the queue. Then design the handoff.</h1><p>Six focused service lines help care teams add administrative continuity without transferring clinical authority. Compare the work, the evidence, and the boundary before choosing a starting point.</p><ul className="services-scope-list" aria-label="Every service scope defines"><li>Permitted work</li><li>Inspectable evidence</li><li>Protected decisions</li></ul><div className="hero-actions"><Link className="button primary" href="/contact-us">Discuss one workflow</Link><a className="quiet-link" href="#service-collection">Compare service lines</a></div></div>
      <figure className="services-hero-media"><Image src="/editorial/services-care-coordination.webp" alt="Two care coordinators reviewing an administrative handoff together at a workstation" fill priority sizes="(max-width: 950px) 90vw, 48vw"/></figure>
    </section>

    <section id="service-collection" className="section ruled-section service-comparison-section">
      <div className="section-heading"><p className="eyebrow">Six focused roles</p><h2>Find the closest operational fit.</h2><p>Start with the queue that needs a clearer administrative path. Each full service brief defines the evidence, protected decisions, and transfer owner.</p></div>
      <nav className="clinical-directory-jumps" aria-label="Service categories">
        {serviceGroups.map(([id, name]) => <a key={id} href={`#${id}`}>{name}</a>)}
      </nav>
      {serviceGroups.map(([id, name, slugs]) => <section className="clinical-directory-group" key={id} id={id} aria-labelledby={`${id}-title`}>
        <h3 id={`${id}-title`}>{name}</h3>
        <div className="service-comparison service-image-card-grid" role="list">
          {site.services.filter(({ slug }) => slugs.some((value) => value === slug)).map((service) => <article className="comparison-card service-image-card" role="listitem" key={service.slug}>
          <figure className="service-card-media"><Image src={service.image.src} alt="" fill sizes="(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 30vw" style={{ objectPosition: service.image.position }} /></figure>
          <div className="service-card-content">
            <p className="card-kicker">{service.theme === 'message' ? 'Communication queue' : `${service.theme} workflow`}</p>
            <h4><Link href={`/services/${service.slug}`}>{service.name}</Link></h4>
            <p>{service.preview}</p>
            <div className="service-fit"><strong>Good fit when</strong><p>{service.fit}</p></div>
            <Link className="text-link" href={`/services/${service.slug}`}>Review scope and workflow</Link>
          </div>
        </article>)}
        </div>
      </section>)}
      <p className="comparison-note">All work depends on written procedures, approved access, supervision, and local escalation rules. A coordinator does not provide clinical care or make clinical decisions.</p>
    </section>
    <ConfirmedDirectory />
    <section className="selection-guide" aria-label="Find the right administrative queue">
      <h2>Find the right administrative queue</h2>
      <div><h3>Appointment or referral?</h3><p>A visit with a confirmed provider belongs in scheduling. A request awaiting a destination or supporting document belongs in referral coordination.</p></div>
      <div><h3>Message or record?</h3><p>Log an incoming question in patient communication. Send document requests to records coordination under the practice’s access rules.</p></div>
    </section>

    <section className="section service-workflow-example">
      <div className="workflow-example-copy"><p className="eyebrow">A concrete workflow</p><h2>What a referral handoff can look like.</h2><p>For example, a team can define how a routine referral enters its queue, what counts as receipt, and who owns an exception. The coordinator follows those administrative steps and records the evidence; the care team retains destination and priority decisions.</p><Link className="quiet-link" href="/services/referral-coordination">Explore referral coordination</Link></div>
      <ol className="workflow-example-list">{site.services[1].workflow.map(({ title, detail }, index) => { const Icon = workflowIcons[index]; return <li key={title}><span className="workflow-example-icon" aria-hidden="true"><Icon /></span><div className="workflow-example-text"><h3>{title}</h3><p>{detail}</p></div></li>; })}</ol>
    </section>

    <section className="section operating-model"><div className="section-heading"><p className="eyebrow">Operating model</p><h2>Delegation that leaves a trail.</h2></div><div className="model-grid">{model.map(([title, copy]) => <article key={title}><span className="model-mark" aria-hidden="true"/><h3>{title}</h3><p>{copy}</p></article>)}</div></section>

    <section className="section boundary-panel"><div><p className="eyebrow">Licensed boundary</p><h2>The coordinator supports the path, not the clinical decision.</h2></div><div><p>Remote coordinators can prepare records, maintain approved statuses, send approved administrative messages, and route exceptions. They do not assess symptoms, determine urgency, diagnose, prescribe, create care plans, interpret clinical material, or replace licensed staff.</p><p>Your organization defines supervision, access, privacy controls, emergency procedures, and the professionals who accept escalations.</p></div></section>

    <section className="section launch-path"><div className="section-heading"><p className="eyebrow">How engagement starts</p><h2>Begin with a workflow small enough to inspect.</h2><p>A conversation starts with operational context, not patient details, and does not commit either party to a placement or launch.</p></div><div className="path-line"><article><h3>Bring the current state</h3><p>Share the administrative steps, systems, queue owner, and recurring failure points. Keep patient information out of the inquiry form.</p></article><article><h3>Set acceptance rules</h3><p>Agree on inputs, output evidence, access, response rules, and the exact point where the work transfers.</p></article><article><h3>Test and review</h3><p>Use a limited initial scope, review a sample, and revise the procedure before adding volume or adjacent tasks.</p></article></div></section>

    <section className="closing"><p className="eyebrow">Bring one recurring queue</p><h2>Turn a coordination problem into a reviewable role.</h2><p>We can discuss fit and next steps without collecting patient or clinical details.</p><Link className="button light" href="/contact-us">Start the conversation</Link></section>
  </main>;
}
