# PlanetRise Hedera Deployment Guide

## 🚀 Ready for Hedera Africa Hackathon Deployment

PlanetRise is a comprehensive RWA + GameFi carbon credit platform built on Hedera Hashgraph. This guide will walk you through the complete deployment process.

## 📋 Architecture Overview

### Hybrid Hedera Architecture
- **HTS (Hedera Token Service)**: Native token creation and management
- **HCS (Hedera Consensus Service)**: Immutable audit trails
- **HSCS (Hedera Smart Contract Service)**: Business logic and game mechanics
- **EVM Compatibility**: MetaMask and HashPack wallet support

### Core Components
1. **CO2E Token** (HTS): Fungible token representing 1 kg CO2e each
2. **RetireSBT** (HTS NFT): Soulbound tokens for retirement certificates
3. **PlanetRiseManager** (HSCS): Smart contract for business logic
4. **HCS Audit Trail**: Immutable logs for all carbon retirements
5. **IPFS Integration**: Pinata + Reclaim Protocol for verification

## 🛠️ Prerequisites

### 1. Environment Setup
```bash
# Clone the repository
git clone <repository-url>
cd PlanetRise

# Install dependencies (using pnpm - recommended)
pnpm install

# Alternative: Using npm
npm install

# Copy environment template
cp .env.example .env

# Set up your Hedera account (see ACCOUNT_SETUP_GUIDE.md)
node verify-setup.js
```

### 2. Environment Configuration
Edit `.env` file with your credentials:

```env
# Hedera Network Configuration (REQUIRED)
HEDERA_OPERATOR_KEY=0x...
HEDERA_OPERATOR_ID=0.0.12345
HEDERA_NETWORK=previewnet

# Pinata Configuration (REQUIRED)
NEXT_PUBLIC_PINATA_JWT=your_pinata_jwt
NEXT_PUBLIC_PINATA_GATEWAY=your_gateway.pinata.cloud

# Reclaim Protocol (REQUIRED)
RECLAIM_APP_ID=your_reclaim_app_id
RECLAIM_APP_SECRET=your_reclaim_app_secret

# Optional Configuration
CLIMATE_ACTION_RESERVE_API_KEY=your_car_api_key
VERRA_API_KEY=your_verra_api_key
```

