# 🚀 PlanetRise AI Services Prompt - Complete UI Overhaul

## 📋 Project Context

**PlanetRise** is a revolutionary **Real World Assets (RWA) + GameFi** platform built on the **Hedera blockchain** that transforms carbon credit retirement into an engaging gamified experience. Users can tokenize verified carbon credits, trade them on our marketplace, and retire them to grow their virtual planets while earning unique rewards.

## 🎯 What We Need

We need to completely overhaul our current web dashboard to match the **premium mobile gaming interface** shown in the reference images. The current implementation works functionally but lacks the visual polish and gaming aesthetics required for a modern GameFi application.

## 🖼️ Reference Images Analysis

### Reference 1: Mobile Gaming Interface (`ui-game.png`)
**Key Features to Replicate:**
- **3D Rendered Planet**: High-quality sphere with realistic lighting, atmospheric glow, and dynamic shadows
- **Mobile-First Layout**: Bottom navigation bar, card-based interface, swipe-friendly design
- **Premium Visual Effects**: Particle systems, lens flares, sophisticated gradient overlays
- **Gaming Typography**: Bold, hierarchical text with perfect spacing and shadows
- **Interactive Elements**: Progress bars, achievement badges, level indicators
- **Color Scheme**: Deep space blues/purples with vibrant green accent colors
- **Glass Morphism**: Advanced blur effects with realistic refraction

### Reference 2: PlanetRise Logo (`logo.png`)
**Logo Requirements:**
- Modern, clean typography
- Planet/earth integration
- Professional gaming aesthetic
- Scalable for mobile and desktop

### Reference 3: Earth Logo (`logo-earth.png`)
**Planet Visualization Requirements:**
- Photorealistic earth rendering
- Atmosphere glow effects
- Dynamic lighting/shadows
- 3D sphere geometry

## 🏗️ Current Codebase Architecture

### Technology Stack
- **Frontend**: Next.js 14 + TypeScript + Tailwind CSS
- **Blockchain**: Hedera Hashgraph (EVM-compatible)
- **Smart Contracts**: Solidity (ERC-20 CO2E token, ERC-721 RetireSBT)
- **NFT/SBT System**: Soulbound tokens for achievements and retirement receipts
- **Wallet**: MetaMask, HashPack integration
- **State Management**: Redux Toolkit + custom React hooks

### Current Components Structure
```
src/
├── app/                          # Next.js 14 App Router
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Home page
│   ├── globals.css               # Global styles
│   ├── dashboard/                # User dashboard
│   ├── marketplace/              # Carbon marketplace
│   ├── planet/                   # Virtual planet view
│   ├── retire/                   # Retirement flow
│   ├── guilds/                   # Eco-alliances
│   ├── audit/                    # Audit trail
│   └── profile/                  # User profile
│
├── components/                   # Reusable React Components
│   ├── ui/                       # Base UI components (Button, Card, Modal, etc.)
│   ├── layout/                   # Layout components (Header, Navigation, WalletConnect)
│   ├── planet/                   # Planet visualization (Planet3D, Tree, ClimateEffects)
│   ├── carbon/                   # Carbon-related (CarbonCard, RetirementFlow, SBTDisplay)
│   ├── guilds/                   # Guild components (GuildCard, Leaderboard)
│   └── audit/                    # Audit trail (AuditLog, VerificationBadge)
│
├── lib/                          # Utilities & Core Logic
│   ├── hedera/                   # Hedera integration (client, tokens, contracts, HCS)
│   ├── carbon/                   # Carbon credit logic (registry, verification)
│   ├── game/                     # Game logic (planet-engine, achievements, rewards)
│   ├── ipfs/                     # IPFS integration (client, schemas, pinning)
│   ├── wallet/                   # Wallet integration (hashpack, metamask)
│   ├── utils/                    # General utilities (constants, formatters)
│   └── hooks/                    # Custom React hooks (useWallet, useCarbon, usePlanet)
│
├── store/                        # State Management (Redux Toolkit)
│   ├── slices/                   # Redux slices (wallet, carbon, planet, guild, ui)
│   └── middleware/               # Custom middleware (persist, cache)
│
├── data/                         # Static Data & Mocks
│   ├── carbon-projects.json      # Sample carbon projects
│   ├── guilds.json               # Sample guilds
│   └── achievements.json         # Achievement definitions
│
├── types/                        # TypeScript Type Definitions
│   ├── hedera.ts                 # Hedera types
│   ├── carbon.ts                 # Carbon credit types
│   ├── game.ts                   # Game system types
│   └── common.ts                 # Common types
│
└── PlanetRiseDashboard.tsx      # Main dashboard component (NEEDS COMPLETE REDESIGN)
```

