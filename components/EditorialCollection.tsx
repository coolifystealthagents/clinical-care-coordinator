import Link from 'next/link';
import { TopicVisual } from '@/components/Visuals';

export type EditorialCollectionItem = {
  slug: string;
  title: string;
  summary: string;
  topic: string;
  publishedAt: string;
  meta?: string;
  image?: string;
  finding?: string;
};

export type EditorialSearchParams = {
  q?: string | string[];
  topic?: string | string[];
  page?: string | string[];
};

type Props = {
  kind: 'blog' | 'research';
  items: EditorialCollectionItem[];
  searchParams?: EditorialSearchParams;
};

const PAGE_SIZE = 12;
const primaryTopics = [
  { value: 'referrals', label: 'Referrals', keywords: ['referral'] },
  { value: 'records', label: 'Records & evidence', keywords: ['record', 'document', 'evidence', 'traceability', 'information governance'] },
  { value: 'communication', label: 'Communication', keywords: ['communication', 'outreach', 'language', 'inbox', 'message'] },
  { value: 'access', label: 'Access & scheduling', keywords: ['access', 'scheduling', 'appointment', 'authorization', 'eligibility', 'medication', 'equipment'] },
  { value: 'operations', label: 'Team operations', keywords: ['operation', 'ownership', 'capacity', 'queue', 'backlog', 'panel', 'quality', 'measurement', 'safety', 'coaching', 'delegation', 'exception', 'aging', 'cash', 'dispute', 'month-end', 'utilization', 'planning', 'reproducibility'] },
  { value: 'coordination', label: 'Care coordination', keywords: ['transition', 'handoff', 'continuity', 'discharge', 'community', 'home care', 'coordination', 'support'] },
] as const;

function scalar(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] ?? '' : value ?? '';
}

function classify(item: EditorialCollectionItem) {
  // Classify from the editor-assigned topic and title. Summaries and findings
  // repeat broad coordination language across the archive and would swamp the
  // more useful workflow-specific groups.
  const haystack = `${item.topic} ${item.title}`.toLowerCase();
  return primaryTopics.find((topic) => topic.keywords.some((keyword) => haystack.includes(keyword)))?.value ?? 'operations';
}

function hrefFor(kind: Props['kind'], values: { q?: string; topic?: string; page?: number }) {
  const params = new URLSearchParams();
  if (values.q) params.set('q', values.q);
  if (values.topic) params.set('topic', values.topic);
  if (values.page && values.page > 1) params.set('page', String(values.page));
  const query = params.toString();
  return `/${kind}${query ? `?${query}` : ''}#${kind}-library-title`;
}

function pageWindow(page: number, totalPages: number) {
  const candidates = new Set([1, totalPages, page - 2, page - 1, page, page + 1, page + 2]);
  return [...candidates].filter((value) => value >= 1 && value <= totalPages).sort((a, b) => a - b);
}

