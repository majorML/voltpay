"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

/**
 * Subtle ambient emerald spotlight that follows the pointer behind UI content.
 * Keeps the native OS cursor crisp and respects reduced-motion / touch devices.
 */
export function CursorSpotlight() {
  const [enabled, setEnabled] = useState(false);
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);

  const springX = useSpring(mouseX, { stiffness: 260, damping: 28, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 260, damping: 28, mass: 0.4 });

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduced || coarse) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - 220);
      mouseY.set(e.clientY - 220);
    };

    const onLeave = () => {
      mouseX.set(-400);
      mouseY.set(-400);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: springX, y: springY }}
      className="fixed top-0 left-0 w-[440px] h-[440px] rounded-full pointer-events-none z-0 opacity-60"
    >
      <div
        className="w-full h-full rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(0, 214, 143, 0.085) 0%, rgba(0, 214, 143, 0.02) 42%, transparent 70%)",
        }}
      />
    </motion.div>
  );
}
