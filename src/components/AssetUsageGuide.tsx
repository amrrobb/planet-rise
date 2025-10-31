// 🎨 PlanetRise Asset Usage Guide
// This file demonstrates how to use our real assets in React components
// Following DRY + KISS principles with practical examples

import React from 'react';

// ✅ Import paths are clean and simple (Next.js handles these from public/)
const LOGO = '/assets/brand/planetrise-logo.svg';
const CO2E_TOKEN = '/assets/icons/co2e-token.svg';
const WALLET_CONNECT = '/assets/icons/wallet-connect.svg';
const SUCCESS_CHECKMARK = '/assets/icons/success-checkmark.svg';
const TREE_GROWTH = '/assets/icons/tree-growth.svg';
const GOLD_BADGE = '/assets/images/achievements/badge-gold.svg';
const LOADING_PLANET = '/assets/animations/loading-planet.svg';
const HEALTHY_PLANET = '/assets/images/planet-states/planet-healthy.svg';

// ✅ Reusable UI Components (DRY principle)
export const Logo: React.FC<{ className?: string }> = ({ className = "" }) => (
  <img
    src={LOGO}
    alt="PlanetRise Logo"
    className={`h-12 w-auto transition-transform duration-300 hover:scale-105 ${className}`}
  />
);

export const TokenDisplay: React.FC<{
  amount: number;
  className?: string;
}> = ({ amount, className = "" }) => (
  <div className={`flex items-center space-x-3 bg-black/20 backdrop-blur-sm rounded-xl p-4 border border-green-500/30 ${className}`}>
    <img src={CO2E_TOKEN} alt="CO2E Token" className="w-10 h-10" />
    <div>
      <div className="text-white font-bold text-lg">{amount.toLocaleString()}</div>
      <div className="text-green-400 text-sm">CO2E Tokens</div>
    </div>
  </div>
);

export const WalletButton: React.FC<{
  isConnected: boolean;
  onConnect: () => void;
  disabled?: boolean;
  className?: string;
}> = ({ isConnected, onConnect, disabled = false, className = "" }) => (
  <button
    onClick={onConnect}
    disabled={disabled || isConnected}
    className={`flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl
      hover:from-purple-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105
      disabled:opacity-50 disabled:cursor-not-allowed shadow-lg ${className}`}
  >
    <img src={WALLET_CONNECT} alt="Wallet" className="w-6 h-6" />
    <span className="font-semibold">
      {disabled ? 'Connecting...' : isConnected ? 'Connected' : 'Connect Wallet'}
    </span>
  </button>
);

export const SuccessMessage: React.FC<{
  message: string;
  subMessage?: string;
  className?: string;
}> = ({ message, subMessage = "", className = "" }) => (
  <div className={`flex flex-col items-center space-y-4 p-6 bg-green-500/10 backdrop-blur-md rounded-2xl border border-green-500/30 ${className}`}>
    <img src={SUCCESS_CHECKMARK} alt="Success" className="w-16 h-16" />
    <div className="text-center">
      <div className="text-green-400 font-bold text-lg">{message}</div>
      {subMessage && <div className="text-green-300 text-sm">{subMessage}</div>}
    </div>
  </div>
);

export const TreeCounter: React.FC<{
  co2eRetired: number;
  className?: string;
}> = ({ co2eRetired, className = "" }) => {
  const trees = Math.floor(co2eRetired / 1000);
  const remainingCO2e = co2eRetired % 1000;

  return (
    <div className={`flex flex-col items-center space-y-2 ${className}`}>
      <img src={TREE_GROWTH} alt="Tree Growth" className="w-12 h-12" />
      <div className="text-center">
        <div className="text-white font-bold text-lg">{trees.toLocaleString()}</div>
        <div className="text-green-400 text-sm">Trees Planted</div>
        {remainingCO2e > 0 && (
          <div className="text-gray-400 text-xs">
            {remainingCO2e.toLocaleString()} kg to next tree
          </div>
        )}
      </div>
    </div>
  );
};

export const AchievementBadge: React.FC<{
  title: string;
  earned: boolean;
  earnedAt?: string;
  className?: string;
}> = ({ title, earned, earnedAt = "", className = "" }) => (
  <div className={`relative group ${className}`}>
    <img
      src={GOLD_BADGE}
      alt={title}
      className={`w-24 h-24 transition-all duration-300 ${earned ? "" : "opacity-50 grayscale"}
              group-hover:scale-110 cursor-pointer`}
    />
    {earned && (
      <div className="absolute -top-1 -right-1">
        <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center animate-pulse">
          <span className="text-xs font-bold">✨</span>
        </div>
      </div>
    )}
    <div className="text-center mt-2">
      <div className={`text-sm font-medium ${earned ? "text-yellow-400" : "text-gray-500"}`}>
        {title}
      </div>
      {earnedAt && (
        <div className="text-xs text-gray-400">{earnedAt}</div>
      )}
    </div>
  </div>
);

export const LoadingPlanet: React.FC<{
  message?: string;
  className?: string;
}> = ({ message = "Loading...", className = "" }) => (
  <div className={`flex flex-col items-center space-y-4 p-8 ${className}`}>
    <img src={LOADING_PLANET} alt="Loading" className="w-20 h-20" />
    <div className="text-white text-center">
      <div className="text-lg font-medium">{message}</div>
    </div>
  </div>
);

