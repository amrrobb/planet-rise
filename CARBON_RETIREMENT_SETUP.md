# 🔥 Real CO2E Token Retirement Setup Guide

## 🎯 Overview

PlanetRise now has **real CO2E token retirement functionality** that actually burns tokens on the Hedera blockchain and generates verifiable carbon retirement certificates.

## 🏗️ Architecture Components

### **Backend Infrastructure** ✅
- **HTS Token Manager** (`contracts/hedera/HTS-Token-Creation.ts`)
  - `createCO2EToken()` - Creates fungible CO2E tokens
  - `createRetireSBT()` - Creates soulbound certificate NFTs
  - `burnCO2ETokens()` - Burns CO2E tokens permanently
  - `mintRetireSBT()` - Mints retirement certificates

- **Hedera Client** (`src/lib/hedera/client.ts`)
  - `retireCarbonCredits()` - Complete retirement flow
  - HCS audit trail integration
  - IPFS certificate storage
  - Reclaim verification support

### **Frontend Implementation** ✅
- **Real Hedera Hook** (`frontend/hooks/use-real-hedera-contract.ts`)
  - Real wallet connection (HashPack/MetaMask)
  - Actual blockchain transaction execution
  - Transaction verification and details

- **Enhanced UI** (`frontend/components/CarbonRetirementCenter.tsx`)
  - Real wallet connection status
  - Live transaction processing
  - Verifiable certificate display
  - Error handling and feedback

## 📋 Setup Steps

### 1. Environment Configuration

Create/update your `.env.local`:

```env
# Hedera Network Configuration
NEXT_PUBLIC_HEDERA_NETWORK=previewnet
NEXT_PUBLIC_HEDERA_ACCOUNT_ID=0.0.XXXXXX
HEDERA_PRIVATE_KEY=your-private-key

# Token Contracts (Deploy these first)
NEXT_PUBLIC_CO2E_TOKEN_ID=0.0.XXXXXX
NEXT_PUBLIC_RETIRE_SBT_CONTRACT_ID=0.0.XXXXXX
NEXT_PUBLIC_HCS_TOPIC_ID=0.0.XXXXXX

# IPFS & Verification
NEXT_PUBLIC_PINATA_JWT=your-pinata-jwt
RECLAIM_APP_ID=your-reclaim-app-id

# Mirror Node
NEXT_PUBLIC_HEDERA_MIRROR_NODE_URL=https://previewnet.mirrornode.hedera.com
```

### 2. Deploy Token Infrastructure

```bash
# Deploy CO2E Token and RetireSBT
npx ts-node contracts/hedera/deploy-hedera.ts

# Or use the HTS deployment script
npx ts-node contracts/hedera/HTS-Token-Creation.ts
```

### 3. Create HCS Audit Topic

```javascript
import { getHederaClient } from '@/lib/hedera/client'

const hederaClient = getHederaClient()
const topicResult = await hederaClient.setupAuditSystem("PlanetRise Carbon Retirement Audit")
console.log("Topic ID:", topicResult.topicId)
```

### 4. Frontend Integration

The frontend components are already set up. Just ensure:

```typescript
// In your components
import { useRealHederaContract } from '@/hooks/use-real-hedera-contract'

const { retireCarbonCredits } = useRealHederaContract()

// Execute real retirement
const result = await retireCarbonCredits({
  accountId: userAccount,
  amount: 1000,
  projectId: "AMAZON-RAINFOREST-001",
  retirementId: "RETIRE-" + Date.now(),
  dedication: "For Planet Earth",
  purpose: "Individual carbon offset"
})
```

## 🔄 Complete Carbon Retirement Flow

### **Step 1: User Connection**
1. User clicks "Connect Wallet"
2. HashPack/MetaMask wallet connection
3. Account balance verification

### **Step 2: Transaction Initiation**
1. User enters CO2E amount to retire
2. Frontend calls `retireCarbonCredits()`
3. Hedera Client processes the request

