# FrankenPay Design System — Steering Document
# Based on Stripe's design language (clean, professional, trustworthy)

## Philosophy
FrankenPay handles money. The UI must feel **trustworthy, precise, and fast**.
No playful gradients. No cartoon icons. No "AI slop" cookie-cutter layouts.

## Color Palette

### Primary
- Background: `#0A0A0A` (near-black)
- Surface: `#141414` (card/panel backgrounds)
- Surface Elevated: `#1A1A1A` (hover states, modals)
- Border: `#262626` (subtle dividers)
- Border Active: `#404040` (focused inputs)

### Accent
- Primary: `#635BFF` (Stripe-inspired indigo — CTAs, active states)
- Primary Hover: `#7A73FF`
- Success: `#30D158` (confirmed payments, positive amounts)
- Warning: `#FFD60A` (pending states)
- Error: `#FF453A` (failed payments, errors)

### Text
- Primary: `#FAFAFA` (headings, amounts)
- Secondary: `#A1A1A1` (labels, descriptions)
- Tertiary: `#666666` (timestamps, metadata)
- On Accent: `#FFFFFF`

## Typography
- Font Family: `Inter` (body), `JetBrains Mono` (amounts, hashes, addresses)
- Heading XL: 32px / 700 / -0.02em
- Heading L: 24px / 600 / -0.01em
- Heading M: 18px / 600
- Body: 14px / 400 / 1.5 line-height
- Caption: 12px / 400 / 1.4
- Mono (amounts): 16px / 500 / tabular-nums

## Spacing Scale
- 4px base unit
- xs: 4px | sm: 8px | md: 16px | lg: 24px | xl: 32px | 2xl: 48px | 3xl: 64px

## Component Rules

### Cards
- Background: surface (#141414)
- Border: 1px solid #262626
- Border radius: 12px
- Padding: 24px
- No drop shadows (flat design)

### Buttons
- Primary: bg #635BFF, text white, border-radius 8px, h-40px, px-16px
- Secondary: bg transparent, border 1px #404040, text #FAFAFA, border-radius 8px
- Destructive: bg transparent, border 1px #FF453A, text #FF453A

### Tables (Transaction Lists)
- No visible row borders (use alternating subtle bg: transparent / #0F0F0F)
- Amount column: right-aligned, mono font, tabular-nums
- Status badges: pill shape, 6px border-radius, uppercase 11px 500 weight
  - confirmed: bg #30D15820, text #30D158
  - pending: bg #FFD60A20, text #FFD60A
  - failed: bg #FF453A20, text #FF453A

### Chain Badges
- Small pill with chain icon + name
- Ethereum: #627EEA bg20, text
- Base: #0052FF bg20, text
- Polygon: #8247E5 bg20, text
- NEAR: #00C1DE bg20, text
- Solana: #9945FF bg20, text
- Stripe/Fiat: #635BFF bg20, text

### Inputs
- bg: #141414, border: 1px #262626, focus border: #635BFF
- border-radius: 8px, h-40px, px-12px
- Placeholder: #666666

### Amounts Display
- Always show 2 decimal places for USD ($1,234.56)
- Crypto amounts: up to 6 decimal places, mono font
- Positive amounts: #30D158 with + prefix
- Negative amounts: #FF453A with - prefix

## Layout
- Max content width: 1200px centered
- Sidebar: 240px fixed width (dashboard navigation)
- Main content: fluid, min 600px
- Mobile: sidebar collapses to bottom nav

## Motion Design Rules
- Engine: `motion/react` (`motion.dev`)
- Only animate GPU-composited properties (`transform`, `opacity`). Never animate `width`, `height`, `top`, `left`, or `margin`.
- Use spring physics (`stiffness: 420, damping: 32`) for interactive controls and `layoutId` for active rail/tab indicators.
- Keep micro-interactions snappy (150ms–250ms). Respect `prefers-reduced-motion`.

## Anti-Patterns (NEVER DO)
- No centered hero text with gradient backgrounds
- No 3-column icon feature grids
- No card-inside-card nesting
- No decorative illustrations or mascots
- No rounded avatar placeholders where data should be
- No "AI slop" — every element must serve a purpose
