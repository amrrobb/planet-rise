# 🏗️ PlanetRise: Technical Architecture

## 🎯 Overview

PlanetRise is a **blockchain-based carbon credit marketplace platform** built on Hedera Hashgraph. The architecture follows a modular, scalable design that separates concerns between validation, tokenization, trading, and compliance layers.

## 🏢 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                          FRONTEND LAYER                                    │
├─────────────────────────────────────────────────────────────────────────────┤
│  • Producer Portal (Next.js 14)                                           │
│  • Corporate Trading Interface (React 18)                                 │
│  • Public Marketplace (Tailwind CSS + ShadCN/ui)                          │
│  • Mobile Trading App (React Native - Future)                             │
└─────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                          API GATEWAY LAYER                                 │
├─────────────────────────────────────────────────────────────────────────────┤
│  • RESTful APIs (Express.js)                                              │
│  • GraphQL API (Apollo Server)                                             │
│  • Authentication & Authorization (JWT + OAuth 2.0)                       │
│  • Rate Limiting & DDoS Protection                                         │
│  • Request Validation & Sanitization                                       │
└─────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                         BUSINESS LOGIC LAYER                               │
├─────────────────────────────────────────────────────────────────────────────┤
│  • Producer Validation Service                                             │
│  • Document Verification Engine                                            │
│  • Satellite Monitoring Integration                                        │
│  • Risk Assessment & Due Diligence                                         │
│  • Marketplace Matching Engine                                             │
│  • Compliance & Reporting Service                                          │
└─────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                        BLOCKCHAIN LAYER                                    │
├─────────────────────────────────────────────────────────────────────────────┤
│  • Hedera Hashgraph (Mainnet)                                              │
│  • Smart Contracts (Solidity)                                              │
│  • HTS Token Service (CO2E Tokens)                                         │
│  • HCS Consensus Service (Audit Trail)                                     │
│  • IPFS Integration (Document Storage)                                     │
└─────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                          DATA LAYER                                        │
├─────────────────────────────────────────────────────────────────────────────┤
│  • PostgreSQL (Primary Database)                                           │
│  • Redis (Caching & Session Management)                                    │
│  • IPFS (Decentralized Storage)                                            │
│  • Elasticsearch (Search & Analytics)                                      │
│  • Object Storage (AWS S3/Cloudinary)                                      │
└─────────────────────────────────────────────────────────────────────────────┘
```

## 🔧 Component Architecture

### Frontend Architecture

#### Producer Portal
```typescript
// Producer Portal Structure
src/
├── components/
│   ├── producer/
│   │   ├── ApplicationForm.tsx
│   │   ├── DocumentUpload.tsx
│   │   ├── ValidationStatus.tsx
│   │   ├── TokenManagement.tsx
│   │   └── AnalyticsDashboard.tsx
│   ├── shared/
│   │   ├── Layout.tsx
│   │   ├── Navigation.tsx
│   │   ├── WalletConnect.tsx
│   │   └── Notifications.tsx
│   └── lib/
│       ├── hedera.ts
│       ├── api.ts
│       ├── validation.ts
│       └── utils.ts
├── pages/
│   ├── apply.tsx
│   ├── dashboard.tsx
│   ├── tokens.tsx
│   └── analytics.tsx
└── hooks/
    ├── useProducerAuth.ts
    ├── useValidation.ts
    ├── useTokenIssuance.ts
    └── use HederaContracts.ts
```

#### Corporate Trading Interface
```typescript
// Corporate Trading Structure
src/
├── components/
│   ├── trading/
│   │   ├── OrderBook.tsx
│   │   ├── TradingInterface.tsx
│   │   ├── PortfolioManager.tsx
│   │   ├── ComplianceTracker.tsx
│   │   └── ReportingTools.tsx
│   ├── marketplace/
│   │   ├── ProjectBrowser.tsx
│   │   ├── TokenDetails.tsx
│   │   ├── PriceChart.tsx
│   │   └── TransactionHistory.tsx
│   └── shared/
│       ├── CorporateLayout.tsx
│       ├── ComplianceAlerts.tsx
│       └── ESGDashboard.tsx
├── pages/
│   ├── marketplace.tsx
│   ├── portfolio.tsx
│   ├── compliance.tsx
│   └── reports.tsx
└── hooks/
    ├── useCorporateAuth.ts
    ├── useTrading.ts
    ├── useCompliance.ts
    └── useMarketData.ts
