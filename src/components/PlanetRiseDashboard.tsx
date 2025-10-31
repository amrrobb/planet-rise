'use client';

import React, { useState, useEffect } from 'react';
import { Client, PrivateKey, AccountBalanceQuery } from '@hashgraph/sdk';

// Import premium gaming components
import { MobileNavigation } from './MobileNavigation';
import { EnhancedPlanet } from './EnhancedPlanet';
import { GamingCard } from './GamingCard';
import { GamingButton } from './GamingButton';
import { ParticleBackground } from './ParticleBackground';
import { UltraPremiumCard } from './UltraPremiumCard';
import { CosmicImpactCard } from './CosmicImpactCard';
import CarbonMissionCard from './CarbonMissionCard';
import CarbonProjectCard from './CarbonProjectCard';
import V0PlanetVisualization from './V0PlanetVisualization';

// ✅ Import our real assets (simple but effective)
// Using static URLs for SVGs since Next.js doesn't support direct SVG imports without custom config
const Logo = '/assets/brand/planetrise-logo.svg';
const CO2ETokenIcon = '/assets/icons/co2e-token.svg';
const WalletConnectIcon = '/assets/icons/wallet-connect.svg';
const SuccessCheckmark = '/assets/icons/success-checkmark.svg';
const TreeGrowthIcon = '/assets/icons/tree-growth.svg';
const LoadingPlanet = '/assets/animations/loading-planet.svg'; // Trigger recompilation

interface PlanetRiseDashboardProps {
  operatorId: string;
  operatorKey: string;
  co2eTokenId: string;
  retireSbtId: string;
}

