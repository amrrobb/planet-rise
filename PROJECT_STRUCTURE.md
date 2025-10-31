# PlanetRise Project Structure

## Complete Folder Structure

```
PlanetRise/
├── README.md
├── ARCHITECTURE.md
├── PROJECT_STRUCTURE.md
├── package.json
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
├── hardhat.config.js
├── .env.local
├── .env.example
├── .gitignore
│
├── contracts/                          # Hedera Smart Contracts & Scripts
│   ├── tokens/
│   │   ├── CO2EToken.sol              # CO₂E token implementation
│   │   ├── RetireSBT.sol              # SBT receipt token
│   │   └── Treasury.sol               # Treasury management
│   ├── scripts/
│   │   ├── deploy.ts                  # Deployment script
│   │   ├── mint-carbon.ts             # Tokenize carbon credits
│   │   ├── retire-carbon.ts           # Burn & create SBT
│   │   └── verify-attribution.ts      # Verification logic
│   ├── interfaces/
│   │   ├── ICarbonRegistry.sol        # Registry interface
│   │   ├── IRetireSBT.sol             # SBT interface
│   │   └── ITreasury.sol              # Treasury interface
│   └── libraries/
│       ├── SafeMath.sol               # Math operations
│       └── CarbonMath.sol             # Carbon-specific calculations
│
├── scripts/                           # Build & Deployment Scripts
│   ├── setup-hedera.ts               # Initial Hedera setup
│   ├── deploy-tokens.ts              # Token deployment
│   ├── seed-data.ts                  # Development data
│   └── verify-contracts.ts           # Contract verification
│
├── src/
│   ├── app/                          # Next.js 14 App Router
│   │   ├── layout.tsx                # Root layout
│   │   ├── page.tsx                  # Home page
│   │   ├── globals.css               # Global styles
│   │   ├── dashboard/
│   │   │   ├── page.tsx              # User dashboard
│   │   │   └── layout.tsx            # Dashboard layout
│   │   ├── marketplace/
│   │   │   ├── page.tsx              # Carbon marketplace
│   │   │   └── components/           # Marketplace components
│   │   ├── planet/
│   │   │   ├── page.tsx              # Virtual planet view
│   │   │   └── components/           # Planet components
│   │   ├── retire/
│   │   │   ├── page.tsx              # Retirement flow
│   │   │   └── components/           # Retirement components
│   │   ├── guilds/
│   │   │   ├── page.tsx              # Eco-alliances
│   │   │   └── components/           # Guild components
│   │   ├── audit/
│   │   │   ├── page.tsx              # Audit trail
│   │   │   └── components/           # Audit components
│   │   └── profile/
│   │       ├── page.tsx              # User profile
│   │       └── components/           # Profile components
│   │
│   ├── components/                   # Reusable React Components
│   │   ├── ui/                       # Base UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Loading.tsx
│   │   │   └── index.ts
│   │   ├── layout/                   # Layout components
│   │   │   ├── Header.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── WalletConnect.tsx     # HashPack integration
│   │   │   └── Navigation.tsx
│   │   ├── planet/                   # Planet visualization
│   │   │   ├── Planet3D.tsx          # 3D planet component
│   │   │   ├── Tree.tsx              # Tree/growth component
│   │   │   ├── ClimateEffects.tsx    # Weather/visual effects
│   │   │   └── PlanetStats.tsx       # Planet statistics
│   │   ├── carbon/                   # Carbon-related components
│   │   │   ├── CarbonCard.tsx        # Carbon credit display
│   │   │   ├── CarbonMarket.tsx      # Market interface
│   │   │   ├── RetirementFlow.tsx    # Retirement process
│   │   │   └── SBTDisplay.tsx        # SFT receipt display
│   │   ├── guilds/                   # Guild components
│   │   │   ├── GuildCard.tsx         # Guild display
│   │   │   ├── GuildLeaderboard.tsx  # Competition rankings
│   │   │   ├── GuildStats.tsx        # Guild statistics
│   │   │   └── JoinGuild.tsx         # Guild joining flow
│   │   └── audit/                    # Audit trail components
│   │       ├── AuditLog.tsx          # Transaction log
│   │       ├── ProofViewer.tsx       # Attestation viewer
│   │       ├── ImpactChart.tsx       # Impact visualization
│   │       └── VerificationBadge.tsx # Verification status
│   │
│   ├── lib/                          # Utilities & Core Logic
│   │   ├── hedera/                   # Hedera integration
│   │   │   ├── client.ts             # Hedera client setup
│   │   │   ├── tokens.ts             # Token operations
│   │   │   ├── contracts.ts          # Contract interactions
│   │   │   ├── hcs.ts                # HCS logging
│   │   │   └── mirror.ts             # Mirror node queries
│   │   ├── carbon/                   # Carbon credit logic
│   │   │   ├── registry.ts           # Registry integration
│   │   │   ├── verification.ts       # Verification logic
│   │   │   ├── calculations.ts       # Carbon math
│   │   │   └── types.ts              # Type definitions
│   │   ├── game/                     # Game logic
│   │   │   ├── planet-engine.ts      # Planet growth logic
│   │   │   ├── guild-system.ts       # Guild mechanics
│   │   │   ├── achievements.ts       # Achievement system
│   │   │   ├── leaderboard.ts        # Ranking logic
│   │   │   └── rewards.ts            # Reward calculations
│   │   ├── ipfs/                     # IPFS integration
│   │   │   ├── client.ts             # IPFS client setup
│   │   │   ├── schemas.ts            # Data schemas
│   │   │   ├── pinning.ts            # Pin management
│   │   │   └── retrieval.ts          # Data retrieval
│   │   ├── wallet/                   # Wallet integration
│   │   │   ├── hashpack.ts           # HashPack connection
│   │   │   ├── metamask.ts           # MetaMask integration
│   │   │   ├── wallet-utils.ts       # Wallet utilities
│   │   │   └── transaction-builder.ts # Transaction building
│   │   ├── utils/                    # General utilities
│   │   │   ├── constants.ts          # App constants
│   │   │   ├── formatters.ts         # Data formatting
│   │   │   ├── validators.ts         # Input validation
│   │   │   ├── helpers.ts            # Helper functions
│   │   │   └── animations.ts         # Animation configs
│   │   └── hooks/                    # Custom React hooks
│   │       ├── useWallet.ts          # Wallet connection
│   │       ├── useCarbon.ts          # Carbon credit operations
│   │       ├── usePlanet.ts          # Planet state
│   │       ├── useGuilds.ts          # Guild interactions
│   │       ├── useAudit.ts           # Audit trail
│   │       └── useNotifications.ts   # Notification system
│   │
│   ├── store/                        # State Management
│   │   ├── index.ts                  # Store configuration
│   │   ├── slices/                   # Redux slices
│   │   │   ├── walletSlice.ts        # Wallet state
│   │   │   ├── carbonSlice.ts        # Carbon credit state
│   │   │   ├── planetSlice.ts        # Planet state
│   │   │   ├── guildSlice.ts         # Guild state
│   │   │   └── uiSlice.ts            # UI state
│   │   └── middleware/               # Custom middleware
│   │       ├── persistMiddleware.ts  # State persistence
│   │       └── cacheMiddleware.ts    # Data caching
│   │
│   ├── data/                         # Static Data & Mocks
│   │   ├── carbon-projects.json      # Sample carbon projects
│   │   ├── guilds.json               # Sample guilds
│   │   ├── achievements.json         # Achievement definitions
│   │   └── mock-data.ts              # Development mocks
│   │
│   ├── styles/                       # Styling
│   │   ├── globals.css               # Global styles
│   │   ├── components.css            # Component-specific styles
│   │   └── animations.css            # Animation keyframes
│   │
│   └── types/                        # TypeScript Type Definitions
│       ├── hedera.ts                 # Hedera types
│       ├── carbon.ts                 # Carbon credit types
│       ├── game.ts                   # Game system types
│       ├── api.ts                    # API response types
│       └── common.ts                 # Common types
│
├── public/                           # Static Assets
│   ├── icons/                        # App icons
│   ├── images/                       # Images and graphics
│   │   ├── planet/                   # Planet textures
│   │   ├── trees/                    # Tree models
│   │   └── badges/                   # Achievement badges
│   ├── audio/                        # Sound effects
│   └── models/                       # 3D models
│
├── test/                             # Testing
│   ├── unit/                         # Unit tests
│   │   ├── contracts/                # Contract tests
│   │   ├── lib/                      # Library tests
│   │   └── components/               # Component tests
│   ├── integration/                  # Integration tests
│   │   ├── hedera.test.ts            # Hedera integration
│   │   ├── wallet.test.ts            # Wallet tests
│   │   └── carbon.test.ts            # Carbon flow tests
│   └── e2e/                          # End-to-end tests
│       ├── user-flow.test.ts         # Complete user journey
│       └── carbon-retire.test.ts     # Retirement flow
│
├── docs/                             # Documentation
│   ├── api/                          # API documentation
│   ├── contracts/                    # Contract docs
│   ├── deployment/                   # Deployment guides
│   └── user-guide/                   # User documentation
│
├── scripts/                          # Build & Deploy Scripts
│   ├── build.sh                      # Production build
│   ├── deploy.sh                     # Deployment script
│   ├── test.sh                       # Testing script
│   └── setup.sh                      # Environment setup
│
└── infrastructure/                   # Infrastructure as Code
    ├── terraform/                    # AWS/Cloud setup
    ├── docker/                       # Docker configurations
    └── github-actions/               # CI/CD workflows
```

