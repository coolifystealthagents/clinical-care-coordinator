import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const fail = (message) => { throw new Error(message); };
const check = (condition, message) => { if (!condition) fail(message); };

const nav = read('lib/content.ts');
const headerNav = [...nav.matchAll(/\{ href: '([^']+)', label: '([^']+)' \}/g)].slice(-3).map((match) => [match[1], match[2]]);
check(JSON.stringify(headerNav) === JSON.stringify([['/', 'Home'], ['/services', 'Services'], ['/contact-us', 'Contact Us']]), 'Primary navigation contract changed');

const siteChrome = read('components/SiteChrome.tsx');
check((siteChrome.match(/<Attribution/g) || []).length === 1, 'Header attribution must remain present');
check(siteChrome.includes('Skip to main content'), 'Skip link missing');
check(!siteChrome.includes('brand-compact') && !siteChrome.includes('>CCC<'), 'Header must retain the full identity at mobile widths');

const footerExplore = [
  ['/', 'Home'], ['/services', 'Services'], ['/contact-us', 'Contact Us'], ['/about', 'About'],
  ['/blog', 'Blog'], ['/research', 'Research'], ['/privacy', 'Privacy'], ['/terms', 'Terms'],
];
check(siteChrome.includes('<footer data-site-footer="true">'), 'Shared footer owner changed');
check(siteChrome.includes('className="footer-primary"'), 'Footer primary column layout missing');
check(siteChrome.includes('className="footer-brand"'), 'Footer brand column missing');
check(siteChrome.includes('Administrative support for clearer care team handoffs.'), 'Footer administrative support description changed');
check(siteChrome.includes('site.services.map((service)'), 'Footer Services column must use the canonical service registry');
check(siteChrome.includes('href={`/services/${service.slug}`}'), 'Footer service detail destinations changed');
for (const [href, label] of footerExplore) {
  check(siteChrome.includes(`href: '${href}', label: '${label}'`), `Footer Explore destination changed: ${label}`);
}
check(siteChrome.includes('aria-label="Footer navigation"'), 'Footer navigation label missing');
check(siteChrome.includes('aria-label="Service navigation"'), 'Footer service navigation label missing');
check(siteChrome.includes('src="/stealthagents-parent-logo.png"'), 'Approved Stealth Agents footer logo missing');
check(siteChrome.includes('StealthAgents recruits and supports the remote professionals behind our services, from matching and onboarding to ongoing team support.'), 'Verified parent-company disclosure changed');
check(siteChrome.includes('href="https://stealthagents.com/"'), 'Parent-company destination changed');
const parentLogo = fs.readFileSync(path.join(root, 'public/stealthagents-parent-logo.png'));
check(crypto.createHash('sha256').update(parentLogo).digest('hex') === 'bc5b225c1bf37d71ab282bc6d59b519e717263a8ecddd2423225a56d47416e45', 'Approved Stealth Agents footer logo bytes changed');
const chromeStyles = read('app/site-chrome-fixes.css');
check(chromeStyles.includes('[data-site-footer] .footer-primary') && chromeStyles.includes('grid-template-columns: minmax(18rem,1.45fr) minmax(13rem,1fr) minmax(9rem,.7fr)'), 'Footer desktop column layout changed');
check(chromeStyles.includes('[data-site-footer] .footer-links { display: block; }'), 'Footer Explore heading and links must share one column');
check(chromeStyles.includes('[data-site-footer] .footer-shell') && chromeStyles.includes('border-top: 1px solid rgba(246,247,243,.32)'), 'Footer top rule missing');
check(chromeStyles.includes('[data-site-footer] a:focus-visible') && chromeStyles.includes('outline: 3px solid var(--focus)'), 'Footer keyboard focus treatment missing');
check(chromeStyles.includes('@media(max-width:600px)') && chromeStyles.includes('grid-template-columns: minmax(0,1fr)'), 'Footer mobile stack missing');
check(chromeStyles.includes('background: #f1f3ee') && chromeStyles.includes('.site-parent-logo'), 'Parent logo light plate missing');

