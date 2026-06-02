'use client';

import { MessageCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { company } from '@/lib/content';
import { cn } from '@/lib/utils';

export const WhatsAppButton = ({ className, variant = 'inline' }) => {
  const t = useTranslations('whatsapp');

  return (
    <a
      href={company.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('ariaLabel')}
      className={cn(
        'group inline-flex items-center gap-2.5 rounded-full liquid-glass text-[#4ade80]',
        'transition-all duration-300',
        'hover:scale-[1.03] hover:text-[#86efac] hover:shadow-[0_0_28px_6px_rgba(74,222,128,0.15)]',
        'active:scale-[0.97]',
        variant === 'block' ? 'h-12 w-full justify-center px-5' : 'h-11 px-5',
        className
      )}
    >
      <MessageCircle
        size={18}
        className="transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
      />
      <span className="text-sm font-medium tracking-tight">{t('label')}</span>
    </a>
  );
};
