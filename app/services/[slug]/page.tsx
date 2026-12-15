import { ServiceReviewPacket, ServiceReviewQuestion } from '../service-review-packet';
import { OperatingNotes } from "../OperatingNotes";
import { confirmedOfferings, type Offering } from '../confirmed-offerings';
import ScopeExample from '../ScopeExample';
import { ownerHandoffs } from '../owner-handoffs';
import { handoffExamples } from "./handoff-examples";
import './role-guide.css';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { site } from '@/lib/site';
import { serviceBySlug } from '@/lib/content';

export function generateStaticParams() { return [...site.services.map(({ slug }) => slug), ...Object.keys(confirmedOfferings)].map((slug) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const offering = confirmedOfferings[slug];
  if (offering) return { title: offering.title, description: offering.deliverable, alternates: { canonical: `/services/${slug}` }, openGraph: { images: [{ url: offering.photo, alt: offering.alt }] } };
  const service = serviceBySlug(slug);
  if (!service) return {};
  return {
    title: `${service.name} for care teams`,
    description: `${service.short} Review the tasks, inputs, outputs, escalation triggers, launch steps, and licensed boundaries for this remote support role.`,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: { images: [{ url: service.image.src, alt: service.image.alt }] },
  };
}


function specialistService(slug: string, offering: Offering) {
  const [scope, evidence] = offering.editorial?.sections ?? [];
  const stepNotes = [
    'Confirm the task and its source under the organization’s current instructions.',
    'Record the approved administrative action and keep open questions visible.',
    'Send the handoff and any approval request to the assigned owner.',
  ];
  return {
    slug,
    name: offering.editorial?.heading ?? offering.title,
    short: offering.deliverable,
    image: { src: offering.photo, alt: offering.alt, position: undefined },
    completedHandoff: offering.deliverable,
    scope: scope?.paragraphs[0] ?? offering.deliverable,
    workflow: offering.workflow.map((title, index) => ({ title, detail: stepNotes[index] })),
    inputs: scope?.paragraphs.slice(1) ?? ['The approved request, source record, and reviewer'],
    tasks: offering.workflow,
    outputs: [offering.deliverable],
    checks: evidence?.paragraphs ?? ['Compare each status with its approved source.'],
    licensed: [offering.owner],
    escalationOwner: offering.owner,
    triggers: ['Conflicting details in the approved source records', 'An outstanding approval or decision outside the written instructions'],
    launch: ['Choose an approved sample and define the completion evidence', 'Confirm the owner and escalation route'],
    reading: [],
    faq: [
      { q: 'What should be included in the first example?', a: `${offering.deliverable} Use fictional or redacted records when scoping the work.` },
      { q: 'Where do exceptions go?', a: offering.owner },
      ...(offering.editorial?.questions ?? []).map(({ question, answer }) => ({ q: question, a: answer })),
    ],
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const offering = confirmedOfferings[slug];
  const service = offering ? specialistService(slug, offering) : serviceBySlug(slug);
  if (!service) notFound();
  const handoff = offering ? ["The handoff your team can review", offering.deliverable] : ownerHandoffs[slug];
  const url = `https://${site.domain}/services/${service.slug}`;
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `https://${site.domain}` },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `https://${site.domain}/services` },
        { '@type': 'ListItem', position: 3, name: service.name, item: url },
      ] },
      { '@type': 'Service', name: service.name, description: service.scope, url, serviceType: 'Remote administrative staffing support', areaServed: 'Remote' },
      { '@type': 'FAQPage', mainEntity: service.faq.map((item) => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a } })) },
    ],
  };


  const related = offering
    ? Object.entries(confirmedOfferings).filter(([id, item]) => id !== slug && item.group === offering.group)
      .slice(0, 3).map(([id, item]) => ({ slug: id, name: item.title, short: item.deliverable }))
    : site.services.filter(item => item.slug !== service.slug).slice(0, 3);
  const example = offering ? {
    title: 'How a real exception reaches the right owner',
    request: offering.example,
    action: 'Compare the request with the approved source, record open questions, and send the review item to the assigned owner.',
    handoff: offering.deliverable,
    routine: 'Record the latest verified status and where the next administrative action belongs.',
    review: 'Check that the record identifies the source, reviewer, and action still needed.',
  } : handoffExamples[service.slug];
  return <main id="main-content" className="role-guide">
    {!offering && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}/>}
    <div className="rg-top">
      <header className="rg-wrap rg-intro">
        <div className="service-layout-title" data-service-masthead="image-first">
          <p className="rg-cap">Care coordination</p>
          <h1>{service.name}</h1>
        </div>
        <div className="rg-copy">
          <p>{service.short}</p>
          <div className="rg-actions"><Link id={`cta-services-${service.slug}-bookcall`} className="rg-action" href="/contact-us">Discuss this workflow ↗</Link><Link className="rg-text-link" href={offering ? "/services#additional-services" : "/services"}>{offering ? "All services" : "Compare services"}</Link></div>
        </div>
        <figure className="rg-preview">
          <div className="rg-photo"><Image src={service.image.src} alt={service.image.alt} fill priority sizes="(max-width: 800px) 100vw, 46vw" style={{ objectPosition: service.image.position }} /></div>
          <figcaption><small>Completed handoff</small><strong>{service.completedHandoff}</strong></figcaption>
        </figure>
      </header>
      <dl className="rg-wrap rg-facts">
        <div><dt>Best fit</dt><dd>Clinical administration teams</dd></div>
        <div><dt>Starting input</dt><dd>{service.inputs[0]}</dd></div>
        <div><dt>First output</dt><dd>{service.outputs[0]}</dd></div>
        <div><dt>Review owner</dt><dd>{offering ? "Designated workflow owner" : "Licensed care team"}</dd></div>
      </dl>
    </div>
    <nav aria-label="Service sections" className="rg-menu"><div className="rg-wrap">
      <a href="#overview">Overview</a><a href="#scope">Scope</a><a href="#workflow">Workflow</a><a href="#controls">Controls</a>{handoff && <a href="#owner-handoff">Owner handoff</a>}{example && <a href="#example">Example handoff</a>}<a href="#working-example">Worked example</a><a href="#review-packet">Review checklist</a><a href="#faq">Questions</a><a href="#related">Related</a>
    </div></nav>
    <section id="overview" className="rg-wrap rg-band rg-lead">
      <div className="rg-head"><p className="rg-cap">Role brief</p><h2>Where this role fits</h2></div><div><p>{service.scope}</p></div>
    </section>
    <section id="workflow" className="rg-band rg-dark service-workflow-detail ">
      <div className="rg-wrap"><div className="rg-head"><p className="rg-cap">Working sequence</p><h2>From intake to care-team handoff</h2></div><ol className="service-workflow-steps">{service.workflow.map((step, index) => (
        <li key={step.title}>
          <span className="step-number" aria-hidden="true">{index + 1}</span>
          <h3>{step.title}</h3>
          <p>{step.detail}</p>
        </li>
      ))}</ol></div>
    </section>
    <section id="scope" className="rg-wrap rg-band ">
      {offering && <span id="offering-scope" className="rg-legacy-anchor" />}
      <div className="rg-head"><p className="rg-cap">Administrative scope</p><h2>What the work includes</h2></div><div className="rg-panels">
        <article className="rg-panel"><h3>{offering?.editorial?.sections[0]?.heading ?? "What your team provides"}</h3><ul className="rg-list">{service.inputs.map(item => <li key={item}>{item}</li>)}</ul></article>
        <article className="rg-panel"><h3>Coordinator responsibilities</h3><ul className="rg-list">{service.tasks.map(item => <li key={item}>{item}</li>)}</ul></article>
        <article className="rg-panel"><h3>What your team receives</h3><ul className="rg-list">{service.outputs.map(item => <li key={item}>{item}</li>)}</ul></article>
      </div>
    </section>
    <section id="controls" className="rg-wrap rg-band ">
      <div className="rg-head"><p className="rg-cap">Quality controls</p><h2>How the work is checked</h2></div><div className="rg-two"><article><h3>Checks before completion</h3>{offering?.editorial?.sections[1] && <h4>{offering.editorial.sections[1].heading}</h4>}<ul className="rg-list">{service.checks.map(item => <li key={item}>{item}</li>)}</ul></article><article><h3>Decision boundaries</h3><ul className="rg-list">{service.licensed.map(item => <li key={item}>{item}</li>)}</ul></article></div>
    </section>
    <section id="exceptions" className="rg-wrap rg-band ">
      <div className="rg-head"><p className="rg-cap">Escalation</p><h2>When work returns to your team</h2></div><p>{service.escalationOwner}</p><div className="rg-two"><div><h3>Escalation triggers</h3><ul className="rg-list">{service.triggers.map(item => <li key={item}>{item}</li>)}</ul></div><div><h3>Launch checklist</h3><ul className="rg-list">{service.launch.map(item => <li key={item}>{item}</li>)}</ul></div></div>
    </section>
    {example && <>
      <section id="example" className="rg-wrap rg-band">
        {offering && <span id="offering-example" className="rg-legacy-anchor" />}
        <div className="rg-head">
          <p className="rg-cap">Example handoff</p>
          <h2>{example.title}</h2>
        </div>
        <div className="rg-panels">
          <article className="rg-panel"><h3>What comes in</h3><p>{example.request}</p></article>
          <article className="rg-panel"><h3>What the assistant does</h3><p>{example.action}</p></article>
          <article className="rg-panel"><h3>What your team receives</h3><p>{example.handoff}</p></article>
        </div>
      </section>
      <section className="rg-wrap rg-band rg-lead">
        <div className="rg-head"><p className="rg-cap">Ongoing work</p><h2>Keeping the queue current</h2></div>
        <div className="rg-two">
          <div><h3>During each shift</h3><p>{example.routine}</p></div>
          <div><h3>At the team review</h3><p>{example.review}</p></div>
        </div>
      </section>
    </>}
    {handoff && <section id="owner-handoff" className="rg-wrap rg-band rg-lead">
      <div className="rg-head">
        {offering && <span id="offering-handoff" className="rg-legacy-anchor" />}
        <h2>{handoff[0]}</h2>
      </div>
      {offering ? <div><p>{handoff[1]}</p><h3>Who owns the decision</h3><p>{offering.owner}</p></div> : <p>{handoff[1]}</p>}
    </section>}
    {offering ? (
      <section id="working-example" className="rg-wrap rg-band">
        <h2>Worked example</h2>
        {offering.editorial?.sections.slice(2).map(({ heading, paragraphs }) => (
          <div key={heading}><h3>{heading}</h3>{paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
        ))}
        <ScopeExample id={service.name} />
      </section>
    ) : <OperatingNotes slug={slug} className="rg-wrap rg-band" />}
    <ServiceReviewPacket slug={slug} className="rg-wrap" />
    <section id="faq" className="rg-wrap rg-band rg-lead">
      <div className="rg-head">{offering && <span id="offering-faq" className="rg-legacy-anchor" />}<p className="rg-cap">Frequently asked questions</p><h2>Before you get started</h2></div><div className="rg-questions">{service.faq.map(item => <details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}<ServiceReviewQuestion slug={slug} /></div>
    </section>
    <section id="related" className="rg-wrap rg-band ">
      <div className="rg-head"><p className="rg-cap">Related services</p><h2>Adjacent services</h2></div><div className="rg-related">{related.map(item => <Link key={item.slug} href={`/services/${item.slug}`}><strong>{item.name} ↗</strong><span>{item.short}</span></Link>)}</div><div className="rg-reading">{service.reading.map(item => <Link className="rg-text-link" key={item.href} href={item.href}>{item.label} ↗</Link>)}</div>
    </section>
    <section className="rg-end"><div className="rg-wrap">
      {offering ? <div><h2>Plan the first handoff</h2><p>Bring a representative task, its approved source and the name of the reviewer.</p></div> : <h2>Which administrative handoff needs support?</h2>}
      <Link className="rg-action" id={`cta-services-${service.slug}-consultation`} href="/contact-us">{offering ? "Schedule a consultation" : "Discuss this service ↗"}</Link>
    </div></section>
  </main>;
}
