import { useEffect, useRef, useState, type CSSProperties } from 'react';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Background clip that only downloads once it is near the viewport and pauses when it leaves.
 * With reduced motion it shows its first frame instead of playing.
 */
export function LazyVideo({
  src,
  poster,
  className,
  style,
  eager = false,
}: {
  src: string;
  poster?: string;
  className?: string;
  style?: CSSProperties;
  eager?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(eager);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const still = prefersReducedMotion();
    if (still) {
      // The prerendered HTML can't know this preference, so it always arrives with autoplay on.
      video.autoplay = false;
      video.pause();
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          if (!still) video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: '200px 0px' },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      style={style}
      src={active ? src : undefined}
      poster={poster}
      muted
      loop
      playsInline
      autoPlay={!prefersReducedMotion()}
      preload={eager ? 'auto' : 'metadata'}
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
