'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const LOGO_SRC = '/assets/logo.svg';

function Rider({ className = '' }) {
  return (
    <svg viewBox="0 0 220 130" className={className} aria-hidden="true">
      <g fill="currentColor">
        <circle cx="42" cy="104" r="24" />
        <circle cx="178" cy="104" r="24" />
        <path d="M30 104 C40 78 70 70 104 70 L150 72 C166 78 176 92 180 104 L150 104 C146 92 132 86 116 88 L70 92 C56 96 48 100 46 104 Z" />
        <path d="M78 78 C84 50 104 40 128 44 C124 60 112 72 96 78 Z" />
        <circle cx="138" cy="36" r="15" />
        <path d="M120 50 L162 74 L156 82 L112 60 Z" />
      </g>
    </svg>
  );
}

export default function RacePreloader() {
  const root = useRef(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.body.style.overflow = 'hidden';

    let ctx;
    if (!reduce) {
      ctx = gsap.context(() => {
        gsap.from('.rp-logo', { y: 36, opacity: 0, scale: 0.9, duration: 0.7, ease: 'back.out(1.6)' });
        gsap.to('.rp-bar-fill', { width: '100%', duration: 1.8, ease: 'power1.inOut' });
        gsap.to('.rp-band', { y: 3, duration: 0.16, repeat: -1, yoyo: true, ease: 'sine.inOut' });
        gsap.utils.toArray('.rp-rider').forEach((el) => {
          const speed = parseFloat(el.dataset.speed || '1');
          gsap.fromTo(
            el,
            { xPercent: -140 },
            { xPercent: 320, duration: 2.4 / speed, ease: 'power1.in', repeat: -1, delay: Math.random() * 0.6 }
          );
        });
        gsap.fromTo('.rp-line', { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, transformOrigin: 'right center', stagger: 0.05, repeat: -1, yoyo: true, duration: 0.4 });
      }, root);
    }

    let safety;
    const hide = () => {
      if (!root.current) return;
      gsap.to(root.current, {
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out',
        onComplete: () => {
          document.body.style.overflow = '';
          setHidden(true);
        },
      });
    };

    const onLoad = () => {
      // small delay so the race is visible, then fade out
      setTimeout(hide, reduce ? 100 : 650);
    };

    if (document.readyState === 'complete') {
      onLoad();
    } else {
      window.addEventListener('load', onLoad, { once: true });
    }
    safety = setTimeout(hide, 5000); // safety net only

    return () => {
      if (ctx) ctx.revert();
      window.removeEventListener('load', onLoad);
      clearTimeout(safety);
      document.body.style.overflow = '';
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-primary-dark text-primary-foreground"
      role="status"
      aria-label="Cargando RACO"
    >
      <div className="pointer-events-none absolute inset-0 gear-pattern opacity-[0.06]" />
      <div className="pointer-events-none absolute inset-0 blueprint-pattern opacity-40" />

      {/* Logo */}
      <div className="relative z-10 mb-10 px-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={LOGO_SRC} alt="RACO" className="rp-logo mx-auto h-auto w-56 max-w-[85vw] sm:w-72" />
      </div>

      {/* Racing band */}
      <div className="rp-band relative z-10 h-36 w-full max-w-3xl">
        {/* speed lines */}
        <div className="absolute inset-0 flex flex-col justify-center gap-4 px-6 opacity-50">
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className="rp-line block h-[2px] w-full rounded-full bg-secondary/60" />
          ))}
        </div>
        {/* riders at staggered sizes for depth */}
        <div className="absolute bottom-2 left-0 right-0">
          <Rider className="rp-rider absolute bottom-8 h-10 text-primary-foreground/40" data-speed="0.7" />
          <Rider className="rp-rider absolute bottom-5 h-16 text-primary-foreground/70" data-speed="1" />
          <Rider className="rp-rider absolute bottom-2 h-24 text-secondary" data-speed="1.3" />
          <Rider className="rp-rider absolute bottom-0 h-28 text-primary-foreground" data-speed="1.6" />
        </div>
      </div>

      {/* loading bar */}
      <div className="relative z-10 mt-8 h-1.5 w-64 overflow-hidden rounded-full bg-primary-foreground/15">
        <div className="rp-bar-fill h-full w-0 rounded-full bg-secondary" />
      </div>
    </div>
  );
}
