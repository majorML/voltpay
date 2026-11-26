"use client";

import type { ChainId } from "@/lib/chains/config";

export function ChainIcon({
  chain,
  className = "w-4 h-4",
}: {
  chain: ChainId;
  className?: string;
}) {
  switch (chain) {
    case "stripe":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="5" width="20" height="14" rx="3" stroke="currentColor" strokeWidth="1.8" />
          <path d="M2 10H22" stroke="currentColor" strokeWidth="1.8" />
          <path d="M6 15H10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "ethereum":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 2L5.5 12.2L12 16L18.5 12.2L12 2Z" fill="currentColor" fillOpacity="0.85" />
          <path d="M12 17.5L5.5 13.7L12 22L18.5 13.7L12 17.5Z" fill="currentColor" />
        </svg>
      );
    case "base":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
          <path d="M12 12H20.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "polygon":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M16.5 8.5L12 6L7.5 8.5V13.5L12 16L16.5 13.5V8.5Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="11" r="1.5" fill="currentColor" />
        </svg>
      );
    case "near":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M6.5 18V6L17.5 18V6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "solana":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M5 7H17.5L19 5.5H6.5L5 7Z" fill="currentColor" />
          <path d="M6.5 13H19L17.5 11.5H5L6.5 13Z" fill="currentColor" />
          <path d="M5 18.5H17.5L19 17H6.5L5 18.5Z" fill="currentColor" />
        </svg>
      );
    default:
      return null;
  }
}
