'use client';

import React from 'react';

interface MobileNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const MobileNavigation: React.FC<MobileNavigationProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'home', name: 'Home' },
    { id: 'planet', name: 'Planet' },
    { id: 'market', name: 'Market' },
    { id: 'badges', name: 'Badges' },
    { id: 'profile', name: 'Profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-gradient-to-t from-black/90 to-black/70 backdrop-blur-2xl border-t border-purple-500/30 shadow-2xl shadow-purple-500/20">
      <div className="flex justify-around items-center px-2 py-3">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`
              flex flex-col items-center justify-center space-y-1 px-3 py-2 rounded-xl transition-all duration-300 transform
              ${activeTab === tab.id
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/50 scale-110'
                : 'text-gray-400 hover:text-white hover:bg-white/10'
              }
            `}
          >
            <div className={`
              w-6 h-6 flex items-center justify-center
              ${activeTab === tab.id ? 'animate-pulse' : ''}
            `}>
              {/* Use emoji icons temporarily since we don't have SVGs */}
              {tab.id === 'home' && '🏠'}
              {tab.id === 'planet' && '🌍'}
              {tab.id === 'market' && '🏪'}
              {tab.id === 'badges' && '🏆'}
              {tab.id === 'profile' && '👤'}
            </div>
            <span className={`
              text-xs font-medium
              ${activeTab === tab.id ? 'font-bold' : 'font-normal'}
            `}>
              {tab.name}
            </span>
            {tab.id === 'badges' && (
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse border-2 border-black"></div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};