```

### Backend Architecture

#### API Gateway
```typescript
// API Gateway Structure (Express.js)
src/
├── routes/
│   ├── producers/
│   │   ├── application.ts
│   │   ├── validation.ts
│   │   ├── documents.ts
│   │   └── tokens.ts
│   ├── marketplace/
│   │   ├── trading.ts
│   │   ├── orders.ts
│   │   ├── prices.ts
│   │   └── analytics.ts
│   ├── corporate/
│   │   ├── auth.ts
│   │   ├── compliance.ts
│   │   ├── reporting.ts
│   │   └── portfolios.ts
│   └── public/
│       ├── projects.ts
│       ├── prices.ts
│       └── verification.ts
├── middleware/
│   ├── auth.ts
│   ├── validation.ts
│   ├── rateLimiting.ts
│   ├── cors.ts
│   └── errorHandler.ts
├── services/
│   ├── producerService.ts
│   ├── validationService.ts
│   ├── tradingService.ts
│   ├── complianceService.ts
│   └── blockchainService.ts
└── utils/
    ├── hedera.ts
    ├── encryption.ts
    ├── validation.ts
    └── logger.ts
```

#### Smart Contract Architecture
```solidity
// Contract Structure
contracts/
├── core/
│   ├── CarbonMarketplace.sol          // Main marketplace contract
│   ├── ProducerRegistry.sol           // Producer management
│   ├── CO2EToken.sol                  // ERC-20 token contract
│   └── RetireSBT.sol                  // Soulbound token contract
├── security/
│   ├── MultiSigWallet.sol             // Treasury management
│   ├── AccessControl.sol              // Role-based access
│   └── EmergencyPause.sol             // Emergency controls
├── validation/
│   ├── ProofValidator.sol             // Document validation
│   ├── SatelliteOracle.sol            // External data feeds
│   └── RegistryBridge.sol             // Registry integration
└── governance/
    ├── PlatformGovernance.sol        // Platform parameters
    ├── FeeManager.sol                 // Fee collection
    └── DisputeResolution.sol          // Dispute handling
```

## 🔗 Blockchain Integration

### Hedera Hashgraph Integration
```typescript
// Hedera Service Integration
class HederaService {
  private client: Client;
  private treasuryAccountId: string;
  private contracts: Map<string, Contract>;

  constructor() {
    this.client = Client.forMainnet();
    this.treasuryAccountId = process.env.HEDERA_TREASURY_ACCOUNT;
    this.initializeContracts();
  }

  // Token Operations
  async issueCO2ETokens(
    producerId: string,
    amount: number,
    proofHash: string
  ): Promise<TransactionReceipt> {
    const contract = this.contracts.get('CarbonMarketplace');
    const transaction = await contract.issueCarbonTokens(
      amount,
      proofHash,
      producerId
    );
    return await transaction.execute(this.client);
  }

  // Trading Operations
  async executeTrade(
    buyerId: string,
    sellerId: string,
    amount: number,
    price: number
  ): Promise<TransactionReceipt> {
    const contract = this.contracts.get('CarbonMarketplace');
    const transaction = await contract.executeTrade(
      buyerId,
      sellerId,
      amount,
      price
    );
    return await transaction.execute(this.client);
  }

  // Retirement Operations
  async retireCarbon(
    accountId: string,
    amount: number,
    dedication: string
  ): Promise<TransactionReceipt> {
    const contract = this.contracts.get('RetireSBT');
    const transaction = await contract.createRetirementCertificate(
      accountId,
      amount,
      dedication
    );
    return await transaction.execute(this.client);
  }
}
```

### HCS Audit Trail
```typescript
// Consensus Service Integration
class AuditTrailService {
  private topicId: string;
  private hcsClient: ConsensusServiceClient;

