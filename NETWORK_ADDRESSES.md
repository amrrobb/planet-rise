# 🌐 PlanetRise Network Configuration

## 📡 Hedera Testnet Network

**Network**: Hedera Testnet (NOT Previewnet)
**Chain ID**: 296
**RPC URL**: https://testnet.hashio.io/api
**Explorer**: https://testnet.hashscan.io

---

## 🎯 Deployed Addresses - Hedera Testnet

### 🪙 **HTS Tokens**

| Token | Token ID | EVM Address | Type | Description |
|-------|----------|-------------|------|-------------|
| **CO2E Token** | `0.0.21817` | `0x0...` | Fungible | 1 token = 1 kg CO2e carbon credit |
| **RetireSBT** | `0.0.21818` | `0x0...` | NFT (Soulbound) | Retirement certificate NFTs |

### 📋 **HCS Services**

| Service | Topic ID | Description |
|---------|----------|-------------|
| **Audit Trail** | `0.0.21819` | Immutable audit logs for carbon retirements |

### 📄 **Smart Contracts**

| Contract | Contract ID | Description | Status |
|----------|-------------|-------------|---------|
| **PlanetRiseManager** | `0.0.22000` | Main business logic contract | ✅ DEPLOYED |

### 👤 **Operator Account**

| Account ID | EVM Address | Balance | Status |
|------------|-------------|---------|---------|
| `0.0.1469` | `0x211f0ad4fcd83db1405c58048d908a12fa0467c5` | 939+ HBAR | Active |

---

## 🔗 Explorer Links

### **Token Addresses**
- **CO2E Token**: https://testnet.hashscan.io/token/0.0.21817
- **RetireSBT**: https://testnet.hashscan.io/token/0.0.21818

### **Contract Links**
- **PlanetRiseManager**: https://testnet.hashscan.io/address/0.0.22000

### **Service Links**
- **HCS Audit Trail**: https://testnet.hashscan.io/topic/0.0.21819
- **Operator Account**: https://testnet.hashscan.io/account/0.0.1469

---

## ⚙️ Environment Configuration

### **Frontend (.env.local)**
```env
# Hedera Testnet Configuration
HEDERA_NETWORK=testnet
HEDERA_CHAIN_ID=296
HEDERA_RPC_URL=https://testnet.hashio.io/api

# Token Addresses
CO2E_TOKEN_ADDRESS=0.0.21817
RETIRE_SBT_ADDRESS=0.0.21818
HCS_AUDIT_TOPIC_ID=0.0.21819

# Smart Contract
PLANETRISE_MANAGER_CONTRACT=0.0.22000

# Operator Account
OPERATOR_ID=0.0.1469
OPERATOR_EVM_ADDRESS=0x211f0ad4fcd83db1405c58048d908a12fa0467c5
```

### **Hardhat Configuration**
```javascript
module.exports = {
  networks: {
    testnet: {
      url: "https://testnet.hashio.io/api",
      accounts: [process.env.HEDERA_OPERATOR_KEY],
      chainId: 296,
    },
  },
  // ... rest of config
};
```

---

## 💾 Deployment Information

**Date**: October 29, 2025
**Environment**: Hedera Testnet
**Status**: ✅ **DEPLOYED & OPERATIONAL**
**Total CO2E Tokens**: 10,000 CO2E (10,000 kg CO2e)
**Account Balance**: 939+ HBAR (sufficient for operations)

---

## 🎮 Usage in Frontend

```javascript
// Token addresses for frontend integration
const TOKEN_ADDRESSES = {
  CO2E: '0.0.21817',
  RETIRE_SBT: '0.0.21818',
  HCS_AUDIT_TOPIC: '0.0.21819',
  PLANETRISE_MANAGER: '0.0.22000',
};

// Network configuration
const HEDERA_CONFIG = {
  network: 'testnet',
  chainId: 296,
  rpcUrl: 'https://testnet.hashio.io/api',
  explorerUrl: 'https://testnet.hashscan.io',
};
```

---

## 🚨 Important Notes

1. **NOT Previewnet** - Always use **testnet** (Chain ID: 296)
2. **Live Contracts** - All contracts are deployed and functional
3. **Testnet HBAR** - Available from Hedera faucet for testing
4. **Real Transactions** - All transactions are recorded on testnet
5. **Explorer Verification** - All transactions verifiable on HashScan

---

## 🎯 Quick Start Commands

```bash
# Connect to Hedera Testnet
npx hardhat console --network testnet

# Verify token balances
npx hardhat run scripts/check-balances.js --network testnet

# Deploy additional contracts (if needed)
npx hardhat run scripts/deploy.js --network testnet
```

**🔥 Remember: Use TESTNET (Chain ID 296), not Previewnet!**