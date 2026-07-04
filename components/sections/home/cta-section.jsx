'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { WhatsAppButton } from '@/components/ui/whatsapp-button';
import { company } from '@/lib/content';
import { EASING } from '@/lib/utils';

export const CTASection = () => {
  const t = useTranslations('cta');

  return (
    <section className="relative overflow-hidden py-20 md:py-28" style={{ background: '#0a0a0a' }}>
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />

      <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[30rem] w-[52rem] rounded-full bg-[var(--color-accent)]/7 blur-[130px]" />
      </div>

      <div className="relative mx-auto max-w-5xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: EASING }}
          className="relative overflow-hidden rounded-[2rem] border border-white/[0.07] md:rounded-[2.5rem]"
          style={{ background: 'linear-gradient(160deg, #131009 0%, #1d1508 55%, #131009 100%)' }}
        >
          <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/4 to-transparent" />

          <div aria-hidden className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[var(--color-accent)]/11 blur-[80px]" />
          <div aria-hidden className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[var(--color-accent-dark)]/13 blur-[80px]" />

          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              opacity: 0.028,
              backgroundImage: 'radial-gradient(circle, #f5efe0 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />

          <div className="relative px-8 py-16 text-center md:px-16 md:py-20 lg:px-20 lg:py-24">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: EASING, delay: 0.15 }}
              className="eyebrow text-[var(--color-accent-light)]"
            >
              {t('eyebrow')}
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: EASING, delay: 0.25 }}
              className="heading-xl mt-5 text-balance text-[var(--color-ink)]"
            >
              {t('heading1')} <em className="accent-italic">{t('heading2')}</em>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: EASING, delay: 0.35 }}
              className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-[var(--color-ink-soft)] md:text-lg"
            >
              {t('description')}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASING, delay: 0.4 }}
              className="mx-auto my-9 flex max-w-[8rem] items-center gap-3"
            >
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-white/10" />
              <div className="h-1 w-1 shrink-0 rounded-full bg-[var(--color-accent)]/60" />
              <div className="h-px flex-1 bg-gradient-to-l from-transparent to-white/10" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: EASING, delay: 0.45 }}
              className="flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <Link
                href="/contact"
                className="group inline-flex h-14 items-center gap-2.5 rounded-full bg-white px-9 text-sm font-medium text-black transition-all duration-200 hover:scale-[1.03] hover:shadow-[0_0_30px_4px_rgba(255,255,255,0.10)] active:scale-[0.97]"
              >
                {t('button')}
                <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <div className="flex items-center gap-4">
                <WhatsAppButton />

                <a
                  href={`mailto:${company.email}`}
                  className="group inline-flex h-11 items-center gap-2.5 rounded-full border border-white/8 px-5 text-sm font-medium text-[var(--color-ink-soft)] transition-all duration-200 hover:border-white/18 hover:text-[var(--color-ink)]"
                >
                  <Mail size={14} className="shrink-0 text-[var(--color-accent-light)]" />
                  {t('buttonSecondary')}
                </a>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
