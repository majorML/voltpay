"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BrandLogo } from "./BrandLogo";

export function OpeningIntro() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Play opening logo animation once per browser session
    const seen = sessionStorage.getItem("fp_intro_seen");
    if (!seen) {
      setVisible(true);
      sessionStorage.setItem("fp_intro_seen", "1");
      const timer = setTimeout(() => setVisible(false), 1250);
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
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 bg-[#07080A] flex flex-col items-center justify-center gap-4 pointer-events-none"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 360, damping: 24 }}
          >
            <BrandLogo size={64} animate />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.35 }}
            className="flex items-center gap-2"
          >
            <span className="font-semibold text-xl tracking-tight text-[#F4F4F6]">
              FrankenPay
            </span>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#00D68F]/15 text-[#00D68F]">
              B2B
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