  constructor(topicId: string) {
    this.topicId = topicId;
    this.hcsClient = new ConsensusServiceClient();
  }

  async logProducerValidation(
    producerId: string,
    validationResults: any
  ): Promise<void> {
    const message = {
      type: 'PRODUCER_VALIDATION',
      producerId,
      results: validationResults,
      timestamp: Date.now()
    };

    await this.hcsClient.submitMessage(this.topicId, message);
  }

  async logTokenIssuance(
    producerId: string,
    tokenId: string,
    amount: number,
    proofHash: string
  ): Promise<void> {
    const message = {
      type: 'TOKEN_ISSUANCE',
      producerId,
      tokenId,
      amount,
      proofHash,
      timestamp: Date.now()
    };

    await this.hcsClient.submitMessage(this.topicId, message);
  }

  async logTradeExecution(
    tradeId: string,
    buyerId: string,
    sellerId: string,
    amount: number,
    price: number
  ): Promise<void> {
    const message = {
      type: 'TRADE_EXECUTION',
      tradeId,
      buyerId,
      sellerId,
      amount,
      price,
      timestamp: Date.now()
    };

    await this.hcsClient.submitMessage(this.topicId, message);
  }
}
```

## 🗄️ Database Architecture

### PostgreSQL Schema
```sql
-- Producer Management
CREATE TABLE producers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_name VARCHAR(255) NOT NULL,
    registration_number VARCHAR(100) UNIQUE NOT NULL,
    contact_email VARCHAR(255) UNIQUE NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'pending',
    hedera_account_id VARCHAR(50) UNIQUE,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Project Management
CREATE TABLE projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    producer_id UUID REFERENCES producers(id),
    project_name VARCHAR(255) NOT NULL,
    project_type VARCHAR(100) NOT NULL,
    location GEOGRAPHY(POINT, 4326),
    registry_id VARCHAR(100),
    verification_status VARCHAR(50) DEFAULT 'pending',
    total_capacity_kg BIGINT,
    available_capacity_kg BIGINT,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Token Management
CREATE TABLE token_issuances (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES projects(id),
    token_id VARCHAR(100) UNIQUE NOT NULL,
    amount_issued BIGINT NOT NULL,
    proof_document_hash VARCHAR(255),
    hedera_token_id VARCHAR(100),
    issuance_date TIMESTAMP DEFAULT NOW(),
    status VARCHAR(50) DEFAULT 'active'
);

-- Trading Engine
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    order_type VARCHAR(10) NOT NULL CHECK (order_type IN ('BUY', 'SELL')),
    token_id VARCHAR(100) NOT NULL,
    amount BIGINT NOT NULL,
    price DECIMAL(10, 4) NOT NULL,
    filled_amount BIGINT DEFAULT 0,
    status VARCHAR(50) DEFAULT 'open',
    created_at TIMESTAMP DEFAULT NOW(),
    expires_at TIMESTAMP
);

-- Compliance & Reporting
CREATE TABLE compliance_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID NOT NULL,
    retirement_amount BIGINT NOT NULL,
    retirement_date TIMESTAMP DEFAULT NOW(),
    certificate_id VARCHAR(100) UNIQUE,
    transaction_hash VARCHAR(255),
    reporting_period VARCHAR(50),
    created_at TIMESTAMP DEFAULT NOW()
);
```

### Redis Caching Strategy
```typescript
// Redis Caching Implementation
class CacheService {
  private redis: Redis;

  constructor() {
    this.redis = new Redis(process.env.REDIS_URL);
  }

  // Market Data Caching
  async cacheMarketData(tokenId: string, data: any): Promise<void> {
    await this.redis.setex(
      `market:${tokenId}`,
      60, // 1 minute TTL
      JSON.stringify(data)
    );
  }

