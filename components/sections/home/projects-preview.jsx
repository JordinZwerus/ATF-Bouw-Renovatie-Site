'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { ProjectCard } from '@/components/ui/project-card';
import { EASING } from '@/lib/utils';

export const ProjectsPreview = ({ projects }) => {
  const t = useTranslations('projects');

  return (
    <section id="projecten" className="relative py-24 md:py-32">
      <div aria-hidden className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: EASING }}
          className="mb-12 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-xl">
            <span className="eyebrow">{t('eyebrow')}</span>
            <h2 className="heading-xl mt-8 text-balance">
              {t('heading1')} <span className="accent-italic">{t('heading2')}</span> {t('heading3')}
            </h2>
          </div>

          <Link
            href="/projecten"
            className="group inline-flex items-center gap-2 self-start text-sm font-medium tracking-tight text-[var(--color-ink-soft)] transition-colors duration-300 hover:text-[var(--color-accent)] md:self-auto"
          >
            {t('viewAll')}
            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {projects.slice(0, 4).map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};
