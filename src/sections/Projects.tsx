import { useCallback, useState } from 'react';
import { projects, type Project } from '@/content/projects';
import { media, site } from '@/content/site';
import { CaseStudy } from '@/components/CaseStudy';
import { LazyVideo } from '@/components/LazyVideo';
import { ArrowNE, GithubIcon, Label } from '@/components/ui';
import { Reveal, WordsPullUp } from '@/components/motion';

export function Projects() {
  const [open, setOpen] = useState<Project | null>(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <section className="sec sec-tight" id="work">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <Label>Selected work</Label>
            <WordsPullUp
              segments={[{ text: "Things I've built" }, { text: 'and shipped to real users.', className: 'muted' }]}
              className="h2"
            />
          </div>
        </div>

        <div className="work-grid">
          <Reveal>
            <div className="wcard video">
              <LazyVideo src={media.work} />
              <p className="wv-text">Research that ships.</p>
            </div>
          </Reveal>

          {projects.map((p, i) => (
            <Reveal key={p.id} delay={((i + 1) % 4) * 0.08} className={p.wide ? 'span-2' : undefined}>
              <button type="button" className={p.wide ? 'wcard wide' : 'wcard'} onClick={() => setOpen(p)} aria-haspopup="dialog">
                <span className="w-top">
                  <span className="mono" aria-hidden="true">{p.monogram}</span>
                  {p.badge && <span className="w-badge">{p.badge}</span>}
                </span>
                <h3 className="w-title">
                  {p.title}
                  <sup>{String(i + 1).padStart(2, '0')}</sup>
                </h3>
                <p className="w-sub">{p.subtitle}</p>
                {p.wide && <p className="w-desc">{p.concept}</p>}
                <ul className="checks">
                  {p.checks.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
                <span className="w-link">
                  Case study <ArrowNE />
                </span>
              </button>
            </Reveal>
          ))}

          <Reveal delay={0.24}>
            <a className="wcard" href={site.github} target="_blank" rel="noreferrer">
              <span className="mono" aria-hidden="true"><GithubIcon size={22} /></span>
              <h3 className="w-title">More on GitHub</h3>
              <p className="w-sub">22 public repositories</p>
              <ul className="checks">
                <li>Mental-health state detection</li>
                <li>Jet turbine in AR</li>
                <li>File-encryption web app</li>
              </ul>
              <span className="w-link">
                github.com/kazuma761 <ArrowNE />
              </span>
            </a>
          </Reveal>
        </div>
      </div>
      <CaseStudy project={open} onClose={close} />
    </section>
  );
}
