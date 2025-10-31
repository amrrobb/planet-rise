# 🌍 PlanetRise UI Components

## 🎯 Core Components Overview

This document outlines all the essential UI components needed for the PlanetRise frontend, including React components, visual designs, and interactive elements.

## 🌍 Planet Visualization System

### **PlanetHealth Component**
```typescript
interface PlanetHealthProps {
  health: number; // 0-100
  animated?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showDetails?: boolean;
}

// Features:
// - 3D rotating planet with health gradient
// - Particle effects for CO2e absorption
// - Real-time health updates
// - Interactive hover states showing statistics
// - Tree growth visualization on surface
// - Atmospheric glow effect based on health level
```

### **TreeGrowth Component**
```typescript
interface TreeGrowthProps {
  co2eRetired: number; // Total kg CO2e retired
  treeCount: number;
  animated?: boolean;
  density?: 'low' | 'medium' | 'high';
}

// Features:
// - Dynamic tree generation based on CO2e amount
// - Different tree species based on project type
// - Seasonal variations (spring growth, autumn colors)
// - Wind animation and physics
// - Click interaction for tree details
// - Progressive growth animation
```

## 📊 Data Dashboard Components

### **CarbonMetrics Card**
```typescript
interface CarbonMetricsProps {
  totalRetired: number;
  monthlyAverage: number;
  projectCount: number;
  verificationRate: number;
  timeRange?: '7d' | '30d' | '90d' | '1y';
}

// Features:
// - Animated number counters
// - Progress rings for goals
// - Trend indicators (up/down arrows)
// - Sparkline mini charts
// - Real-time data updates
// - Hover tooltips with details
```

### **ProjectExplorer Component**
```typescript
interface ProjectExplorerProps {
  projects: CarbonProject[];
  filters?: ProjectFilters;
  viewMode?: 'grid' | 'list' | 'map';
  sortBy?: 'newest' | 'impact' | 'verified' | 'price';
}

// Features:
// - Interactive project cards with hover effects
// - Map view showing global project locations
// - Advanced filtering system
// - Search functionality with autocomplete
// - Pagination and infinite scroll
// - Favorite/bookmark system
```

## 🎮 Gamification Components

### **AchievementSystem Component**
```typescript
interface AchievementSystemProps {
  achievements: Achievement[];
  unlockedAchievements: string[];
  showProgress?: boolean;
  animateOnUnlock?: boolean;
}

// Features:
// - Animated badge unlocking
// - Progress tracking for each achievement
// - Rarity indicators (common, rare, epic, legendary)
// - Social sharing of achievements
// - Achievement categories (environmental, social, technical)
// - Leaderboard integration
```

### **GuildDashboard Component**
```typescript
interface GuildDashboardProps {
  guild: Guild;
  memberRank: number;
  guildRankings: GuildRanking[];
  showCompetition?: boolean;
}

// Features:
// - Guild member list with roles
// - Contribution tracking charts
- Guild vs guild competitions
- Resource pooling interface
- Guild achievement showcase
- Join/create guild modals
```

## 🔗 Wallet & Transaction Components

### **WalletConnect Component**
```typescript
interface WalletConnectProps {
  supportedWallets: Wallet[];
  onConnect: (wallet: Wallet) => void;
  onDisconnect: () => void;
  network: 'previewnet' | 'testnet' | 'mainnet';
}

// Features:
- Multi-wallet support (MetaMask, HashPack, WalletConnect)
- QR code scanning for mobile wallets
- Network switching with confirmation
- Balance display with token breakdown
- Transaction history with status tracking
- Gas fee estimation and settings
```

### **CarbonRetirement Component**
```typescript
interface CarbonRetirementProps {
  availableProjects: CarbonProject[];
  userBalance: number;
  onRetire: (params: RetirementParams) => void;
  showPreview?: boolean;
}

// Features:
- Step-by-step retirement wizard
- Real-time cost calculation
- Certificate preview generation
- Dedication message customization
- Impact visualization (trees saved, CO2e reduction)
- Transaction confirmation with details
```

## 📋 Audit & Verification Components

### **AuditTrail Component**
```typescript
interface AuditTrailProps {
  transactionId: string;
  hcsTopicId: string;
  showRawData?: boolean;
  expandable?: boolean;
}

// Features:
- Real-time HCS message feed
- Transaction verification interface
- Certificate authenticity checker
- Public/private audit toggle
- QR code generation for sharing
- Export audit reports (PDF, JSON)
```

### **VerificationBadge Component**
```typescript
interface VerificationBadgeProps {
  status: 'verified' | 'pending' | 'rejected';
  verificationType: 'project' | 'retirement' | 'certificate';
  details?: VerificationDetails;
  showTimestamp?: boolean;
}

// Features:
- Animated verification status changes
- Click to view full verification details
- ZK proof visualization
- Third-party verification links
- Fraud detection indicators
- Trust score display
```

## 🎨 UI/UX Enhancement Components

### **LoadingStates Component**
```typescript
interface LoadingStatesProps {
  type: 'planet' | 'transaction' | 'data' | 'verification';
  message?: string;
  progress?: number;
  showCancel?: boolean;
}

// Features:
- Contextual loading animations
- Progress indicators with ETA
- Skeleton screens for data loading
- Planet breathing animation during transactions
- Cancelable operations with confirmation
```

