import Image from 'next/image';
import logoFullSrc from '@/public/logo-full.png';
import logoSingleSrc from '@/public/logo-single.png';
import { cn } from '@/lib/utils';

const LOGO_SOURCES = { full: logoFullSrc, single: logoSingleSrc };

export const Logo = ({ className, variant = 'full' }) => (
  <Image
    src={LOGO_SOURCES[variant]}
    alt="ATF Bouw & Renovatie"
    priority
    sizes={variant === 'single' ? '40px' : '(max-width: 768px) 140px, 180px'}
    className={cn('block h-12 w-auto select-none md:h-14', className)}
  />
);
