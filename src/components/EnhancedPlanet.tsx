import React, { useState, useEffect } from 'react';

interface EnhancedPlanetProps {
  health: number;
  isLoading?: boolean;
}

export const EnhancedPlanet: React.FC<EnhancedPlanetProps> = ({ health, isLoading = false }) => {
  const [rotation, setRotation] = useState(0);
  const [pulseScale, setPulseScale] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation(prev => prev + 0.5);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const pulseInterval = setInterval(() => {
      setPulseScale(prev => {
        const newScale = prev + 0.01;
        return newScale > 1.1 ? 1 : newScale;
      });
    }, 100);
    return () => clearInterval(pulseInterval);
  }, []);

  const planetGlowIntensity = health / 100;
  const atmosphereColor = health > 70 ? 'from-emerald-400 to-green-500' :
                          health > 40 ? 'from-yellow-400 to-orange-500' :
                          'from-red-400 to-pink-500';

  return (
    <div className="relative mx-auto w-96 h-96 mb-8">
      {/* Multiple glow layers */}
      <div
        className="absolute inset-0 rounded-full blur-3xl animate-pulse"
        style={{
          background: `radial-gradient(circle,
            rgba(34, 197, 94, ${planetGlowIntensity * 0.3}) 0%,
            rgba(59, 130, 246, ${planetGlowIntensity * 0.2}) 50%,
            transparent 70%)`,
          transform: `scale(${pulseScale})`,
          transition: 'transform 0.3s ease-in-out'
        }}
      />

      <div
        className="absolute inset-4 rounded-full blur-2xl animate-pulse"
        style={{
          background: `radial-gradient(circle,
            rgba(168, 85, 247, ${planetGlowIntensity * 0.4}) 0%,
            rgba(236, 72, 153, ${planetGlowIntensity * 0.3}) 50%,
            transparent 70%)`,
          transform: `scale(${pulseScale * 0.9})`,
          animationDelay: '1s'
        }}
      />

      {/* Main planet container */}
      <div
        className="relative w-full h-full rounded-full overflow-hidden shadow-2xl"
        style={{
          background: `conic-gradient(from ${rotation}deg,
            #10b981 0deg,
            #065f46 60deg,
            #1e40af 120deg,
            #312e81 180deg,
            #065f46 240deg,
            #10b981 300deg,
            #10b981 360deg)`,
          transform: `rotate(${rotation}deg) scale(${pulseScale})`,
          transition: 'transform 0.1s linear'
        }}
      >
        {/* Planet surface */}
        <div className="absolute inset-2 rounded-full bg-gradient-to-br from-green-700 via-green-600 to-blue-700">
          {/* Animated atmosphere */}
          <div
            className="absolute inset-0 rounded-full opacity-60"
            style={{
              background: `linear-gradient(135deg,
                transparent 0%,
                rgba(255, 255, 255, 0.1) 50%,
                transparent 100%)`,
              transform: `rotate(${-rotation * 2}deg)`,
            }}
          />

          {/* Enhanced continents */}
          <div
            className="absolute top-12 left-20 w-16 h-12 bg-green-900/70 rounded-full shadow-lg shadow-green-900/50"
            style={{
              transform: `rotate(${-rotation * 0.5}deg) translateX(${Math.sin(rotation * 0.1) * 5}px)`,
            }}
          />
          <div
            className="absolute top-24 right-16 w-12 h-16 bg-green-800/60 rounded-full shadow-lg shadow-green-800/50"
            style={{
              transform: `rotate(${rotation * 0.7}deg) translateY(${Math.cos(rotation * 0.08) * 3}px)`,
            }}
          />
          <div
            className="absolute bottom-20 left-24 w-8 h-8 bg-green-900/80 rounded-full shadow-lg shadow-green-900/50"
            style={{
              transform: `rotate(${-rotation * 0.3}deg) translateX(${Math.sin(rotation * 0.15) * 2}px)`,
            }}
          />

          {/* Ocean effects */}
          <div
            className="absolute inset-0 rounded-full opacity-40"
            style={{
              background: `radial-gradient(circle at ${50 + Math.sin(rotation * 0.05) * 30}% ${50 + Math.cos(rotation * 0.05) * 30}%,
                rgba(59, 130, 246, 0.4) 0%,
                transparent 50%)`,
            }}
          />
        </div>
      </div>

      {/* Enhanced orbiting elements */}
      <div className="absolute inset-0">
        <div
          className="absolute top-8 right-8 w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full shadow-lg shadow-yellow-400/50"
          style={{
            transform: `rotate(${rotation * 2}deg) translateX(120px) rotate(${-rotation * 2}deg)`,
            boxShadow: '0 0 20px rgba(251, 191, 36, 0.8)'
          }}
        />
        <div
          className="absolute bottom-12 left-12 w-6 h-6 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full shadow-lg shadow-blue-400/50"
          style={{
            transform: `rotate(${-rotation * 1.5}deg) translateX(100px) rotate(${rotation * 1.5}deg)`,
            boxShadow: '0 0 15px rgba(96, 165, 250, 0.8)'
          }}
        />
        <div
          className="absolute top-1/2 right-4 w-4 h-4 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full shadow-lg shadow-purple-400/50"
          style={{
            transform: `rotate(${rotation * 3}deg) translateX(140px) rotate(${-rotation * 3}deg)`,
            boxShadow: '0 0 12px rgba(244, 114, 182, 0.8)'
          }}
        />
      </div>

      {/* Health indicator ring */}
      <div
        className="absolute inset-0 rounded-full border-4"
        style={{
          borderColor: health > 70 ? 'rgba(34, 197, 94, 0.6)' :
                      health > 40 ? 'rgba(251, 191, 36, 0.6)' :
                      'rgba(239, 68, 68, 0.6)',
          borderStyle: 'dashed',
          transform: `rotate(${-rotation}deg)`,
          animation: 'spin 20s linear infinite reverse'
        }}
      />

      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full backdrop-blur-sm">
          <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}
    </div>
  );
};