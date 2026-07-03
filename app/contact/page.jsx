import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ContactForm } from '@/components/sections/contact/contact-form';

export const metadata = {
  title: 'Contact',
  description:
    'Neem contact op met ATF Bouw & Renovatie voor een vrijblijvend gesprek over uw renovatie- of herstelproject.',
  alternates: { canonical: '/contact' },
};

export default async function ContactPage() {
  setRequestLocale('nl');
  const t = await getTranslations('contact');

  return (
    <>
      <section className="relative pt-24 md:pt-28 pb-12 md:pb-16 overflow-hidden">
        <div
          aria-hidden
          className="absolute top-0 -left-40 w-[30rem] h-[30rem] rounded-full bg-[var(--color-accent)]/8 blur-[120px] pointer-events-none"
        />
        <div
          aria-hidden
          className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[var(--color-accent-dark)]/10 blur-[100px] pointer-events-none"
        />
        <div className="relative max-w-7xl mx-auto px-6 md:px-10">
          <span className="eyebrow">{t('eyebrow')}</span>
          <h1 className="heading-xl mt-4 text-balance max-w-[16ch]">
            {t('heading1')} <span className="accent-italic">{t('heading2')}</span> {t('heading3')}
          </h1>
          <p className="mt-5 max-w-xl text-sm md:text-base text-[var(--color-ink-soft)] leading-relaxed">
            {t('description')}
          </p>
        </div>
      </section>

      <section className="relative bg-[var(--color-bg-warm)] pt-14 md:pt-20 pb-32 md:pb-40">
        <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="max-w-xl">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
