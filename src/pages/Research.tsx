import { deepDive, featured, papers, researchIntro } from '@/content/research';
import { MiniFooter } from '@/components/Footer';
import { TopBar } from '@/components/Nav';
import { StructuredData } from '@/components/StructuredData';
import { site } from '@/content/site';
import { researchData } from '@/content/structuredData';
import { ArrowNE, Label } from '@/components/ui';
import { Reveal, WordsPullUp } from '@/components/motion';
import { pages } from '@/content/seo';
import { usePageTitle } from './usePageTitle';

export default function Research() {
  usePageTitle(pages.research.title);
  return (
    <div className="wrap">
      <StructuredData data={researchData} />
      <TopBar />
      <main>
        <section className="page-title">
          <WordsPullUp as="h1" segments={researchIntro.title} onLoad />
          <Reveal delay={0.2} onLoad>
            <p>{researchIntro.subtitle}</p>
          </Reveal>
        </section>

        <Reveal>
          <article className="featured noise">
            <div>
              <p className="label">{featured.label}</p>
              <h2>{featured.title}</h2>
              <p>{featured.body}</p>
            </div>
            <div className="flex flex-col items-start gap-4 md:items-end">
              <p className="text-[13px] text-cream/60 md:text-right">{featured.venue}</p>
              <a className="btn-cream" href={featured.file.href} target="_blank" rel="noreferrer">
                Read the case study <span className="btn-dot" aria-hidden="true"><ArrowNE /></span>
              </a>
            </div>
          </article>
        </Reveal>

        <section aria-labelledby="papers-title">
          <h2 id="papers-title" className="sr-only">Papers</h2>
          <div className="border-t border-cream/10">
            {papers.map((p, i) => (
              <Reveal key={p.id} delay={Math.min(i, 4) * 0.05} y={14}>
                <article className="row">
                  <span className="idx">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 title={p.title}>{p.short}</h3>
                    <p className="mt-3 max-w-[60ch] text-[14px] leading-relaxed text-cream/60">{p.finding}</p>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-cream/40">{p.authors}</p>
                  </div>
                  <span className="venue">{[p.venue, p.year].filter(Boolean).join(' · ')}</span>
                  <span className="metric flex flex-col items-end gap-3 max-[1100px]:items-start">
                    <span>
                      <b>{p.metric.value}</b> {p.metric.label}
                    </span>
                    {p.file && (
                      <a
                        className="inline-flex items-center gap-1.5 text-cream underline decoration-cream/30 underline-offset-4 hover:decoration-cream"
                        href={p.file.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${p.file.kind} of ${p.short}`}
                      >
                        {p.file.kind} <ArrowNE size={12} />
                      </a>
                    )}
                  </span>
                </article>
              </Reveal>
            ))}
          </div>
          <a className="btn-ghost glass mt-8" href={site.ieee} target="_blank" rel="me noreferrer">
            Author profile on IEEE Xplore <ArrowNE />
          </a>
        </section>

        <section className="sec">
          <Reveal>
            <div className="deep">
              <div>
                <Label>{deepDive.label}</Label>
                <h2>{deepDive.title}</h2>
                {deepDive.body.map((para) => (
                  <p key={para.slice(0, 20)}>{para}</p>
                ))}
              </div>
              <div className="table-wrap">
                <table className="metrics">
                  <caption className="sr-only">Landslide segmentation results on the Bijie dataset</caption>
                  <thead>
                    <tr>{deepDive.table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {deepDive.table.rows.map((r) => (
                      <tr key={r.cells[0]} className={r.best ? 'best' : undefined}>
                        {r.cells.map((c, j) => (j === 0 ? <th key={j} scope="row" className="!text-[14px] !normal-case !tracking-normal !font-normal">{c}</th> : <td key={j}>{c}</td>))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        </section>
      </main>
      <MiniFooter />
    </div>
  );
}