const approvedMark = fs.readFileSync(path.join(root, 'public/logo.svg'));
const appIcon = fs.readFileSync(path.join(root, 'app/icon.svg'));
check(appIcon.equals(approvedMark), 'App icon must be an exact-byte reuse of the approved handoff mark');
const defaultOgPath = path.join(root, 'public/brand/clinical-care-coordinator-open-graph.png');
check(fs.existsSync(defaultOgPath), 'Dedicated default Open Graph identity image missing');
const defaultOg = fs.readFileSync(defaultOgPath);
check(defaultOg.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])), 'Default Open Graph identity image must be PNG');
check(defaultOg.readUInt32BE(16) === 1200 && defaultOg.readUInt32BE(20) === 630, 'Default Open Graph identity image must be 1200x630');

const appFiles = [];
function collect(dir) {
  for (const entry of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
    const rel = path.join(dir, entry.name);
    if (entry.isDirectory()) collect(rel);
    else if (/\.(ts|tsx|js|mjs)$/.test(entry.name)) appFiles.push(rel);
  }
}
collect('app');
const onceHubFiles = appFiles.filter((file) => /<iframe[^>]+(?:oncehub|scheduleonce)|go\.oncehub\.com/i.test(read(file)));
check(JSON.stringify(onceHubFiles) === JSON.stringify(['app/thank-you/page.tsx']), `OnceHub must exist only on thank-you; found ${onceHubFiles.join(', ')}`);
const thankYou = read('app/thank-you/page.tsx');
check(thankYou.includes('href={bookingUrl}') && thankYou.includes('src={bookingUrl}'), 'OnceHub fallback and iframe must share the exact configured destination');
check(thankYou.indexOf('href={bookingUrl}') < thankYou.indexOf('src={bookingUrl}'), 'OnceHub fallback link must precede the iframe');

const form = read('components/LeadForm.tsx');
const fields = [...form.matchAll(/name="([^"]+)"/g)].map((match) => match[1]);
const expectedFields = ['first_name', 'last_name', 'email', 'phone_country', 'phone', 'company', 'company_website', 'company_size', 'positions_to_fill', 'referral_source', 'message', 'source', 'website_url'];
check(JSON.stringify(fields) === JSON.stringify(expectedFields), 'Lead field names or order changed');
check(form.includes('tracker.trackLead({'), 'Acknowledged-lead ACR event missing');
const trackedLeadBlock = form.match(/tracker\.trackLead\(\{([\s\S]*?)\n\s*\}\);/)?.[1] || '';
check(trackedLeadBlock && !trackedLeadBlock.includes('message'), 'Free-text message must not enter browser analytics');
check(!form.includes('onSubmit={submit}') && form.includes('type="button"'), 'Form must avoid the tracker native-submit scanner');
check(form.includes('if (!tracker?.trackLead)') && form.includes('return;'), 'Form must not report success when ACR is unavailable');
check(form.includes("result.status !== 'validated'"), 'Client must require successful first-party validation');
check(form.includes('tracker.flush()'), 'Tracker flush after validation missing');
check(form.includes("fetch('/api/submit-lead'"), 'First-party validation endpoint missing');
check(form.includes('Optional workflow preparation note'), 'Workflow note delivery limitation must be visible at the field');
check(form.includes('This site cannot confirm external receipt.'), 'Form must not overstate external lead receipt');
check(form.includes('The full submission is sent to this site for transient checks.'), 'Form must disclose first-party receipt of every submitted field');
check(form.includes('not included in that subsequent tracker payload or forwarded to an inquiry inbox'), 'Untracked fields must be described accurately');

const config = read('public/acr-config.js');
check(config.includes("siteId: 'clinical-care-coordinator'"), 'ACR site ID changed');
check(config.includes("endpoint: '/ingest/track'"), 'ACR proxy endpoint changed');
check(config.includes('funnelSteps:') && !config.includes('thanks-whats-next'), 'Direct confirmation visits must not be classified as bookings');
const confirmation = read('app/thanks-whats-next/page.tsx');
check(!/use client|<Script|<iframe|<form|trackLead|trackEvent|useEffect|searchParams/.test(confirmation), 'Confirmation must remain passive server-rendered content');
check(!thankYou.includes('href="/thanks-whats-next"') && thankYou.includes('id="prepare"') && thankYou.includes('href="#prepare"'), 'Pre-booking preparation must not link to booking confirmation');
const proxy = read('app/ingest/track/route.ts');
check(proxy.includes("payload.site_id !== SITE_ID"), 'ACR site envelope validation missing');
check(proxy.includes('MAX_BATCH_ITEMS = 200'), 'ACR replay capacity must match tracker backlog contract');
check(!proxy.includes('allowedEvents'), 'Do not constrain extensible ACR event names');

