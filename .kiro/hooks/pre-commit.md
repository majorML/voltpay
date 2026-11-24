# Pre-Commit Hook — Security Scan
# Runs before every commit to catch secrets and unsafe patterns

## Trigger
on: pre-commit

## Actions

### 1. Secret Detection
Scan all staged files for:
- API keys (stripe sk_live_, sk_test_)
- Private keys (BEGIN PRIVATE KEY, BEGIN RSA PRIVATE KEY)
- Mnemonics (12/24 word seed phrases)
- Hardcoded passwords or tokens in source
- .env files being committed

If found: **BLOCK the commit** and list the offending files/lines.

### 2. Payment Amount Validation
Check that no payment amount is constructed as a floating-point number.
All USD amounts must use integer cents (e.g., `1050` for $10.50).

### 3. Chain Address Format
Verify that any hardcoded addresses match their chain format:
- EVM: starts with 0x, 42 chars
- NEAR: lowercase, ends with .near or .testnet
- Solana: base58, 32-44 chars

If invalid format detected: warn but don't block.
