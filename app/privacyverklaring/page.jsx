import { getTranslations, setRequestLocale } from 'next-intl/server';

export const metadata = {
  title: 'Privacyverklaring',
  description: 'Privacyverklaring van ATF Bouw & Renovatie. Lees hoe ik omga met uw persoonsgegevens.',
  alternates: { canonical: '/privacyverklaring' },
};

export default async function PrivacyverklaringPage() {
  setRequestLocale('nl');
  const t = await getTranslations('privacy');

  return (
    <>
      <section className="relative pt-24 md:pt-28 pb-12 md:pb-16 overflow-hidden">
        <div
          aria-hidden
          className="absolute top-0 right-0 w-[28rem] h-[28rem] rounded-full bg-[var(--color-accent)]/6 blur-[120px] pointer-events-none"
        />
        <div className="relative max-w-7xl mx-auto px-6 md:px-10">
          <span className="eyebrow">{t('eyebrow')}</span>
          <h1 className="heading-xl mt-4 max-w-[20ch]">{t('heading')}</h1>
          <p className="mt-5 max-w-xl text-sm md:text-base text-[var(--color-ink-soft)] leading-relaxed">
            {t('intro')}
          </p>
        </div>
      </section>

      <section className="relative bg-[var(--color-bg-warm)] pt-14 md:pt-20 pb-32 md:pb-40">
        <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="max-w-3xl">
            <p className="text-xs text-[var(--color-muted)] mb-12">{t('lastUpdated')}</p>

            <div className="mb-10">
              <h2 className="text-base font-semibold text-[var(--color-ink)] mb-3">{t('s1Title')}</h2>
              <p className="text-sm leading-relaxed text-[var(--color-ink-soft)]">{t('s1Body')}</p>
              <ul className="mt-4 space-y-1 text-sm text-[var(--color-ink-soft)]">
                {t.raw('s1Details').map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="mb-10">
              <h2 className="text-base font-semibold text-[var(--color-ink)] mb-3">{t('s2Title')}</h2>
              <p className="text-sm leading-relaxed text-[var(--color-ink-soft)]">{t('s2Lead')}</p>
              <ul className="mt-3 space-y-2">
                {t.raw('s2Items').map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-[var(--color-ink-soft)]">
                    <span aria-hidden className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-[var(--color-ink-soft)]">{t('s2Outro')}</p>
            </div>

            <div className="mb-10">
              <h2 className="text-base font-semibold text-[var(--color-ink)] mb-3">{t('s3Title')}</h2>
              <p className="text-sm leading-relaxed text-[var(--color-ink-soft)]">{t('s3Body')}</p>
            </div>

            <div className="mb-10">
              <h2 className="text-base font-semibold text-[var(--color-ink)] mb-3">{t('s4Title')}</h2>
              <p className="text-sm leading-relaxed text-[var(--color-ink-soft)]">{t('s4Body')}</p>
            </div>

            <div className="mb-10">
              <h2 className="text-base font-semibold text-[var(--color-ink)] mb-3">{t('s5Title')}</h2>
              <p className="text-sm leading-relaxed text-[var(--color-ink-soft)]">{t('s5Body')}</p>
            </div>

            <div className="mb-10">
              <h2 className="text-base font-semibold text-[var(--color-ink)] mb-3">{t('s6Title')}</h2>
              <p className="text-sm leading-relaxed text-[var(--color-ink-soft)]">{t('s6Body')}</p>
            </div>

            <div className="mb-10">
              <h2 className="text-base font-semibold text-[var(--color-ink)] mb-3">{t('s7Title')}</h2>
              <p className="text-sm leading-relaxed text-[var(--color-ink-soft)]">{t('s7Body')}</p>
            </div>

            <div className="mb-10">
              <h2 className="text-base font-semibold text-[var(--color-ink)] mb-3">{t('s8Title')}</h2>
              <p className="text-sm leading-relaxed text-[var(--color-ink-soft)]">{t('s8Body')}</p>
            </div>

            <div className="mb-10">
              <h2 className="text-base font-semibold text-[var(--color-ink)] mb-3">{t('s9Title')}</h2>
              <p className="text-sm leading-relaxed text-[var(--color-ink-soft)]">{t('s9Lead')}</p>
              <ul className="mt-3 space-y-2">
                {t.raw('s9Items').map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-[var(--color-ink-soft)]">
                    <span aria-hidden className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-[var(--color-ink-soft)]">{t('s9Outro')}</p>
            </div>

            <div className="mb-10">
              <h2 className="text-base font-semibold text-[var(--color-ink)] mb-3">{t('s10Title')}</h2>
              <p className="text-sm leading-relaxed text-[var(--color-ink-soft)]">{t('s10Body')}</p>
            </div>

            <div>
              <h2 className="text-base font-semibold text-[var(--color-ink)] mb-3">{t('s11Title')}</h2>
              <p className="text-sm leading-relaxed text-[var(--color-ink-soft)]">{t('s11Body')}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