### **Step 3: Blockchain Execution**
```javascript
// 1. Burn CO2E Tokens (HTS)
const burnResult = await hederaClient.burnTokens(co2eTokenId, amount)

// 2. Mint SBT Certificate (Smart Contract)
const mintResult = await hederaClient.executeContract(
  retireSBTContractId,
  "mintRetirementCertificate",
  [accountId, amount, metadata]
)

// 3. Upload to IPFS
const ipfsResult = await pinataClient.uploadJSON(certificateMetadata)

// 4. Submit HCS Audit Trail
const auditResult = await hcsClient.submitCarbonRetirementAudit(data)

// 5. Generate Verification Proof
const verificationResult = await reclaimService.generateVerificationProof(data)
```

### **Step 4: User Confirmation**
1. Display transaction IDs
2. Show certificate details
3. Provide verification links
4. Update planet state

## 📄 Certificate Structure

Each retirement generates a comprehensive certificate:

```json
{
  "name": "Carbon Retirement Certificate",
  "blockchain": {
    "transactionId": "0.0.12345@1672531200.123456789",
    "sbtTokenId": "0.0.789012",
    "hcsTopicId": "0.0.345678"
  },
  "verification": {
    "ipfsCid": "QmXxx...",
    "auditTrail": "https://testnet.mirrornode.hedera.com/api/v1/topics/..."
  },
  "environmental": {
    "co2eRetired": "1000 kg",
    "equivalentTreeYears": "27",
    "carMilesOffset": "2,500"
  }
}
```

## ✅ Verification Features

### **On-Chain Verification**
- Hedera transaction IDs
- Token burn receipts
- SBT minting records
- HCS audit trail

### **Off-Chain Verification**
- IPFS certificate storage
- Reclaim Protocol ZK proofs
- Project verification data
- Environmental impact calculations

### **Public Audit Trail**
- HCS consensus messages
- Mirror node queries
- Public verification URLs
- Real-time status updates

## 🎮 GameFi Integration

The real retirement system integrates with:

- **Planet Growth Points**: 1 point per 100kg CO2E retired
- **Tree Unlocks**: 1 tree per 1000kg CO2E retired
- **Badge System**: Achievement badges based on retirement levels
- **Leaderboards**: Real carbon impact tracking
- **Guild Contributions**: Guild points from member retirements

## 🚀 Testing

### **Local Testing**
```bash
# Test the complete flow
npm run test:retirement-flow

# Test individual components
npm run test:hts-tokens
npm run test:hcs-audit
npm run test:ipfs-upload
```

### **Network Testing**
1. Use Hedera previewnet for testing
2. Deploy test tokens
3. Verify transaction processing
4. Check certificate generation

## 📊 Monitoring

### **Transaction Monitoring**
- Hedera Mirror Node API
- Custom analytics dashboard
- Real-time status updates
- Error tracking and alerts

### **Environmental Impact**
- Total CO2E retired
- Project contributions
- User statistics
- Planet health metrics

## 🔧 Troubleshooting

### **Common Issues**
1. **Wallet Connection**: Ensure HashPack/MetaMask is installed
2. **Token Association**: Users must associate tokens first
3. **Gas Fees**: Ensure sufficient HBAR balance
4. **Network Issues**: Check Hedera network status

### **Error Handling**
- Transaction failure recovery
- Retry mechanisms
- User-friendly error messages
- Support documentation

## 🎯 Next Steps

1. **Deploy to mainnet** after thorough testing
2. **Add more projects** to the retirement catalog
3. **Implement governance** for project verification
4. **Create analytics dashboard** for impact tracking
5. **Add mobile wallet support**

---

## 🌍 Real Environmental Impact

This system creates **permanent, verifiable carbon retirement**:

✅ **Real CO2E Token Burns** - Tokens are permanently destroyed
✅ **Immutable Certificates** - Stored on blockchain with verification
✅ **Public Audit Trail** - Anyone can verify retirement transactions
✅ **Environmental Impact** - Actual carbon offset contribution
✅ **GameFi Integration** - Engaging user experience with real impact

**This is not a simulation - it's real carbon retirement on the Hedera blockchain!** 🚀