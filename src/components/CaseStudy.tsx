import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import type { Project } from '@/content/projects';
import { EASE } from './motion';
import { ArrowNE } from './ui';

/** Side sheet with the full story of one project. */
export function CaseStudy({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const opener = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
      opener?.focus();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[60] flex justify-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-title"
            className="noise relative flex h-full w-full max-w-[640px] flex-col overflow-y-auto bg-[#101010] px-6 py-8 sm:px-12 sm:py-12"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <div className="flex items-start justify-between gap-6">
              <p className="label">{[project.subtitle, project.year].filter(Boolean).join(' · ')}</p>
              <button
                ref={closeRef}
                onClick={onClose}
                className="glass grid h-10 w-10 flex-none place-items-center rounded-full"
                aria-label="Close case study"
              >
                <X size={18} strokeWidth={1.5} />
              </button>
            </div>

            <h2 id="case-title" className="mt-10 text-[clamp(40px,6vw,72px)] font-medium leading-[0.9] tracking-[-0.05em]">
              {project.title}
            </h2>
            <p className="mt-6 text-[17px] leading-relaxed text-cream/80">{project.concept}</p>

            <h3 className="label mt-12">What I did</h3>
            <ol className="mt-5 grid gap-4">
              {project.process.map((step, i) => (
                <li key={i} className="flex gap-4 border-t border-cream/10 pt-4 text-[15px] leading-relaxed text-cream/70">
                  <span className="it w-6 flex-none text-[20px] leading-none text-cream">{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>

            <h3 className="label mt-12">Stack</h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tools.map((t) => (
                <span key={t} className="chip">{t}</span>
              ))}
            </div>

            {project.note && <p className="it mt-12 text-[26px] leading-tight">{project.note}</p>}

            {project.links && (
              <div className="mt-10 flex flex-wrap gap-3">
                {project.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="btn-ghost glass">
                    {l.label} <ArrowNE />
                  </a>
                ))}
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
