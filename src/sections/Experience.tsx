import { Fragment } from 'react';
import { currentRole, stats, systems, type FlowNode } from '@/content/experience';
import { media } from '@/content/site';
import { LazyVideo } from '@/components/LazyVideo';
import { Label } from '@/components/ui';
import { Reveal, WordsPullUp } from '@/components/motion';

/** A tiny pipeline: nodes joined by lines with a pulse running along them. */
function Flow({ nodes }: { nodes: FlowNode[] }) {
  return (
    <div className="flow" aria-hidden="true">
      {nodes.map((n, i) => (
        <Fragment key={n.label}>
          {i > 0 && <span className="link" style={{ ['--d' as string]: `${(i - 1) * 0.6}s` }} />}
          <span className={n.highlight ? 'node hl' : 'node'}>{n.label}</span>
        </Fragment>
      ))}
    </div>
  );
}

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

        <div className="systems">
          {systems.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <article className="sys">
                <Flow nodes={s.flow} />
                <p className="sys-tag">{s.tag}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                <div className="mt-auto flex flex-wrap gap-1.5 pt-1.5">
                  {s.chips.map((c) => (
                    <span key={c} className="chip">{c}</span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
