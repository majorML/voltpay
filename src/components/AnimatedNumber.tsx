"use client";

import { useEffect } from "react";
import { useSpring, useTransform, motion } from "motion/react";

export function AnimatedUSD({ cents, className = "" }: { cents: number; className?: string }) {
  const spring = useSpring(0, { stiffness: 120, damping: 22, mass: 0.8 });
  const display = useTransform(spring, (latest) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(latest / 100);
  });

  useEffect(() => {
    spring.set(cents);
  }, [cents, spring]);

  return <motion.span className={className}>{display}</motion.span>;
}
