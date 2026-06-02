import Image from 'next/image';
import logoSrc from '@/public/logo.png';
import { cn } from '@/lib/utils';

export const Logo = ({ className }) => (
  <Image
    src={logoSrc}
    alt="ATF Bouw & Renovatie"
    priority
    sizes="(max-width: 768px) 140px, 180px"
    className={cn('block h-12 w-auto select-none brightness-0 invert md:h-14', className)}
  />
);
