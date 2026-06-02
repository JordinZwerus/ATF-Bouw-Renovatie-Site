import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Logo } from '@/components/ui/logo';
import { company } from '@/lib/content';

export const Footer = async () => {
  setRequestLocale('nl');
  const t = await getTranslations('footer');
  const tNav = await getTranslations('nav');

  const navLinks = [
    { href: '/', label: tNav('home') },
    { href: '/projecten', label: tNav('projects') },
    { href: '/contact', label: tNav('contact') },
  ];

  return (
    <footer className="bg-[var(--color-bg-warm)] text-[var(--color-ink)]">
      <div aria-hidden className="h-px bg-gradient-to-r from-transparent via-white/6 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-16">
          <div className="md:col-span-1">
            <Logo />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-[var(--color-ink-soft)]">
              {t('tagline', {
                slogan: company.slogan,
                location: company.location,
                region: company.region,
              })}
            </p>
          </div>

          <div>
            <p className="mb-5 text-xs uppercase tracking-[0.12em] text-[var(--color-accent-light)]">
              {t('contactTitle')}
            </p>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-[var(--color-accent-light)]" />
                <span className="text-[var(--color-ink-soft)]">{company.location}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="mt-0.5 shrink-0 text-[var(--color-accent-light)]" />
                <a
                  href={`mailto:${company.email}`}
                  className="break-all text-[var(--color-ink-soft)] underline underline-offset-2 decoration-white/20 transition-colors hover:text-[var(--color-accent-light)] hover:decoration-[var(--color-accent-light)]"
                >
                  {company.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={16} className="mt-0.5 shrink-0 text-[var(--color-accent-light)]" />
                <a
                  href={`tel:${company.phone.replace(/\s/g, '')}`}
                  className="text-[var(--color-ink-soft)] underline underline-offset-2 decoration-white/20 transition-colors hover:text-[var(--color-accent-light)] hover:decoration-[var(--color-accent-light)]"
                >
                  {company.phone}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="mb-5 text-xs uppercase tracking-[0.12em] text-[var(--color-accent-light)]">
              {t('navTitle')}
            </p>
            <ul className="space-y-3 text-sm">
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-[var(--color-ink-soft)] transition-colors hover:text-[var(--color-accent-light)]"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/6 pt-8 text-xs text-[var(--color-muted)] md:flex-row md:items-center md:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {company.name}. {t('copyright')}
          </p>
          <div className="flex items-center gap-5">
            <p>KvK {company.kvk} &nbsp;·&nbsp; BTW {company.btw}</p>
            <Link
              href="/privacyverklaring"
              className="underline underline-offset-2 decoration-white/20 hover:text-[var(--color-ink-soft)] transition-colors"
            >
              {t('privacyLink')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
