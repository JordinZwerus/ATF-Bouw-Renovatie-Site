'use client';

import { motion } from 'framer-motion';
import { EASING } from '@/lib/utils';

const variants = {
  hidden: (custom) => ({ opacity: 0, y: custom.y }),
  visible: (custom) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASING, delay: custom.delay },
  }),
};

export const Reveal = ({ children, delay = 0, className, as = 'div', y = 24 }) => {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      custom={{ delay, y }}
      variants={variants}
    >
      {children}
    </Tag>
  );
};
