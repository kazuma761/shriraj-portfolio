import { achievements, stack } from '@/content/achievements';
import { media } from '@/content/site';
import { LazyVideo } from '@/components/LazyVideo';
import { Label } from '@/components/ui';
import { Reveal, WordsPullUp } from '@/components/motion';

export function Achievements() {
  return (
    <section className="sec sec-tight" id="achievements">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <Label>Recognition</Label>
            <WordsPullUp segments="Achievements." className="h2" />
          </div>
        </div>
        <div className="ach">
          {achievements.map((a, i) => (
            <Reveal key={a.title} delay={(i % 3) * 0.08}>
              <div className={`ach-t noise${a.accent ? ' accent' : ''}`}>
                <span className="num">{a.value}</span>
                <div>
                  <h3>{a.title}</h3>
                  <p>{a.detail}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Row({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  // Two copies side by side so the loop is seamless.
  return (
    <div className="marquee">
      <div className={reverse ? 'track rev' : 'track'}>
        {[...items, ...items].map((t, i) => (
          <span key={i} className="tile glass" aria-hidden={i >= items.length ? true : undefined}>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Stack() {
  return (
    <section className="sec sec-tight" id="stack" aria-label="Daily stack">
      <div className="wrap">
        <Reveal>
          <div className="stack-card noise">
            <LazyVideo src={media.stack} />
            <div className="mb-[30px] flex justify-center">
              <Label center>Daily stack</Label>
            </div>
            <Row items={stack.rowA} />
            <Row items={stack.rowB} reverse />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
