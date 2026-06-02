import { Mail, MapPin, Phone, Building2 } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ContactForm } from '@/components/sections/contact/contact-form';
import { WhatsAppButton } from '@/components/ui/whatsapp-button';
import { company } from '@/lib/content';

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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            <aside className="lg:col-span-5">
              <p className="eyebrow mb-8">{t('infoTitle')}</p>

              <ul className="space-y-7">
                <li className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-full liquid-glass flex items-center justify-center text-[var(--color-accent)] shrink-0">
                    <MapPin size={18} strokeWidth={1.6} />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-[0.12em] text-[var(--color-muted)] mb-1">
                      {t('locationLabel')}
                    </p>
                    <p className="text-base text-[var(--color-ink)]">{company.location}</p>
                    <p className="text-sm text-[var(--color-ink-soft)] mt-0.5">
                      {t('serviceArea', { region: company.region })}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-full liquid-glass flex items-center justify-center text-[var(--color-accent)] shrink-0">
                    <Mail size={18} strokeWidth={1.6} />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-[0.12em] text-[var(--color-muted)] mb-1">
                      {t('emailLabel')}
                    </p>
                    <a
                      href={`mailto:${company.email}`}
                      className="text-base text-[var(--color-ink)] hover:text-[var(--color-accent)] transition-colors break-all"
                    >
                      {company.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-full liquid-glass flex items-center justify-center text-[var(--color-accent)] shrink-0">
                    <Phone size={18} strokeWidth={1.6} />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-[0.12em] text-[var(--color-muted)] mb-1">
                      {t('phoneLabel')}
                    </p>
                    <a href={`tel:${company.phone.replace(/\s/g, '')}`} className="text-base text-[var(--color-ink)] hover:text-[var(--color-accent)] transition-colors">
                      {company.phone}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-full liquid-glass flex items-center justify-center text-[var(--color-accent)] shrink-0">
                    <Building2 size={18} strokeWidth={1.6} />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-[0.12em] text-[var(--color-muted)] mb-1">
                      {t('companyLabel')}
                    </p>
                    <p className="text-sm text-[var(--color-ink-soft)]">KvK {company.kvk}</p>
                    <p className="text-sm text-[var(--color-ink-soft)]">BTW {company.btw}</p>
                  </div>
                </li>
              </ul>

              <div className="mt-10 pt-10 border-t border-white/6">
                <p className="text-xs uppercase tracking-[0.12em] text-[var(--color-muted)] mb-4">
                  {t('quickReply')}
                </p>
                <WhatsAppButton />
              </div>
            </aside>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
