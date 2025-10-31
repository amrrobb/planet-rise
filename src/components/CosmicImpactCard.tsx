'use client';

import React, { useState, useEffect, useRef } from 'react';

interface CosmicImpactCardProps {
  title: string;
  value: string | number;
  subtitle: string;
  icon: string;
  variant: 'trees' | 'carbon' | 'energy' | 'stellar';
  className?: string;
}

export const CosmicImpactCard: React.FC<CosmicImpactCardProps> = ({
  title,
  value,
  subtitle,
  icon,
  variant,
  className = ""
}) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isAnimating, setIsAnimating] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => setIsAnimating(false), 2000);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setMousePosition({ x, y });
  };

  const getVariantGradient = () => {
    switch (variant) {
      case 'trees':
        return 'from-emerald-600 via-green-500 to-teal-600';
      case 'carbon':
        return 'from-blue-600 via-indigo-500 to-purple-600';
      case 'energy':
        return 'from-yellow-600 via-orange-500 to-red-600';
      case 'stellar':
        return 'from-purple-600 via-pink-500 to-indigo-600';
      default:
        return 'from-blue-600 via-purple-500 to-pink-600';
    }
  };

  const getGlowColor = () => {
    switch (variant) {
      case 'trees': return 'rgba(16, 185, 129, 0.5)';
      case 'carbon': return 'rgba(59, 130, 246, 0.5)';
      case 'energy': return 'rgba(251, 146, 60, 0.5)';
      case 'stellar': return 'rgba(168, 85, 247, 0.5)';
      default: return 'rgba(139, 92, 246, 0.5)';
    }
  };

  return (
    <div
      ref={cardRef}
      className={`relative group cursor-pointer ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMousePosition({ x: 0.5, y: 0.5 })}
    >
      {/* Outer glow effect */}
      <div
        className="absolute inset-0 rounded-3xl opacity-60 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, ${getGlowColor()}, transparent 70%)`,
          filter: 'blur(20px)',
          transform: 'scale(1.1)',
        }}
      />

      {/* Main card */}
      <div className="relative bg-black/40 backdrop-blur-2xl rounded-3xl p-6 border border-white/10 overflow-hidden">
        {/* Animated background particles */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white/30 rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 3}s`
              }}
            />
          ))}
        </div>

        {/* Gradient overlay */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${getVariantGradient()} opacity-10 group-hover:opacity-20 transition-opacity duration-500`}
        />

        {/* Holographic corner decorations */}
        <div className="absolute top-2 left-2 w-8 h-8">
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-cyan-400/60 rounded-tl-lg"></div>
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyan-400/60 rounded-br-lg"></div>
        </div>
        <div className="absolute top-2 right-2 w-8 h-8">
          <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-purple-400/60 rounded-tr-lg"></div>
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-purple-400/60 rounded-bl-lg"></div>
        </div>

        {/* Content */}
        <div className="relative z-10">
          {/* Icon */}
          <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${getVariantGradient()} mb-4 transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-6`}>
            <span className="text-3xl filter drop-shadow-lg">{icon}</span>
          </div>

          {/* Title */}
          <h3 className="text-sm font-medium text-white/70 mb-2 uppercase tracking-wider font-gaming">
            {title}
          </h3>

          {/* Value */}
          <div className={`text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r ${getVariantGradient()} mb-2 font-gaming transform transition-all duration-300 ${isAnimating ? 'scale-110' : 'scale-100'}`}>
            {value}
          </div>

          {/* Subtitle */}
          <p className="text-sm text-white/60 font-gaming">
            {subtitle}
          </p>

          {/* Animated pulse ring */}
          <div
            className={`absolute inset-0 rounded-3xl border-2 bg-gradient-to-r ${getVariantGradient()} opacity-0 group-hover:opacity-30`}
            style={{
              animation: isAnimating ? 'pulse-ring 2s ease-out' : 'none'
            }}
          />
        </div>

        {/* Interactive hover effect overlay */}
        <div
          className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{
            background: `radial-gradient(circle at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, rgba(255,255,255,0.1), transparent 50%)`,
          }}
        />
      </div>

      <style jsx>{`
        @keyframes pulse-ring {
          0% {
            transform: scale(1);
            opacity: 0.6;
          }
          100% {
            transform: scale(1.05);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};