### **NotificationSystem Component**
```typescript
interface NotificationSystemProps {
  notifications: Notification[];
  position?: 'top-right' | 'bottom-right' | 'top-center';
  autoHide?: boolean;
  soundEnabled?: boolean;
}

// Features:
- Multiple notification types (success, warning, error, info)
- Stack management with auto-dismiss
- Sound effects for different notification types
- Action buttons within notifications
- Persistent storage of notification history
```

## 📱 Responsive Layout Components

### **DashboardLayout Component**
```typescript
interface DashboardLayoutProps {
  children: React.ReactNode;
  sidebar?: boolean;
  mobileMenu?: boolean;
  theme?: 'light' | 'dark' | 'auto';
}

// Features:
- Adaptive sidebar for desktop/tablet/mobile
- Collapsible widget panels
- Drag-and-drop dashboard customization
- Responsive grid system
- Touch-friendly mobile navigation
- Offline mode indicator
```

### **MobileOptimized Components**
```typescript
// Mobile-specific features:
- Swipe gestures for navigation
- Bottom sheet modals
- Pull-to-refresh functionality
- Touch-optimized buttons and targets
- Mobile-first form inputs
- Haptic feedback support
```

## 🔊 Interactive Elements

### **SoundEffects Component**
```typescript
interface SoundEffectsProps {
  enabled: boolean;
  volume: number;
  sounds: {
    transaction: string;
    achievement: string;
    notification: string;
    navigation: string;
  };
}

// Features:
- Contextual sound effects
- Volume controls with presets
- Sound theme selection (nature, tech, minimal)
- Mute toggle with persistence
- Audio visualization option
```

### **AnimationEngine Component**
```typescript
interface AnimationEngineProps {
  animations: AnimationConfig[];
  performanceMode?: 'high' | 'medium' | 'low';
  reducedMotion?: boolean;
}

// Features:
- Performance-optimized animations
- Respect for user's motion preferences
- Staggered animations for lists
- Physics-based interactions
- Particle systems for celebrations
- Micro-interactions for all UI elements
```

## 🎯 Specialized Components

### **CarbonCalculator Component**
```typescript
interface CarbonCalculatorProps {
  activities: CarbonActivity[];
  onCalculate: (result: CarbonFootprint) => void;
  showComparisons?: boolean;
}

// Features:
- Lifestyle carbon footprint calculator
- Real-time calculation updates
- Visual impact comparisons
- Suggestion system for reduction
- Integration with retirement system
- Social sharing of results
```

### **EducationHub Component**
```typescript
interface EducationHubProps {
  modules: EducationalModule[];
  userProgress: LearningProgress;
  certification?: boolean;
}

// Features:
- Interactive learning modules
- Progress tracking with rewards
- Quiz system with immediate feedback
- Certification upon completion
- Gamified learning paths
- Community discussion integration
```

## 🌐 Accessibility Components

### **AccessibilityHelper Component**
```typescript
interface AccessibilityHelperProps {
  highContrast?: boolean;
  largeText?: boolean;
  screenReader?: boolean;
  keyboardOnly?: boolean;
}

// Features:
- Multiple accessibility profiles
- One-click accessibility settings
- Screen reader optimization
- Keyboard navigation enhancements
- Focus management
- Alternative text for all visual content
```

## 🎨 Theme System

### **ThemeProvider Component**
```typescript
interface ThemeProviderProps {
  theme: 'light' | 'dark' | 'nature' | 'tech';
  customColors?: ColorPalette;
  animationsEnabled?: boolean;
}

// Features:
- Multiple theme presets
- Custom color palette creation
- Theme persistence across sessions
- Smooth theme transitions
- Accessibility-focused themes
- Brand-consistent theming
```

---

## 📁 Component File Structure

```
src/components/
├── planet/
│   ├── PlanetHealth.tsx
│   ├── TreeGrowth.tsx
│   ├── PlanetEffects.tsx
│   └── PlanetControls.tsx
├── dashboard/
│   ├── CarbonMetrics.tsx
│   ├── ProjectExplorer.tsx
│   ├── RetirementHistory.tsx
│   └── ImpactCharts.tsx
├── gamification/
│   ├── AchievementSystem.tsx
│   ├── GuildDashboard.tsx
│   ├── Leaderboard.tsx
│   └── ProgressTracker.tsx
├── wallet/
│   ├── WalletConnect.tsx
│   ├── TransactionHistory.tsx
│   ├── BalanceDisplay.tsx
│   └── GasSettings.tsx
├── transactions/
│   ├── CarbonRetirement.tsx
│   ├── CertificatePreview.tsx
│   ├── ImpactVisualization.tsx
│   └── ConfirmationModal.tsx
├── verification/
│   ├── AuditTrail.tsx
│   ├── VerificationBadge.tsx
│   ├── ZKProofDisplay.tsx
│   └── CertificateAuthenticity.tsx
├── ui/
│   ├── LoadingStates.tsx
│   ├── NotificationSystem.tsx
│   ├── Modals.tsx
│   └── Forms.tsx
└── layout/
    ├── DashboardLayout.tsx
    ├── MobileNavigation.tsx
    ├── Sidebar.tsx
    └── ResponsiveGrid.tsx
```

This comprehensive component system provides all the necessary UI elements for a professional, engaging, and impactful PlanetRise application ready for the Hedera Africa Hackathon.