const leadApi = read('app/api/submit-lead/route.ts');
check(!leadApi.includes('ACR_LEAD_ENDPOINT'), 'Do not invent a second lead delivery endpoint');
check(leadApi.includes("x-requested-with") && leadApi.includes('isSameOrigin'), 'Lead endpoint request guards missing');
check(leadApi.includes("status: 'validated'"), 'Lead endpoint must report validation without claiming undocumented server delivery');
check(!leadApi.includes('sendLeadFallbackToMattermost'), 'Unconfigured fallback must not replace the existing ACR integration');

const contactPage = read('app/contact-us/page.tsx');
const contactStyles = read('app/contact-us/contact.css');
const contactFaqQuestions = [
  'What should I put in the form?',
  'What can a remote coordinator support?',
  'Can a coordinator give clinical advice?',
  'Does submitting the form guarantee a placement?',
];
check(contactPage.includes('<section className="contact-section faq-section"><div className="contact-faq-container">'), 'Contact questions must use its dedicated centered container');
check(!contactPage.includes('faq-section"><div className="contact-container narrow"'), 'Contact questions must not reconnect to the legacy container');
check(contactPage.includes('<p className="eyebrow">Before you submit</p><h2>Contact questions.</h2>'), 'Contact questions heading changed');
for (const question of contactFaqQuestions) check(contactPage.includes(`['${question}'`), `Contact FAQ question changed: ${question}`);
check(contactPage.includes('<details key={q}><summary>{q}</summary><p>{a}</p></details>'), 'Contact FAQ native accordion semantics changed');
check(contactPage.includes('The full submission is sent to this site for transient checks'), 'Contact introduction must disclose first-party receipt');
check(contactPage.includes('selected contact and organization fields are passed to lead attribution'), 'Contact form framing must explain actual field use');
check(contactStyles.includes('.contact-page .faq-section{max-width:none;width:100%}'), 'Contact FAQ outer section must span the viewport container');
check(contactStyles.includes('.contact-faq-container{width:min(840px,90vw);margin-inline:auto}'), 'Contact FAQ container must have equal responsive gutters');
check(contactStyles.includes('.contact-faq-container .section-heading{text-align:center;margin-inline:auto}'), 'Contact FAQ heading owner must be centered');
check(contactStyles.includes('.contact-faq-container details{text-align:left;min-width:0}'), 'Contact FAQ rows must stay readable and left aligned');

