// Shared motion configuration for Rani Multi Services
// All animation values respect prefers-reduced-motion via Framer Motion's built-in support

export const EASING = [0.22, 1, 0.36, 1] as const;
export const EASING_OUT = [0, 0, 0.36, 1] as const;

export const DURATION = {
  fast: 0.2,
  normal: 0.32,
  slow: 0.45,
  xslow: 0.6,
} as const;

export const SPRING_SOFT = {
  type: "spring" as const,
  damping: 30,
  stiffness: 200,
  mass: 0.8,
};

export const SPRING_SNAPPY = {
  type: "spring" as const,
  damping: 20,
  stiffness: 300,
  mass: 0.6,
};

// ── Variants ──────────────────────────────────────────────────────────────────

export const fadeInUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.normal, ease: EASING, delay },
  }),
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: (delay = 0) => ({
    opacity: 1,
    transition: { duration: DURATION.normal, ease: EASING, delay },
  }),
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.98 },
  visible: (delay = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.24, ease: EASING, delay },
  }),
};

export const revealSkew = {
  hidden: { opacity: 0, skewY: 3, y: 12 },
  visible: (delay = 0) => ({
    opacity: 1,
    skewY: 0,
    y: 0,
    transition: { duration: DURATION.slow, ease: EASING, delay },
  }),
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const staggerContainerSlow = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.1,
    },
  },
};

// Card hover
export const hoverCard = {
  rest: { scale: 1, y: 0 },
  hover: {
    scale: 1.03,
    y: -4,
    transition: { duration: 0.25, ease: EASING },
  },
};

// Page transitions
export const pageVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.normal, ease: EASING },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.22, ease: EASING_OUT },
  },
};

// Modal
export const modalBackdrop = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.18 } },
};

export const modalSheet = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { ...SPRING_SOFT },
  },
  exit: {
    opacity: 0,
    y: 24,
    transition: { duration: 0.2, ease: EASING_OUT },
  },
};
