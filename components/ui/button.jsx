'use client';

import Link from 'next/link';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const BASE = cn(
  'inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight whitespace-nowrap',
  'transition-all duration-300 disabled:pointer-events-none disabled:opacity-50',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]',
  'focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]'
);

const buttonStyles = cva(BASE, {
  variants: {
    variant: {
      primary: 'bg-[var(--color-ink)] text-[var(--color-bg)] hover:bg-[var(--color-accent)] hover:text-white',
      accent: 'bg-[var(--color-accent)] text-white hover:bg-[var(--color-accent-dark)]',
      outline: 'border border-[var(--color-ink)]/15 text-[var(--color-ink)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]',
      ghost: 'text-[var(--color-ink)] hover:text-[var(--color-accent)]',
      link: 'px-0 py-0 text-[var(--color-ink)] underline-offset-4 hover:text-[var(--color-accent)] hover:underline',
    },
    size: {
      sm: 'h-9 px-4 text-sm',
      md: 'h-11 px-6 text-sm',
      lg: 'h-14 px-8 text-base',
    },
  },
  defaultVariants: {
    variant: 'primary',
    size: 'md',
  },
});

export const Button = ({ className, variant, size, children, href, external, ariaLabel, ...rest }) => {
  const classes = cn(buttonStyles({ variant, size }), className);

  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noreferrer noopener" aria-label={ariaLabel}>
        {children}
      </a>
    );
  }

  if (href !== undefined) {
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
};