### Architecture Principles (Current Implementation)
- **Modular Design**: Clear separation between UI, logic, and data
- **Type Safety**: Full TypeScript with strict interfaces
- **Scalability**: Component library and Redux Toolkit state management
- **Security**: Environment variables and non-custodial wallet integration
- **Performance**: Code splitting and lazy loading

### Development Workflow (Current Setup)
```bash
npm run dev          # Start development server
npm run test         # Run test suite
npm run lint         # Code quality checks
npm run build        # Build for production
```

### Data Flow Patterns (How Current System Works)
- **User Interaction**: Component → Hook/Service → Hedera API → State Update → UI Re-render
- **Carbon Retirement**: Select Credits → Build Transaction → User Sign → Hedera Execute → HCS Log → SBT Mint → Planet Update
- **Game State**: Carbon Retire → Calculate Impact → Update Planet → Award SBTs → Refresh Leaderboard

### Integration Points (Current System)
- **Hedera Network**: Token Service (CO₂E and SBT), Consensus Service (audit logging), Smart Contracts (business logic)
- **External Services**: Carbon Registries (verification), IPFS (storage), Wallet Providers (user wallets)
- **Frontend Libraries**: Next.js (React framework), Tailwind CSS (styling), Redux Toolkit (state management)

### Current Functional Features (Working)
- ✅ **Hedera Integration**: Real contract connections on previewnet
- ✅ **Wallet Connection**: MetaMask/HashPack wallet connectivity
- ✅ **Balance Checking**: Real HBAR and CO2E token balances
- ✅ **Carbon Retirement**: Functional retirement simulation
- ✅ **Smart Contract Interaction**: Deployed contracts integrated

### Current UI Issues (Need Fixing)
- ❌ **Basic CSS Planet**: Simple animations, not 3D rendered
- ❌ **Desktop Layout**: Not mobile-optimized gaming interface
- ❌ **Basic Effects**: Simple glassmorphism, no advanced particles
- ❌ **System Typography**: Standard fonts, no gaming hierarchy
- ❌ **Web Components**: Traditional React components, not gaming-focused

## 🎮 Target UI Requirements

### 1. **3D Planet Visualization**
```typescript
// Current: Simple CSS planet
<div className="w-32 h-32 rounded-full bg-gradient-to-b from-green-400 to-blue-500 animate-pulse"></div>

// Needed: 3D rendered planet with
- Three.js or React Three Fiber implementation
- Realistic earth texture mapping
- Dynamic lighting system
- Atmospheric glow effects
- Rotation animations
- Growth state visualization
```

### 2. **Mobile Gaming Layout**
```typescript
// Convert current desktop layout to:
- Bottom navigation bar (5 icons: Home, Planet, Market, Badges, Profile)
- Card-based content organization
- Swipe gesture support
- Mobile-optimized touch targets
- Safe area handling for notched devices
```

### 3. **Premium Visual Effects**
```typescript
// Replace basic effects with:
- Advanced particle systems (floating carbon credits, stars)
- Lens flare effects around planet
- Sophisticated gradient overlays
- Micro-interactions on all interactive elements
- Smooth page transitions
- Loading animations with 3D effects
```