  async getMarketData(tokenId: string): Promise<any | null> {
    const data = await this.redis.get(`market:${tokenId}`);
    return data ? JSON.parse(data) : null;
  }

  // Session Management
  async cacheUserSession(userId: string, session: any): Promise<void> {
    await this.redis.setex(
      `session:${userId}`,
      86400, // 24 hour TTL
      JSON.stringify(session)
    );
  }

  // Price Data Caching
  async cachePriceHistory(tokenId: string, prices: any[]): Promise<void> {
    await this.redis.setex(
      `prices:${tokenId}`,
      300, // 5 minute TTL
      JSON.stringify(prices)
    );
  }
}
```

## 🔐 Security Architecture

### Authentication & Authorization
```typescript
// JWT Implementation
interface JWTPayload {
  userId: string;
  userType: 'producer' | 'corporate' | 'admin';
  permissions: string[];
  iat: number;
  exp: number;
}

class AuthService {
  private jwtSecret: string;
  private refreshTokenSecret: string;

  generateTokens(payload: Omit<JWTPayload, 'iat' | 'exp'>): {
    accessToken: string;
    refreshToken: string;
  } {
    const accessToken = jwt.sign(
      { ...payload, iat: Math.floor(Date.now() / 1000) },
      this.jwtSecret,
      { expiresIn: '15m' }
    );

    const refreshToken = jwt.sign(
      { userId: payload.userId },
      this.refreshTokenSecret,
      { expiresIn: '7d' }
    );

    return { accessToken, refreshToken };
  }

  verifyToken(token: string): JWTPayload | null {
    try {
      return jwt.verify(token, this.jwtSecret) as JWTPayload;
    } catch (error) {
      return null;
    }
  }
}
```

### Multi-Signature Treasury
```solidity
// MultiSig Wallet Implementation
contract MultiSigWallet {
    mapping(address => bool) public isOwner;
    uint256 public required;
    uint256 public transactionCount;

    struct Transaction {
        address destination;
        uint256 value;
        bytes data;
        bool executed;
    }

    mapping(uint256 => Transaction) public transactions;
    mapping(uint256 => mapping(address => bool)) public confirmations;

    function submitTransaction(
        address destination,
        uint256 value,
        bytes calldata data
    ) external onlyOwner {
        uint256 transactionId = transactionCount;
        transactions[transactionId] = Transaction({
            destination: destination,
            value: value,
            data: data,
            executed: false
        });
        transactionCount += 1;
        emit Submission(transactionId);
    }

    function confirmTransaction(uint256 transactionId) external onlyOwner {
        require(!transactions[transactionId].executed);
        confirmations[transactionId][msg.sender] = true;
        emit Confirmation(msg.sender, transactionId);
    }

    function executeTransaction(uint256 transactionId) external {
        require(isConfirmed(transactionId));
        Transaction storage tx = transactions[transactionId];
        tx.executed = true;
        (bool success, ) = tx.destination.call{value: tx.value}(tx.data);
        require(success, "Execution failed");
        emit Execution(transactionId);
    }
}
```

## 📊 Monitoring & Analytics

### Real-Time Monitoring
```typescript
// Monitoring Service
class MonitoringService {
  private metrics: Map<string, any>;
  private alerts: AlertService;

  async trackTradingVolume(): Promise<void> {
    const volume = await this.calculateDailyVolume();
    await this.metrics.set('daily_trading_volume', volume);

    if (volume > this.getVolumeThreshold()) {
      await this.alerts.sendHighVolumeAlert(volume);
    }
  }

  async monitorProducerValidation(): Promise<void> {
    const pendingValidations = await this.getPendingValidations();

    if (pendingValidations.length > 50) {
      await this.alerts.sendValidationBacklogAlert(pendingValidations.length);
    }
  }

