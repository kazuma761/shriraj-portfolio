import { hackathons, hackathonsIntro } from '@/content/hackathons';
import { Label } from '@/components/ui';
import { Reveal, WordsPullUp } from '@/components/motion';

export function Hackathons() {
  return (
    <section className="sec sec-tight" id="hackathons">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <Label>Hackathons</Label>
            <WordsPullUp segments={hackathonsIntro.heading} className="h2" />
          </div>
          <Reveal>
            <p className="sec-note">{hackathonsIntro.note}</p>
          </Reveal>
        </div>
        <div className="border-t border-cream/10">
          {hackathons.map((h, i) => (
            <Reveal key={h.id} delay={i * 0.08} y={14}>
              <article className="row">
                <span className="idx">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{h.title}</h3>
                  <p className="mt-3 max-w-[60ch] text-[14px] leading-relaxed text-cream/60">{h.detail}</p>
                </div>
                <span className="venue">{h.venue} · {h.year}</span>
                <span className="metric">
                  <b>{h.result.value}</b> {h.result.label}
                </span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
