import { Fragment, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Bot, Database, MessageSquare, MoreVertical, ScanEye, ShieldCheck } from 'lucide-react';
import { agentSystem, dataSystem, systemsIntro, visionSystem } from '@/content/experience';
import { media } from '@/content/site';
import { Reveal, WordsPullUp } from '@/components/motion';

/* Interactive "use cases" bento (adapted from the Flowmead prompt) for the three production systems. */

type CardProps = { className?: string; img: string; children: ReactNode };

/** Card shell: dark teal, dot grid, thin arcs, grass that drifts against the pointer. */
function Card({ className = '', img, children }: CardProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const drift = (x: number, y: number) => {
    ref.current?.style.setProperty('--gx', `${x}px`);
    ref.current?.style.setProperty('--gy', `${y}px`);
  };
  return (
    <article
      ref={ref}
      className={`uc ${className}`}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== 'mouse' || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        drift(-((e.clientX - r.left) / r.width - 0.5) * 32, -((e.clientY - r.top) / r.height - 0.5) * 32);
      }}
      onPointerLeave={() => drift(0, 0)}
    >
      <img className="uc-grass" src={img} alt="" loading="lazy" decoding="async" draggable={false} />
      <span className="uc-arc a1" aria-hidden="true" />
      <span className="uc-arc a2" aria-hidden="true" />
      <span className="uc-box" aria-hidden="true" />
      {children}
    </article>
  );
}

function Text({ tag, title, body, left }: { tag: string; title: string; body: string; left?: boolean }) {
  return (
    <div className={left ? 'uc-text left' : 'uc-text'}>
      <p className="uc-tag">{tag}</p>
      <h3>{title}</h3>
      <p>{body}</p>
    </div>
  );
}

type V = { x: number; y: number };

