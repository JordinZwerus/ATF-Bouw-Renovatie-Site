import Link from 'next/link';
import { getTranslations, setRequestLocale } from 'next-intl/server';

export default async function NotFound() {
  setRequestLocale('nl');
  const t = await getTranslations('notFound');

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-32">
      <div className="text-center max-w-lg">
        <span className="eyebrow justify-center">{t('eyebrow')}</span>
        <h1 className="heading-xl mt-8 text-balance">
          {t('heading1')} <span className="accent-italic">{t('heading2')}</span>
          {t('heading3')}
        </h1>
        <p className="mt-6 text-[var(--color-ink-soft)] leading-relaxed">{t('description')}</p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center rounded-full bg-[var(--color-ink)] text-[var(--color-bg)] h-12 px-6 text-sm font-medium tracking-tight hover:bg-[var(--color-accent)] transition-colors"
          >
            {t('home')}
          </Link>
          <Link
            href="/projecten"
            className="text-sm font-medium tracking-tight text-[var(--color-ink)] hover:text-[var(--color-accent)] transition-colors"
          >
            {t('projects')}
          </Link>
        </div>
      </div>
    </section>
  );
}
