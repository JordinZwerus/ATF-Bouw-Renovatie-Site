import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getAllProjects } from '@/lib/projects/get-all-projects';
import { ProjectCard } from '@/components/ui/project-card';

export const metadata = {
  title: 'Projecten',
  description:
    'Een selectie van recente renovatie- en herstelprojecten van ATF Bouw & Renovatie in Zuid-Holland en omgeving.',
  alternates: { canonical: '/projecten' },
};

export default async function ProjectenPage() {
  setRequestLocale('nl');
  const t = await getTranslations('projects');
  const projects = getAllProjects();

  return (
    <>
      <section className="relative pt-24 md:pt-28 pb-12 md:pb-16 overflow-hidden">
        <div
          aria-hidden
          className="absolute top-0 right-0 w-[32rem] h-[32rem] rounded-full bg-[var(--color-accent)]/8 blur-[120px] pointer-events-none"
        />
        <div className="relative max-w-7xl mx-auto px-6 md:px-10">
          <span className="eyebrow">{t('pageEyebrow')}</span>
          <h1 className="heading-xl mt-4 text-balance max-w-[14ch]">{t('pageHeading')}</h1>
          <p className="mt-5 max-w-xl text-sm md:text-base text-[var(--color-ink-soft)] leading-relaxed">
            {t('pageDescription')}
          </p>
        </div>
      </section>

      <section className="pb-32 md:pb-40">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {projects.map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
