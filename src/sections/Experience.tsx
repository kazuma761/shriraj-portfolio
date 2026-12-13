import { currentRole, stats } from '@/content/experience';
import { media } from '@/content/site';
import { LazyVideo } from '@/components/LazyVideo';
import { Label } from '@/components/ui';
import { Reveal, WordsPullUp } from '@/components/motion';
import { Systems } from './Systems';

export function Experience() {
  return (
    <section className="sec sec-tight" id="experience">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <Label>Now</Label>
            <WordsPullUp segments={currentRole.title} className="h2" />
            <Reveal className="role-meta">
              {currentRole.company && (
                <>
                  <span>{currentRole.company}</span>
                  <span className="dot" />
                </>
              )}
              <span>{currentRole.period}</span>
            </Reveal>
          </div>
          <Reveal>
            <p className="sec-note">{currentRole.note}</p>
          </Reveal>
        </div>

        <div className="stats">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className={`stat noise${s.accent ? ' accent' : ''}`}>
                {s.video && <LazyVideo src={media.stat} />}
                <p className="label">{s.label}</p>
                <div>
                  <span className="num">{s.value}</span>
                  <span className="cap">{s.caption}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Systems />
      </div>
    </section>
  );
}