## Key Architecture Principles

### 1. Modular Design
- **Separation of Concerns**: Clear boundaries between UI, logic, and data
- **Reusable Components**: Modular React components for consistency
- **Service Layer**: Abstracted blockchain and external service interactions

### 2. Type Safety
- **Full TypeScript**: End-to-end type safety
- **Strict Interfaces**: Well-defined contracts between modules
- **Generic Types**: Flexible and reusable type definitions

### 3. Scalability
- **Component Library**: Consistent UI/UX across the platform
- **State Management**: Efficient state handling with Redux Toolkit
- **Caching Strategy**: Optimized data fetching and storage

### 4. Security
- **Environment Variables**: Secure configuration management
- **Input Validation**: Comprehensive input sanitization
- **Wallet Security**: Non-custodial wallet integration

### 5. Performance
- **Code Splitting**: Optimized bundle sizes
- **Lazy Loading**: On-demand component loading
- **Image Optimization**: Efficient asset management

## Development Workflow

### 1. Local Development
```bash
npm run dev          # Start development server
npm run test         # Run test suite
npm run lint         # Code quality checks
npm run type-check   # TypeScript validation
```

### 2. Smart Contract Development
```bash
npx hardhat compile  # Compile contracts
npx hardhat test     # Run contract tests
npx hardhat deploy   # Deploy to testnet
```

### 3. Production Build
```bash
npm run build        # Build for production
npm run start        # Start production server
npm run analyze      # Bundle analysis
```

## Data Flow Patterns

### 1. User Interaction Flow
```
User Action → Component → Hook/Service → Hedera API → State Update → UI Re-render
```

### 2. Carbon Retirement Flow
```
Select Credits → Build Transaction → User Sign → Hedera Execute → HCS Log → SBT Mint → Planet Update
```

### 3. Game State Flow
```
Carbon Retire → Calculate Impact → Update Planet → Award SBTs → Refresh Leaderboard
```

## Integration Points

### 1. Hedera Network
- **Token Service**: CO₂E and SBT tokens
- **Consensus Service**: Audit logging
- **Mirror Node**: Historical data
- **Smart Contracts**: Custom business logic

### 2. External Services
- **Carbon Registries**: Verification data
- **IPFS**: Decentralized storage
- **Wallet Providers**: User wallets
- **Analytics**: Usage tracking

### 3. Frontend Libraries
- **Next.js**: React framework
- **Tailwind CSS**: Styling
- **Framer Motion**: Animations
- **Redux Toolkit**: State management
- **React Query**: Data fetching