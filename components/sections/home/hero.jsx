'use client';

import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useRef } from 'react';
import { Button } from '@/components/ui/button';
import { EASING } from '@/lib/utils';

export const Hero = () => {
  const t = useTranslations('hero');
  const prefersReducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 30, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 30, damping: 20 });
  const isCoarsePointerRef = useRef(null);

  const handleMouseMove = (event) => {
    if (isCoarsePointerRef.current === null) {
      isCoarsePointerRef.current = window.matchMedia('(pointer: coarse)').matches;
    }
    if (prefersReducedMotion || isCoarsePointerRef.current) return;

    const cx = event.currentTarget.offsetWidth / 2;
    const cy = event.currentTarget.offsetHeight / 2;
    mouseX.set(((event.clientX - cx) / cx) * 22);
    mouseY.set(((event.clientY - cy) / cy) * 14);
  };

  return (
    <section
      className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      <motion.div
        style={{ x: springX, y: springY }}
        className="pointer-events-none absolute inset-[-8%]"
      >
        <div className="absolute left-[6%] top-[12%] h-[38rem] w-[38rem] rounded-full bg-[var(--color-accent)]/10 blur-[130px]" />
        <div className="absolute bottom-[8%] right-[4%] h-[46rem] w-[46rem] rounded-full bg-[var(--color-accent-dark)]/12 blur-[150px]" />
        <div className="absolute right-[18%] top-[48%] h-80 w-80 rounded-full bg-[var(--color-accent-light)]/7 blur-[90px]" />
      </motion.div>

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-6 pt-28 text-center md:px-10 md:pt-32">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASING, delay: 0.1 }}
          className="font-semibold text-balance"
          style={{ fontSize: 'clamp(40px, 5.4vw, 72px)', lineHeight: 1.08, letterSpacing: '-0.025em' }}
        >
          {t('heading1')} <span className="accent-italic">{t('heading2')}</span>{' '}
          <span className="text-[var(--color-ink-dim)]">{t('heading3')}</span>
        </motion.h1>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASING, delay: 0.3 }}
        className="relative z-10 mx-auto mt-10 flex w-full max-w-2xl flex-col items-center gap-7 px-6 pb-20 text-center md:px-10 md:pb-28"
      >
        <p className="text-[15px] leading-relaxed text-[var(--color-ink-soft)]">
          {t('description')}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button
            href="/contact"
            variant="primary"
            size="lg"
            className="group hover:scale-[1.03] hover:shadow-[0_0_32px_4px_rgba(255,255,255,0.12)] active:scale-[0.97]"
          >
            {t('cta')}
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Button>

          <Button
            href="/projecten"
            variant="ghost"
            size="lg"
            className="group liquid-glass px-7 text-white/75 hover:text-white"
          >
            {t('ctaSecondary')}
            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Button>
        </div>

        <div className="flex items-center gap-2 text-[var(--color-muted)]">
          <ShieldCheck size={13} strokeWidth={1.5} />
          <span className="text-[11px] font-medium uppercase tracking-[0.14em]">{t('trust')}</span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 1.4 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
        aria-hidden
      >
        <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/25">
          {t('scroll')}
        </span>
        <motion.span
          className="block h-10 w-px origin-top bg-white/15"
          animate={{ scaleY: [0.3, 1, 0.3] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  );
};