export const PlanetHealth: React.FC<{
  health: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}> = ({ health, size = 'md', className = "" }) => {
  const sizeClasses = {
    sm: 'w-32 h-32',
    md: 'w-48 h-48',
    lg: 'w-64 h-64'
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-3xl'
  };

  return (
    <div className={`flex flex-col items-center space-y-3 ${className}`}>
      <img
        src={HEALTHY_PLANET}
        alt="Healthy Planet"
        className={`${sizeClasses[size]} transition-transform duration-1000 hover:scale-105`}
      />
      <div className="text-center">
        <div className={`font-bold ${textSizes[size]} text-green-400`}>
          {health}%
        </div>
        <div className="text-sm text-gray-400">Planet Health</div>
      </div>
    </div>
  );
};

// ✅ Combined Components (Composition over Inheritance)
export const RetirementSuccess: React.FC<{
  amount: number;
  project: string;
  dedication?: string;
}> = ({ amount, project, dedication = "" }) => (
  <div className="bg-gradient-to-br from-green-900/20 to-blue-900/20 backdrop-blur-md rounded-2xl p-8 border border-white/20">
    <div className="text-center space-y-4">
      <SuccessMessage
        message={`${amount.toLocaleString()} kg CO2e Retired Successfully!`}
        subMessage={`From ${project} project${dedication ? ` - "${dedication}" : ""}`}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-md mx-auto">
        <TokenDisplay amount={10000} />
        <TreeCounter co2eRetired={amount} />
      </div>
      <PlanetHealth health={85} />
    </div>
  </div>
);

// ✅ Status Indicator Component
export const StatusIndicator: React.FC<{
  status: 'connected' | 'disconnected' | 'loading' | 'success' | 'error';
  message?: string;
}> = ({ status, message }) => {
  const statusConfig = {
    connected: {
      color: 'bg-green-500',
      icon: '✓',
      text: 'Connected'
    },
    disconnected: {
      color: 'bg-gray-500',
      icon: '○',
      text: 'Disconnected'
    },
    loading: {
      color: 'bg-blue-500',
      icon: '⟳',
      text: 'Loading...'
    },
    success: {
      color: 'bg-green-500',
      icon: '✓',
      text: 'Success!'
    },
    error: {
      color: 'bg-red-500',
      icon: '✗',
      text: 'Error'
    }
  };

  const config = statusConfig[status];

  return (
    <div className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${config.color} bg-opacity-20 backdrop-blur-sm border border-white/20`}>
      <span className="text-white text-lg animate-pulse">{config.icon}</span>
      <span className="text-white font-medium">{message || config.text}</span>
    </div>
  );
};

// ✅ Quick Stats Component
export const QuickStats: React.FC<{
  totalRetired: number;
  totalUsers: number;
  totalTrees: number;
  className?: string;
}> = ({ totalRetired, totalUsers, totalTrees, className = "" }) => (
  <div className={`grid grid-cols-3 gap-4 max-w-2xl mx-auto ${className}`}>
    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20">
      <div className="text-2xl font-bold text-white">{(totalRetired / 1000).toFixed(1)}</div>
      <div className="text-sm text-gray-400">Tons CO2e</div>
    </div>
    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20">
      <div className="text-2xl font-bold text-white">{totalUsers.toLocaleString()}</div>
      <div className="text-sm text-gray-400">Active Users</div>
    </div>
    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20">
      <div className="text-2xl font-bold text-white">{totalTrees.toLocaleString()}</div>
      <div className="text-sm text-gray-400">Virtual Trees</div>
    </div>
  </div>
);

// ✅ Navigation Component
export const Navigation: React.FC<{
  isConnected: boolean;
  onConnect: () => void;
}> = ({ isConnected, onConnect }) => (
  <nav className="bg-black/20 backdrop-blur-md border-b border-white/10">
    <div className="max-w-7xl mx-auto px-4 py-3">
      <div className="flex justify-between items-center">
        <Logo />
        <div className="flex items-center space-x-4">
          <a href="#features" className="text-white/80 hover:text-white transition-colors">
            Features
          </a>
          <a href="#impact" className="text-white/80 hover:text-white transition-colors">
            Impact
          </a>
          <WalletButton isConnected={isConnected} onConnect={onConnect} />
        </div>
      </div>
    </div>
  </nav>
);

export default {
  Logo,
  TokenDisplay,
  WalletButton,
  SuccessMessage,
  TreeCounter,
  AchievementBadge,
  LoadingPlanet,
  PlanetHealth,
  RetirementSuccess,
  StatusIndicator,
  QuickStats,
  Navigation
};

// ✅ Usage Examples (How to use in your components)
/*
import { Logo, TokenDisplay, WalletButton, SuccessMessage } from '@/components/AssetUsageGuide';

function MyComponent() {
  return (
    <div className="space-y-4">
      <Logo />
      <TokenDisplay amount={10000} />
      <WalletButton isConnected={false} onConnect={() => console.log('connect')} />
      <SuccessMessage message="Transaction successful!" />
    </div>
  );
}

// ✅ CSS Classes to add to your globals.css
const customCSS = `
  .glass-morphism {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.2);
  }

  .neon-glow {
    box-shadow: 0 0 20px rgba(34, 197, 94, 0.3);
  }

  .planet-glow {
    box-shadow: 0 0 30px rgba(76, 175, 80, 0.4);
  }

  .floating-animation {
    animation: float 6s ease-in-out infinite;
  }

  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
  }
`;
*/