const services = read('lib/site.ts');
check((services.match(/slug: '/g) || []).length === 6, 'Exactly six service records are required');
for (const field of ['image:', 'preview:', 'fit:', 'workflow:', 'completedHandoff:', 'escalationOwner:']) {
  check((services.match(new RegExp(field, 'g')) || []).length === 6, `Every service must define ${field}`);
}
for (const asset of [
  '/specialist-studio/patient-scheduling.webp',
  '/specialist-studio/referral-coordination.webp',
  '/specialist-studio/care-gap-outreach.webp',
  '/specialist-studio/records-coordination.webp',
  '/specialist-studio/patient-communication.webp',
  '/specialist-studio/care-team-administration.webp',
]) check(services.includes(`src: '${asset}'`), `Canonical service image missing: ${asset}`);
const servicePage = read('app/services/[slug]/page.tsx');
check(!/['"]provider['"]?\s*:/.test(servicePage), 'Unsupported Service provider relationship returned');
check(servicePage.includes('src={service.image.src}') && servicePage.includes('alt={service.image.alt}'), 'Service hero must use canonical image data');
check(servicePage.includes('<ol className="service-workflow-steps">'), 'Service detail must expose an ordered workflow');
for (const marker of ['Completed handoff', 'Checks before completion', 'When work returns to your team']) check(servicePage.includes(marker), `Service workflow marker missing: ${marker}`);
check(servicePage.indexOf('service-workflow-detail') < servicePage.indexOf('id="scope"'), 'Service workflow must appear before the long scope detail');
const marketing = read('components/Marketing.tsx');
check(marketing.includes('service-card service-preview-card'), 'Homepage service previews missing');
check(marketing.includes('src={service.image.src}') && marketing.includes('alt=""') && marketing.includes('{service.preview}'), 'Homepage previews must use canonical decorative image and summary data');
for (const [, slug] of services.matchAll(/slug: '([^']+)'/g)) {
  check(fs.existsSync(path.join(root, 'public/specialist-studio/catalog', slug + '.webp')), 'Missing catalog thumbnail for ' + slug);
}
const servicesIndex = read('app/services/page.tsx');
check(servicesIndex.includes('service-comparison service-image-card-grid'), 'Services index image card grid missing');
check(servicesIndex.includes('src={`/specialist-studio/catalog/${service.slug}.webp`}') && servicesIndex.includes('{service.preview}'), 'Catalog cards must use dedicated thumbnails and concise summaries');
check(!servicesIndex.includes('service-card-collection'), 'Duplicate long Services card collection returned');
check(servicesIndex.includes('<ol className="workflow-example-list">'), 'Referral workflow must remain a semantic ordered list');
check(servicesIndex.includes('site.services[1].workflow.map'), 'Referral example must use canonical workflow steps');
check(servicesIndex.includes('Explore referral coordination'), 'Referral workflow CTA copy changed');
check(servicesIndex.includes('href="/services/referral-coordination"'), 'Referral workflow CTA destination changed');
const workflowIcons = ['InboxIcon', 'ClipboardCheckIcon', 'RouteIcon', 'CircleCheckIcon'];
check(servicesIndex.includes('const workflowIcons = [InboxIcon, ClipboardCheckIcon, RouteIcon, CircleCheckIcon]'), 'Referral workflow icon order changed');
const icons = read('components/Icons.tsx');
for (const icon of workflowIcons) check(icons.includes(`export function ${icon}()`), `Missing referral workflow icon: ${icon}`);
check((icons.match(/aria-hidden="true" focusable="false"/g) || []).length >= 4, 'Referral workflow icons must be decorative and unfocusable');

const editorialCollection = read('components/EditorialCollection.tsx');
check(editorialCollection.includes('const PAGE_SIZE = 12'), 'Editorial page size must stay at twelve');
check((editorialCollection.match(/value: '/g) || []).length === 6, 'Editorial libraries must expose six primary topics');
check(editorialCollection.includes('const haystack = `${item.topic} ${item.title}`.toLowerCase()'), 'Primary-topic classification must use the editor topic and title, not repeated archive boilerplate');
check(editorialCollection.indexOf("value: 'operations'") < editorialCollection.indexOf("value: 'coordination'"), 'Specific team-operations signals must be evaluated before broad coordination language');
check(editorialCollection.includes("/^\\d+$/.test(pageParam)"), 'Editorial page parameters must be parsed strictly');
for (const param of ['searchParams.q', 'searchParams.topic', 'searchParams.page']) check(editorialCollection.includes(param), `Editorial URL parameter missing: ${param}`);
check(editorialCollection.includes('role="search"') && editorialCollection.includes('name="q"'), 'Editorial search form semantics missing');
check(editorialCollection.includes('className="editorial-pagination"') && editorialCollection.includes("aria-current={pageNumber === page ? 'page' : undefined}"), 'Visible accessible pagination missing');
check(editorialCollection.includes('filtered.slice(firstItem, firstItem + PAGE_SIZE)'), 'Editorial cards must be paginated before rendering');
check(!editorialCollection.includes("'use client'") && !editorialCollection.includes('useSearchParams'), 'Editorial library must remain server rendered');
for (const file of ['app/blog/page.tsx', 'app/research/page.tsx']) {
  const page = read(file);
  check(page.includes('searchParams: Promise<EditorialSearchParams>') && page.includes('await searchParams'), `${file} must resolve shareable search state on the server`);
}

const reviews = JSON.parse(read('app/data/review-provenance.json'));
check(reviews.records.length === 10, 'Exactly ten sourced reviews are required');
check(reviews.source && reviews.verifiedOn, 'Review provenance is incomplete');

const curated = read('lib/curated-content.ts');
check((curated.match(/indexable: true/g) || []).length === 11, 'Curated indexable article count changed');
for (const match of curated.matchAll(/thumbnail: '([^']+)'/g)) {
  check(fs.existsSync(path.join(root, 'public', match[1].replace(/^\//, ''))), `Missing editorial asset ${match[1]}`);
}

const canonicalProxy = read('proxy.ts');
check(canonicalProxy.includes("request.headers.get('cf-visitor')"), 'Canonical proxy must honor Cloudflare visitor scheme');
check(canonicalProxy.includes("JSON.parse(cloudflareVisitor)?.scheme"), 'Cloudflare visitor scheme must be parsed as JSON');
check(canonicalProxy.includes("new URL(`https://${apex}`)"), 'Canonical redirect must use a fixed destination origin');

const nextConfig = read('next.config.mjs');
check(nextConfig.includes('https://static.cloudflareinsights.com'), 'CSP must allow the Cloudflare-injected analytics script');
check(nextConfig.includes('https://cloudflareinsights.com'), 'CSP must allow the Cloudflare analytics beacon');

const layout = read('app/layout.tsx');
check(layout.includes('acrtracking.stealthagents.us/v1/tracker.js'), 'Central tracker script missing');
check(!/modal|popup/i.test(siteChrome + read('components/Marketing.tsx')), 'Timed modal or popup marker returned');

// Marketing source is loaded above for service preview and controlled launch contracts.
const controlledLaunchCopy = [
  'A controlled launch',
  'Start narrow. Learn from the record.',
  'Select one recurring queue. Define accepted inputs, completion evidence, the licensed boundary, and named escalation owners. Review a small sample before the scope grows.',
  'Owner',
  'Who accepts the next action',
  'Evidence',
  'What supports the current status',
  'Exception',
  'When work pauses and transfers',
  'Map the first workflow',
];
for (const copy of controlledLaunchCopy) check(marketing.includes(copy), `Controlled launch copy changed: ${copy}`);
const removedControlledLaunchChecklist = [
  'handoff-checkpoints',
  'Confirm the source',
  'Keep the original request and current rule visible.',
  'Name the next owner',
  'Transfer context without transferring clinical judgment.',
  'Record acknowledgment',
  'Close only when the approved evidence is present.',
];
for (const removed of removedControlledLaunchChecklist) check(!marketing.includes(removed), `Removed Controlled launch checklist content returned: ${removed}`);
check(marketing.includes('src="/editorial/controlled-launch-handoff.webp"'), 'Controlled launch photograph missing');
check(marketing.includes('alt="Two clinic team members reviewing an administrative handoff document at a desk"'), 'Controlled launch photograph alt text changed');
check(marketing.includes('href="/contact-us">Map the first workflow</Link>'), 'Controlled launch CTA contract changed');
const controlledLaunchPhoto = fs.readFileSync(path.join(root, 'public/editorial/controlled-launch-handoff.webp'));
check(crypto.createHash('sha256').update(controlledLaunchPhoto).digest('hex') === 'bc96ee1d9a342ff8157c17714096d26dde0dcc84946a748ae88a425f3c6ea197', 'Controlled launch photograph bytes changed');
const globalStyles = read('app/globals.css');
check(globalStyles.includes('.handoff-photo') && globalStyles.includes('aspect-ratio:3/2'), 'Controlled launch photograph geometry missing');
check(!globalStyles.includes('.handoff-evidence'), 'Removed Controlled launch checklist wrapper styles returned');

console.log(JSON.stringify({ status: 'passed', services: 6, reviews: 10, indexableArticles: 11, retainedLeadFields: expectedFields.length, onceHubRoute: onceHubFiles[0] }));
