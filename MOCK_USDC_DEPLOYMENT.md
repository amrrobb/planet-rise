# Mock USDC Token Deployment Guide

## Overview
Deploy a mock USDC (mUSDC) token on Hedera Testnet for testing PlanetRise carbon trading.

## Prerequisites
- Hedera Testnet account with HBAR
- Environment variables configured

## Quick Deploy

```bash
# From project root
npx ts-node scripts/deploy-mock-usdc.ts
```

## Environment Variables

Add these to your `.env.local` after deployment:

```bash
# Mock USDC Token Configuration (Hedera Testnet)
NEXT_PUBLIC_MOCK_USDC_TOKEN_ID=0.0.XXXXX
MOCK_USDC_TOKEN_ID=0.0.XXXXX
MOCK_USDC_TOKEN_SYMBOL=mUSDC
MOCK_USDC_TOKEN_DECIMALS=6
MOCK_USDC_TOKEN_NAME=Mock USD Coin

# For easy testing - fund test accounts
MOCK_USDC_TREASURY_ACCOUNT=0.0.YYYYY
```

## Token Properties

- **Name**: Mock USD Coin
- **Symbol**: mUSDC
- **Decimals**: 6 (same as real USDC)
- **Initial Supply**: 100,000,000 mUSDC ($100M equivalent)
- **Network**: Hedera Testnet
- **Token Type**: Fungible
- **Supply Type**: Infinite

## Features

### USDC Faucet
Users can claim test mUSDC tokens from the built-in faucet:
- **Min claim**: 10 mUSDC
- **Max claim**: 1,000 mUSDC
- **Cooldown**: 1 hour between claims
- **Location**: Navigation → "USDC Faucet"

### Usage in Carbon Trading
- Use mUSDC to purchase carbon credits
- Test payment flows without real money
- Full integration with PlanetRise trading market

## Testing Workflow

1. **Deploy Token**: Run deployment script
2. **Update Environment**: Add token ID to `.env.local`
3. **Restart Frontend**: `pnpm run dev`
4. **Claim Tokens**: Use faucet to get mUSDC
5. **Test Trading**: Buy carbon credits with mUSDC

## Real Token Integration

To replace with real USDC:
1. Deploy real USDC contract
2. Update `TOKEN_CONFIG` in `lib/hedera-payments.ts`
3. Replace faucet with real funding mechanism
4. Update token decimals and properties

## Troubleshooting

**Error: Missing Hedera credentials**
```bash
export HEDERA_ACCOUNT_ID=0.0.YOUR_ACCOUNT
export HEDERA_PRIVATE_KEY=YOUR_PRIVATE_KEY
```

**Error: Insufficient HBAR**
- Fund your Hedera testnet account with HBAR from testnet faucet

**Error: Token creation failed**
- Check network connectivity
- Verify account has sufficient HBAR (≈30 HBAR needed)
- Check token name doesn't conflict

## HashScan Explorer
View deployed tokens: https://hashscan.io/testnet/

## Security Notes
- **FOR TESTING ONLY**: Mock USDC has no real value
- **Testnet Only**: Do not use on mainnet
- **Demo Purposes**: Shows stablecoin functionality