### 3. Get Hedera Testnet Credentials
1. Visit [Hedera Portal](https://portal.hedera.com/)
2. Create account and get testnet credentials
3. Copy Account ID and Private Key to `.env`

### 4. Get Pinata Credentials
1. Visit [Pinata](https://pinata.cloud/)
2. Create API keys
3. Copy JWT token to `.env`

### 5. Get Reclaim Protocol Credentials
1. Visit [Reclaim Protocol](https://reclaimprotocol.org/)
2. Create application
3. Copy App ID and Secret to `.env`

## 🚀 Deployment Steps

### Step 1: Compile Smart Contracts
```bash
# Install Hardhat dependencies (using pnpm)
pnpm add -D hardhat @nomicfoundation/hardhat-toolbox

# Alternative: Using npm
npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox

# Compile contracts
pnpm run hardhat:compile

# Alternative: Using npx
npx hardhat compile
```

### Step 2: Deploy HTS Tokens
```bash
# Deploy HTS tokens (CO2E and RetireSBT)
pnpm exec hardhat run contracts/hedera/HTS-Token-Creation.ts --network previewnet

# Alternative: Using npx
npx hardhat run contracts/hedera/HTS-Token-Creation.ts --network previewnet
```

**Expected Output:**
```
✅ CO2E Token created: 0.0.12345
✅ RetireSBT created: 0.0.12346
🪙 Token name: PlanetRise CO2E
🪙 Token symbol: CO2E
```

### Step 3: Deploy Smart Contract
```bash
# Deploy PlanetRiseManager contract
pnpm exec hardhat run contracts/hedera/deploy-hedera.ts --network previewnet

# Alternative: Using npx
npx hardhat run contracts/hedera/deploy-hedera.ts --network previewnet
```

**Expected Output:**
```
✅ PlanetRiseManager deployed: 0.0.12347
📋 HCS Audit Topic created: 0.0.12348
🌐 Contract initialized successfully
```

### Step 4: Update Environment Variables
Add deployed contract addresses to `.env`:
```env
CO2E_TOKEN_ADDRESS=0.0.12345
RETIRE_SBT_ADDRESS=0.0.12346
PLANET_RISE_MANAGER_ADDRESS=0.0.12347
HCS_AUDIT_TOPIC_ID=0.0.12348
```

### Step 5: Start Frontend
```bash
# Start development server (using pnpm)
pnpm run dev

# Alternative: Using npm
npm run dev

# Build for production (using pnpm)
pnpm run build
pnpm start

# Alternative: Using npm
npm run build
npm start
```

## 🧪 Testing the Deployment

### Test Carbon Retirement Flow
```javascript
// Example: Test carbon retirement
const result = await hederaClient.retireCarbonCredits({
  retireeAddress: "0x...",
  projectId: "VCS-123",
  amount: 1000, // 1000 kg CO2e
  serialNumbers: [1, 2, 3],
  purpose: "Carbon neutrality initiative",
  dedication: "For future generations"
});

console.log("Retirement successful:", result.success);
```

### Test HCS Audit Trail
```javascript
// View audit feed
const auditURL = hcsClient.getAuditFeedURL("previewnet");
console.log("Audit feed:", auditURL);
```

## 📊 Features Verification

### ✅ Core Features
- [x] **HTS Token Creation**: Native Hedera tokens
- [x] **HCS Audit Trail**: Immutable audit logs
- [x] **Smart Contract**: Business logic on HSCS
- [x] **IPFS Integration**: Pinata + metadata
- [x] **ZK Verification**: Reclaim Protocol
- [x] **Wallet Support**: MetaMask + HashPack
- [x] **EVM Compatibility**: Full EVM support

### ✅ GameFi Features
- [x] **Guild System**: Team competition
- [x] **Planet State**: Global health tracking
- [x] **Achievement System**: Progress tracking
- [x] **Leaderboard**: Competitive rankings

### ✅ RWA Features
- [x] **Carbon Credit Tokenization**: Real-world assets
- [x] **Anti-Double-Booking**: Serial number tracking
- [x] **Verification System**: Registry integration
- [x] **Immutable Records**: HCS audit trail

## 🔍 Monitoring and Analytics

### Hedera Network Monitoring
- **HashScan**: [previewnet.hashscan.io](https://previewnet.hashscan.io)
- **Mirror Node**: REST API for transaction queries
- **HCS Feed**: Public audit trail access

### Application Monitoring
```javascript
// View planet statistics
const planetStats = await contract.getPlanetState();
console.log("Total CO2e retired:", planetStats.totalCO2ERetired);
console.log("Planet health:", planetStats.health);
console.log("Trees grown:", planetStats.treeCount);
```

## 🛡️ Security Considerations

### Smart Contract Security
- ✅ **Ownable**: Secure ownership pattern
- ✅ **Pausable**: Emergency pause functionality
- ✅ **ReentrancyGuard**: Prevent reentrancy attacks
- ✅ **Input Validation**: Comprehensive parameter checks

### Data Security
- ✅ **IPFS Storage**: Decentralized metadata
- ✅ **ZK Proofs**: Privacy-preserving verification
- ✅ **Immutable Audit**: HCS provides tamper-proof records

## 📈 Performance Optimization

### Hedera Optimizations
- **Native Tokens**: HTS provides better performance than ERC-20
- **Consensus Service**: HCS provides fast, inexpensive logging
- **Low Gas Fees**: Hedera's predictable, low fees

### Application Optimizations
- **IPFS Pinning**: Fast content retrieval
- **Batch Operations**: Efficient token operations
- **Caching**: Smart client-side caching

## 🎯 Hackathon Demonstration

### Demo Script
1. **Wallet Connection**: Connect MetaMask and HashPack
2. **Project Registration**: Register carbon project from Verra
3. **Token Purchase**: Buy CO2E tokens (simulated)
4. **Carbon Retirement**: Retire carbon with dedication
5. **SBT Issuance**: Receive soulbound certificate
6. **Guild Creation**: Create and join guilds
7. **Planet Growth**: See planet health improvement
8. **Audit Verification**: Verify transaction on HCS

### Key Demo Points
- **Speed**: Show fast transaction finality
- **Transparency**: Public audit trail on HCS
- **Security**: Anti-double-spending verification
- **Gamification**: Engaging planet growth mechanics
- **Real Impact**: Actual carbon retirement tracking

## 🚨 Troubleshooting

### Common Issues

#### 1. Hedera Connection Failed
```
Error: Hedera network connection failed
```
**Solution**: Verify operator credentials in `.env`

#### 2. Token Creation Failed
```
Error: Insufficient balance for token creation
```
**Solution**: Ensure account has sufficient HBAR

#### 3. IPFS Upload Failed
```
Error: Pinata authentication failed
```
**Solution**: Verify Pinata JWT token

#### 4. Contract Deployment Failed
```
Error: Contract execution failed
```
**Solution**: Check gas limits and network settings

### Debug Commands
```bash
# Check contract compilation
npx hardhat compile

# Test network connection
npx hardhat run scripts/test-connection.js --network previewnet

# Verify deployment
npx hardhat verify --network previewnet <contract-address>
```

## 📚 Resources

### Documentation
- [Hedera Developer Docs](https://docs.hedera.com/)
- [HTS Documentation](https://docs.hedera.com/hcs/hts)
- [HCS Documentation](https://docs.hedera.com/hcs/consensus-service)
- [HSCS Documentation](https://docs.hedera.com/hcs/smart-contracts)

### Tools
- [HashScan Explorer](https://hashscan.io/)
- [Hedera Portal](https://portal.hedera.com/)
- [Hardhat Framework](https://hardhat.org/)

### Community
- [Hedera Discord](https://discord.gg/hedera)
- [Developer Forum](https://community.hedera.com/)
- [GitHub Discussions](https://github.com/hashgraph/hedera-sdk/discussions)

## 🎉 Success Metrics

### Deployment Success Indicators
- ✅ All contracts deployed without errors
- ✅ Tokens created and visible on HashScan
- ✅ HCS audit topic accessible
- ✅ Frontend connects to Hedera network
- ✅ Carbon retirement flow works end-to-end

### Demo Success Indicators
- ✅ Smooth wallet connection
- ✅ Fast transaction processing
- ✅ Clear audit trail visibility
- ✅ Engaging game mechanics
- ✅ Transparent carbon tracking

---

**PlanetRise is now ready for the Hedera Africa Hackathon! 🌍🚀**