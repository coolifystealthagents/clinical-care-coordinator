import Link from 'next/link';
import { Fragment, type ReactNode } from 'react';
import { site } from '@/lib/site';
import type { ArticleSection, FAQ, RelatedArticle } from '@/lib/types';

type Source = { label: string; url: string };
type EditorialArticleProps = {
  kind: 'Blog' | 'Research';
  slug: string;
  title: string;
  description: string;
  category: string;
  publishedAt: string;
  indexable: boolean;
  thumbnail?: string;
  keyTakeaway?: string;
  sections: ArticleSection[];
  faq: FAQ[];
  conclusion?: string;
  methodology?: string;
  sources: Source[];
  sourceContext?: string;
  relatedService?: string;
  relatedArticles?: RelatedArticle[];
  archiveCanonical?: string;
};

export function headingId(heading: string) {
  return heading.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

function renderInline(text: string): ReactNode[] {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g);
  return parts.map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) return <a key={`link-${index}`} href={link[2]}>{link[1]}</a>;
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold) return <strong key={`bold-${index}`}>{bold[1]}</strong>;
    return part;
  });
}

function renderParagraphs(text: string): ReactNode[] {
  return text.split(/\r?\n\s*\r?\n/).map((paragraph, index) => <p key={`paragraph-${index}`}>{renderInline(paragraph)}</p>);
}

function ArticleBanner({ position }: { position: 'top' | 'middle' | 'bottom' }) {
  return <section className="article-cta article-banner-shell owner-sheet-banner" data-article-banner={position} data-owner-banner="true" aria-label="Workflow consultation">
    <div className="article-banner-copy">
      <p className="eyebrow">Apply this to your workflow</p>
      <p className="article-banner-title"><strong>Define a support role with visible boundaries.</strong></p>
      <p>Bring one recurring administrative workflow. We will help map the permitted tasks, evidence, review owner, and escalation points.</p>
    </div>
    <Link className="button primary owner-sheet-banner-button" data-banner-cta="true" href="/contact-us">Book a free consultation</Link>
  </section>;
}