/** Two discs on a rod: sprung to home, drawn to the pointer, can be grabbed and flung. */
function DiscToy() {
  const box = useRef<HTMLDivElement>(null);
  const discA = useRef<HTMLDivElement>(null);
  const discB = useRef<HTMLDivElement>(null);
  const rod = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = box.current;
    const card = el?.closest('.uc') as HTMLElement | null;
    if (!el || !card || !discA.current || !discB.current || !rod.current) return;
    const discs = [discA.current, discB.current];
    const R = [48, 37];
    const L = 123;
    const home: V[] = [{ x: 0, y: 0 }, { x: 0, y: 0 }];
    const pos: V[] = [{ x: 0, y: 0 }, { x: 0, y: 0 }];
    const vel: V[] = [{ x: 0, y: 0 }, { x: 0, y: 0 }];
    const ptr = { x: 0, y: 0, inside: false, vx: 0, vy: 0, t: 0 };
    let drag = -1;
    const grab = { x: 0, y: 0 };

    const layout = () => {
      const cx = el.clientWidth / 2;
      const cy = el.clientHeight / 2;
      const dx = L * Math.cos(0.72);
      const dy = L * Math.sin(0.72);
      home[0] = { x: cx - dx / 2, y: cy - dy / 2 };
      home[1] = { x: cx + dx / 2, y: cy + dy / 2 };
    };
    const paint = () => {
      discs.forEach((d, i) => (d.style.transform = `translate(${pos[i].x - R[i]}px, ${pos[i].y - R[i]}px)`));
      const dx = pos[1].x - pos[0].x;
      const dy = pos[1].y - pos[0].y;
      rod.current!.style.width = `${Math.hypot(dx, dy)}px`;
      rod.current!.style.transform = `translate(${pos[0].x}px, ${pos[0].y - 6}px) rotate(${Math.atan2(dy, dx)}rad)`;
    };
    const reset = () => {
      layout();
      pos[0] = { ...home[0] };
      pos[1] = { ...home[1] };
      paint();
    };
    reset();
    const ro = new ResizeObserver(() => (drag < 0 ? reset() : layout()));
    ro.observe(el);

    let raf = 0;
    let last = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.033, (now - last) / 1000 || 0.016);
      last = now;
      let energy = 0;
      for (let i = 0; i < 2; i++) {
        if (i === drag) {
          pos[i] = { x: ptr.x - grab.x, y: ptr.y - grab.y };
          continue;
        }
        if (reduce) continue; // reduced motion: no spring or pull, the discs only move while held
        // Spring toward home, with home pulled toward the pointer when it is near.
        let tx = home[i].x;
        let ty = home[i].y;
        if (ptr.inside && drag < 0) {
          const d = Math.hypot(ptr.x - home[i].x, ptr.y - home[i].y);
          if (d < 200) {
            const k = 0.38 * (1 - d / 200);
            tx += (ptr.x - home[i].x) * k;
            ty += (ptr.y - home[i].y) * k;
          }
        }
        vel[i].x += ((tx - pos[i].x) * 70 - vel[i].x * 9) * dt;
        vel[i].y += ((ty - pos[i].y) * 70 - vel[i].y * 9) * dt;
        pos[i].x += vel[i].x * dt;
        pos[i].y += vel[i].y * dt;
        energy += Math.abs(vel[i].x) + Math.abs(vel[i].y) + Math.abs(tx - pos[i].x) + Math.abs(ty - pos[i].y);
      }
      // The rod keeps the discs a fixed distance apart.
      const dx = pos[1].x - pos[0].x;
      const dy = pos[1].y - pos[0].y;
      const d = Math.hypot(dx, dy) || 1;
      const c = (d - L) / d;
      const share = drag === 0 ? [0, 1] : drag === 1 ? [1, 0] : [0.5, 0.5];
      pos[0].x += dx * c * share[0];
      pos[0].y += dy * c * share[0];
      pos[1].x -= dx * c * share[1];
      pos[1].y -= dy * c * share[1];
      paint();
      if (drag >= 0 || (!reduce && (ptr.inside || energy > 0.5))) raf = requestAnimationFrame(tick);
      else raf = 0;
    };
    const wake = () => {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const local = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const t = e.timeStamp;
      if (ptr.t && t > ptr.t) {
        ptr.vx = ptr.vx * 0.6 + ((x - ptr.x) / ((t - ptr.t) / 1000)) * 0.4;
        ptr.vy = ptr.vy * 0.6 + ((y - ptr.y) / ((t - ptr.t) / 1000)) * 0.4;
      }
      ptr.x = x;
      ptr.y = y;
      ptr.t = t;
    };
    const onMove = (e: PointerEvent) => {
      local(e);
      ptr.inside = e.pointerType === 'mouse' || drag >= 0;
      if (!reduce || drag >= 0) wake();
    };
    const onLeave = () => {
      if (drag < 0) ptr.inside = false;
    };
    const downs = discs.map((d, i) => (e: PointerEvent) => {
      e.preventDefault();
      local(e);
      ptr.vx = ptr.vy = 0;
      drag = i;
      grab.x = ptr.x - pos[i].x;
      grab.y = ptr.y - pos[i].y;
      card.setPointerCapture(e.pointerId);
      d.classList.add('held');
      wake();
    });
    const onUp = (e: PointerEvent) => {
      if (drag < 0) return;
      const clamp = (v: number) => Math.max(-2600, Math.min(2600, v));
      vel[drag] = { x: clamp(ptr.vx), y: clamp(ptr.vy) };
      discs[drag].classList.remove('held');
      drag = -1;
      if (e.pointerType !== 'mouse') ptr.inside = false;
      if (reduce) reset();
      else wake();
    };

    card.addEventListener('pointermove', onMove);
    card.addEventListener('pointerleave', onLeave);
    card.addEventListener('pointerup', onUp);
    card.addEventListener('pointercancel', onUp);
    discs.forEach((d, i) => d.addEventListener('pointerdown', downs[i]));
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      card.removeEventListener('pointermove', onMove);
      card.removeEventListener('pointerleave', onLeave);
      card.removeEventListener('pointerup', onUp);
      card.removeEventListener('pointercancel', onUp);
      discs.forEach((d, i) => d.removeEventListener('pointerdown', downs[i]));
    };
  }, [reduce]);

  return (
    <div ref={box} className="uc-toy" aria-hidden="true">
      <div ref={rod} className="uc-rod" />
      <div ref={discA} className="uc-disc big">
        <ScanEye size={34} strokeWidth={1.8} />
      </div>
      <div ref={discB} className="uc-disc small">
        <ShieldCheck size={28} strokeWidth={1.8} />
      </div>
    </div>
  );
}

