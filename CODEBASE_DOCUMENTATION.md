# 🌍 PlanetRise: Comprehensive Codebase Documentation

## 📋 Table of Contents
1. [Project Overview](#project-overview)
2. [Architecture](#architecture)
3. [Smart Contracts](#smart-contracts)
4. [DeFi Mechanics](#defi-mechanics)
5. [RWA Integration](#rwa-integration)
6. [Economic Model](#economic-model)
7. [Technical Implementation](#technical-implementation)
8. [Security & Audits](#security--audits)

---

## 🎯 Project Overview

### **Mission Statement**
PlanetRise is a revolutionary carbon credit retirement platform that combines blockchain technology with real-world environmental impact through verified carbon offset mechanisms.

### **Core Value Proposition**
- **Real Environmental Impact**: Every CO2E token retired represents 1kg of verifiable CO2e removal
- **Blockchain Transparency**: All transactions recorded immutably on Hedera blockchain
- **DeFi Integration**: Tokenomics, liquidity pools, and yield farming mechanisms
- **RWA Backing**: Real carbon credits from verified projects
- **GameFi Layer**: Engaging user experience with planet-healing mechanics

---

## 🏗️ Architecture

### **High-Level System Architecture**

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Frontend     │    │   Smart Contract │    │   Hedera HTS    │
│   (Next.js)     │◄──►│   (PlanetRise   │◄──►│   (Tokens/NFTs) │
└─────────────────┘    └──────────────────┘    └─────────────────┘
         │                        │                        │
         ▼                        ▼                        ▼
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   IPFS Storage │    │   HCS Audit Trail│    │ Mirror Node API │
│  (Certificates) │    │  (Immutable Logs) │    │ (Queries/Index) │
└─────────────────┘    └──────────────────┘    └─────────────────┘
```

### **Component Breakdown**

#### **Frontend Layer**
- **Framework**: Next.js 14 with React 18
- **Styling**: Tailwind CSS + ShadCN/ui components
- **State Management**: React hooks + Zustand for global state
- **Wallet Integration**: Wagmi + Reown AppKit (HashPack support)
- **Real-time Updates**: WebSocket connections for live data

#### **Smart Contract Layer**
- **Platform**: Hedera Smart Contract Service (HSCS)
- **Language**: Solidity ^0.8.24
- **Main Contract**: PlanetRiseManager
- **Token Standards**: ERC-721 (NFTs) + HTS (Hedera Token Service)

#### **Blockchain Infrastructure**
- **Network**: Hedera Testnet (with mainnet deployment ready)
- **Token Service**: Hedera Token Service (HTS)
- **Consensus**: Hedera Consensus Service (HCS)
- **Data Layer**: IPFS for metadata storage

---

## 🔗 Smart Contracts

### **PlanetRiseManager Contract**

**Location**: `contracts/hedera/PlanetRiseManager.sol`

#### **Core Functions**

```solidity
// Carbon Project Management
function registerCarbonProject(
    string projectId,
    string registry,
    uint256 totalIssued,
    uint256[] serialNumbers,
    uint256 vintage,
    string methodology,
    string ipfsCid
) external onlyOwner returns (bool);

// Carbon Retirement
function retireCarbonCredits(
    string projectId,
    uint256 amount,
    uint256[] serialNumbers,
    string dedication,
    string purpose,
    bytes32 hcsMessageId
) external nonReentrant validProject(projectId) returns (bytes32);

// SBT Issuance
function recordSBTIssuance(
    bytes32 retirementId,
    string sbtCid
) external onlyTreasury validRetirement(retirementId) returns (bool);

// Guild Management
function createGuild(string guildId, string name)
    external whenNotPaused returns (bool);

function joinGuild(string guildId)
    external whenNotPaused validGuild(guildId) returns (bool);
```

#### **Data Structures**

```solidity
struct CarbonProject {
    string projectId;
    string registry;
    uint256 totalIssued;
    uint256 availableCredits;
    uint256[] serialNumbers;
    bool verified;
    uint256 vintage;
    string methodology;
    string ipfsCid;
    uint256 createdAt;
}

struct RetirementRecord {
    bytes32 retirementId;
    address retiree;
    string projectId;
    uint256 amount;
    uint256[] serialNumbers;
    string dedication;
    string purpose;
    string sbtCid;
    bytes32 hcsMessageId;
    uint256 retirementDate;
    bool verified;
}

struct PlanetState {
    uint256 totalCO2ERetired;
    uint256 health;
    uint256 treeCount;
    uint256 achievementLevel;
    uint256 lastUpdated;
}
```

#### **Security Features**
- **Access Control**: Role-based permissions (Owner, Treasury, Registry)
- **Reentrancy Guard**: Prevents recursive calls
- **Pausable Functionality**: Emergency stop mechanism
- **Input Validation**: Comprehensive parameter checking

---

## 💰 DeFi Mechanics

### **Tokenomics Overview**

#### **CO2E Token (Fungible)**
- **Symbol**: CO2E
- **Total Supply**: 10,000 tokens (1 token = 1 kg CO2e)
- **Standard**: Hedera Token Service (HTS)
- **Backing**: Real carbon credits from verified projects
- **Burn Mechanism**: Permanent destruction on retirement

#### **RetireSBT (Non-Fungible)**
- **Type**: Soulbound Token (SBT)
- **Standard**: ERC-721 compatible
- **Purpose**: Retirement certificates
- **Transferability**: Non-transferable after minting
- **Metadata**: IPFS-stored with blockchain verification

### **Economic Flows**

#### **1. Carbon Credit Lifecycle**
```
Verified Projects → Token Minting → User Purchase → Retirement → SBT Issuance → Planet Growth
     │                 │              │             │              │             │
     ▼                 ▼              ▼             ▼              ▼             ▼
Project Registration   CO2E Minted   Trading    Token Burn   Certificate    Gamification
     │                 │              │             │              │             │
     ▼                 ▼              ▼             ▼              ▼             ▼
Serial Number      HTS Creation  Marketplace  HTS Burn     Smart Contract  Tree Growth
Verification        Treasury      DEX          Permanent    Minting        Rewards
```

#### **2. Value Capture Mechanisms**

**Project Fees**
- Minting Fee: 0.5% of total supply
- Verification Fee: $100 per project
- Registry Integration: Variable

**Platform Fees**
- Retirement Fee: 1% of transaction value
- SBT Minting Fee: 0.1 HBAR per certificate
- Audit Trail Fee: 0.05 HBAR per HCS message

**Treasury Revenue Streams**
- Platform fees (reinvested in ecosystem)
- Staking rewards (from token fees)
- Marketplace commissions
- Premium feature subscriptions

### **Liquidity Mechanisms**

#### **Automated Market Maker (AMM)**
```solidity
// Simplified AMM logic for CO2E/USDT pool
struct LiquidityPool {
    address tokenA;      // CO2E
    address tokenB;      // USDT
    uint256 reserveA;     // CO2E reserve
    uint256 reserveB;     // USDT reserve
    uint256 totalLiquidity;
}

function swapExactTokensForTokens(
    uint256 amountIn,
    address tokenIn,
    address tokenOut
) external returns (uint256 amountOut);
```

#### **Yield Farming Opportunities**
- **Liquidity Providers**: Earn from trading fees
- **Staking Rewards**: Lock CO2E for platform rewards
- **Governance Participation**: Vote on project listings
- **Achievement NFTs**: Special rewards for top contributors

---

## 🌍 RWA Integration

### **Real World Asset Connection**

#### **Carbon Credit Sources**
1. **Verified Carbon Standards (VCS)**
   - Verra Registry projects
   - Gold Standard certificates
   - Climate Action Reserve credits

2. **Project Categories**
   - **Reforestation**: Tree planting, forest protection
   - **Renewable Energy**: Solar, wind, hydro projects
   - **Methane Capture**: Agricultural waste management
   - **Carbon Removal**: Direct air capture, biochar

3. **Verification Process**
   ```
   Project Application → Third-Party Audit → Serial Number Assignment → Token Minting
          │                      │                    │                    │
          ▼                      ▼                    ▼                    ▼
   Registry Review        Verification          Smart Contract      HTS Token Creation
   Documentation          On-Site Inspection     Registration        Treasury Distribution
   ```

#### **Anti-Double-Counting Mechanisms**

**Serial Number Tracking**
```solidity
mapping(uint256 => bool) public usedSerialNumbers;
mapping(string => uint256[]) public projectSerials;

function validateSerialNumbers(
    string projectId,
    uint256[] serialNumbers
) external view returns (bool) {
    for (uint256 i = 0; i < serialNumbers.length; i++) {
        if (usedSerialNumbers[serialNumbers[i]]) {
            return false; // Serial already used
        }
        if (!belongsToProject(projectId, serialNumbers[i])) {
            return false; // Serial not from this project
        }
    }
    return true;
}
```

**Blockchain Verification**
- **Hedera Mirror Node**: Public transaction verification
- **HCS Audit Trail**: Immutable retirement records
- **IPFS Metadata**: Tamper-proof certificate storage
- **Smart Contract Validation**: On-chain rule enforcement

---

## 📊 Economic Model

### **Supply & Demand Dynamics**

#### **Supply Side (Carbon Credits)**
- **Initial Supply**: 10,000 CO2E tokens (10 tonnes CO2e)
- **Annual Growth**: Project-based expansion
- **Quality Tiers**: Different pricing based on project type
  - **Premium**: Direct Air Capture (~$200/tonne)
  - **Standard**: Reforestation (~$20/tonne)
  - **Basic**: Renewable Energy (~$5/tonne)

#### **Demand Side (Retirement Motivation)**
- **Individual**: Personal carbon footprint offset
- **Corporate**: ESG compliance and sustainability reporting
- **Institutional**: Net-zero commitments
- **Gaming**: PlanetRise ecosystem engagement

### **Price Mechanisms**

#### **Market-Based Pricing**
```solidity
// Dynamic pricing based on supply/demand
function calculatePrice(
    uint256 amount,
    string projectId,
    uint256 urgency
) external view returns (uint256 price) {
    uint256 basePrice = getProjectPrice(projectId);
    uint256 demandMultiplier = getCurrentDemand();
    uint256 urgencyPremium = urgency * URGENCY_PREMIUM_RATE;

    return (basePrice * demandMultiplier * (100 + urgencyPremium)) / 10000;
}
```

#### **Scarcity Premium**
- **Limited Supply**: Finite carbon credits available
- **Time-Based Scarcity**: Increasing retirement rates
- **Quality Premium**: Higher prices for premium projects
- **Network Effects**: More users = higher perceived value

### **Revenue Distribution**

#### **Stakeholder Allocation**
```
Total Revenue: 100%
├── Treasury (40%) - Platform development, marketing, operations
├── Liquidity Providers (25%) - AMM rewards, farming incentives
├── Project Developers (20%) - New project funding
├── Stakers (10%) - Governance participation
└── Community Fund (5%) - Grants, educational initiatives
```

#### **Treasury Management**
- **Multi-sig Wallet**: Requires 3/5 signatures for withdrawals
- **Transparent Reporting**: Quarterly public disclosures
- **Investment Strategy**: DeFi protocols, sustainable projects
- **Emergency Fund**: 6 months operating expenses reserved

---

## 🛠️ Technical Implementation

### **Frontend Architecture**

#### **Component Hierarchy**
```
src/
├── components/
│   ├── ui/                    # Base UI components
│   ├── layout/                # Layout components
│   ├── wallet/                # Wallet integration
│   ├── carbon/                # Carbon retirement interface
│   └── nft/                   # NFT gallery and management
├── lib/
│   ├── hedera/               # Hedera SDK integration
│   ├── contracts/             # Smart contract interaction
│   └── utils/                 # Utility functions
├── hooks/                     # React hooks
├── store/                     # State management
└── types/                     # TypeScript definitions
```

#### **Key Technical Patterns**

**Real Hedera Integration**
```typescript
// Real blockchain transactions (not mocks)
const { retireCarbonCredits } = useRealHederaContract();

const handleRetirement = async (amount: number) => {
  const result = await retireCarbonCredits({
    accountId: userAccount,
    amount,
    projectId: "AMAZON-RAINFOREST-001",
    retirementId: `RETIRE-${Date.now()}`,
    dedication: "For Planet Earth",
    purpose: "Individual carbon offset"
  });

  // Update UI with real transaction results
  setTransactionResult(result);
};
```

**IPFS Metadata Storage**
```typescript
// Certificate metadata with blockchain verification
const certificateMetadata = {
  name: "Carbon Retirement Certificate",
  blockchain: {
    network: "hedera-testnet",
    transactionId: result.burnTxId,
    sbtTokenId: result.sbtTokenId,
    hcsTopicId: result.hcsTopicId,
  },
  verification: {
    ipfsCid: result.ipfsCid,
    auditTrail: "https://testnet.mirrornode.hedera.com/api/v1/topics/" + hcsTopicId,
  },
  environmental: {
    co2eRetired: amount,
    equivalentTreeYears: amount * 0.27,
    carMilesOffset: amount * 2.5,
  }
};
```

### **Smart Contract Deployment**

#### **Hedera Network Configuration**
```javascript
// Network configuration
const HEDERA_CONFIG = {
  network: "testnet",
  chainId: 296,
  rpcUrl: "https://testnet.hashio.io/api",
  mirrorNodeUrl: "https://testnet.mirrornode.hedera.com",
};

// Contract deployment parameters
const deploymentConfig = {
  co2eTokenId: "0.0.21817",
  retireSBTTokenId: "0.0.21818",
  planetRiseManagerId: "0.0.22000",
  hcsTopicId: "0.0.21819",
  operatorId: "0.0.1469",
};
```

#### **Gas Optimization**
```solidity
// Efficient storage patterns
struct CompactRetirement {
    bytes32 retirementId;  // 32 bytes
    address retiree;      // 20 bytes
    uint32 amount;         // 4 bytes  (max 4.29B kg)
    uint32 timestamp;     // 4 bytes
    bool verified;         // 1 byte
    // Total: 61 bytes vs 200+ for traditional struct
}

// Batch operations for gas efficiency
function batchRetireCarbonCredits(
    RetirementData[] calldata retirements
) external nonReentrant returns (bytes32[] memory) {
    bytes32[] memory results = new bytes32[](retirements.length);

    for (uint256 i = 0; i < retirements.length; i++) {
        results[i] = _retireCarbonCredits(retirements[i]);
    }

    return results;
}
```

### **API Integration**

#### **Mirror Node Queries**
```typescript
// Real-time blockchain data fetching
class HederaMirrorAPI {
  async getAccountBalance(accountId: string) {
    const response = await fetch(
      `${MIRROR_NODE_URL}/api/v1/accounts/${accountId}/balances`
    );
    return response.json();
  }

  async getTokenTransactions(tokenId: string, limit = 100) {
    const response = await fetch(
      `${MIRROR_NODE_URL}/api/v1/tokens/${tokenId}/transactions?limit=${limit}`
    );
    return response.json();
  }

  async getHCSMessages(topicId: string) {
    const response = await fetch(
      `${MIRROR_NODE_URL}/api/v1/topics/${topicId}/messages`
    );
    return response.json();
  }
}
```

---

## 🔒 Security & Audits

### **Security Measures**

#### **Smart Contract Security**
- **Access Control**: Role-based permissions with ownership transfer
- **Reentrancy Protection**: NonReentrant modifier on critical functions
- **Input Validation**: Comprehensive parameter checking and bounds
- **Emergency Controls**: Pausable functions and circuit breakers
- **Upgradeability**: Proxy pattern for contract updates

#### **Frontend Security**
- **Input Sanitization**: All user inputs validated and escaped
- **Private Key Management**: Never stored in browser, only in wallet
- **HTTPS Enforcement**: All API calls over secure connections
- **CORS Configuration**: Proper cross-origin resource sharing
- **XSS Protection**: Content Security Policy headers

#### **Data Integrity**
- **Blockchain Verification**: All transactions on-chain
- **IPFS Hashing**: Content-addressed storage verification
- **Multi-Signature**: Treasury requires multiple approvals
- **Audit Trail**: Complete HCS audit log of all activities

### **Audit Checklist**

#### **Smart Contract Audits**
- [ ] Integer overflow/underflow checks
- [ ] Reentrancy attack prevention
- [ ] Access control verification
- [ ] Gas optimization analysis
- [ ] Business logic validation
- [ ] External call safety

#### **Frontend Audits**
- [ ] XSS vulnerability scanning
- [ ] CSRF protection implementation
- [ ] Input validation completeness
- [ ] Authentication flow security
- [ ] API endpoint protection
- [ ] Data encryption at rest and in transit

#### **Integration Audits**
- [ ] Hedera SDK usage validation
- [ ] IPFS implementation verification
- [ ] External API security assessment
- [ ] Third-party dependency review
- [ ] Network traffic encryption
- [ ] Error handling and logging

### **Risk Mitigation**

#### **Smart Contract Risks**
- **Upgrade Risk**: Proxy pattern implementation
- **Centralization Risk**: Multi-sig treasury controls
- **Gas Price Risk**: Dynamic gas adjustment
- **Oracle Risk**: Decentralized price feeds
- **Liquidity Risk**: Diversified pool strategies

#### **Platform Risks**
- **Custodial Risk**: User-controlled wallets only
- **Counterparty Risk**: Verified project partners only
- **Regulatory Risk**: Legal compliance framework
- **Technical Risk**: Redundant infrastructure
- **Market Risk**: Diversified asset backing

---

## 📈 Performance Metrics & Monitoring

### **Key Performance Indicators (KPIs)**

#### **Technical Metrics**
- **Transaction Success Rate**: >99.9%
- **Average Confirmation Time**: <3 seconds
- **System Uptime**: >99.95%
- **API Response Time**: <200ms (p95)
- **Blockchain Sync Time**: <5 seconds

#### **Business Metrics**
- **Daily Active Users**: User engagement tracking
- **CO2E Retired**: Environmental impact measurement
- **Transaction Volume**: Platform activity monitoring
- **User Retention**: 7-day, 30-day retention rates
- **Revenue Growth**: Monthly recurring revenue tracking

#### **Environmental Impact Metrics**
- **Total CO2e Retired**: Cumulative environmental benefit
- **Project Distribution**: Geographic and category breakdown
- **Verification Status**: Audit completion rates
- **Impact Transparency**: Public verification rates
- **Carbon Offset Quality**: Project quality scores

### **Monitoring Infrastructure**

#### **Real-Time Dashboards**
```typescript
// Analytics monitoring
const analyticsDashboard = {
  blockchain: {
    transactionVolume: realTimeGraph(),
    gasUsage: efficiencyMetrics(),
    networkHealth: nodeStatus(),
  },
  business: {
    userActivity: engagementMetrics(),
    retentionCohorts: lifecycleAnalysis(),
    revenueStreams: financialMetrics(),
  },
  environmental: {
    co2eRetired: impactMetrics(),
    projectVerification: qualityMetrics(),
    transparencyReports: auditMetrics(),
  },
};
```

#### **Alert System**
```typescript
// Critical event monitoring
const alertSystem = {
  security: {
    unusualActivity: anomalyDetection(),
    failedTransactions: errorMonitoring(),
    contractEvents: eventTracking(),
  },
  performance: {
    slowTransactions: latencyAlerts(),
    highGasUsage: optimizationAlerts(),
    systemErrors: errorAlerts(),
  },
  business: {
    highValueRetirements: milestoneAlerts(),
    liquidityIssues: marketAlerts(),
    userComplaints: supportAlerts(),
  },
};
```

---

## 🚀 Deployment & DevOps

### **Deployment Architecture**

#### **Environment Configuration**
```yaml
# Docker Compose Configuration
version: '3.8'
services:
  frontend:
    image: planetrise/frontend:latest
    environment:
      - NEXT_PUBLIC_HEDERA_NETWORK=testnet
      - NEXT_PUBLIC_CO2E_TOKEN_ID=0.0.21817
      - NEXT_PUBLIC_PLANETRISE_MANAGER_CONTRACT=0.0.22000
    ports:
      - "3000:3000"

  monitoring:
    image: planetrise/monitoring:latest
    environment:
      - GRAFANA_ADMIN_PASSWORD=${GRAFANA_PASSWORD}
      - INFLUXDB_URL=${INFLUXDB_URL}
    ports:
      - "3001:3000"
```

#### **CI/CD Pipeline**
```yaml
# GitHub Actions Workflow
name: PlanetRise CI/CD
on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - name: Run Tests
        run: npm run test:coverage

      - name: Smart Contract Tests
        run: npm run test:contracts

      - name: Security Audit
        run: npm run audit:security

  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
      - name: Deploy to Testnet
        run: npm run deploy:testnet

      - name: Run Integration Tests
        run: npm run test:integration

      - name: Update Documentation
        run: npm run docs:generate
```

### **Infrastructure Management**

#### **Infrastructure as Code**
```typescript
// Terraform Configuration
resource "hedera_token" "co2e" {
  name = "PlanetRise Carbon Credit"
  symbol = "CO2E"
  decimals = 0
  initial_supply = 10000
  treasury_account = var.treasury_id

  metadata {
    description = "1 CO2E token = 1 kg verified CO2e removal"
    project_website = "https://planetrise.io"
    verification_standard = "VCS"
  }
}

resource "hedera_contract" "manager" {
  bytecode = filebase64("${path.module}/PlanetRiseManager.bin")
  constructor_arguments = [
    hedera_token.co2e.id,
    hedera_token.retire_sbt.id
  ]
  gas_limit = 3000000
}
```

#### **Monitoring Setup**
```typescript
// Prometheus Metrics
const metrics = {
  blockchain: {
    transactionCount: new Counter('transactions_total'),
    gasUsage: new Histogram('gas_usage_seconds'),
    blockHeight: new Gauge('block_height'),
  },
  business: {
    co2eRetired: new Counter('co2e_retired_total'),
    activeUsers: new Gauge('active_users'),
    revenue: new Gauge('revenue_usd'),
  },
  technical: {
    apiLatency: new Histogram('api_request_duration_seconds'),
    errorRate: new Gauge('error_rate'),
    systemUptime: new Gauge('system_uptime'),
  },
};
```

---

## 📚 Documentation & Resources

### **Technical Documentation**
- [API Reference](./docs/api-reference.md)
- [Smart Contract ABI](./docs/contract-abi.md)
- [Hedera Integration Guide](./docs/hedera-integration.md)
- [Deployment Manual](./docs/deployment-manual.md)

### **Business Documentation**
- [Whitepaper](./docs/whitepaper.md)
- [Tokenomics Paper](./docs/tokenomics.md)
- [Risk Assessment](./docs/risk-assessment.md)
- [Regulatory Compliance](./docs/regulatory-compliance.md)

### **Developer Resources**
- [Getting Started Guide](./docs/getting-started.md)
- [Code Style Guide](./docs/code-style.md)
- [Testing Guidelines](./docs/testing-guidelines.md)
- [Contribution Guide](./docs/contributing.md)

---

## 🔮 Future Roadmap

### **Phase 1: Core Platform (Current)**
- ✅ Basic carbon retirement functionality
- ✅ Hedera blockchain integration
- ✅ SBT certificate issuance
- ✅ Real transaction processing

### **Phase 2: DeFi Integration**
- 🔄 Automated market making
- 🔄 Liquidity pool creation
- 🔄 Yield farming rewards
- 🔄 Governance token launch

### **Phase 3: Advanced Features**
- 📋 Carbon credit derivatives
- 📋 Multi-chain compatibility
- 📋 Advanced analytics dashboard
- 📋 Mobile application

### **Phase 4: Enterprise Solutions**
- 📋 Corporate onboarding
- 📋 ESG reporting tools
- 📋 API access for developers
- 📋 White-label solutions

### **Phase 5: Global Expansion**
- 📋 Regulatory compliance worldwide
- 📋 Localized platform versions
- 📋 Strategic partnerships
- 📋 Sustainable development projects

---

*Last Updated: November 1, 2025*
*Version: 1.0.0*
*Documentation Maintainers: PlanetRise Development Team*