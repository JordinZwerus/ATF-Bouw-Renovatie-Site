'use client';

import { cloneElement, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { SendButton } from '@/components/ui/send-button';
import { cn } from '@/lib/utils';

const INPUT = cn(
  'w-full h-12 px-4 rounded-xl border border-white/8 bg-white/4',
  'text-[var(--color-ink)] placeholder:text-[var(--color-muted)]',
  'text-sm tracking-tight transition-all duration-200 backdrop-blur-sm',
  'focus:outline-none focus:border-[var(--color-accent)]/60 focus:bg-white/6'
);

const schema = z.object({
  name: z.string().min(1).max(100),
  email: z.string().email().max(254),
  phone: z.string().max(30).optional(),
  projectType: z.string().min(1).max(100),
  message: z.string().min(1).max(5000),
});

const Field = ({ label, name, optional, required, children }) => (
  <div>
    <label
      htmlFor={name}
      className={cn(
        'mb-2 block text-xs font-medium uppercase',
        'tracking-[0.08em] text-[var(--color-muted)]'
      )}
    >
      {label}
      {required && <span className="ml-0.5 text-[var(--color-accent)]">*</span>}
      {optional && (
        <span className="ml-1.5 normal-case tracking-normal text-[var(--color-muted)]/60">
          {optional}
        </span>
      )}
    </label>

    {cloneElement(children, { id: name })}
  </div>
);

export const ContactForm = () => {
  const t = useTranslations('form');
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting, isValid },
  } = useForm({
    resolver: zodResolver(schema),
    mode: 'onChange',
    defaultValues: { name: '', email: '', phone: '', projectType: '', message: '' },
  });

  const onSubmit = async (data) => {
    try {
      const res = await fetch(process.env.NEXT_PUBLIC_CONTACT_WORKER_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setSubmitted(true);
    } catch {
      alert(t('errorAlert'));
    }
  };

  const handleReset = () => {
    reset();
    setSubmitted(false);
  };

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="liquid-glass rounded-3xl p-10 text-center md:p-14"
          >
            <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-accent)] text-white">
              <Check size={24} strokeWidth={2.5} />
            </div>

            <h3 className="heading-lg mb-3 text-[var(--color-ink)]">{t('successTitle')}</h3>

            <p className="mx-auto mb-8 max-w-md leading-relaxed text-[var(--color-ink-soft)]">
              {t('successBody')}
            </p>

            <button
              type="button"
              onClick={handleReset}
              className="text-sm font-medium text-[var(--color-accent)] transition-colors hover:text-[var(--color-accent-light)]"
            >
              {t('sendAnother')}
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit(onSubmit)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-5"
            noValidate
          >
            <Field name="name" label={t('nameLabel')} required>
              <input
                {...register('name')}
                type="text"
                autoComplete="name"
                className={INPUT}
                placeholder={t('namePlaceholder')}
              />
            </Field>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <Field name="email" label={t('emailLabel')} required>
                <input
                  {...register('email')}
                  type="email"
                  autoComplete="email"
                  className={INPUT}
                  placeholder={t('emailPlaceholder')}
                />
              </Field>

              <Field name="phone" label={t('phoneLabel')} optional={t('optional')}>
                <input
                  {...register('phone')}
                  type="tel"
                  autoComplete="tel"
                  className={INPUT}
                  placeholder={t('phonePlaceholder')}
                />
              </Field>
            </div>

            <Field name="projectType" label={t('projectTypeLabel')} required>
              <select
                {...register('projectType')}
                className={cn(INPUT, 'appearance-none cursor-pointer pr-10')}
                style={{ colorScheme: 'dark' }}
              >
                <option value="" disabled style={{ background: '#111009', color: '#a0a0a0' }}>
                  {t('projectTypePlaceholder')}
                </option>

                {t.raw('projectTypes').map((type) => (
                  <option key={type} value={type} style={{ background: '#111009', color: '#f5efe0' }}>
                    {type}
                  </option>
                ))}
              </select>
            </Field>

            <Field name="message" label={t('messageLabel')} required>
              <textarea
                {...register('message')}
                rows={8}
                className={cn(INPUT, 'h-auto resize-none py-4')}
                placeholder={t('messagePlaceholder')}
              />
            </Field>

            <SendButton
              type="submit"
              disabled={isSubmitting || !isValid}
              label={isSubmitting ? t('submitting') : t('submit')}
            />
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
};