const stepIcons = [MessageSquare, Bot, Database];

/** Three translucent steps joined by lines; a pulse runs toward the hovered step; a labelled cursor follows. */
function AgentFlow() {
  const steps = agentSystem.steps;
  const reduce = useReducedMotion();
  const [active, setActive] = useState<number | null>(null);
  const [label, setLabel] = useState(steps[1].cursor);
  const [tick, setTick] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const restRef = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduce || active !== null) return;
    const id = window.setInterval(() => setTick((t) => t + 1), 1400);
    return () => window.clearInterval(id);
  }, [reduce, active]);
  const idleLine = 1 + (tick % (steps.length - 1));

  // Cursor follows the pointer with a soft lag; rests beside the middle step.
  useEffect(() => {
    const card = wrap.current?.closest('.uc') as HTMLElement | null;
    const cur = cursor.current;
    if (!card || !cur) return;
    const pos = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    let following = false;
    let raf = 0;
    let last = 0;
    const rest = () => {
      const c = card.getBoundingClientRect();
      const r = restRef.current!.getBoundingClientRect();
      return { x: r.right - c.left - 26, y: r.bottom - c.top - 8 };
    };
    const place = () => (cur.style.transform = `translate(${pos.x}px, ${pos.y}px)`);
    const settle = () => {
      Object.assign(target, rest());
      if (!following) Object.assign(pos, target);
      place();
    };
    settle();
    const ro = new ResizeObserver(settle);
    ro.observe(card);

    const tickFn = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      const k = reduce ? 1 : 1 - Math.exp(-dt * 9);
      pos.x += (target.x - pos.x) * k;
      pos.y += (target.y - pos.y) * k;
      place();
      raf = Math.abs(target.x - pos.x) + Math.abs(target.y - pos.y) > 0.4 ? requestAnimationFrame(tickFn) : 0;
    };
    const wake = () => {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(tickFn);
      }
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const c = card.getBoundingClientRect();
      following = true;
      target.x = e.clientX - c.left;
      target.y = e.clientY - c.top;
      wake();
    };
    const onLeave = () => {
      following = false;
      Object.assign(target, rest());
      setLabel(steps[1].cursor);
      wake();
    };
    card.addEventListener('pointermove', onMove);
    card.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      card.removeEventListener('pointermove', onMove);
      card.removeEventListener('pointerleave', onLeave);
    };
  }, [reduce, steps]);

  return (
    <>
      <div ref={wrap} className="uc-steps" aria-hidden="true">
        {steps.map((s, i) => {
          const Icon = stepIcons[i];
          const pulsing = active !== null ? i <= active : !reduce && tick > 0 && idleLine === i;
          return (
            <Fragment key={s.title}>
              {i > 0 && (
                <span className="uc-line">
                  {pulsing && (
                    <span
                      key={active !== null ? `on-${active}` : tick}
                      className={active !== null ? 'uc-pulse loop' : 'uc-pulse'}
                      style={active !== null ? { animationDelay: `${(i - 1) * 0.3}s` } : undefined}
                    />
                  )}
                </span>
              )}
              <div
                ref={i === 1 ? restRef : undefined}
                className={active === i ? 'uc-step on' : 'uc-step'}
                onPointerEnter={() => {
                  setActive(i);
                  setLabel(s.cursor);
                }}
                onPointerLeave={() => setActive(null)}
              >
                <div className="uc-step-h">
                  <span className="uc-ico">
                    <Icon size={13} strokeWidth={2} />
                  </span>
                  <span>{s.title}</span>
                  <MoreVertical size={14} className="ml-auto opacity-50" />
                </div>
                <p>{s.text}</p>
                {s.tags && (
                  <div className="uc-tags">
                    {s.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                )}
              </div>
            </Fragment>
          );
        })}
      </div>
      <div ref={cursor} className="uc-cursor" aria-hidden="true">
        <svg width="16" height="18" viewBox="0 0 16 18">
          <path d="M1 1l13 6.5-5.6 1.6L6 15z" fill="#e1e0cc" stroke="#0a0a0a" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
        <span className="uc-cursor-pill">
          <span className="av">Sp</span>
          {label}
        </span>
      </div>
    </>
  );
}

