'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Logo } from '@/components/ui/logo';
import { cn, EASING } from '@/lib/utils';

export const Nav = () => {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const close = () => setMobileOpen(false);

  const links = [
    { href: '/', label: t('home') },
    { href: '/projecten', label: t('projects') },
    { href: '/contact', label: t('contact') },
  ];

  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-6 py-5 md:px-10 md:py-7">
      <nav className="mx-auto flex max-w-7xl items-center justify-between">
        <Link href="/" className="flex items-center" aria-label={t('ariaHome')}>
          <Logo variant="single" className="h-10 md:hidden" />
          <Logo variant="full" className="hidden md:block" />
        </Link>

        <ul className="hidden items-center gap-0.5 rounded-full px-2 py-2 liquid-glass md:flex">
          {links.map(({ href, label }) => {
            const isActive = href === '/' ? pathname === '/' : pathname.startsWith(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={cn(
                    'block rounded-full px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] transition-all duration-200',
                    isActive ? 'bg-white/10 text-white' : 'text-white/65 hover:text-white'
                  )}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        <Link
          href="/contact"
          className="hidden items-center rounded-full bg-[var(--color-accent)] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.12em] text-white transition-all duration-200 hover:scale-[1.03] hover:bg-[var(--color-accent-dark)] hover:shadow-[0_0_28px_6px_rgba(201,169,97,0.35)] active:scale-[0.97] md:inline-flex"
        >
          {t('cta')}
        </Link>

        <button
          type="button"
          onClick={() => setMobileOpen((s) => !s)}
          aria-label={mobileOpen ? t('ariaClose') : t('ariaOpen')}
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white liquid-glass md:hidden"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: EASING }}
            className="mt-3 rounded-2xl liquid-glass md:hidden"
          >
            <ul className="flex flex-col gap-0.5 px-3 py-3">
              {links.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={close}
                    className="block rounded-xl px-4 py-3 text-base tracking-tight text-white/75 transition-all hover:bg-white/5 hover:text-white"
                  >
                    {label}
                  </Link>
                </li>
              ))}

              <li className="mt-1.5 px-1 pb-1">
                <Link
                  href="/contact"
                  onClick={close}
                  className="flex h-11 items-center justify-center rounded-full bg-[var(--color-accent)] px-6 text-sm font-medium text-white transition-all hover:scale-[1.03] hover:bg-[var(--color-accent-dark)] hover:shadow-[0_0_28px_6px_rgba(201,169,97,0.35)] active:scale-[0.97]"
                >
                  {t('cta')}
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