### 4. **Gaming Typography System**
```typescript
// Replace current fonts with:
- Custom gaming fonts (Inter/Poppins bold weights)
- Text shadows and outlines
- Perfect hierarchy (H1-H6 with consistent spacing)
- Animated text effects for important elements
- Color-coded text for different states
```

## 🎨 Specific Page & Component Redesigns

### App Router Pages (Complete Mobile Gaming Overhaul)

#### 1. **Main Dashboard** (`src/app/page.tsx` + `PlanetRiseDashboard.tsx`)
**Current Issues:**
- Basic glass cards with simple backdrop-blur
- Static planet visualization
- Generic buttons and interactions
- Desktop-first layout

**Required Upgrades:**
- 3D planet as central focal point
- Mobile-first responsive grid
- Premium card designs with advanced effects
- Gaming-style buttons with hover states
- Interactive planet with growth animations

#### 2. **Planet View** (`src/app/planet/page.tsx`)
**Requirements:**
- Full-screen 3D planet visualization
- Interactive planet controls (rotation, zoom)
- Real-time growth visualization
- Atmospheric effects and weather systems
- Planet statistics and health metrics

#### 3. **Marketplace** (`src/app/marketplace/page.tsx`)
**Requirements:**
- Card-based carbon credit listings
- Advanced filtering and search
- Real-time pricing updates
- Mobile-optimized marketplace interface
- Quick buy/sell actions with gaming aesthetics

#### 4. **Badges/Profile** (`src/app/profile/page.tsx`)
**Requirements:**
- 3D achievement gallery
- SBT collection showcase
- Leaderboard integration
- Social sharing capabilities
- Profile customization options

### Main Dashboard Component (`PlanetRiseDashboard.tsx`)
**Current Issues:**
- Basic glass cards with simple backdrop-blur
- Static planet visualization
- Generic buttons and interactions

**Required Upgrades:**
- 3D planet as central focal point
- Mobile-first responsive grid
- Premium card designs with advanced effects
- Gaming-style buttons with hover states
- Interactive planet with growth animations

### Navigation System
**Current Issues:**
- Basic top navigation bar
- No mobile optimization

**Required Upgrades:**
- Bottom tab navigation (mobile gaming standard)
- **5 Main Tabs**: Home, Planet, Market, Badges, Profile
- Icon-based navigation with labels
- Active state indicators
- Smooth tab transitions
- Badge notifications for achievements and marketplace updates

### Balance Display
**Current Issues:**
- Simple text display
- No visual hierarchy

**Required Upgrades:**
- Gaming-style balance cards
- Animated number transitions
- Token icons with 3D effects
- Color-coded balance types (HBAR, CO2E)

### Action Buttons
**Current Issues:**
- Basic gradient buttons
- No gaming aesthetics

**Required Upgrades:**
- Gaming-style action buttons
- Hover and press animations
- Icon integration
- Loading states with effects
- Success/failure feedback animations

### NFT/SBT Display System (NEW COMPONENT)
**Requirements:**
- **Achievement Gallery**: Grid layout showcasing earned SBTs with 3D effects
- **Badge Carousel**: Horizontal scrollable collection of achievement badges
- **NFT Detail View**: Full-screen SBT viewer with rotation and metadata
- **Minting Animation**: Visual effects when new SBT is earned
- **Rarity Indicators**: Visual markers for different achievement tiers

**Technical Requirements:**
```typescript
// New components needed:
- <AchievementGallery /> - Main SBT collection display
- <NFTBadge /> - Individual 3D rotating badge
- <MintingAnimation /> - SBT creation effects
- <RarityIndicator /> - Visual rarity markers
- <VerificationBadge /> - On-chain verification display
```

