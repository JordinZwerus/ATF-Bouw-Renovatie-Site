import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Mail, MapPin, Hammer } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getAllProjects } from '@/lib/projects/get-all-projects';
import { getProject } from '@/lib/projects/get-project';
import { getAdjacentProjects } from '@/lib/projects/get-adjacent-projects';
import { getProjectImages } from '@/lib/projects/get-project-images';
import { ImageCarousel } from '@/components/ui/image-carousel';
import { WhatsAppButton } from '@/components/ui/whatsapp-button';
import { company } from '@/lib/content';
import { cn } from '@/lib/utils';

const NavArrow = ({ href, label, direction }) => {
  const isPrev = direction === 'prev';
  return (
    <Link
      href={href}
      className="group inline-flex h-10 items-center overflow-hidden rounded-full liquid-glass transition-all duration-300"
    >
      {isPrev && (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center text-[var(--color-ink-soft)] transition-colors group-hover:text-[var(--color-ink)]">
          <ArrowLeft size={16} />
        </span>
      )}

      <span
        className={cn(
          'max-w-0 overflow-hidden whitespace-nowrap text-sm font-medium text-[var(--color-ink-soft)] transition-all duration-300 group-hover:max-w-[16rem] group-hover:text-[var(--color-ink)]',
          isPrev ? 'group-hover:pr-4' : 'group-hover:pl-4'
        )}
      >
        {label}
      </span>

      {!isPrev && (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center text-[var(--color-ink-soft)] transition-colors group-hover:text-[var(--color-ink)]">
          <ArrowRight size={16} />
        </span>
      )}
    </Link>
  );
};

export function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.shortDescription} — ${project.location}`,
    description: project.fullDescription.slice(0, 160),
    alternates: { canonical: `/projecten/${slug}` },
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  setRequestLocale('nl');
  const project = getProject(slug);
  if (!project) notFound();

  const adjacentProjects = getAdjacentProjects(slug);
  const td = await getTranslations('projectDetail');

  const beforeImages = getProjectImages(slug, 'before');
  const afterImages = getProjectImages(slug, 'after');
  const hasImages = beforeImages.length > 0 || afterImages.length > 0;

  return (
    <>
      <section className="relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40">
        <div aria-hidden className="pointer-events-none absolute -left-32 top-20 h-[26rem] w-[26rem] rounded-full bg-[var(--color-accent)]/8 blur-[110px]" />

        <div className="relative mx-auto max-w-5xl px-6 md:px-10">
          <div className="mb-10 flex items-center justify-between">
            <Link
              href="/projecten"
              className="group inline-flex h-10 items-center overflow-hidden rounded-full liquid-glass transition-all duration-300"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center text-[var(--color-ink-soft)] transition-colors group-hover:text-[var(--color-ink)]">
                <ArrowLeft size={16} />
              </span>
              <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-medium text-[var(--color-ink-soft)] transition-all duration-300 group-hover:max-w-[8rem] group-hover:pr-4 group-hover:text-[var(--color-ink)]">
                {td('backLink')}
              </span>
            </Link>

            {(adjacentProjects.previous || adjacentProjects.next) && (
              <div className="flex items-center gap-2">
                {adjacentProjects.previous && <NavArrow href={`/projecten/${adjacentProjects.previous.slug}`} label={adjacentProjects.previous.shortDescription} direction="prev" />}
                {adjacentProjects.next && <NavArrow href={`/projecten/${adjacentProjects.next.slug}`} label={adjacentProjects.next.shortDescription} direction="next" />}
              </div>
            )}
          </div>

          <div className="mb-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--color-muted)]">
            <span className="inline-flex items-center gap-2">
              <MapPin size={14} className="text-[var(--color-accent)]" />
              {project.location}
            </span>

            <span className="inline-flex items-center gap-2">
              <Hammer size={14} className="text-[var(--color-accent)]" />
              {project.type}
            </span>
          </div>

          <h1 className="heading-xl max-w-[22ch] text-balance">{project.shortDescription}</h1>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[3fr_2fr] lg:items-start lg:gap-12">
            <div
              className="relative aspect-[4/3] overflow-hidden rounded-2xl"
              style={
                !project.coverImage
                  ? { backgroundImage: `linear-gradient(135deg, ${project.gradient.from}, ${project.gradient.to})` }
                  : undefined
              }
              role="img"
              aria-label={project.shortDescription}
            >
              {project.coverImage && (
                <Image
                  src={project.coverImage}
                  alt={project.shortDescription}
                  fill
                  sizes="(max-width: 1024px) 100vw, 640px"
                  className="object-cover"
                  priority
                />
              )}

              {!project.coverImage && (
                <>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.18),transparent_55%)]" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_85%,rgba(0,0,0,0.35),transparent_55%)]" />
                </>
              )}
            </div>

            <p className="text-lg leading-relaxed text-[var(--color-ink-soft)] text-pretty lg:pt-2">
              {project.fullDescription}
            </p>
          </div>
        </div>
      </section>

      {hasImages && (
        <section className="pb-24 md:pb-32">
          <div className="mx-auto max-w-5xl px-6 md:px-10">
            <p className="eyebrow mb-8">{td('beforeAfter')}</p>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <ImageCarousel
                images={beforeImages}
                label={td('before')}
                gradient={{ from: project.gradient.to, to: '#111009' }}
              />

              <ImageCarousel images={afterImages} label={td('after')} gradient={project.gradient} />
            </div>
          </div>
        </section>
      )}

      <section className="relative overflow-hidden py-20 md:py-28" style={{ background: '#0a0a0a' }}>
        <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />

        <div className="relative mx-auto max-w-5xl px-6 md:px-10">
          <div
            className="relative overflow-hidden rounded-[2rem] border border-white/[0.07] px-8 py-14 md:rounded-[2.5rem] md:px-14 md:py-16"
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

            <div className="relative flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
              <h2 className="heading-xl max-w-[16ch] text-balance text-[var(--color-ink)]">
                {td('ctaHeading1')} <span className="accent-italic">{td('ctaHeading2')}</span>
              </h2>

              <div className="flex flex-col items-start gap-5 md:items-end">
                <Link
                  href="/contact"
                  className="group inline-flex h-14 items-center gap-2 self-start whitespace-nowrap rounded-full bg-white px-8 text-sm font-medium text-black transition-all duration-200 hover:scale-[1.03] hover:shadow-[0_0_24px_2px_rgba(255,255,255,0.12)] active:scale-[0.97] md:self-end"
                >
                  {td('ctaButton')}
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                <div className="flex flex-wrap items-center gap-4">
                  <WhatsAppButton />

                  <a
                    href={`mailto:${company.email}`}
                    className="group inline-flex h-11 items-center gap-2.5 rounded-full border border-white/8 px-5 text-sm font-medium text-[var(--color-ink-soft)] transition-all duration-200 hover:border-white/18 hover:text-[var(--color-ink)]"
                  >
                    <Mail size={14} className="shrink-0 text-[var(--color-accent-light)]" />
                    {td('ctaButtonSecondary')}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