function publishedLabel(date: string) {
  return `Published ${new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`))}`;
}

export function EditorialArticle(props: EditorialArticleProps) {
  const segment = props.kind.toLowerCase();
  const canonicalPath = `/${segment}/${props.slug}`;
  const canonicalUrl = `https://${site.domain}${canonicalPath}`;
  const guide = props.archiveCanonical || (props.kind === 'Blog' ? '/blog' : '/research');

  if (!props.indexable) {
    return <main id="main-content" className="archive-page">
      <header className="article-hero archive-hero">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link><span aria-hidden="true">/</span><Link href={`/${segment}`}>{props.kind}</Link><span aria-hidden="true">/</span><span>Archive</span>
        </nav>
        <p className="eyebrow">Archived supporting note</p>
        <h1>{props.title}</h1>
        <p>{props.description}</p>
      </header>
      <section className="archive-notice" aria-labelledby="archive-status">
        <div>
          <p className="eyebrow">Editorial status</p>
          <h2 id="archive-status">This note has been retained for reference.</h2>
          <p>Its original URL remains available, but the note is not part of the current indexed collection. It may reflect an earlier outline or narrower treatment of the topic.</p>
          <p>Use the reviewed guide below for current scope boundaries, implementation detail, sources, and related reading.</p>
        </div>
        <Link className="button primary" href={guide}>Read the canonical guide</Link>
      </section>
    </main>;
  }

  const toc = [
    ...props.sections.map((section) => ({ id: headingId(section.heading), label: section.heading })),
    ...(props.methodology ? [{ id: 'methodology', label: 'Methodology' }] : []),
    { id: headingId('Common questions'), label: 'Common questions' },
    { id: headingId('Conclusion'), label: 'Conclusion' },
  ];
  const articleSchema = {
    '@context': 'https://schema.org', '@type': 'Article', headline: props.title,
    description: props.description, datePublished: props.publishedAt, dateModified: props.publishedAt,
    mainEntityOfPage: canonicalUrl, author: { '@type': 'Organization', name: `${site.name} Editorial Team` },
    publisher: { '@type': 'Organization', name: site.name },
    ...(props.thumbnail ? { image: `https://${site.domain}${props.thumbnail}` } : {}),
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `https://${site.domain}/` },
      { '@type': 'ListItem', position: 2, name: props.kind, item: `https://${site.domain}/${segment}` },
      { '@type': 'ListItem', position: 3, name: props.title, item: canonicalUrl },
    ],
  };
  const faqSchema = {
    '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: props.faq.map((item) => ({
      '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a.replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s*\r?\n\s*/g, ' ') },
    })),
  };

  return <main id="main-content">
    <JsonLd data={articleSchema} /><JsonLd data={breadcrumbSchema} /><JsonLd data={faqSchema} />
    <header className={`article-hero ${props.kind === 'Research' ? 'research-article-hero' : 'blog-article-hero'}`}>
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link><span aria-hidden="true">/</span><Link href={`/${segment}`}>{props.kind}</Link><span aria-hidden="true">/</span><span>{props.category}</span>
      </nav>
      <div className="article-hero-grid">
        <div>
          <p className="eyebrow">{props.category}</p>
          <h1>{props.title}</h1>
          <p className="article-deck">{props.description}</p>
          <p className="meta">By {site.name} Editorial Team · <time dateTime={props.publishedAt}>{publishedLabel(props.publishedAt)}</time></p>
        </div>
        {props.thumbnail && <figure className="topic-image"><img src={props.thumbnail} alt={`${props.title} topic illustration`} /></figure>}
      </div>
    </header>
    <section className="article-shell">
      <article className="article-prose" data-article-body="true">
        {props.keyTakeaway && <div className="takeaway"><p className="eyebrow">Key takeaway</p><p>{renderInline(props.keyTakeaway)}</p></div>}
        <details className="mobile-toc"><summary>Table of contents</summary><nav aria-label="Table of contents">{toc.map((item) => <a key={item.id} href={`#${item.id}`}>{item.label}</a>)}</nav></details>
        <ArticleBanner position="top" />
        {props.sections.map((section, index) => <Fragment key={section.heading}>
          <section className="article-section">
            <h2 id={headingId(section.heading)}>{section.heading}</h2>
            {section.paragraphs.map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{renderInline(paragraph)}</p>)}
            {section.table && <div className="article-table-wrap"><table>
              <thead><tr>{section.table.headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr></thead>
              <tbody>{section.table.rows.map((row, rowIndex) => <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex}>{renderInline(cell)}</td>)}</tr>)}</tbody>
            </table></div>}
          </section>
          {index === 2 && <ArticleBanner position="middle" />}
        </Fragment>)}
        {props.methodology && <section><h2 id="methodology">Methodology</h2><p>{renderInline(props.methodology)}</p></section>}
        <section className="article-faq" aria-labelledby="common-questions">
          <h2 id="common-questions">Common questions</h2>
          {props.faq.map((item) => <details key={item.q} open><summary>{item.q}</summary>{renderParagraphs(item.a)}</details>)}
        </section>
        {props.conclusion && <section className="article-conclusion" aria-labelledby="conclusion">
          <h2 id="conclusion">Conclusion</h2>
          {renderParagraphs(props.conclusion)}
        </section>}
        {props.sources.length > 0 && <section className="source-panel" aria-labelledby="references-heading">
          <h2 id="references-heading">References</h2>
          {props.sourceContext && <p>{renderInline(props.sourceContext)}</p>}
          <ul>{props.sources.map((source) => <li key={source.url}><a href={source.url} rel="noopener noreferrer">{source.label}</a></li>)}</ul>
        </section>}
        <ArticleBanner position="bottom" />
      </article>
      <aside className="article-rail" aria-label="Article resources" data-article-sidebar="true">
        <nav className="rail-card rail-toc" aria-label="On this page">
          <strong>On this page</strong>
          {toc.map((item) => <a key={item.id} href={`#${item.id}`}>{item.label}</a>)}
        </nav>
        <div className="rail-card rail-cta">
          <p className="eyebrow">Need a controlled first workflow?</p>
          <p>Bring one recurring handoff. We can map the steps, owner, and review check with you.</p>
          <Link className="button light owner-sheet-banner-button" href="/contact-us">Talk with our team</Link>
        </div>
      </aside>
    </section>
  </main>;
}