### Marketplace System (FUTURE-PROOF DESIGN)
**Requirements:**
- **Carbon Credit Marketplace**: Trading interface for verified carbon credits
- **NFT Marketplace**: Secondary market for SBTs (if transferable in future)
- **Browse/Grid View**: Card-based layout for available carbon credits
- **Filter & Search**: Advanced filtering by project type, vintage, certification
- **Transaction History**: Visual timeline of all marketplace activities

**Technical Requirements:**
```typescript
// Future components needed:
- <MarketplaceGrid /> - Main marketplace browse interface
- <CarbonCreditCard /> - Individual credit listing with details
- <FilterPanel /> - Advanced search and filtering
- <TransactionHistory /> - Visual activity timeline
- <PurchaseFlow /> - Multi-step buying process
- <ListingCreation /> - Create new carbon credit listings
```

**Marketplace UI Features:**
- **Card-based Listings**: Rich preview cards with project details
- **Real-time Pricing**: Dynamic price updates with charts
- **Verification Badges**: Visual indicators for certified credits
- **Quick Actions**: Buy/Sell buttons with confirmation flows
- **Mobile Optimization**: Touch-friendly marketplace interface

## 🛠️ Technical Implementation Requirements

### 1. **3D Rendering Integration**
```typescript
// Required dependencies:
- @react-three/fiber (React renderer for Three.js)
- @react-three/drei (Three.js helpers for React)
- three (3D library)
// Planet implementation with:
- Realistic earth textures
- Dynamic lighting
- Atmospheric effects
- Growth state animations
```

### 2. **Animation System**
```typescript
// Required dependencies:
- framer-motion (Advanced animations)
- gsap (Professional animation library)
// Implement:
- Page transitions
- Micro-interactions
- Loading animations
- Success/failure states
```

### 3. **Mobile Optimization**
```typescript
// Required implementation:
- Responsive design with mobile-first approach
- Touch gesture handling
- Safe area support
- Performance optimization for mobile devices
- PWA capabilities
```

### 4. **Visual Effects Library**
```typescript
// Required dependencies:
- @react-spring (Physics-based animations)
- particles-bg (Particle systems)
// Implement:
- Background particle effects
- Glow and bloom effects
- Advanced gradients
- Interactive hover states
```

## 🎯 Key Features to Highlight

### Blockchain Integration (Keep Functional)
- Hedera wallet connection (MetaMask/HashPack)
- Real-time balance display
- CO2E token transactions
- Carbon retirement flow
- Smart contract interaction

### GameFi Elements (Add/Enhance)
- Planet growth visualization based on real carbon retirement
- Achievement badges (SBT integration)
- Progress tracking and level system
- Interactive planet states
- Reward animations

### NFT/SBT System (Critical for GameFi)
**RetireSBT - Soulbound Achievement NFTs:**
- **Retirement Certificates**: Each carbon retirement mints unique SBT NFT
- **Achievement Badges**: Milestone-based soulbound tokens (100kg, 1 ton, 10 tons retired)
- **Eco-Alliance Badges**: Guild membership SBTs with special privileges
- **Leaderboard NFTs**: Top performers receive exclusive soulbound tokens
- **Seasonal Rewards**: Limited-time event SBTs with special visual effects

**NFT Visual Requirements:**
- **3D Badge Display**: Interactive 3D NFT showcase with rotation
- **Collection Gallery**: Grid layout for earned SBTs with rarity indicators
- **Badge Effects**: Particle effects, glow animations, and sound feedback
- **Verification System**: On-chain verification display with QR codes
- **Share Functionality**: Social sharing of earned achievements

**SBT Integration in UI:**
- **Profile Section**: Display earned SBTs as achievement badges
- **Planet Customization**: Unlock planet skins/effects based on SBT ownership
- **Leaderboard Integration**: Show SBT count/rank in competitive displays
- **Retirement Confirmation**: Visual SBT minting animation after carbon retirement
- **Marketplace Preview**: Future-proof design for potential SBT marketplace

