import { Fragment, useRef, type ElementType, type ReactNode } from 'react';
import { motion, useInView, useScroll, useTransform, type MotionValue } from 'framer-motion';

export const EASE = [0.16, 1, 0.3, 1] as const;
const VIEW = { once: true, margin: '0px 0px -8% 0px' } as const;

/** Fades and lifts its content in the first time it scrolls into view. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 22,
  onLoad = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  /** Animate on mount instead of on scroll (for content that is on screen at load). */
  onLoad?: boolean;
}) {
  const show = { opacity: 1, y: 0 };
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      animate={onLoad ? show : undefined}
      whileInView={onLoad ? undefined : show}
      viewport={VIEW}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

export type Segment = { text: string; className?: string };

/** Heading whose words slide up one after another (Prisma's pull-up). */
export function WordsPullUp({
  segments,
  as = 'h2',
  className,
  delay = 0,
  stagger = 0.07,
  srText,
  onLoad = false,
}: {
  segments: string | Segment[];
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  delay?: number;
  stagger?: number;
  srText?: string;
  onLoad?: boolean;
}) {
  const Tag = as as ElementType;
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, VIEW) || onLoad;
  const segs = typeof segments === 'string' ? [{ text: segments }] : segments;
  const words = segs.flatMap((s) => s.text.split(/\s+/).filter(Boolean).map((w) => ({ w, className: s.className })));
  const plain = srText ?? words.map((x) => x.w).join(' ');

  return (
    <Tag ref={ref} className={className}>
      <span className="sr-only">{plain}</span>
      {words.map((x, i) => (
        <Fragment key={i}>
          <span className="w" aria-hidden="true">
            <motion.span
              className={x.className}
              initial={{ y: '110%' }}
              animate={inView ? { y: 0 } : undefined}
              transition={{ duration: 1, ease: EASE, delay: delay + i * stagger }}
            >
              {x.w}
            </motion.span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </Tag>
  );
}

/** Paragraph whose characters brighten as it scrolls through the viewport. */
export function ScrollChars({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.4'] });
  const chars = [...text];
  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {chars.map((c, i) => (
          <Char key={i} c={c} progress={scrollYProgress} at={i / chars.length} />
        ))}
      </span>
    </p>
  );
}

function Char({ c, progress, at }: { c: string; progress: MotionValue<number>; at: number }) {
  const opacity = useTransform(progress, [at - 0.1, at + 0.05], [0.2, 1]);
  return <motion.span style={{ opacity }}>{c}</motion.span>;
}
