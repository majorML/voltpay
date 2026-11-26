"use client";

import { useState } from "react";
import { motion } from "motion/react";

const DATA = [
  { day: "Mon", fiat: 1850, crypto: 2400 },
  { day: "Tue", fiat: 2200, crypto: 3100 },
  { day: "Wed", fiat: 1950, crypto: 4200 },
  { day: "Thu", fiat: 2900, crypto: 3800 },
  { day: "Fri", fiat: 3400, crypto: 5100 },
  { day: "Sat", fiat: 2700, crypto: 4650 },
  { day: "Sun", fiat: 3850, crypto: 6200 },
];

export function RevenueChart() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const width = 640;
  const height = 180;
  const padX = 24;
  const padY = 20;
  const maxVal = 10500;

  const pointsTotal = DATA.map((d, i) => {
    const x = padX + (i * (width - padX * 2)) / (DATA.length - 1);
    const total = d.fiat + d.crypto;
    const y = height - padY - (total / maxVal) * (height - padY * 2);
    return { x, y, total, ...d };
  });

  const linePath = pointsTotal
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");

  const areaPath = `${linePath} L ${pointsTotal[pointsTotal.length - 1].x} ${height - padY} L ${pointsTotal[0].x} ${height - padY} Z`;

  return (
    <div className="bg-bg-surface border border-border rounded-card p-6 space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div>
          <h2 className="text-heading-m">7-Day Settlement Volume</h2>
          <p className="text-caption text-text-secondary">
            Combined Stripe Fiat + Multi-Chain USDC inflows
          </p>
        </div>
        <div className="flex items-center gap-4 text-caption">
          <span className="inline-flex items-center gap-1.5 text-text-secondary">
            <span className="w-2 h-2 rounded-full bg-accent" />
            Unified Volume
          </span>
          {hoveredIdx !== null && (
            <motion.span
              initial={{ opacity: 0, x: 4 }}
              animate={{ opacity: 1, x: 0 }}
              className="font-mono text-accent tabular-nums"
            >
              {pointsTotal[hoveredIdx].day}: $
              {pointsTotal[hoveredIdx].total.toLocaleString()} (Fiat $
              {pointsTotal[hoveredIdx].fiat.toLocaleString()} · Crypto $
              {pointsTotal[hoveredIdx].crypto.toLocaleString()})
            </motion.span>
          )}
        </div>
      </div>

      <div className="relative w-full overflow-hidden">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-44 overflow-visible"
        >
          <defs>
            <linearGradient id="emeraldArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00D68F" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#00D68F" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Horizontal Grid Lines */}
          {[0.25, 0.5, 0.75].map((ratio) => {
            const y = padY + ratio * (height - padY * 2);
            return (
              <line
                key={ratio}
                x1={padX}
                y1={y}
                x2={width - padX}
                y2={y}
                stroke="#22242A"
                strokeDasharray="4 4"
              />
            );
          })}

          {/* Area Fill */}
          <motion.path
            d={areaPath}
            fill="url(#emeraldArea)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />

          {/* Animated Stroke */}
          <motion.path
            d={linePath}
            fill="none"
            stroke="#00D68F"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Interactive Data Points */}
          {pointsTotal.map((pt, i) => {
            const isHovered = hoveredIdx === i;
            return (
              <g
                key={pt.day}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="cursor-pointer"
              >
                <rect
                  x={pt.x - 24}
                  y={0}
                  width={48}
                  height={height}
                  fill="transparent"
                />
                {isHovered && (
                  <line
                    x1={pt.x}
                    y1={padY}
                    x2={pt.x}
                    y2={height - padY}
                    stroke="#363942"
                    strokeWidth="1"
                  />
                )}
                <motion.circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isHovered ? 6 : 3.5}
                  fill={isHovered ? "#00D68F" : "#101114"}
                  stroke="#00D68F"
                  strokeWidth="2"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3 + i * 0.05 }}
                />
                <text
                  x={pt.x}
                  y={height - 2}
                  textAnchor="middle"
                  className="fill-[#5C6270] text-[11px] font-mono"
                >
                  {pt.day}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
