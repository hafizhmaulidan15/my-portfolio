export const easeOut = [0.22, 1, 0.36, 1] as const;

export const springSnappy = {
  type: 'spring',
  stiffness: 420,
  damping: 32,
  mass: 0.7,
} as const;

export const springSoft = {
  type: 'spring',
  stiffness: 320,
  damping: 28,
  mass: 0.8,
} as const;

export const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.38, ease: easeOut },
  },
} as const;

export const stagger = (delay = 0.06, staggerChildren = 0.07) => ({
  hidden: {},
  show: {
    transition: {
      delayChildren: delay,
      staggerChildren,
    },
  },
});

export const viewportOnce = { once: true, margin: '-12% 0px -8% 0px' } as const;
