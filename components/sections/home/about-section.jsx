'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { EASING } from '@/lib/utils';

const PHOTO_SRCS = [
  '/profile/IMG_4165.jpeg',
  '/profile/IMG_4222.jpeg',
  '/profile/IMG_4224.jpeg',
  '/profile/IMG_4244.jpeg',
  '/profile/IMG_4274.jpeg',
  '/profile/IMG_4288.jpeg',
  '/profile/IMG_4298.jpeg',
  '/profile/IMG_4302.jpeg',
];

export const AboutSection = () => {
  const t = useTranslations('about');
  const paragraphs = t.raw('paragraphs');
  const photoAlts = t.raw('photoAlts');

  return (
    <section id="over" className="relative py-32 md:py-40">
      <div aria-hidden className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, ease: EASING }}
            className="lg:col-span-5"
            style={{ columns: '2', columnGap: '0.75rem' }}
          >
            {PHOTO_SRCS.map((src, i) => (
              <motion.div
                key={src}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, ease: EASING, delay: i * 0.05 }}
                className="relative mb-3 break-inside-avoid overflow-hidden rounded-xl"
                style={{ breakInside: 'avoid' }}
              >
                <Image
                  src={src}
                  alt={photoAlts[i]}
                  width={600}
                  height={800}
                  sizes="(max-width: 1024px) 50vw, 22vw"
                  className="h-auto w-full rounded-xl"
                />
                <div className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-t from-black/25 to-transparent" />
              </motion.div>
            ))}
          </motion.div>

          <div className="lg:col-span-7 lg:pt-2">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, ease: EASING }}
            >
              <span className="eyebrow">{t('eyebrow')}</span>
              <h2 className="heading-xl mt-8 text-balance">
                {t('heading1')} <span className="accent-italic">{t('heading2')}</span>
              </h2>
            </motion.div>

            <div className="mt-10 max-w-xl space-y-6">
              {paragraphs.map((paragraph, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.7, ease: EASING, delay: i * 0.08 }}
                  className={
                    i === paragraphs.length - 1
                      ? 'border-t border-white/8 pt-6 text-xl font-medium leading-snug tracking-tight text-[var(--color-ink)] md:text-2xl'
                      : 'text-base leading-relaxed text-[var(--color-ink-soft)] md:text-lg'
                  }
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
