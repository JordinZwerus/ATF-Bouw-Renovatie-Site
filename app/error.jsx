'use client';

import { useEffect } from 'react';
import { useTranslations } from 'next-intl';

export default function Error({ error, reset }) {
  const t = useTranslations('error');

  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      console.error(error);
    }
  }, [error]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-6 text-center">
      <h2 className="heading-lg text-[var(--color-ink)]">
        {t('heading')}
      </h2>
      <p className="text-[var(--color-ink-soft)]">
        {t('description')}
      </p>
      <button
        onClick={reset}
        className="rounded-full bg-[var(--color-accent)] px-6 py-3 text-sm font-medium text-[var(--color-ink)] transition-opacity hover:opacity-80"
      >
        {t('retry')}
      </button>
    </div>
  );
}