/** A day of ingest as a rising curve; a dot rides it under the pointer. Shape is illustrative, total is ~2 TB. */
function IngestChart() {
  const { line, area, at } = useMemo(() => {
    const N = 96;
    const rate = (t: number) => 0.35 + Math.exp(-(((t - 14) / 4.4) ** 2));
    const cum: number[] = [0];
    for (let i = 1; i <= N; i++) cum.push(cum[i - 1] + rate(((i - 0.5) / N) * 24));
    const total = cum[N];
    const pts = cum.map((c, i) => ({ x: (i / N) * 100, y: 92 - (c / total) * 78 }));
    const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' ');
    const at = (h: number) => {
      const f = (h / 24) * N;
      const i = Math.min(N - 1, Math.floor(f));
      const c = cum[i] + (cum[i + 1] - cum[i]) * (f - i);
      return { x: (h / 24) * 100, y: 92 - (c / total) * 78, tb: (c / total) * 2 };
    };
    return { line: d, area: `${d} L100,100 L0,100 Z`, at };
  }, []);
  const [hour, setHour] = useState(15);
  const p = at(hour);
  const hh = String(Math.round(hour)).padStart(2, '0');

  return (
    <div
      className="uc-chart"
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return;
        const r = e.currentTarget.getBoundingClientRect();
        setHour(Math.max(1, Math.min(23, ((e.clientX - r.left) / r.width) * 24)));
      }}
      onPointerLeave={() => setHour(15)}
    >
      <div className="uc-chart-h">
        <p>{dataSystem.chartTitle}</p>
        <p>
          <span className="big">{dataSystem.total}</span> {dataSystem.totalCaption}
        </p>
      </div>
      <div className="uc-plot">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="ucFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#e1e0cc" stopOpacity=".22" />
              <stop offset="1" stopColor="#e1e0cc" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={area} fill="url(#ucFill)" />
          <path d={line} fill="none" stroke="#e1e0cc" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        </svg>
        <span className="uc-drop" style={{ left: `${p.x}%`, top: `${p.y}%` }} />
        <span className="uc-dot" style={{ left: `${p.x}%`, top: `${p.y}%` }} />
        <span className={p.x > 70 ? 'uc-read flip' : 'uc-read'} style={{ left: `${p.x}%`, top: `${p.y}%` }}>
          ~{p.tb.toFixed(1)} TB by {hh}:00
        </span>
      </div>
    </div>
  );
}

export function Systems() {
  return (
    <div className="uc-wrap">
      <div className="sec-head uc-head">
        <WordsPullUp
          segments={[{ text: systemsIntro.heading[0] }, { text: systemsIntro.heading[1], className: 'muted' }]}
          className="h3x"
        />
        <Reveal>
          <p className="sec-note">{systemsIntro.body}</p>
        </Reveal>
      </div>
      <div className="uc-grid">
        <Reveal>
          <Card className="uc-vision" img={media.cardHill}>
            <DiscToy />
            <Text tag={visionSystem.tag} title={visionSystem.title} body={visionSystem.body} />
          </Card>
        </Reveal>
        <Reveal delay={0.08}>
          <Card className="uc-agents" img={media.cardHill}>
            <AgentFlow />
            <Text tag={agentSystem.tag} title={agentSystem.title} body={agentSystem.body} />
          </Card>
        </Reveal>
        <Reveal className="uc-full" delay={0.12}>
          <Card className="uc-data" img={media.cardGrass}>
            <IngestChart />
            <Text tag={dataSystem.tag} title={dataSystem.title} body={dataSystem.body} left />
          </Card>
        </Reveal>
      </div>
    </div>
  );
}
