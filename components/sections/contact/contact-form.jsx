'use client';

import { cloneElement, useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Mail, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { SendButton } from '@/components/ui/send-button';
import { WhatsAppButton } from '@/components/ui/whatsapp-button';
import { company } from '@/lib/content';
import { cn } from '@/lib/utils';

const INPUT = cn(
  'w-full h-12 px-4 rounded-xl border border-white/8 bg-white/4',
  'text-[var(--color-ink)] placeholder:text-[var(--color-muted)]',
  'text-sm tracking-tight transition-all duration-200 backdrop-blur-sm',
  'focus:outline-none focus:border-[var(--color-accent)]/60 focus:bg-white/6'
);

const MAX_IMAGES = 4;
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

const schema = z.object({
  name: z.string().min(1, 'nameRequired').max(100, 'nameTooLong'),
  email: z.string().min(1, 'emailRequired').email('emailInvalid').max(254, 'emailTooLong'),
  phone: z.string().max(30, 'phoneTooLong').optional(),
  projectType: z.string().min(1, 'projectTypeRequired').max(100, 'projectTypeRequired'),
  message: z.string().min(1, 'messageRequired').max(5000, 'messageTooLong'),
});

const Field = ({ label, name, optional, required, error, children }) => (
  <div>
    <label
      htmlFor={name}
      className={cn(
        'mb-2 block text-xs font-medium uppercase',
        'tracking-[0.08em] text-[var(--color-ink-dim)]'
      )}
    >
      {label}
      {required && <span className="ml-0.5 text-[var(--color-accent)]">*</span>}
      {optional && (
        <span className="ml-1.5 normal-case tracking-normal text-[var(--color-muted)]/85">
          {optional}
        </span>
      )}
    </label>

    {cloneElement(children, { id: name })}

    <AnimatePresence>
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          className="mt-1.5 text-xs text-[var(--color-error)]"
        >
          {error}
        </motion.p>
      )}
    </AnimatePresence>
  </div>
);

