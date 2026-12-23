import type { Metadata } from 'next';
import Link from 'next/link';
import { DocumentaryHero } from '@/components/Editorial';
import { EditorialCollection, type EditorialSearchParams } from '@/components/EditorialCollection';
import { indexableResearchPosts } from '@/lib/content';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Administrative Care Workflow Research',
  description: 'Source led briefs for measuring and reviewing administrative care coordination without overstating clinical meaning.',
  alternates: { canonical: `https://${site.domain}/research` },
};

export default async function ResearchPage({ searchParams }: { searchParams: Promise<EditorialSearchParams> }) {
  const resolvedSearchParams = await searchParams;
  const items = indexableResearchPosts.map((post) => ({
    slug: post.slug,
    title: post.title,
    summary: post.summary,
    topic: post.cluster,
    publishedAt: post.publishedAt,
    image: post.thumbnail,
    finding: post.finding,
  }));
  if (!items.length) return <><main><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/which-care-coordination-tasks-need-an-office-specialist-study\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(23, 40, 34);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/study-heroes/which-care-coordination-tasks-need-an-office-specialist-study.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:source-sans-3, Arial, sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Which care coordination tasks need an office specialist?</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/care-handoff-management\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(23, 40, 34);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/rs-data/care-handoff-management.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:source-sans-3, Arial, sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Care handoffs: What gets lost between shifts?</strong><span>Read the study &rarr;</span></span></a></div>"}}/><div style={{maxWidth:1080,margin:"0 auto",padding:"60px 5% 0"}}><h1 style={{fontSize:"clamp(34px,5vw,56px)",lineHeight:1.17}}>Research</h1><p style={{marginTop:18,fontSize:18,lineHeight:1.6}}>We checked 24 job ads in the US. We found “scheduling” in 5 and “referral” in 4. Here is what those words can tell us about the work.</p></div><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/healthcare-operational-efficiency\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(23, 40, 34);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/rs-data/healthcare-operational-efficiency.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:source-sans-3, Arial, sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Which tasks appear in clinical care job ads?</strong><span>Read the study &rarr;</span></span></a></div>"}} /></main></>;
return <main id="main-content"><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/care-handoff-management\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(23, 40, 34);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/rs-data/care-handoff-management.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:source-sans-3, Arial, sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Care handoffs: What gets lost between shifts?</strong><span>Read the study &rarr;</span></span></a></div>"}}/>
    <DocumentaryHero
      eyebrow="Research library"
      title="Measure workflows without overstating evidence."
      lede="Source led briefs for leaders who need reproducible definitions, visible limitations, and protected decision boundaries in administrative care operations."
      image="/editorial/clinical-operations-research.webp"
      alt="Operations analyst comparing de-identified charts with a tablet"
      credit="Jakub Zerdzicki"
      source="https://www.pexels.com/photo/20142114/"
      tone="research"
    ><div className="hero-actions"><a className="button primary" href="#research-library-title">Browse research topics</a><Link className="quiet-link" href="/blog">Read implementation guides</Link></div></DocumentaryHero><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/healthcare-operational-efficiency\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(23, 40, 34);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/rs-data/healthcare-operational-efficiency.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:source-sans-3, Arial, sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Which tasks appear in clinical care job ads?</strong><span>Read the study &rarr;</span></span></a></div>"}} />
    <EditorialCollection kind="research" items={items} searchParams={resolvedSearchParams} />
    <section className="collection-context research-context"><div><p className="eyebrow">Evidence policy</p><h2>Administrative findings stay administrative.</h2></div><p>The library does not present workflow completion, routing, acknowledgment, or elapsed time as proof of clinical quality, safety, urgency, appropriateness, compliance, or patient outcomes. Sources retain their original scope, and qualified owners must assess local applicability.</p></section>
    <section className="collection-conversion"><div><p className="eyebrow">From method to operating routine</p><h2>Build a review process your team can reproduce.</h2><p>Start with one defined population, source inventory, status model, and accountable reviewer.</p></div><Link className="button primary" href="/contact-us">Discuss your workflow</Link></section>
  </main>;
}
