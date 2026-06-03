"use client";
import { useEffect, useRef } from "react";
import { useInView, useMotionValue, useSpring, motion, useReducedMotion } from "framer-motion";

interface CountUpProps {
  target: number;
  suffix?: string;
  duration?: number;
  className?: string;
}

export function CountUp({ target, suffix = "", duration = 2, className = "" }: CountUpProps) {
  const ref        = useRef<HTMLSpanElement>(null);
  const glowRef    = useRef<HTMLSpanElement>(null);
  const shouldReduce = useReducedMotion();
  const isInView   = useInView(ref, { once: true, margin: "-50px" });

  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 15,
    stiffness: 150,
    mass: 0.5,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (isInView) {
      motionValue.set(target);
      // Trigger gold glow pulse after number starts counting
      if (glowRef.current) {
        glowRef.current.classList.add("countup-glow");
      }
    }
  }, [isInView, motionValue, target]);

  useEffect(() => {
    const unsubscribe = springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = Math.floor(latest).toLocaleString() + suffix;
      }
    });
    return unsubscribe;
  }, [springValue, suffix]);

  return (
    <span className="relative inline-block">
      {/* Gold glow halo behind number */}
      <span
        ref={glowRef}
        aria-hidden="true"
        className="absolute inset-0 rounded-full blur-xl bg-gold/20 opacity-0 pointer-events-none"
        style={{ transition: "opacity 0.3s" }}
      />
      <motion.span
        ref={ref}
        className={className}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={shouldReduce
          ? { duration: 0.15 }
          : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
        }
      >
        0{suffix}
      </motion.span>
    </span>
  );
}

/** Icon spring animation wrapper — rotate 6deg on enter then settle */
export function StatIcon({ children }: { children: React.ReactNode }) {
  const ref      = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const shouldReduce = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      animate={isInView ? { rotate: [0, 6, 0] } : {}}
      transition={shouldReduce
        ? { duration: 0.01 }
        : { type: "spring", damping: 8, stiffness: 200, delay: 0.1 }
      }
    >
      {children}
    </motion.div>
  );
}