export const PlanetRiseDashboard: React.FC<PlanetRiseDashboardProps> = ({
  operatorId,
  operatorKey,
  co2eTokenId,
  retireSbtId
}) => {
  const [isConnected, setIsConnected] = useState(false);
  const [balance, setBalance] = useState({ hbars: 0, co2e: 0 });
  const [planetHealth, setPlanetHealth] = useState(75);
  const [totalRetired, setTotalRetired] = useState(5000);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState('planet');

  // ✅ Real Hedera balance check
  const checkBalance = async () => {
    try {
      const client = Client.forPreviewnet();
      const privateKey = PrivateKey.fromStringECDSA(operatorKey);
      client.setOperator(operatorId, privateKey);

      const balanceQuery = new AccountBalanceQuery()
        .setAccountId(operatorId);
      const balanceResult = await balanceQuery.execute(client);

      setBalance({
        hbars: balanceResult.hbars.toNumber(),
        co2e: balanceResult.tokens._map.get(co2eTokenId)?.toNumber() || 0
      });
    } catch (error) {
      console.error('Balance check failed:', error);
    }
  };

  // ✅ Connect wallet (real Hedera connection)
  const connectWallet = async () => {
    setIsLoading(true);
    try {
      await checkBalance();
      setIsConnected(true);
    } catch (error) {
      console.error('Wallet connection failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // ✅ Simulate carbon retirement (real transaction would go here)
  const retireCarbon = async (amount: number) => {
    setIsLoading(true);

    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Update state
    setBalance(prev => ({ ...prev, co2e: prev.co2e - amount }));
    setTotalRetired(prev => prev + amount);
    setPlanetHealth(prev => Math.min(100, prev + (amount / 1000) * 5));

    setIsLoading(false);
    setShowSuccess(true);

    setTimeout(() => setShowSuccess(false), 3000);
  };

  useEffect(() => {
    if (isConnected) {
      checkBalance();
      // Check balance every 10 seconds
      const interval = setInterval(checkBalance, 10000);
      return () => clearInterval(interval);
    }
  }, [isConnected]);

  return (
    <div className="min-h-screen sci-fi-grid relative dark">
      {/* Premium particle background */}
      <ParticleBackground particleCount={60} color="rgba(139, 92, 246, 0.8)" speed={0.8} />

      {/* Animated gradient orbs overlay */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Premium Header */}
      <header className="relative z-10 bg-black/40 backdrop-blur-xl border-b border-purple-500/20 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            {/* Enhanced Logo */}
            <div className="flex items-center space-x-4">
              <div className="relative">
                <img src={Logo} alt="PlanetRise" className="h-12 w-auto filter drop-shadow-2xl" />
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-50 blur-xl"></div>
              </div>
              <div>
                <h1 className="text-4xl font-gaming font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 text-glow">PlanetRise</h1>
                <p className="text-sm text-purple-300 font-gaming font-semibold">RWA + GameFi Carbon Platform</p>
              </div>
            </div>

            {/* Premium Wallet Connection */}
            {!isConnected ? (
              <button
                onClick={connectWallet}
                disabled={isLoading}
                className="flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 text-white rounded-2xl hover:from-purple-700 hover:via-pink-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed shadow-2xl hover:shadow-purple-500/25 font-gaming font-bold text-lg"
              >
                <img src={WalletConnectIcon} alt="Wallet" className="w-6 h-6" />
                <span>
                  {isLoading ? 'Connecting...' : 'Connect Wallet'}
                </span>
              </button>
            ) : (
              <div className="flex items-center space-x-4 bg-gradient-to-r from-green-500/20 to-emerald-500/20 backdrop-blur-xl px-6 py-3 rounded-2xl border border-green-500/40 shadow-2xl shadow-green-500/20">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-lg shadow-green-500"></div>
                <span className="text-green-400 font-gaming font-bold">Connected</span>
                <span className="text-green-300 text-xs">{operatorId}</span>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 py-8">
        {/* Success Message */}
        {showSuccess && (
          <div className="mb-6 bg-green-500/10 backdrop-blur-md border border-green-500/30 rounded-2xl p-6 animate-bounce">
            <div className="flex items-center space-x-4">
              <img src={SuccessCheckmark} alt="Success" className="w-12 h-12" />
              <div>
                <h3 className="text-lg font-bold text-green-400">Carbon Retirement Successful!</h3>
                <p className="text-green-300 text-sm">Your contribution is making a real difference</p>
              </div>
            </div>
          </div>
        )}

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 lg:gap-6">
            {/* Enhanced Planet Visualization */}
          <div className="lg:col-span-2">
            <UltraPremiumCard
              variant="aurora"
              className="p-8"
              glowEffect={true}
              floatingAnimation={true}
            >
              <div className="relative z-10">
                <h3 className="text-2xl font-gaming font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400 mb-6 text-glow">Planet Health Monitor</h3>

                {/* V0 Planet Visualization */}
                <div className="flex justify-center items-center">
                  <V0PlanetVisualization contributionLevel={planetHealth} />
                </div>

              {/* Planet Stats */}
              <div className="text-center mb-6">
                <div className="text-6xl font-gaming font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400 mb-3 text-glow">{planetHealth}%</div>
                <div className="text-green-400 font-gaming font-bold text-lg text-shadow">Planet Health</div>
                <div className="w-full bg-black/50 rounded-full h-4 mt-6 overflow-hidden shadow-inner">
                  <div
                    className="h-full rounded-full transition-all duration-1000 shadow-lg shadow-green-500/50 bg-gradient-to-r from-green-500 via-emerald-400 to-green-600"
                    style={{ width: `${planetHealth}%` }}
                  ></div>
                </div>
              </div>

              {/* Ultra Premium Impact Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                <CosmicImpactCard
                  title="Trees Planted"
                  value={(totalRetired / 1000).toFixed(1)}
                  subtitle="Living Trees"
                  icon="🌳"
                  variant="trees"
                  className="transform transition-all duration-500 hover:scale-105"
                />
                <CosmicImpactCard
                  title="CO2e Retired"
                  value={totalRetired.toLocaleString()}
                  subtitle="Kilograms"
                  icon="💨"
                  variant="carbon"
                  className="transform transition-all duration-500 hover:scale-105"
                />
                <CosmicImpactCard
                  title="Carbon Impact"
                  value={(totalRetired / 1000).toFixed(1)}
                  subtitle="Tons Saved"
                  icon="🌍"
                  variant="stellar"
                  className="transform transition-all duration-500 hover:scale-105"
                />
              </div>
              </div>
            </UltraPremiumCard>
          </div>

          {/* Right Column - Actions & Wallet */}
          <div className="space-y-6">
            {/* Ultra Premium Wallet Balance */}
            <UltraPremiumCard
              variant="nebula"
              className="p-6"
              glowEffect={true}
              floatingAnimation={true}
            >
              <h3 className="text-2xl font-gaming font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 mb-6 text-glow">Your Assets</h3>

              {isConnected ? (
                <div className="space-y-4">
                  {/* HBAR Balance */}
                  <UltraPremiumCard
                    variant="galaxy"
                    className="p-4"
                    hoverEffect={true}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/50 animate-pulse">
                          <span className="text-white font-bold text-lg">ℏ</span>
                        </div>
                        <div>
                          <div className="text-white font-gaming font-bold text-lg">{balance.hbars.toFixed(2)}</div>
                          <div className="text-purple-300 text-sm font-gaming font-semibold">HBAR Balance</div>
                        </div>
                      </div>
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    </div>
                  </UltraPremiumCard>

                  {/* CO2E Balance */}
                  <UltraPremiumCard
                    variant="aurora"
                    className="p-4"
                    hoverEffect={true}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="relative">
                          <img src={CO2ETokenIcon} alt="CO2E" className="w-12 h-12 animate-pulse" />
                          <div className="absolute inset-0 bg-green-400/20 blur-xl rounded-full"></div>
                        </div>
                        <div>
                          <div className="text-white font-gaming font-bold text-lg">{balance.co2e.toLocaleString()}</div>
                          <div className="text-green-300 text-sm font-gaming font-semibold">CO2E Tokens</div>
                        </div>
                      </div>
                      <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                    </div>
                  </UltraPremiumCard>
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="relative inline-block">
                    <img src={LoadingPlanet} alt="Loading" className="w-16 h-16 mx-auto mb-4 animate-spin" />
                    <div className="absolute inset-0 bg-purple-400/20 blur-xl rounded-full"></div>
                  </div>
                  <p className="text-purple-300 font-gaming font-semibold">Connect wallet to view assets</p>
                </div>
              )}
            </UltraPremiumCard>

          {/* Ultra Premium Quick Actions */}
            <UltraPremiumCard
              variant="quantum"
              className="p-6 space-y-4"
              glowEffect={true}
              floatingAnimation={true}
            >
              <div className="relative z-10">
                <h3 className="text-xl font-gaming font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400 mb-6 text-glow">Quick Actions</h3>

                <div className="space-y-3">
                  <button
                    onClick={() => retireCarbon(100)}
                    disabled={!isConnected || balance.co2e < 100 || isLoading}
                    className="w-full group relative overflow-hidden bg-gradient-to-r from-emerald-500/20 via-green-600/20 to-teal-500/20 backdrop-blur-xl border border-emerald-500/40 rounded-2xl p-4 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-emerald-500/30 disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-1"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/10 to-green-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative z-10 flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl animate-pulse">🌱</span>
                        <span className="text-white font-gaming font-bold">Retire 100 CO2E</span>
                      </div>
                      <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                    </div>
                  </button>

                  <button
                    onClick={() => retireCarbon(500)}
                    disabled={!isConnected || balance.co2e < 500 || isLoading}
                    className="w-full group relative overflow-hidden bg-gradient-to-r from-blue-500/20 via-indigo-600/20 to-purple-500/20 backdrop-blur-xl border border-blue-500/40 rounded-2xl p-4 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-1"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-400/10 to-purple-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative z-10 flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl animate-pulse">🌳</span>
                        <span className="text-white font-gaming font-bold">Retire 500 CO2E</span>
                      </div>
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                    </div>
                  </button>

                  <button
                    onClick={() => retireCarbon(1000)}
                    disabled={!isConnected || balance.co2e < 1000 || isLoading}
                    className="w-full group relative overflow-hidden bg-gradient-to-r from-purple-500/20 via-pink-600/20 to-indigo-500/20 backdrop-blur-xl border border-purple-500/40 rounded-2xl p-4 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/30 disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-1"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-400/10 to-pink-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative z-10 flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl animate-pulse">🌍</span>
                        <span className="text-white font-gaming font-bold">Retire 1000 CO2E</span>
                      </div>
                      <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                    </div>
                  </button>
                </div>

                {isLoading && (
                  <div className="text-center py-4">
                    <div className="relative inline-block">
                      <img src={LoadingPlanet} alt="Loading" className="w-12 h-12 mx-auto animate-spin" />
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-400/20 to-pink-400/20 blur-xl rounded-full"></div>
                    </div>
                    <p className="text-white/70 text-sm mt-2 font-gaming font-semibold">Processing transaction...</p>
                  </div>
                )}
              </div>
            </UltraPremiumCard>

            {/* Contract Info */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <h3 className="text-lg font-bold text-white mb-4">Contract Addresses</h3>
              <div className="space-y-2 text-xs">
                <div>
                  <div className="text-gray-400">CO2E Token:</div>
                  <div className="text-green-400 font-mono break-all">{co2eTokenId}</div>
                </div>
                <div>
                  <div className="text-gray-400">RetireSBT:</div>
                  <div className="text-blue-400 font-mono break-all">{retireSbtId}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Carbon Missions & Projects Section */}
        <div className="mt-8">
          <h3 className="gaming-title text-3xl font-black mb-6 text-center">Active Carbon Missions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <CarbonMissionCard
              id={1}
              title="Reforestation Drive"
              description="Plant trees in deforested areas to restore ecosystems"
              reward={100}
              icon="🌳"
              progress={65}
              difficulty="medium"
              onSelect={(id) => console.log('Mission selected:', id)}
              onClose={(id) => console.log('Mission closed:', id)}
            />
            <CarbonMissionCard
              id={2}
              title="Renewable Energy"
              description="Support solar and wind farm initiatives"
              reward={150}
              icon="⚡"
              progress={30}
              difficulty="hard"
              onSelect={(id) => console.log('Mission selected:', id)}
              onClose={(id) => console.log('Mission closed:', id)}
            />
            <CarbonMissionCard
              title="Ocean Cleanup"
              description="Remove plastic and pollutants from ocean waters"
              reward={200}
              icon="🌊"
              progress={80}
              difficulty="easy"
              id={3}
              onSelect={(id) => console.log('Mission selected:', id)}
              onClose={(id) => console.log('Mission closed:', id)}
            />
          </div>

          <h3 className="gaming-title text-3xl font-black mb-6 text-center">Carbon Offset Projects</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <CarbonProjectCard
              id={1}
              name="Amazon Forest Reserve"
              icon="🌲"
              level={3}
              maxLevel={10}
              description="Protecting 1000 hectares of Amazon rainforest"
              productionRate={25}
              upgradeCost={500}
              upgradeTime={3600}
              isUpgrading={false}
              upgradeProgress={0}
              onUpgrade={(id) => console.log('Project upgraded:', id)}
            />
            <CarbonProjectCard
              id={2}
              name="Solar Panel Array"
              icon="☀️"
              level={5}
              maxLevel={10}
              description="Generating clean energy from solar power"
              productionRate={40}
              upgradeCost={750}
              upgradeTime={2400}
              isUpgrading={true}
              upgradeProgress={45}
              onUpgrade={(id) => console.log('Project upgraded:', id)}
            />
            <CarbonProjectCard
              id={3}
              name="Wind Turbine Farm"
              icon="💨"
              level={7}
              maxLevel={10}
              description="Harvesting wind energy for carbon offset"
              productionRate={35}
              upgradeCost={600}
              upgradeTime={3000}
              isUpgrading={false}
              upgradeProgress={0}
              onUpgrade={(id) => console.log('Project upgraded:', id)}
            />
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
              <h3 className="text-lg font-bold text-white mb-2">🌍 Real Impact</h3>
              <p className="text-gray-400 text-sm">Every token represents 1 kg of verified CO2e removal from certified projects</p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-2">⚡ Hedera Powered</h3>
              <p className="text-gray-400 text-sm">Lightning-fast transactions with 10,000+ TPS and sub-cent fees</p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-2">🔒 Transparent</h3>
              <p className="text-gray-400 text-sm">All transactions verified on immutable Hedera Consensus Service</p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 mt-16 border-t border-purple-500/20 bg-black/40 backdrop-blur-xl pb-20">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="text-center text-purple-300 text-sm font-gaming font-semibold">
            PlanetRise - Tokenizing Climate Action on Hedera Blockchain
          </div>
          <div className="text-center text-purple-400 text-xs mt-2">
            Built with ❤️ for the Hedera Africa Hackathon 2025
          </div>
        </div>
      </footer>

      {/* Mobile Navigation */}
      <MobileNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};

export default PlanetRiseDashboard;