export function EditorialCollection({ kind, items, searchParams = {} }: Props) {
  const base = kind === 'blog' ? '/blog' : '/research';
  const noun = kind === 'blog' ? 'guides' : 'briefs';
  const query = scalar(searchParams.q).trim();
  const requestedTopic = scalar(searchParams.topic);
  const activeTopic = primaryTopics.some((topic) => topic.value === requestedTopic) ? requestedTopic : '';
  const normalizedQuery = query.toLocaleLowerCase();
  const filtered = items.filter((item) => {
    if (activeTopic && classify(item) !== activeTopic) return false;
    if (!normalizedQuery) return true;
    return `${item.title} ${item.summary} ${item.topic} ${item.finding ?? ''}`.toLocaleLowerCase().includes(normalizedQuery);
  });
  if (kind === 'blog') filtered.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageParam = scalar(searchParams.page);
  const requestedPage = /^\d+$/.test(pageParam) ? Number(pageParam) : 1;
  const page = Number.isFinite(requestedPage) ? Math.min(Math.max(requestedPage, 1), totalPages) : 1;
  const firstItem = (page - 1) * PAGE_SIZE;
  const pagedItems = filtered.slice(firstItem, firstItem + PAGE_SIZE);
  const libraryTitleId = `${kind}-library-title`;
  const pageNumbers = pageWindow(page, totalPages);

  return <section className="collection-cluster editorial-library" aria-labelledby={libraryTitleId}>
    <div className="cluster-heading editorial-filter-block">
      <p className="eyebrow">Browse the library</p>
      <h2 id={libraryTitleId}>Find the workflow you need to clarify.</h2>
      <p>Search the full library or choose one of six primary topics. Results are shown twelve at a time.</p>
      <form action={base} method="get" role="search">
        <label htmlFor={`${kind}-search`}>Search {noun}</label>
        <input id={`${kind}-search`} name="q" type="search" defaultValue={query} placeholder={`Search ${noun} by workflow, question, or evidence`} />
        {activeTopic && <input type="hidden" name="topic" value={activeTopic} />}
        <button type="submit">Search</button>
      </form>
      {(query || activeTopic) && <p className="editorial-clear"><Link href={`${base}#${libraryTitleId}`}>Clear search and topic</Link></p>}
    </div>

    <nav className="editorial-topics" aria-label={`Filter ${noun} by primary topic`}>
      <Link href={hrefFor(kind, { q: query })} aria-current={!activeTopic ? 'true' : undefined}>All topics</Link>
      {primaryTopics.map((topic) => <Link key={topic.value} href={hrefFor(kind, { q: query, topic: topic.value })} aria-current={activeTopic === topic.value ? 'true' : undefined}>{topic.label}</Link>)}
    </nav>

    <p className="editorial-result-count" aria-live="polite">
      {filtered.length === 0 ? `No ${noun} match this search.` : `Showing ${firstItem + 1}–${Math.min(firstItem + PAGE_SIZE, filtered.length)} of ${filtered.length} ${noun}`}
    </p>

    {pagedItems.length > 0 ? <div className={kind === 'blog' ? 'article-grid' : 'content-grid'}>
      {pagedItems.map((item) => <Link href={`${base}/${item.slug}`} className={kind === 'blog' ? 'article-card' : 'content-card'} key={item.slug}>
        <TopicVisual title={item.title} src={item.image} />
        <span className="pill">{item.topic}</span>
        <h3>{item.title}</h3>
        {kind === 'blog' && item.publishedAt && (
          <small>Published <time dateTime={item.publishedAt}>{new Date(item.publishedAt).toLocaleDateString('en-US', {
            month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC',
          })}</time></small>
        )}
        <p>{item.summary}</p>
        {item.finding && <p className="research-card-finding"><strong>Finding:</strong> {item.finding}</p>}
        <span className="text-link">{kind === 'blog' ? `Read the guide${item.meta ? ` · ${item.meta}` : ''}` : 'Read the brief'}</span>
      </Link>)}
    </div> : <div className="editorial-empty"><h3>Try a broader search.</h3><p>Remove a phrase or clear the topic to see the complete library.</p></div>}

    {totalPages > 1 && <nav className="editorial-pagination" aria-label={`${kind === 'blog' ? 'Guide' : 'Research'} result pages`}>
      {page > 1 ? <Link href={hrefFor(kind, { q: query, topic: activeTopic, page: page - 1 })} rel="prev">Previous</Link> : <span aria-disabled="true">Previous</span>}
      {pageNumbers.map((pageNumber, index) => <span className="pagination-slot" key={pageNumber}>
        {index > 0 && pageNumber - pageNumbers[index - 1] > 1 && <span className="pagination-ellipsis" aria-hidden="true">…</span>}
        <Link href={hrefFor(kind, { q: query, topic: activeTopic, page: pageNumber })} aria-current={pageNumber === page ? 'page' : undefined} aria-label={`Page ${pageNumber}`}>{pageNumber}</Link>
      </span>)}
      {page < totalPages ? <Link href={hrefFor(kind, { q: query, topic: activeTopic, page: page + 1 })} rel="next">Next</Link> : <span aria-disabled="true">Next</span>}
    </nav>}
  </section>;
}
