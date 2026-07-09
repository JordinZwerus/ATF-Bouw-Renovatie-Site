'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

const SLIDE_VARIANTS = {
  enter: (d) => ({ x: d > 0 ? '100%' : '-100%', opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (d) => ({ x: d > 0 ? '-100%' : '100%', opacity: 0 }),
};

const NAV_BTN = cn(
  'absolute top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center',
  'rounded-full bg-black/40 text-white/90 backdrop-blur-sm transition-colors hover:bg-black/60 hover:text-white'
);

export const ImageCarousel = ({ images = [], label, gradient }) => {
  const t = useTranslations('imageCarousel');
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const total = images.length;

  const go = (delta) => {
    setDirection(delta);
    setIndex((i) => (i + delta + total) % total);
  };

  if (total === 0) {
    return (
      <div
        className="relative flex aspect-[4/5] items-end overflow-hidden rounded-2xl"
        style={{
          backgroundImage: `linear-gradient(160deg, ${gradient?.from ?? '#2c2c2c'}, ${gradient?.to ?? '#1a1a1a'})`,
        }}
      >
        <span className="m-5 text-xs uppercase tracking-[0.2em] text-white/90">{label}</span>
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/5] select-none overflow-hidden rounded-2xl">
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={index}
          custom={direction}
          variants={SLIDE_VARIANTS}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.35, ease: [0.32, 0, 0.67, 0] }}
          className="absolute inset-0"
        >
          <Image
            src={images[index]}
            alt={`${label} ${index + 1}`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/60 to-transparent" />

      <div className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-3">
        <span className="rounded-full bg-black/30 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white/90 backdrop-blur-sm">
          {label}
        </span>

        {total > 1 && (
          <span className="tabular-nums text-xs text-white/75">
            {index + 1} / {total}
          </span>
        )}
      </div>

      {total > 1 && (
        <>
          <button onClick={() => go(-1)} aria-label={t('prev')} className={cn(NAV_BTN, 'left-3')}>
            <ChevronLeft size={18} />
          </button>

          <button onClick={() => go(1)} aria-label={t('next')} className={cn(NAV_BTN, 'right-3')}>
            <ChevronRight size={18} />
          </button>
        </>
      )}

      {total > 1 && (
        <div className="pointer-events-none absolute bottom-4 right-4 flex gap-1.5">
          {images.map((_, i) => (
            <span
              key={i}
              className={cn(
                'block h-1.5 w-1.5 rounded-full transition-all duration-300',
                i === index ? 'scale-110 bg-white' : 'bg-white/35'
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
};