  async trackSystemHealth(): Promise<void> {
    const health = {
      database: await this.checkDatabaseHealth(),
      blockchain: await this.checkBlockchainHealth(),
      api: await this.checkAPIHealth(),
      cache: await this.checkCacheHealth()
    };

    await this.metrics.set('system_health', health);

    const unhealthyServices = Object.entries(health)
      .filter(([_, status]) => !status.healthy)
      .map(([service]) => service);

    if (unhealthyServices.length > 0) {
      await this.alerts.sendHealthAlert(unhealthyServices);
    }
  }
}
```

## 🚀 Deployment Architecture

### Kubernetes Deployment
```yaml
# Kubernetes Deployment Config
apiVersion: apps/v1
kind: Deployment
metadata:
  name: planetrise-api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: planetrise-api
  template:
    metadata:
      labels:
        app: planetrise-api
    spec:
      containers:
      - name: api
        image: planetrise/api:latest
        ports:
        - containerPort: 3000
        env:
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: planetrise-secrets
              key: database-url
        - name: HEDERA_PRIVATE_KEY
          valueFrom:
            secretKeyRef:
              name: planetrise-secrets
              key: hedera-private-key
        resources:
          requests:
            memory: "256Mi"
            cpu: "250m"
          limits:
            memory: "512Mi"
            cpu: "500m"
---
apiVersion: v1
kind: Service
metadata:
  name: planetrise-api-service
spec:
  selector:
    app: planetrise-api
  ports:
  - port: 80
    targetPort: 3000
  type: LoadBalancer
```

### Infrastructure as Code (Terraform)
```hcl
# Terraform Configuration
terraform {
  required_providers {
    aws = {
      source = "hashicorp/aws"
      version = "~> 5.0"
    }
    hedera = {
      source = "hashicorp/hedera"
      version = "~> 1.0"
    }
  }
}

# VPC Configuration
resource "aws_vpc" "main" {
  cidr_block           = "10.0.0.0/16"
  enable_dns_hostnames = true
  enable_dns_support   = true

  tags = {
    Name = "planetrise-vpc"
  }
}

# ECS Cluster
resource "aws_ecs_cluster" "main" {
  name = "planetrise-cluster"

  setting {
    name  = "containerInsights"
    value = "enabled"
  }
}

# RDS Database
resource "aws_db_instance" "postgres" {
  identifier = "planetrise-db"

  engine         = "postgres"
  engine_version = "15.3"
  instance_class = "db.t3.micro"

  allocated_storage     = 20
  max_allocated_storage = 100
  storage_encrypted     = true

  db_name  = "planetrise"
  username = var.db_username
  password = var.db_password

  vpc_security_group_ids = [aws_security_group.rds.id]
  db_subnet_group_name   = aws_db_subnet_group.main.name

  backup_retention_period = 7
  backup_window          = "03:00-04:00"
  maintenance_window     = "sun:04:00-sun:05:00"

  skip_final_snapshot = false
  final_snapshot_identifier = "planetrise-final-snapshot"

  tags = {
    Name = "planetrise-database"
  }
}
```

## 🔧 Development Workflow

### CI/CD Pipeline
```yaml
# GitHub Actions Workflow
name: PlanetRise CI/CD

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3

    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'

    - name: Install dependencies
      run: npm ci

    - name: Run tests
      run: npm test

    - name: Run integration tests
      run: npm run test:integration

    - name: Smart Contract Tests
      run: npm run test:contracts

  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
    - uses: actions/checkout@v3

    - name: Deploy to Kubernetes
      run: |
        echo "${{ secrets.KUBECONFIG }}" | base64 -d > kubeconfig
        export KUBECONFIG=kubeconfig
        kubectl set image deployment/planetrise-api api=planetrise/api:${{ github.sha }}
        kubectl rollout status deployment/planetrise-api

    - name: Deploy Smart Contracts
      run: npm run deploy:contracts
      env:
        HEDERA_PRIVATE_KEY: ${{ secrets.HEDERA_PRIVATE_KEY }}
        HEDERA_ACCOUNT_ID: ${{ secrets.HEDERA_ACCOUNT_ID }}
```

---

*Architecture Documentation Version: 1.0*
*Last Updated: November 1, 2025*
*PlanetRise Technical Team*