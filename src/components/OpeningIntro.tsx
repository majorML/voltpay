"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BrandLogo } from "./BrandLogo";

export function OpeningIntro() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const seen = sessionStorage.getItem("vp_intro_seen");
    if (!seen) {
      setVisible(true);
      sessionStorage.setItem("vp_intro_seen", "1");
      const timer = setTimeout(() => setVisible(false), 1650);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="opening-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 bg-[#000000] bg-grid flex flex-col items-center justify-center overflow-hidden pointer-events-none"
        >
          {/* Ambient Background Motion: Sweeping Rail Beams */}
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "200%" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute top-1/2 -translate-y-12 left-0 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#00D68F]/50 to-transparent"
          />
          <motion.div
            initial={{ x: "200%" }}
            animate={{ x: "-100%" }}
            transition={{ duration: 1.5, ease: "easeInOut", delay: 0.1 }}
            className="absolute top-1/2 translate-y-12 left-0 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#00D68F]/40 to-transparent"
          />

          {/* Ambient Background Motion: Concentric Pulse Rings */}
          <div className="relative flex items-center justify-center">
            <motion.div
              initial={{ scale: 0.5, opacity: 0.6 }}
              animate={{ scale: 2.6, opacity: 0 }}
              transition={{ duration: 1.4, ease: "easeOut" }}
              className="absolute w-24 h-24 rounded-full border border-[#00D68F]/40"
            />
            <motion.div
              initial={{ scale: 0.5, opacity: 0.5 }}
              animate={{ scale: 3.2, opacity: 0 }}
              transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
              className="absolute w-24 h-24 rounded-full border border-[#00D68F]/25"
            />

            {/* Soft Radial Glow */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1.2 }}
              transition={{ duration: 0.8 }}
              className="absolute w-40 h-40 rounded-full bg-[#00D68F]/10 blur-2xl"
            />

            {/* Animated Logo Mark */}
            <motion.div
              initial={{ scale: 0.72, rotateY: -28, opacity: 0 }}
              animate={{ scale: 1, rotateY: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
              className="relative z-10"
            >
              <BrandLogo size={68} animate />
            </motion.div>
          </div>

          {/* Brand Wordmark + Rail Loader */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.3 }}
            className="relative z-10 mt-6 flex flex-col items-center gap-3"
          >
            <div className="flex items-center gap-2">
              <span className="font-semibold text-xl tracking-tight text-[#F4F4F6]">
                VoltPay
              </span>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#00D68F]/15 text-[#00D68F]">
                B2B
              </span>
            </div>

            {/* Animated Loading Rail Bar */}
            <div className="w-44 h-[2px] bg-[#22242A] rounded-full overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
                style={{ transformOrigin: "left" }}
                className="w-full h-full bg-[#00D68F]"
              />
            </div>

            <span className="text-[11px] font-mono uppercase tracking-widest text-[#5C6270]">
              Stitching Fiat &amp; Web3 Rails
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
