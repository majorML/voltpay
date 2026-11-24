# Post-Build Hook — Smoke Tests
# Runs after every successful build

## Trigger
on: post-build

## Actions

### 1. Route Verification
Check that all API routes return valid responses:
- GET /api/dashboard/summary → 200 with JSON containing total_revenue
- POST /api/payments/create → requires auth (401 without token)
- GET /api/invoices → 200 with JSON array

### 2. UI Accessibility Check
Run against the design system steering doc:
- All interactive elements have aria-labels
- Color contrast ratio meets WCAG AA (4.5:1 for text)
- All amounts use tabular-nums font feature

### 3. Bundle Size Guard
Warn if the client JS bundle exceeds 250KB gzipped.
