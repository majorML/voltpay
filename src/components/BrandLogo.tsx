"use client";

import { motion } from "motion/react";

export function BrandLogo({ size = 32, animate = false }: { size?: number; animate?: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="FrankenPay Logo"
    >
      {/* Rounded Obsidian-Emerald Container */}
      <rect width="36" height="36" rx="9" fill="#00D68F" />

      {/* Left Rail Stroke (Web2 Fiat) */}
      <motion.path
        d="M11 26V10H25"
        stroke="#07080A"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={animate ? { pathLength: 0 } : false}
        animate={animate ? { pathLength: 1 } : false}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Right/Middle Rail Bridge (Web3 Settlement Stitch) */}
      <motion.path
        d="M11 18H22"
        stroke="#07080A"
        strokeWidth="3.2"
        strokeLinecap="round"
        initial={animate ? { pathLength: 0 } : false}
        animate={animate ? { pathLength: 1 } : false}
        transition={{ duration: 0.35, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Settlement Node Dot */}
      <motion.circle
        cx="25"
        cy="18"
        r="2.2"
        fill="#07080A"
        initial={animate ? { scale: 0 } : false}
        animate={animate ? { scale: 1 } : false}
        transition={{ type: "spring", stiffness: 500, damping: 20, delay: 0.48 }}
      />
    </svg>
  );
}
