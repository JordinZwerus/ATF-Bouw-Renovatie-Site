'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { cn, EASING } from '@/lib/utils';

export const ProjectCard = ({ project, className, index = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: 0.7, ease: EASING, delay: (index % 4) * 0.08 }}
    className={cn('group', className)}
  >
    <Link href={`/projecten/${project.slug}`} className="block focus-visible:outline-none">
      <div
        className="relative aspect-[4/5] overflow-hidden rounded-2xl"
        style={
          !project.coverImage
            ? { backgroundImage: `linear-gradient(140deg, ${project.gradient.from}, ${project.gradient.to})` }
            : undefined
        }
        role="img"
        aria-label={`${project.shortDescription} — ${project.location}`}
      >
        {project.coverImage && (
          <Image
            src={project.coverImage}
            alt={`${project.shortDescription} — ${project.location}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        )}

        {!project.coverImage && (
          <>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.15),transparent_60%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(0,0,0,0.35),transparent_60%)]" />
          </>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        <div className="absolute left-4 right-4 top-4 flex items-start justify-between">
          <span className="rounded-full border border-white/10 bg-black/25 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.15em] text-white/90 backdrop-blur-md">
            {project.type}
          </span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-md transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:bg-white/20">
            <ArrowUpRight size={16} />
          </span>
        </div>

        <div className="absolute bottom-5 left-5 right-5 text-white">
          <p className="mb-1.5 text-xs uppercase tracking-[0.12em] text-white/85">
            {project.location}
          </p>
          <p className="text-lg font-medium leading-snug tracking-tight">
            {project.shortDescription}
          </p>
        </div>
      </div>
    </Link>
  </motion.div>
);
