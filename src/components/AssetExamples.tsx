// 🎨 PlanetRise Asset Usage Examples
// This file demonstrates how to use the real assets we just created

import React from 'react';

// ✅ Import real assets from public folder (Next.js)
const PlanetRiseLogo = '/assets/brand/planetrise-logo.svg';
const CO2ETokenIcon = '/assets/icons/co2e-token.svg';
const WalletConnectIcon = '/assets/icons/wallet-connect.svg';
const SuccessCheckmark = '/assets/icons/success-checkmark.svg';
const TreeGrowthIcon = '/assets/icons/tree-growth.svg';
const GoldBadge = '/assets/images/achievements/badge-gold.svg';
const LoadingPlanet = '/assets/animations/loading-planet.svg';
const HealthyPlanet = '/assets/images/planet-states/planet-healthy.svg';

// ✅ Component Examples
export const Logo = () => (
  <img
    src={PlanetRiseLogo}
    alt="PlanetRise Logo"
    className="w-48 h-auto"
  />
);

export const TokenDisplay = ({ amount }: { amount: number }) => (
  <div className="flex items-center space-x-2">
    <img src={CO2ETokenIcon} alt="CO2E Token" className="w-8 h-8" />
    <span className="font-bold text-lg">{amount.toLocaleString()} CO2E</span>
  </div>
);

export const WalletButton = ({ isConnected, onConnect }: {
  isConnected: boolean;
  onConnect: () => void
}) => (
  <button
    onClick={onConnect}
    className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
  >
    <img src={WalletConnectIcon} alt="Wallet" className="w-5 h-5" />
    <span>{isConnected ? 'Connected' : 'Connect Wallet'}</span>
  </button>
);

export const SuccessMessage = ({ message }: { message: string }) => (
  <div className="flex flex-col items-center space-y-2 p-4 bg-green-50 rounded-lg">
    <img src={SuccessCheckmark} alt="Success" className="w-16 h-16" />
    <span className="text-green-800 font-medium">{message}</span>
  </div>
);

export const TreeDisplay = ({ co2eRetired }: { co2eRetired: number }) => (
  <div className="flex flex-col items-center space-y-2">
    <img src={TreeGrowthIcon} alt="Tree Growth" className="w-12 h-12" />
    <span className="text-sm text-gray-600">
      {Math.floor(co2eRetired / 1000)} trees planted
    </span>
    <span className="text-xs text-gray-500">
      {co2eRetired.toLocaleString()} kg CO2e retired
    </span>
  </div>
);

export const AchievementBadge = ({ title, earned }: { title: string; earned: boolean }) => (
  <div className={`relative ${earned ? '' : 'opacity-50 grayscale'}`}>
    <img src={GoldBadge} alt={title} className="w-20 h-20" />
    {earned && (
      <div className="absolute -top-1 -right-1 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
        <span className="text-xs font-bold">✨</span>
      </div>
    )}
    <span className="text-xs text-center mt-1 block">{title}</span>
  </div>
);

export const LoadingSpinner = ({ message = "Loading..." }: { message?: string }) => (
  <div className="flex flex-col items-center space-y-4 p-8">
    <img src={LoadingPlanet} alt="Loading" className="w-16 h-16" />
    <span className="text-gray-600">{message}</span>
  </div>
);

export const PlanetHealth = ({ health }: { health: number }) => (
  <div className="flex flex-col items-center space-y-2">
    <img src={HealthyPlanet} alt="Healthy Planet" className="w-32 h-32" />
    <div className="text-center">
      <div className="text-2xl font-bold text-green-600">{health}%</div>
      <div className="text-sm text-gray-600">Planet Health</div>
    </div>
  </div>
);

// ✅ Usage in a real component
export const PlanetRiseDashboard = () => {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <Logo />
        <WalletButton isConnected={false} onConnect={() => console.log('Connect wallet')} />
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Planet Health */}
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <PlanetHealth health={95} />
        </div>

        {/* Token Balance */}
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h3 className="text-lg font-semibold mb-4">Your Carbon Credits</h3>
          <TokenDisplay amount={10000} />
          <TreeDisplay co2eRetired={5000} />
        </div>

        {/* Achievements */}
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h3 className="text-lg font-semibold mb-4">Achievements</h3>
          <div className="grid grid-cols-2 gap-2">
            <AchievementBadge title="First Step" earned={true} />
            <AchievementBadge title="Tree Hugger" earned={true} />
            <AchievementBadge title="Planet Saver" earned={false} />
            <AchievementBadge title="Climate Hero" earned={false} />
          </div>
        </div>
      </div>

      {/* Success Message */}
      <div className="mt-8">
        <SuccessMessage message="Successfully retired 1000 kg CO2e!" />
      </div>
    </div>
  );
};

// ✅ CSS for styling (add to your globals.css)
export const planetRiseStyles = `
.planet-logo {
  transition: transform 0.3s ease;
}

.planet-logo:hover {
  transform: scale(1.05);
}

.co2e-token {
  filter: drop-shadow(0 2px 4px rgba(0,0,0,0.1));
}

.wallet-button {
  transition: all 0.3s ease;
}

.wallet-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3);
}

.achievement-badge {
  transition: transform 0.3s ease;
}

.achievement-badge:hover {
  transform: scale(1.1);
}

.success-checkmark {
  animation: successPulse 2s ease-in-out infinite;
}

@keyframes successPulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.1); }
}

.tree-growth {
  animation: treeGrow 4s ease-in-out infinite;
}

@keyframes treeGrow {
  0%, 100% { transform: scale(1) rotate(0deg); }
  25% { transform: scale(1.05) rotate(2deg); }
  75% { transform: scale(1.05) rotate(-2deg); }
}

.loading-planet {
  animation: rotatePlanet 8s linear infinite;
}

@keyframes rotatePlanet {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
`;

export default PlanetRiseDashboard;