### Premium UX (Complete Overhaul)
- Mobile-first gaming interface
- 3D planet visualization
- Advanced visual effects
- Professional typography
- Smooth animations and transitions

## 📱 Mobile Gaming Standards

### Navigation Pattern
- Bottom tab bar (5 tabs max)
- Gesture-based navigation
- Haptic feedback support
- Quick access actions

### Visual Hierarchy
- Bold, contrasting elements
- Clear CTAs with gaming aesthetics
- Status indicators and badges
- Progress visualization

### Performance Requirements
- 60fps animations
- Optimized 3D rendering
- Fast load times
- Smooth scrolling
- Responsive touch interactions

## 🎨 Design System Requirements

### Color Palette (Based on Reference)
```css
/* Primary Colors */
--space-blue: #0F172A;      /* Deep space background */
--cosmic-purple: #7C3AED;   /* Accent purple */
--nebula-pink: #EC4899;     /* Accent pink */
--earth-green: #10B981;     /* Success/earth green */
--stellar-yellow: #F59E0B;  /* Warning/highlight */

/* Glass Effect Colors */
--glass-bg: rgba(255, 255, 255, 0.1);
--glass-border: rgba(255, 255, 255, 0.2);
--glass-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
```

### Typography System
```css
/* Gaming Fonts */
--font-primary: 'Inter', system-ui, sans-serif;
--font-display: 'Poppins', sans-serif;

/* Font Weights */
--weight-bold: 700;
--weight-semibold: 600;
--weight-medium: 500;
--weight-normal: 400;

/* Text Effects */
--text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
--text-outline: 1px solid rgba(255, 255, 255, 0.2);
```

## 🚀 Deliverables Required

### 1. **Complete UI Component Library**
- Redesigned dashboard component
- 3D planet component
- Mobile navigation system (5 tabs: Home, Planet, Market, Badges, Profile)
- Premium card components
- Gaming-style buttons
- Typography system
- **NFT/SBT Display System** (Achievement Gallery, 3D Badges, Minting Animations)
- **Marketplace Components** (Future-proof design for carbon credit trading)

### 2. **Responsive Implementation**
- Mobile-first design (320px - 768px)
- Tablet adaptation (768px - 1024px)
- Desktop support (1024px+)
- PWA capabilities

### 3. **Animation Package**
- Page transitions
- Micro-interactions
- Loading animations
- Success/failure states
- Planet growth animations

### 4. **Integration Guide**
- Component documentation
- Integration with existing Hedera functionality
- Performance optimization guidelines
- Mobile deployment instructions

## 💰 Budget & Timeline Considerations

### AI Services Budget Estimate
- **v0.dev**: $20/month (component generation)
- **Midjourney**: $30/month (asset generation)
- **RunwayML**: $12/month (video/animations)
- **Total**: ~$60/month for premium AI tools

### Development Timeline
- **Week 1**: 3D planet development and integration
- **Week 2**: Mobile layout and navigation system
- **Week 3**: Visual effects and animations
- **Week 4**: Integration, testing, and optimization

## 🎯 Success Metrics

### Visual Quality
- Match reference image quality 90%+
- 60fps animations on mobile devices
- Professional gaming aesthetic

### User Experience
- Mobile-first responsive design
- Intuitive gaming interface
- Smooth interactions and transitions

### Technical Performance
- Load time < 3 seconds
- 60fps animations maintained
- Cross-device compatibility

---

## 📞 Additional Notes

**Current Status**: The backend blockchain functionality is fully working and integrated with Hedera previewnet. All smart contracts are deployed and functional. We specifically need UI/UX expertise to transform this into a premium mobile gaming experience.

**Priority**: Mobile gaming interface quality is the highest priority. The blockchain functionality is solid and should be preserved while upgrading the visual presentation.

**Reference Quality**: We want to match the exact visual quality and aesthetic shown in the reference images - this is a premium GameFi application, not a basic DeFi dashboard.