export const ContactForm = () => {
  const t = useTranslations('form');
  const [submitted, setSubmitted] = useState(false);
  const [images, setImages] = useState([]);
  const [imageError, setImageError] = useState('');
  const imagesRef = useRef(images);

  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting, isValid, errors },
  } = useForm({
    resolver: zodResolver(schema),
    mode: 'onChange',
    defaultValues: { name: '', email: '', phone: '', projectType: '', message: '' },
  });

  useEffect(() => {
    imagesRef.current = images;
  }, [images]);

  useEffect(() => () => imagesRef.current.forEach((image) => URL.revokeObjectURL(image.previewUrl)), []);

  const fieldError = (name) => errors[name]?.message && t(`errors.${errors[name].message}`);

  const fileToBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result.split(',')[1]);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  const handleImagesChange = (event) => {
    const files = Array.from(event.target.files ?? []);
    event.target.value = '';

    let error = '';
    const accepted = [];

    for (const file of files) {
      if (images.length + accepted.length >= MAX_IMAGES) {
        error = t('imagesTooMany', { max: MAX_IMAGES });
        break;
      }
      if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
        error = t('imageUnsupportedType', { name: file.name });
        continue;
      }
      if (file.size > MAX_IMAGE_SIZE) {
        error = t('imageTooLarge', { name: file.name });
        continue;
      }
      accepted.push({
        id: `${file.name}-${file.size}-${file.lastModified}`,
        file,
        previewUrl: URL.createObjectURL(file),
      });
    }

    setImages((prev) => [...prev, ...accepted]);
    setImageError(error);
  };

  const handleRemoveImage = (id) => {
    setImages((prev) => {
      const target = prev.find((image) => image.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((image) => image.id !== id);
    });
    setImageError('');
  };

  const onSubmit = async (data) => {
    try {
      const attachments = await Promise.all(
        images.map(async ({ file }) => ({
          filename: file.name,
          contentType: file.type,
          content: await fileToBase64(file),
        }))
      );

      const res = await fetch(process.env.NEXT_PUBLIC_CONTACT_WORKER_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, attachments }),
      });
      if (!res.ok) throw new Error();
      setSubmitted(true);
    } catch {
      alert(t('errorAlert'));
    }
  };

  const handleReset = () => {
    images.forEach((image) => URL.revokeObjectURL(image.previewUrl));
    reset();
    setImages([]);
    setImageError('');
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
            <Field name="name" label={t('nameLabel')} required error={fieldError('name')}>
              <input
                {...register('name')}
                type="text"
                autoComplete="name"
                className={cn(INPUT, errors.name && 'border-[var(--color-error)]/50')}
                placeholder={t('namePlaceholder')}
              />
            </Field>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <Field name="email" label={t('emailLabel')} required error={fieldError('email')}>
                <input
                  {...register('email')}
                  type="email"
                  autoComplete="email"
                  className={cn(INPUT, errors.email && 'border-[var(--color-error)]/50')}
                  placeholder={t('emailPlaceholder')}
                />
              </Field>

              <Field name="phone" label={t('phoneLabel')} optional={t('optional')} error={fieldError('phone')}>
                <input
                  {...register('phone')}
                  type="tel"
                  autoComplete="tel"
                  className={cn(INPUT, errors.phone && 'border-[var(--color-error)]/50')}
                  placeholder={t('phonePlaceholder')}
                />
              </Field>
            </div>

            <Field name="projectType" label={t('projectTypeLabel')} required error={fieldError('projectType')}>
              <select
                {...register('projectType')}
                className={cn(
                  INPUT,
                  'appearance-none cursor-pointer pr-10',
                  errors.projectType && 'border-[var(--color-error)]/50'
                )}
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

            <Field name="message" label={t('messageLabel')} required error={fieldError('message')}>
              <textarea
                {...register('message')}
                rows={8}
                className={cn(INPUT, 'h-auto resize-none py-4', errors.message && 'border-[var(--color-error)]/50')}
                placeholder={t('messagePlaceholder')}
              />
            </Field>

            <div>
              <label
                htmlFor="images"
                className="mb-2 block text-xs font-medium uppercase tracking-[0.08em] text-[var(--color-ink-dim)]"
              >
                {t('imagesLabel')}
                <span className="ml-1.5 normal-case tracking-normal text-[var(--color-muted)]/85">
                  {t('optional')}
                </span>
              </label>

              <label
                htmlFor="images"
                className={cn(
                  'flex h-20 w-full cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-white/12 bg-white/4 text-center transition-all duration-200',
                  'hover:border-[var(--color-accent)]/50 hover:bg-white/6'
                )}
              >
                <span className="text-sm text-[var(--color-ink-soft)]">{t('imagesHint')}</span>
                <span className="text-xs text-[var(--color-ink-dim)]">{t('imagesFormats')}</span>
              </label>

              <input
                id="images"
                type="file"
                multiple
                accept={ACCEPTED_IMAGE_TYPES.join(',')}
                onChange={handleImagesChange}
                className="sr-only"
              />

              <AnimatePresence>
                {imageError && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="mt-2 text-xs text-[var(--color-error)]"
                  >
                    {imageError}
                  </motion.p>
                )}
              </AnimatePresence>

              {images.length > 0 && (
                <ul className="mt-3 grid grid-cols-4 gap-3">
                  {images.map(({ id, file, previewUrl }) => (
                    <li
                      key={id}
                      className="group relative aspect-square overflow-hidden rounded-lg border border-white/8"
                    >
                      <img src={previewUrl} alt={file.name} className="h-full w-full object-cover" />
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(id)}
                        aria-label={t('imageRemoveAria')}
                        className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-black/60 text-white opacity-0 transition-opacity group-hover:opacity-100"
                      >
                        <X size={12} />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <SendButton
              type="submit"
              disabled={isSubmitting || !isValid}
              label={isSubmitting ? t('submitting') : t('submit')}
            />

            <div className="mt-4 border-t border-white/6 pt-8">
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.08em] text-[var(--color-ink-dim)]">
                {t('quickReplyLabel')}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <WhatsAppButton />

                <a
                  href={`mailto:${company.email}`}
                  className="group inline-flex h-11 items-center gap-2.5 rounded-full border border-white/8 px-5 text-sm font-medium text-[var(--color-ink-soft)] transition-all duration-200 hover:border-white/18 hover:text-[var(--color-ink)]"
                >
                  <Mail size={14} className="shrink-0 text-[var(--color-accent-light)]" />
                  {t('mailDirect')}
                </a>
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
};
