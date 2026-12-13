import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { navLinks, site } from '@/content/site';
import { EASE } from './motion';

/** Black tab hanging from the top edge of the hero (Prisma). */
export function PillNav() {
  return (
    <nav className="pill-nav" aria-label="Primary">
      {navLinks.map((l) => (
        <Link key={l.to} to={l.to} className={l.optional ? 'opt' : undefined}>
          {l.label}
        </Link>
      ))}
    </nav>
  );
}

/** Glass pill that appears once the hero has scrolled away. */
export function FloatingNav() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.85);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.nav
          className="float-nav glass"
          aria-label="Primary"
          initial={{ opacity: 0, y: -16, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: -16, x: '-50%' }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <Link to="/" className="brand" aria-label={`${site.name}, back to top`}>Sp</Link>
          {navLinks.map((l) => (
            <Link key={l.to} to={l.to} className={l.optional ? 'opt' : undefined}>
              {l.label}
            </Link>
          ))}
        </motion.nav>
      )}
    </AnimatePresence>
  );
}

/** Plain top bar for the Research and Proof pages. */
export function TopBar() {
  return (
    <header className="topbar">
      <Link to="/" className="brand">{site.name}</Link>
      <nav aria-label="Primary">
        {navLinks.map((l) =>
          l.to.startsWith('/#') ? (
            <Link key={l.to} to={l.to} className={l.optional ? 'opt' : undefined}>{l.label}</Link>
          ) : (
            <NavLink key={l.to} to={l.to}>{l.label}</NavLink>
          ),
        )}
      </nav>
    </header>
  );
}
