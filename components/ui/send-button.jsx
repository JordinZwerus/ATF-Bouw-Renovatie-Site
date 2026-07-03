'use client';

import { motion } from 'framer-motion';

const iconVariants = {
  rest: { x: 0, rotate: 0, scale: 1 },
  hover: {
    x: '1.1em',
    rotate: 45,
    scale: 1.1,
    transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
  },
};

const labelVariants = {
  rest: { x: 0 },
  hover: { x: '5em', transition: { duration: 0.25 } },
};

export const SendButton = ({ type = 'button', disabled = false, onClick, label }) => (
  <motion.button
    type={type}
    disabled={disabled}
    onClick={onClick}
    initial="rest"
    whileHover="hover"
    className="flex cursor-pointer items-center overflow-hidden rounded-2xl bg-[var(--color-accent)] px-5 py-2.5 pl-[0.9em] text-base font-medium text-white transition-all duration-200 hover:scale-[1.03] hover:bg-[var(--color-accent-dark)] hover:shadow-[0_0_28px_6px_rgba(201,169,97,0.35)] active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
  >
    <motion.svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={22}
      height={22}
      variants={iconVariants}
    >
      <path fill="none" d="M0 0h24v24H0z" />
      <path
        fill="currentColor"
        d="M1.946 9.315c-.522-.174-.527-.455.01-.634l19.087-6.362c.529-.176.832.12.684.638l-5.454 19.086c-.15.529-.455.547-.679.045L12 14l6-8-8 6-8.054-2.685z"
      />
    </motion.svg>

    <motion.span className="ml-2" variants={labelVariants}>
      {label}
    </motion.span>
  </motion.button>
);

