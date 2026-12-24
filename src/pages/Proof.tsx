import { courses, events, photos, proofIntro, type Credential } from '@/content/proof';
import { site } from '@/content/site';
import { MiniFooter } from '@/components/Footer';
import { TopBar } from '@/components/Nav';
import { ArrowNE, Label } from '@/components/ui';
import { Reveal, WordsPullUp } from '@/components/motion';
import { pages } from '@/content/seo';
import { usePageTitle } from './usePageTitle';

function CredentialGrid({ items }: { items: Credential[] }) {
  return (
    <div className="certs">
      {items.map((c, i) => (
        <Reveal key={c.title} delay={(i % 3) * 0.06} y={14}>
          <a className={`cert${c.accent ? ' accent' : ''}`} href={c.href} target="_blank" rel="noreferrer">
            <span className="issuer">{c.issuer}</span>
            <h3>{c.title}</h3>
            <span className="foot-line">
              <span>{c.date}</span>
              <span className="inline-flex items-center gap-1.5">{c.action} <ArrowNE size={12} /></span>
            </span>
          </a>
        </Reveal>
      ))}
    </div>
  );
}

export default function Proof() {
  usePageTitle(pages.proof.title);
  return (
    <div className="wrap">
      <TopBar />
      <main>
        <section className="page-title">
          <WordsPullUp as="h1" segments={proofIntro.title} onLoad />
          <Reveal delay={0.2} onLoad>
            <p>{proofIntro.subtitle}</p>
          </Reveal>
        </section>

        <div className="photos">
          {photos.map((p, i) => (
            <Reveal key={p.src} delay={i * 0.08}>
              <figure>
                <a href={p.src} target="_blank" rel="noreferrer" aria-label={`Open full size: ${p.caption}`}>
                  <img src={p.src} alt={p.alt} loading="lazy" />
                </a>
                <figcaption>{p.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <section className="sec">
          <div className="sec-head">
            <div>
              <Label>Events and recognition</Label>
              <WordsPullUp segments="Presented, selected, shortlisted." className="h2" />
            </div>
            <Reveal>
              <a className="btn-cream" href={site.resume} target="_blank" rel="noreferrer">
                Download résumé <span className="btn-dot" aria-hidden="true">↓</span>
              </a>
            </Reveal>
          </div>
          <CredentialGrid items={events} />
        </section>

        <section className="sec sec-tight">
          <div className="sec-head">
            <div>
              <Label>Certificates</Label>
              <WordsPullUp segments="Verified, with links." className="h2" />
            </div>
          </div>
          <CredentialGrid items={courses} />
        </section>
      </main>
      <MiniFooter />
    </div>
  );
}
