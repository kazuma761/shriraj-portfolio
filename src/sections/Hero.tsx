import { Link } from 'react-router-dom';
import { media, site } from '@/content/site';
import { LazyVideo } from '@/components/LazyVideo';
import { PillNav } from '@/components/Nav';
import { Reveal, WordsPullUp } from '@/components/motion';
import { LinkedinIcon } from '@/components/ui';

/** Name and one line over a calm clip. Nothing else competes for attention. */
export function Hero() {
  return (
    <header className="hero">
      <div className="hero-frame noise">
        <LazyVideo src={media.hero} eager />
        <div className="hero-shade" />
        <PillNav />
        <div className="hero-bottom">
          <WordsPullUp as="h1" segments={site.firstName} srText={`${site.name}, ${site.role}`} className="hero-name" delay={0.15} onLoad />
          <Reveal className="hero-side" delay={0.55} onLoad>
            <p className="label hero-label">
              {site.role} <span className="spark" aria-hidden="true">✦</span> {site.location}
            </p>
            <p className="hero-line">{site.heroLine}</p>
            <div className="flex flex-wrap items-center gap-3">
              <Link className="btn-cream" to="/#work">
                View work <span className="btn-dot" aria-hidden="true">→</span>
              </Link>
              <a className="btn-ghost glass" href={site.linkedin} target="_blank" rel="me noreferrer">
                <LinkedinIcon size={16} /> LinkedIn
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </header>
  );
}
