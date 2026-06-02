'use client';

import { motion } from 'framer-motion';
import { Bath, Hammer, Wrench } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { services } from '@/lib/content';
import { EASING } from '@/lib/utils';

const ICON_MAP = { Bath, Hammer, Wrench };

export const ServicesSection = () => {
  const t = useTranslations('services');

  return (
    <section id="diensten" className="relative bg-[var(--color-bg-warm)] py-32 md:py-40">
      <div aria-hidden className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      <div aria-hidden className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: EASING }}
          className="mb-16 max-w-2xl md:mb-20"
        >
          <span className="eyebrow">{t('eyebrow')}</span>
          <h2 className="heading-xl mt-8 text-balance">
            {t('heading1')} <span className="accent-italic">{t('heading2')}</span> {t('heading3')}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
          {services.map((service, i) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.7, ease: EASING, delay: i * 0.1 }}
                className="group relative rounded-3xl p-8 liquid-glass transition-all duration-500 hover:bg-white/[0.04] md:p-10"
              >
                <div className="mb-12 flex items-start justify-between">
                  <span className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--color-muted)]">
                    {t(`${service.id}.number`)}
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/5 text-[var(--color-accent)] transition-all duration-500 group-hover:bg-[var(--color-accent)] group-hover:text-white">
                    <Icon size={20} strokeWidth={1.6} />
                  </span>
                </div>

                <h3 className="mb-4 text-2xl font-semibold tracking-tight text-[var(--color-ink)]">
                  {t(`${service.id}.title`)}
                </h3>

                <p className="leading-relaxed text-[var(--color-ink-soft)]">
                  {t(`${service.id}.description`)}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
