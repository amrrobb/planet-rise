'use client';

import React, { useState, useEffect } from 'react';
import { Client, PrivateKey, AccountBalanceQuery } from '@hashgraph/sdk';

interface MobileGameUIProps {
  operatorId: string;
  operatorKey: string;
  co2eTokenId: string;
  retireSbtId: string;
}

export const MobileGameUI: React.FC<MobileGameUIProps> = ({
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
  const [activeTab, setActiveTab] = useState('home');
  const [selectedCredits, setSelectedCredits] = useState(100);

  // Check balance on mount
  useEffect(() => {
    checkBalance();
  }, []);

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
      setIsConnected(true);
    } catch (error) {
      console.error('Balance check failed:', error);
    }
  };

  const retireCarbon = async (amount: number) => {
    if (balance.co2e < amount) {
      alert('Insufficient CO2E tokens!');
      return;
    }

    setIsLoading(true);

    // Simulate transaction
    setTimeout(() => {
      setTotalRetired(prev => prev + amount);
      setBalance(prev => ({ ...prev, co2e: prev.co2e - amount }));
      setPlanetHealth(prev => Math.min(100, prev + amount / 100));
      setIsLoading(false);

      // Show success animation
      const planet = document.getElementById('center-planet');
      if (planet) {
        planet.classList.add('animate-pulse');
        setTimeout(() => planet.classList.remove('animate-pulse'), 2000);
      }
    }, 2000);
  };

  const Planet3D = () => (
    <div className="relative w-48 h-48 mx-auto">
      {/* Glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-blue-500 rounded-full blur-2xl opacity-50 animate-pulse"></div>

      {/* Planet surface */}
      <div
        id="center-planet"
        className="relative w-full h-full rounded-full bg-gradient-to-br from-blue-600 via-green-500 to-teal-400 shadow-2xl cursor-pointer transform transition-all duration-300 hover:scale-105"
        onClick={() => retireCarbon(100)}
      >
        {/* Atmosphere */}
        <div className="absolute inset-2 rounded-full bg-gradient-to-t from-transparent via-white/20 to-white/40"></div>

        {/* Continental patterns */}
        <div className="absolute top-8 left-12 w-8 h-8 bg-green-600/50 rounded-full"></div>
        <div className="absolute bottom-12 right-8 w-6 h-6 bg-green-700/50 rounded-full"></div>
        <div className="absolute top-16 right-16 w-4 h-4 bg-green-600/50 rounded-full"></div>

        {/* Health indicator */}
        <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-black/80 text-white text-xs px-2 py-1 rounded-full">
          {planetHealth}% Healthy
        </div>
      </div>
    </div>
  );

  const BottomNav = () => (
    <div className="fixed bottom-0 left-0 right-0 bg-black/90 backdrop-blur-lg border-t border-gray-800">
      <div className="flex justify-around items-center py-2">
        {[
          { id: 'home', icon: '🏠', label: 'Home' },
          { id: 'planet', icon: '🌍', label: 'Planet' },
          { id: 'market', icon: '🛒', label: 'Market' },
          { id: 'badges', icon: '🏆', label: 'Badges' },
          { id: 'profile', icon: '👤', label: 'Profile' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center p-2 rounded-lg transition-all ${
              activeTab === tab.id
                ? 'bg-green-500/20 text-green-400'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <span className="text-2xl">{tab.icon}</span>
            <span className="text-xs mt-1">{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );

  const CarbonCard = ({ title, value, unit, icon, color }: {
    title: string;
    value: number;
    unit: string;
    icon: string;
    color: string;
  }) => (
    <div className={`${color} rounded-2xl p-4 backdrop-blur-md border border-white/10`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-3xl">{icon}</span>
        <span className="text-white/80 text-sm">{title}</span>
      </div>
      <div className="text-2xl font-bold text-white">
        {value.toLocaleString()}
        <span className="text-sm font-normal text-white/70 ml-1">{unit}</span>
      </div>
    </div>
  );

  const ActionButton = ({ amount, color, icon }: {
    amount: number;
    color: string;
    icon: string;
  }) => (
    <button
      onClick={() => retireCarbon(amount)}
      disabled={!isConnected || balance.co2e < amount || isLoading}
      className={`w-full ${color} text-white py-4 rounded-2xl font-bold text-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 active:scale-95 flex items-center justify-center space-x-2`}
    >
      <span className="text-2xl">{icon}</span>
      <span>Retire {amount} CO2E</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white overflow-hidden">
      {/* Background effects */}
      <div className="fixed inset-0 bg-gradient-to-t from-blue-900/20 to-transparent"></div>
      <div className="fixed inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white/10 rounded-full animate-pulse"
            style={{
              width: Math.random() * 4 + 1 + 'px',
              height: Math.random() * 4 + 1 + 'px',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              animationDelay: Math.random() * 5 + 's',
              animationDuration: (Math.random() * 3 + 2) + 's'
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 pb-20">
        {/* Header */}
        <div className="bg-black/50 backdrop-blur-lg border-b border-gray-800 px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-blue-500 rounded-full"></div>
              <span className="text-lg font-bold">PlanetRise</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-400' : 'bg-red-400'} animate-pulse`}></div>
              <span className="text-sm">{isConnected ? 'Connected' : 'Disconnected'}</span>
            </div>
          </div>
        </div>

        {/* Main Game Area */}
        <div className="p-4 space-y-6">
          {/* Planet Display */}
          <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-3xl p-6 backdrop-blur-md border border-gray-700">
            <h2 className="text-xl font-bold text-center mb-4">Your Planet</h2>
            <Planet3D />
            <p className="text-center text-gray-400 text-sm mt-4">
              Tap the planet to retire carbon credits
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 gap-4">
            <CarbonCard
              title="HBAR Balance"
              value={balance.hbars}
              unit="HBAR"
              icon="💰"
              color="bg-gradient-to-br from-yellow-500/20 to-orange-500/20"
            />
            <CarbonCard
              title="CO2E Balance"
              value={balance.co2e}
              unit="CO2E"
              icon="🌿"
              color="bg-gradient-to-br from-green-500/20 to-emerald-500/20"
            />
          </div>

          <CarbonCard
            title="Total Retired"
            value={totalRetired}
            unit="tons CO2"
            icon="🌍"
            color="bg-gradient-to-br from-blue-500/20 to-purple-500/20"
          />

          {/* Action Buttons */}
          <div className="space-y-3">
            <h3 className="text-lg font-bold">Retire Carbon Credits</h3>

            <div className="grid grid-cols-2 gap-3">
              <ActionButton
                amount={100}
                color="bg-gradient-to-r from-green-500 to-emerald-500"
                icon="🌱"
              />
              <ActionButton
                amount={500}
                color="bg-gradient-to-r from-blue-500 to-cyan-500"
                icon="💧"
              />
            </div>

            <ActionButton
              amount={1000}
              color="bg-gradient-to-r from-purple-500 to-pink-500"
              icon="✨"
            />
          </div>

          {/* Recent Activity */}
          <div className="bg-gray-800/50 rounded-2xl p-4 backdrop-blur-md border border-gray-700">
            <h3 className="text-lg font-bold mb-3">Recent Activity</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Retired 100 CO2E</span>
                <span className="text-green-400">2 min ago</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Earned Forest Badge</span>
                <span className="text-blue-400">1 hour ago</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Retired 500 CO2E</span>
                <span className="text-green-400">3 hours ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav />

      {/* Loading Overlay */}
      {isLoading && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-lg flex items-center justify-center z-50">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-green-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-white font-bold">Retiring Carbon Credits...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default MobileGameUI;