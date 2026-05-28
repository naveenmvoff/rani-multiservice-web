"use client";
import { motion, useReducedMotion, type Variant } from "framer-motion";
import { EASING, DURATION } from "@/lib/motion";

type RevealVariant = "up" | "scale" | "skew" | "fade";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  variant?: RevealVariant;
  once?: boolean;
  amount?: number;
  className?: string;
}

const PRESETS: Record<RevealVariant, { hidden: Variant; visible: Variant }> = {
  up: {
    hidden: { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0 },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.98 },
    visible: { opacity: 1, scale: 1 },
  },
  skew: {
    hidden: { opacity: 0, skewY: 3, y: 12 },
    visible: { opacity: 1, skewY: 0, y: 0 },
  },
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
};

export function Reveal({
  children,
  delay = 0,
  duration,
  variant = "up",
  once = true,
  amount = 0.15,
  className = "",
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const preset = PRESETS[variant];

  // Under reduced-motion, only animate opacity
  const hidden = shouldReduceMotion ? { opacity: 0 } : preset.hidden;
  const visible = shouldReduceMotion ? { opacity: 1 } : preset.visible;

  const resolvedDuration = duration ?? (shouldReduceMotion ? DURATION.fast : DURATION.normal);

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount, margin: "-40px" }}
      variants={{
        hidden,
        visible: {
          ...visible,
          transition: {
            duration: resolvedDuration,
            delay,
            ease: EASING,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
