# 🌍 PlanetRise: Carbon Credit Marketplace Platform

<div align="center">

![PlanetRise Logo](https://via.placeholder.com/150x150/22c55e/ffffff?text=PR)

**Blockchain-Based Carbon Credit Marketplace on Hedera**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Built with Hedera](https://img.shields.io/badge/Built%20with-Hedera-222222.svg)](https://hedera.com/)
[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue)](https://www.typescriptlang.org/)

[🌐 Live Demo](https://planetrise.io) • [📚 Documentation](./docs) • [💬 Discord](https://discord.gg/planetrise) • [🐦 Twitter](https://twitter.com/planetrise)

</div>

## 🎯 Overview

PlanetRise is a **blockchain-based carbon credit marketplace platform** that connects companies with proven CO2 removal projects. We provide the infrastructure for carbon credit producers to tokenize their verified carbon credits and enable efficient trading with corporate buyers.

### 🌟 Key Features

#### For Carbon Producers
- **🔍 Rigorous Validation** - Multi-layer verification of CO2 removal proofs
- **💰 Faster Liquidity** - Immediate token sales vs traditional corporate buyers
- **🌍 Broader Market Access** - Global buyer base through fractional trading
- **📊 Analytics Dashboard** - Real-time project performance monitoring
- **🎮 Gamified Impact** - Visual planet growth showing collective carbon removal impact

#### For Corporate Buyers
- **📱 Fractional Trading** - Buy any amount of carbon credits
- **⚡ Instant Settlement** - Blockchain-based trade execution
- **📋 Compliance Integration** - Automated ESG reporting and certificates
- **🔍 Transparent Verification** - Complete audit trail for all transactions
- **🏆 Achievement System** - Earn badges and compete in sustainability leaderboards

#### Platform Benefits
- **🔒 Enterprise Security** - Multi-signature controls and regular audits
- **⚡ Low Fees** - Efficient marketplace reduces transaction costs
- **📈 Real-Time Analytics** - Market data and project monitoring
- **🌐 Regulatory Compliant** - Integration with official carbon registries
- **🎮 Engagement & Retention** - Gamified experience increases user participation
- **🌍 Visual Impact Tracking** - Watch virtual planets grow as CO2 is removed

## 🏗️ Architecture

### High-Level System Design

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                          FRONTEND LAYER                                    │
├─────────────────────────────────────────────────────────────────────────────┤
│  • Producer Portal (Next.js 14)                                           │
│  • Corporate Trading Interface (React 18)                                 │
│  • Public Marketplace (Tailwind CSS + ShadCN/ui)                          │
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
└─────────────────────────────────────────────────────────────────────────────┘
```

### Technology Stack

#### **Blockchain Layer**
- **Hedera Hashgraph**: Enterprise-grade DLT with high throughput
- **Smart Contracts**: Solidity with comprehensive security features
- **Token Service**: HTS for CO2E tokens (1 token = 1 kg CO2)
- **Consensus Service**: HCS for immutable audit trails

#### **Frontend Layer**
- **Next.js 14**: React framework with App Router
- **TypeScript**: End-to-end type safety
- **Tailwind CSS**: Professional UI components
- **React Query**: Data fetching and state management

#### **Backend Layer**
- **Node.js**: Server runtime environment
- **Express.js**: API framework with middleware
- **PostgreSQL**: Primary database with full-text search
- **Redis**: Caching and session management

#### **Infrastructure**
- **Kubernetes**: Container orchestration
- **AWS Cloud**: Scalable cloud infrastructure
- **Terraform**: Infrastructure as code
- **GitHub Actions**: CI/CD pipeline

## 🚀 Getting Started

### Prerequisites
- **Node.js** >= 18.0.0
- **Docker** >= 20.0.0
- **Hedera Account** with mainnet HBAR
- **Database**: PostgreSQL 14+
- **Cache**: Redis 6+

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/planetrise/planetrise.git
   cd planetrise
   ```

2. **Install dependencies**
   ```bash
   npm run setup
   ```

3. **Environment configuration**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your configuration
   ```

4. **Start development environment**
   ```bash
   npm run dev:docker
   ```

5. **Deploy smart contracts**
   ```bash
   npm run deploy:contracts
   ```

6. **Access the application**
   - Frontend: http://localhost:3000
   - API: http://localhost:3001
   - GraphQL Playground: http://localhost:3001/graphql

### Environment Variables

Create a `.env.local` file with the following configuration:

```bash
# Hedera Configuration
HEDERA_PRIVATE_KEY=your_private_key_here
HEDERA_ACCOUNT_ID=your_account_id_here
HEDERA_NETWORK=mainnet

# Database Configuration
DATABASE_URL=postgresql://user:password@localhost:5432/planetrise
REDIS_URL=redis://localhost:6379

# API Configuration
API_SECRET_KEY=your_api_secret_key
JWT_SECRET=your_jwt_secret
REFRESH_TOKEN_SECRET=your_refresh_token_secret

# IPFS Configuration
IPFS_PROJECT_ID=your_ipfs_project_id
IPFS_PROJECT_SECRET=your_ipfs_project_secret

# External Services
CARBON_REGISTRY_API_KEY=your_registry_api_key
SATELLITE_MONITORING_API_KEY=your_satellite_api_key

# Monitoring
SENTRY_DSN=your_sentry_dsn
LOG_LEVEL=info
```

## 📁 Project Structure

```
PlanetRise/
├── contracts/                 # Smart contracts
│   ├── core/                 # Core marketplace contracts
│   ├── security/             # Security and access control
│   ├── validation/           # Proof validation contracts
│   └── governance/           # Platform governance
├── frontend/                 # Next.js frontend application
│   ├── components/           # React components
│   │   ├── producer/         # Producer portal components
│   │   ├── corporate/        # Corporate trading interface
│   │   ├── marketplace/      # Marketplace components
│   │   └── shared/           # Shared components
│   ├── pages/                # Next.js pages
│   ├── lib/                  # Utilities and core logic
│   └── hooks/                # Custom React hooks
├── backend/                  # Node.js backend API
│   ├── routes/               # API routes
│   ├── services/             # Business logic services
│   ├── middleware/           # Express middleware
│   └── utils/                # Utility functions
├── infrastructure/           # Infrastructure as code
│   ├── kubernetes/           # K8s deployment configs
│   ├── terraform/            # Terraform configurations
│   └── docker/               # Docker configurations
├── docs/                     # Documentation
└── scripts/                  # Build and deployment scripts
```

## 🔧 Development

### Available Scripts

```bash
# Development
npm run dev                # Start development server
npm run dev:docker         # Start with Docker dependencies
npm run build              # Build for production
npm run start              # Start production server

# Smart Contracts
npm run compile:contracts  # Compile contracts
npm run test:contracts     # Run contract tests
npm run deploy:contracts   # Deploy contracts

# Testing
npm run test               # Run all tests
npm run test:unit          # Run unit tests
npm run test:integration   # Run integration tests
npm run test:e2e           # Run E2E tests
npm run test:coverage      # Generate coverage report

# Code Quality
npm run lint               # Run ESLint
npm run type-check         # Run TypeScript checks
npm run format             # Format code with Prettier

# Infrastructure
npm run infra:up           # Start infrastructure
npm run infra:down         # Stop infrastructure
npm run infra:migrate      # Run database migrations
```

### Smart Contract Development

1. **Write contracts** in `contracts/` directory
2. **Compile contracts**:
   ```bash
   npm run compile:contracts
   ```
3. **Test contracts**:
   ```bash
   npm run test:contracts
   ```
4. **Deploy contracts**:
   ```bash
   npm run deploy:contracts
   ```

### API Development

1. **Create routes** in `backend/routes/`
2. **Add services** in `backend/services/`
3. **Write tests** in `tests/api/`
4. **Update API documentation** in `docs/api/`

### Frontend Development

1. **Component structure** follows atomic design
2. **State management** with React Query
3. **Styling** with Tailwind CSS
4. **Type safety** with TypeScript

## 🧪 Testing

### Running Tests

```bash
# Run all tests
npm run test

# Run specific test suites
npm run test:unit          # Unit tests
npm run test:integration   # Integration tests
npm run test:contracts     # Smart contract tests
npm run test:e2e           # End-to-end tests

# Generate coverage report
npm run test:coverage
```

### Test Structure

```
tests/
├── unit/                   # Unit tests
│   ├── api/               # API route tests
│   ├── services/          # Service tests
│   └── utils/             # Utility tests
├── integration/            # Integration tests
│   ├── api/               # API integration tests
│   └── contracts/         # Contract integration tests
├── contracts/              # Smart contract tests
└── e2e/                   # End-to-end tests
```

## 🚀 Deployment

### Local Development

```bash
# Start all services with Docker
npm run dev:docker

# Start individual services
npm run dev:frontend
npm run dev:backend
npm run dev:database
```

### Production Deployment

```bash
# Build for production
npm run build

# Deploy to Kubernetes
npm run deploy:k8s

# Deploy with Terraform
npm run deploy:terraform

# Deploy smart contracts
npm run deploy:contracts:mainnet
```

### Environment Setup

#### Development Environment
- **Local**: Docker Compose with all services
- **Staging**: Kubernetes cluster with test data
- **Production**: Managed cloud infrastructure

#### Infrastructure Components
- **Load Balancer**: Application load balancing
- **Auto Scaling**: Horizontal pod autoscaling
- **Database**: Managed PostgreSQL with backups
- **Cache**: Managed Redis with persistence
- **Monitoring**: Prometheus + Grafana
- **Logging**: ELK stack for centralized logging

## 📊 Business Model

### Revenue Streams

1. **Producer Fees**
   - Listing fees: $500 - $5,000 per project
   - Validation fees: $1,000 - $10,000 annually
   - Monitoring fees: $0.01 per token

2. **Trading Fees**
   - Transaction fees: 0.5% - 1% per trade
   - Withdrawal fees: 0.1% per withdrawal
   - API access fees: $100 - $1,000 monthly

3. **Premium Services**
   - Corporate compliance tools: $500 - $5,000 monthly
   - Advanced analytics: $200 - $2,000 monthly
   - White-label solutions: Custom pricing

### Market Opportunity

- **Market Size**: $850B+ carbon credit market
- **Growth Rate**: 15-20% annually
- **Target Segments**: Carbon producers, corporate buyers, ESG consultants

## 🔐 Security

### Security Measures

#### Smart Contract Security
- **Multi-signature Treasury**: 3/5 signatures required
- **Role-based Access Control**: Granular permissions
- **Emergency Pause**: Circuit breakers for critical functions
- **Regular Audits**: Third-party security audits

#### Platform Security
- **Authentication**: JWT + OAuth 2.0
- **Authorization**: Role-based access control
- **Data Encryption**: End-to-end encryption for sensitive data
- **Rate Limiting**: DDoS protection
- **Input Validation**: Comprehensive input sanitization

#### Infrastructure Security
- **Network Security**: VPC with security groups
- **Data Protection**: Encrypted storage and transmission
- **Backup Strategy**: Automated backups with disaster recovery
- **Monitoring**: Real-time security monitoring and alerting

## 📋 Smart Contracts

### Core Contracts

#### CarbonMarketplace.sol
Main marketplace contract handling:
- Producer registration and validation
- Token issuance and management
- Trading execution and settlement
- Fee collection and distribution

#### ProducerRegistry.sol
Producer management contract:
- Producer KYC and verification
- Project registration and validation
- Token issuance limits and controls
- Compliance monitoring

#### CO2EToken.sol
ERC-20 token contract:
- Token creation and burning
- Transfer restrictions and controls
- Balance tracking and reporting
- Integration with marketplace

#### RetireSBT.sol
Soulbound token contract:
- Retirement certificate creation
- Achievement and badge system
- Non-transferable token logic
- Metadata and IPFS integration

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](./CONTRIBUTING.md) for details.

### Development Workflow

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### Code Standards

- **TypeScript**: Strict type checking
- **ESLint**: Code quality and style
- **Prettier**: Code formatting
- **Husky**: Git hooks for pre-commit checks
- **Conventional Commits**: Standardized commit messages

## 📞 Support

- **Documentation**: [docs.planetrise.io](https://docs.planetrise.io)
- **API Documentation**: [api.docs.planetrise.io](https://api.docs.planetrise.io)
- **Status Page**: [status.planetrise.io](https://status.planetrise.io)
- **Discord**: [discord.gg/planetrise](https://discord.gg/planetrise)
- **Email**: support@planetrise.io

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.

## 🙏 Acknowledgments

- **Hedera Team** - Excellent blockchain infrastructure
- **Carbon Registries** - Verification and certification partnerships
- **OpenZeppelin** - Secure smart contract libraries
- **PlanetRise Community** - Ongoing support and feedback

---

<div align="center">

**Built with ❤️ for a sustainable future**

*Connecting proven carbon removal with global markets*

</div>