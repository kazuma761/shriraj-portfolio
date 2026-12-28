import { Link } from 'react-router-dom';
import { media, site } from '@/content/site';
import { LazyVideo } from './LazyVideo';
import { Reveal } from './motion';
import { GithubIcon, LinkedinIcon, MailIcon, XIcon } from './ui';

/** Contact call-to-action over the painted mountain, with the glass footer (Nexeus). */
export function ContactFooter() {
  return (
    <footer className="foot" id="contact">
      <LazyVideo src={media.footer} poster={media.footerPoster} />
      <div className="foot-scrim" />
      <div className="foot-cta">
        <Reveal>
          <p className="label">Contact</p>
          <h2>Have something that needs to ship?</h2>
          <a className="btn-cream" href={`mailto:${site.email}`}>
            Say hello <span className="btn-dot" aria-hidden="true">→</span>
          </a>
        </Reveal>
      </div>
      <div className="foot-glass">
        <div className="foot-grid">
          <div>
            <div className="foot-brand">
              <span className="it text-[28px]" aria-hidden="true">Sp</span>
              <span>{site.name}</span>
            </div>
            <p className="foot-tag">{site.footerTagline}</p>
          </div>
          <div className="foot-col">
            <h3>Site</h3>
            <ul>
              <li><Link to="/#work">Work</Link></li>
              <li><Link to="/#experience">Experience</Link></li>
              <li><Link to="/research">Research</Link></li>
              <li><Link to="/proof">Proof</Link></li>
            </ul>
          </div>
          <div className="foot-col">
            <h3>Elsewhere</h3>
            <ul>
              <li><a href={site.github} target="_blank" rel="me noreferrer">GitHub</a></li>
              <li><a href={site.linkedin} target="_blank" rel="me noreferrer">LinkedIn</a></li>
              <li><a href={site.x} target="_blank" rel="me noreferrer">X (Twitter)</a></li>
              <li><a href={site.ieee} target="_blank" rel="me noreferrer">IEEE Xplore</a></li>
              <li><a href={`mailto:${site.email}`}>Email</a></li>
            </ul>
          </div>
          <div className="foot-col">
            <h3>Résumé</h3>
            <ul>
              <li><a href={site.resume} target="_blank" rel="noreferrer">Download PDF</a></li>
            </ul>
          </div>
        </div>
        <div className="foot-rule" />
        <div className="foot-row">
          <p>© {site.year} {site.name}</p>
          <div className="socials">
            <a href={site.linkedin} target="_blank" rel="me noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
            <a href={site.github} target="_blank" rel="me noreferrer" aria-label="GitHub"><GithubIcon /></a>
            <a href={site.x} target="_blank" rel="me noreferrer" aria-label="X (Twitter)"><XIcon /></a>
            <a href={`mailto:${site.email}`} aria-label="Email"><MailIcon /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function MiniFooter() {
  return (
    <footer className="mini-foot">
      <span>© {site.year} {site.name}</span>
      <span className="flex flex-wrap gap-x-6 gap-y-2">
        <a href={`mailto:${site.email}`}>Email</a>
        <a href={site.linkedin} target="_blank" rel="me noreferrer">LinkedIn</a>
        <a href={site.github} target="_blank" rel="me noreferrer">GitHub</a>
        <a href={site.x} target="_blank" rel="me noreferrer" aria-label="X (Twitter)">X</a>
        <a href={site.ieee} target="_blank" rel="me noreferrer">IEEE</a>
        <Link to="/">Home</Link>
      </span>
    </footer>
  );
}
