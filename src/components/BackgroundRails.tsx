"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";

const HORIZONTAL_RAILS = [
  { top: "18%", duration: 9, delay: 0 },
  { top: "46%", duration: 12, delay: 2.5 },
  { top: "76%", duration: 10, delay: 5 },
];

const VERTICAL_RAILS = [
  { left: "22%", duration: 11, delay: 1.2 },
  { left: "68%", duration: 13, delay: 3.8 },
];

/**
 * Subtle architectural rail pulses gliding along the dark grid canvas.
 * GPU-composited (transform + opacity only) and disabled for reduced-motion.
 */
export function BackgroundRails() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced) setEnabled(true);
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
    >
      {HORIZONTAL_RAILS.map((rail, idx) => (
        <motion.div
          key={`h-${idx}`}
          style={{ top: rail.top }}
          initial={{ x: "-25%", opacity: 0 }}
          animate={{ x: "125%", opacity: [0, 0.35, 0.35, 0] }}
          transition={{
            duration: rail.duration,
            delay: rail.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute left-0 w-1/3 h-[1px] bg-gradient-to-r from-transparent via-[#00D68F]/40 to-transparent"
        />
      ))}

      {VERTICAL_RAILS.map((rail, idx) => (
        <motion.div
          key={`v-${idx}`}
          style={{ left: rail.left }}
          initial={{ y: "-25%", opacity: 0 }}
          animate={{ y: "125%", opacity: [0, 0.25, 0.25, 0] }}
          transition={{
            duration: rail.duration,
            delay: rail.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-0 h-1/3 w-[1px] bg-gradient-to-b from-transparent via-[#00D68F]/35 to-transparent"
        />
      ))}
    </div>
  );
}
