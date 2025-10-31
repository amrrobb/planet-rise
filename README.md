# PlanetRise 🌍

<div align="center">

![PlanetRise Logo](https://via.placeholder.com/150x150/22c55e/ffffff?text=PR)

**RWA + GameFi Carbon Credit Platform on Hedera**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Built with Hedera](https://img.shields.io/badge/Built%20with-Hedera-222222.svg)](https://hedera.com/)
[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue)](https://www.typescriptlang.org/)

[Website](https://planetrise.io) • [Documentation](./docs) • [Discord](https://discord.gg/planetrise) • [Twitter](https://twitter.com/planetrise)

</div>

PlanetRise is a revolutionary **Real World Assets (RWA) + GameFi** platform built on the **Hedera blockchain** that transforms carbon credit retirement into an engaging gamified experience. Users can tokenize verified carbon credits, trade them on our marketplace, and retire them to grow their virtual planets while earning unique rewards.

## 🌟 Overview

### 🎯 Key Features
- **✅ Verified Carbon Credits** - Only credits from reputable registries (Verra, Gold Standard, etc.)
- **🌳 Virtual Planet Growth** - Watch your digital planet thrive as you offset carbon
- **🏆 GameFi Elements** - Earn SBT badges, join eco-alliances, compete on leaderboards
- **🔒 Anti-Double-Booking** - Serial binding system prevents duplicate retirements
- **📊 Transparent Audit Trail** - Every retirement logged on Hedera Consensus Service
- **💰 Low-Carbon Blockchain** - Built on energy-efficient Hedera network

### 🎮 How It Works
1. **🔗 Connect Wallet** - Connect your HashPack wallet
2. **💳 Buy Credits** - Purchase verified carbon credits from marketplace
3. **🔥 Retire Carbon** - Burn credits to create permanent offsets
4. **🌍 Grow Planet** - Watch your virtual planet flourish
5. **🏆 Earn Rewards** - Collect SBT badges and compete

## 🏗️ Architecture

### High-Level System Design

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Hedera EVM    │    │   Off-Chain     │
│   (Next.js)     │◄──►│   Network       │◄──►│   Services      │
│                 │    │                 │    │                 │
│ • UI/UX         │    │ • ERC-20/721    │    │ • Pinata IPFS   │
│ • EVM Wallets   │    │ • HCS (Logs)    │    │ • Reclaim ZK    │
│ • Game Engine   │    │ • EVM RPC       │    │ • Carbon Regs   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Technology Stack

#### **Blockchain Layer**
- **Hedera Hashgraph**: EVM-compatible L1 with low fees (~$0.0001)
- **Smart Contracts**: Solidity, OpenZeppelin, Hardhat
- **Token Standards**: ERC-20 (CO₂E), ERC-721 (RetireSBT)
- **Consensus**: Hedera Consensus Service for audit trails

#### **Frontend Layer**
- **Next.js 14**: React framework with App Router
- **TypeScript**: End-to-end type safety
- **Tailwind CSS**: Custom design system with PlanetRise branding
- **Framer Motion**: Smooth animations and transitions

#### **IPFS & Storage**
- **Pinata**: Enhanced IPFS storage with metadata management
- **Reclaim Protocol**: Zero-knowledge proof verification
- **Fallback IPFS**: Basic IPFS client for compatibility
- **Metadata Schemas**: Structured data for attestations and certificates

#### **Wallet Integration**
- **MetaMask**: EVM wallet support
- **HashPack**: Hedera-native wallet
- **WalletConnect**: Mobile wallet support
- **Ethers.js**: Ethereum library for Hedera EVM

#### **Verification & Security**
- **Zero-Knowledge Proofs**: Privacy-preserving verification
- **Multi-sig Treasury**: Secure fund management
- **Role-based Access**: Granular permissions system
- **Anti-Double-Booking**: Serial binding mechanism

### Core Components

#### 1. **Token Layer (Hedera EVM)**
- **CO₂E Token**: ERC-20 compatible token (1 token = 1 kg CO₂e)
- **RetireSBT**: ERC-721 soulbound NFT for retirement receipts
- **Treasury Contract**: Multi-sig secure storage for tokenized credits
- **EVM Compatibility**: Works with MetaMask, WalletConnect, and standard web3 tools

#### 2. **Enhanced IPFS Layer (Pinata + Reclaim)**
- **Pinata Integration**: Enhanced IPFS storage with metadata and pinning
- **Reclaim Protocol**: Zero-knowledge proof verification for data authenticity
- **Certificate Verification**: Cryptographic proof of carbon retirement authenticity
- **Fallback IPFS**: Basic IPFS client for backwards compatibility

#### 3. **GameFi Engine**
- Virtual planet visualization with real-time growth based on real impact
- Eco-alliances (guilds) for team competition and collective action
- Achievement system with verified SBT badges
- Global and guild-specific leaderboards with verified CO₂ tracking

#### 4. **Verification System**
- **Hedera Consensus Service**: Immutable audit trail on HCS
- **Zero-Knowledge Proofs**: Reclaim Protocol for privacy-preserving verification
- **Anti-Double-Booking**: Serial binding prevents duplicate retirements
- **Registry Integration**: Connection to Verra, Gold Standard, and other registries

## 🚀 Getting Started

### Prerequisites
- **Node.js** >= 18.0.0
- **npm** >= 8.0.0
- **Wallet**: MetaMask or HashPack (EVM-compatible)
- **Hedera Account** with testnet/mainnet HBAR
- **Pinata Account** (for enhanced IPFS features)
- **Reclaim Protocol** (optional, for zero-knowledge verification)

### Installation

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

4. **Deploy smart contracts**
   ```bash
   # Deploy to Hedera testnet
   npm run hardhat:deploy:preview

   # Deploy to mainnet (when ready)
   npm run hardhat:deploy:main
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Environment Variables

Create a `.env.local` file with the following:

```bash
# Hedera Configuration
HEDERA_PRIVATE_KEY=your_private_key_here
HEDERA_ACCOUNT_ID=your_account_id_here
HEDERA_NETWORK=previewnet

# Contract Addresses (filled after deployment)
NEXT_PUBLIC_CO2E_TOKEN_ADDRESS=
NEXT_PUBLIC_RETIRE_SBT_ADDRESS=
NEXT_PUBLIC_TREASURY_ADDRESS=

# IPFS Configuration (Basic - fallback)
IPFS_PROJECT_ID=your_ipfs_project_id
IPFS_PROJECT_SECRET=your_ipfs_project_secret
IPFS_GATEWAY_URL=https://gateway.pinata.cloud
IPFS_API_URL=https://api.pinata.cloud

# Pinata Configuration (Enhanced IPFS)
NEXT_PUBLIC_PINATA_JWT=your_pinata_jwt_token
NEXT_PUBLIC_PINATA_GATEWAY=your_gateway.pinata.cloud

# Reclaim Protocol Configuration (Zero-Knowledge Verification)
RECLAIM_APP_ID=your_reclaim_app_id
RECLAIM_APP_SECRET=your_reclaim_app_secret

# EVM Wallet Configuration
NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID=your_walletconnect_project_id

# Feature Flags
ENABLE_GUILD_FEATURES=true
ENABLE_PLANET_3D=true
ENABLE_RECLAIM_VERIFICATION=true
ENABLE_PINATA_IPFS=true
```

### Required Services Setup

#### 1. Pinata (IPFS)
1. Create account at [Pinata](https://pinata.cloud/)
2. Generate API Key (JWT)
3. Add `NEXT_PUBLIC_PINATA_JWT` to environment variables

#### 2. Reclaim Protocol (Optional)
1. Create account at [Reclaim Protocol](https://reclaimprotocol.org/)
2. Create new application
3. Add `RECLAIM_APP_ID` and `RECLAIM_APP_SECRET` to environment variables

#### 3. Wallet Setup
1. Install [MetaMask](https://metamask.io/) or [HashPack](https://www.hashpack.app/)
2. Add Hedera network:
   - Network Name: Hedera {network}
   - RPC URL: https://{network}.hashio.io/api
   - Chain ID: 295 (mainnet), 296 (testnet), 297 (previewnet)
   - Currency Symbol: HBAR

## 📁 Project Structure

```
PlanetRise/
├── contracts/              # Smart contracts
│   ├── tokens/            # CO2E and SBT contracts
│   ├── scripts/           # Deployment scripts
│   └── interfaces/        # Contract interfaces
├── src/
│   ├── app/               # Next.js app router pages
│   ├── components/        # React components
│   ├── lib/               # Utilities and core logic
│   │   ├── hedera/        # Hedera integration
│   │   ├── ipfs/          # IPFS client
│   │   ├── wallet/        # Wallet connections
│   │   └── game/          # Game logic
│   └── types/             # TypeScript definitions
├── test/                  # Test files
├── docs/                  # Documentation
└── scripts/               # Build scripts
```

## 🔧 Development

### Available Scripts

```bash
# Development
npm run dev              # Start development server
npm run build            # Build for production
npm run start            # Start production server

# Smart Contracts
npm run hardhat:compile  # Compile contracts
npm run hardhat:test     # Run contract tests
npm run hardhat:deploy   # Deploy contracts

# Testing
npm run test             # Run all tests
npm run test:watch       # Run tests in watch mode
npm run test:coverage    # Generate coverage report

# Code Quality
npm run lint             # Run ESLint
npm run type-check       # Run TypeScript checks
```

### Smart Contract Development

1. **Write contracts** in `contracts/` directory
2. **Compile contracts**:
   ```bash
   npm run hardhat:compile
   ```
3. **Test contracts**:
   ```bash
   npm run hardhat:test
   ```
4. **Deploy contracts**:
   ```bash
   npm run hardhat:deploy:preview
   ```

### Frontend Development

1. **Component structure** follows atomic design principles
2. **State management** with Redux Toolkit
3. **Styling** with Tailwind CSS and custom design system
4. **Type safety** with TypeScript throughout

## 🧪 Testing

### Running Tests

```bash
# Run all tests
npm run test

# Run contract tests
npm run hardhat:test

# Run integration tests
npm run test:integration

# Run E2E tests
npm run test:e2e

# Generate coverage report
npm run test:coverage
```

## 📦 Deployment

### Frontend Deployment

```bash
# Build for production
npm run build

# Deploy to Vercel (recommended)
vercel --prod

# Deploy to Netlify
netlify deploy --prod --dir=.next
```

### Smart Contract Deployment

```bash
# Deploy to previewnet (testnet)
npm run hardhat:deploy:preview

# Deploy to mainnet
npm run hardhat:deploy:main

# Verify contracts on block explorer
npx hardhat verify --network mainnet CONTRACT_ADDRESS
```

## 🔐 Security

### Security Measures
- **Multi-sig Treasury**: Requires multiple signatures for critical operations
- **Role-based Access**: Granular permissions for different operations
- **Input Validation**: Comprehensive validation for all user inputs
- **Audit Trail**: Immutable logging via HCS
- **Regular Audits**: Smart contract and security audits

### Best Practices
- Never commit private keys or sensitive data
- Use environment variables for configuration
- Regular security audits and penetration testing
- Follow OWASP guidelines for web security

## 📊 Tokenomics

### CO₂E Token
- **Symbol**: CO2E
- **Type**: HRC-20 (Hedera)
- **Value**: 1 token = 1 kg CO₂e
- **Supply**: Dynamic based on verified carbon credits
- **Utility**: Carbon credit retirement, trading, GameFi mechanics

### RetireSBT
- **Type**: Soulbound NFT (HRC-721)
- **Purpose**: Retirement receipt and achievement badge
- **Features**: On-chain verification, GameFi integration
- **Uniqueness**: Each retirement creates a unique SBT

## 🛣️ Roadmap

### Phase 1: Foundation ✅
- [x] Smart contract development
- [x] Basic UI/UX
- [x] Wallet integration
- [x] IPFS integration

### Phase 2: Core Features 🚧
- [ ] Marketplace functionality
- [ ] Retirement flow
- [ ] Basic planet visualization
- [ ] SBT badge system

### Phase 3: GameFi Elements 📋
- [ ] Advanced planet graphics
- [ ] Guild system
- [ ] Leaderboards
- [ ] Achievement system

### Phase 4: Advanced Features 🔮
- [ ] Mobile app
- [ ] DAO governance
- [ ] Advanced analytics
- [ ] Corporate features

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](./CONTRIBUTING.md) for details.

### Development Workflow
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## 📞 Support

- **Documentation**: [docs.planetrise.io](https://docs.planetrise.io)
- **Discord**: [discord.gg/planetrise](https://discord.gg/planetrise)
- **Twitter**: [@PlanetRise_io](https://twitter.com/PlanetRise_io)
- **Email**: support@planetrise.io

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.

## 🙏 Acknowledgments

- **Hedera Team** - Excellent blockchain infrastructure
- **HashPack** - User-friendly wallet solution
- **Carbon Registries** - Verification and certification
- **OpenZeppelin** - Secure smart contract libraries
- **PlanetRise Community** - Ongoing support and feedback

---

<div align="center">

**Made with ❤️ for the planet**

*Every carbon credit retired makes a difference*

</div>