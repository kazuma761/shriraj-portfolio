import { Link } from 'react-router-dom';
import { papers } from '@/content/research';
import { ArrowNE, Label } from '@/components/ui';
import { Reveal, WordsPullUp } from '@/components/motion';

const picks = ['landslide-xai', 'alzheimers', 'brain-tumour'];

export function ResearchTeaser() {
  const rows = picks.map((id) => papers.find((p) => p.id === id)!).filter(Boolean);
  return (
    <section className="sec sec-tight" id="research">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <Label>Research</Label>
            <WordsPullUp
              segments={[{ text: 'Nine papers and a patent' }, { text: 'in vision, medicine and IoT.', className: 'muted' }]}
              className="h2"
            />
          </div>
          <Reveal>
            <Link className="btn-ghost glass" to="/research">
              All research <ArrowNE />
            </Link>
          </Reveal>
        </div>
        <div className="border-t border-cream/10">
          {rows.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08} y={14}>
              <Link className="row" to="/research">
                <span className="idx">{String(i + 1).padStart(2, '0')}</span>
                <h3>{p.short}</h3>
                <span className="venue">{[p.venue, p.year].filter(Boolean).join(' · ')}</span>
                <span className="metric">
                  <b>{p.metric.value}</b> {p.metric.label}
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
