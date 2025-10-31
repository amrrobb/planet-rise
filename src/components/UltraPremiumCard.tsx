'use client';

import React, { useState, useRef, useEffect } from 'react';

interface UltraPremiumCardProps {
  children: React.ReactNode;
  title?: string;
  variant?: 'nebula' | 'galaxy' | 'aurora' | 'cosmic' | 'quantum';
  glowEffect?: boolean;
  floatingAnimation?: boolean;
  hoverEffect?: boolean;
  className?: string;
}

export const UltraPremiumCard: React.FC<UltraPremiumCardProps> = ({
  children,
  title,
  variant = 'nebula',
  glowEffect = true,
  floatingAnimation = false,
  hoverEffect = false,
  className = ''
}) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  // Add CSS animations on mount
  useEffect(() => {
    if (typeof document !== 'undefined') {
      const style = document.createElement('style');
      style.textContent = `
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotateX(0deg); }
          50% { transform: translateY(-10px) rotateX(2deg); }
        }

        @keyframes pulse {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.05); opacity: 0.7; }
          100% { transform: scale(1); opacity: 1; }
        }

        @keyframes bounce {
          0%, 20%, 53%, 80%, 100% { transform: translateY(0) translateX(0); }
          40%, 43% { transform: translateY(-30px) translateX(0); }
          70% { transform: translateY(-15px) translateX(0); }
        }
      `;
      document.head.appendChild(style);
      return () => {
        document.head.removeChild(style);
      };
    }
  }, []);

  const getVariantGradient = () => {
    switch (variant) {
      case 'nebula':
        return 'from-purple-900/60 via-pink-800/50 to-indigo-900/60';
      case 'galaxy':
        return 'from-blue-900/60 via-cyan-800/50 to-purple-900/60';
      case 'aurora':
        return 'from-green-900/60 via-emerald-800/50 to-teal-900/60';
      case 'cosmic':
        return 'from-orange-900/60 via-red-800/50 to-pink-900/60';
      case 'quantum':
        return 'from-cyan-900/60 via-blue-800/50 to-purple-900/60';
      default:
        return 'from-gray-900/60 via-purple-800/50 to-gray-900/60';
    }
  };

  const getBorderGradient = () => {
    switch (variant) {
      case 'nebula':
        return 'border-purple-500/50 via-pink-500/40 to-indigo-500/50';
      case 'galaxy':
        return 'border-blue-500/50 via-cyan-500/40 to-purple-500/50';
      case 'aurora':
        return 'border-green-500/50 via-emerald-500/40 to-teal-500/50';
      case 'cosmic':
        return 'border-orange-500/50 via-red-500/40 to-pink-500/50';
      case 'quantum':
        return 'border-cyan-500/50 via-blue-500/40 to-purple-500/50';
      default:
        return 'border-gray-500/50 via-purple-500/40 to-gray-500/50';
    }
  };

  const getTitleGradient = () => {
    switch (variant) {
      case 'nebula': return 'from-purple-400 via-pink-400 to-indigo-400';
      case 'galaxy': return 'from-blue-400 via-cyan-400 to-purple-400';
      case 'aurora': return 'from-green-400 via-emerald-400 to-teal-400';
      case 'cosmic': return 'from-orange-400 via-red-400 to-pink-400';
      case 'quantum': return 'from-cyan-400 via-blue-400 to-purple-400';
      default: return 'from-gray-400 to-slate-400';
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`
        relative
        bg-gradient-to-br ${getVariantGradient()}
        backdrop-blur-3xl
        ${floatingAnimation ? 'animate-float' : ''}
        rounded-3xl
        p-8
        border ${getBorderGradient()}
        ${glowEffect ? 'shadow-2xl shadow-purple-500/50' : 'shadow-xl'}
        transform transition-all duration-500 hover:scale-105 hover:rotate-1
        overflow-hidden
        group
        ${className}
      `}
      style={{
        transform: `perspective(1000px) rotateX(${floatingAnimation ? Math.sin(Date.now() / 1000) * 2 : 0}deg)`,
        boxShadow: glowEffect ? `
          0 25px 50px -12px rgba(139, 92, 246, 0.5),
          0 0 100px -20px rgba(139, 92, 246, 0.3),
          inset 0 0 50px rgba(139, 92, 246, 0.1)
        ` : '0 10px 25px -5px rgba(0, 0, 0, 0.3)'
      }}
    >
      {/* Animated background particles */}
      <div className="absolute inset-0 opacity-30">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      {/* Holographic corner decorations */}
      <div className="absolute top-0 left-0 w-12 h-12">
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/20 to-transparent border-l-2 border-t-2 border-white/30 rounded-tl-xl" />
      </div>
      <div className="absolute top-0 right-0 w-12 h-12">
        <div className="absolute inset-0 bg-gradient-to-bl from-transparent via-white/20 to-transparent border-r-2 border-t-2 border-white/30 rounded-tr-xl" />
      </div>
      <div className="absolute bottom-0 left-0 w-12 h-12">
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent border-l-2 border-b-2 border-white/30 rounded-bl-xl" />
      </div>
      <div className="absolute bottom-0 right-0 w-12 h-12">
        <div className="absolute inset-0 bg-gradient-to-tl from-transparent via-white/20 to-transparent border-r-2 border-b-2 border-white/30 rounded-br-xl" />
      </div>

      {/* Title */}
      {title && (
        <div className="relative z-10 mb-6">
          <h3 className={`text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r ${getTitleGradient()} text-center font-bold`}>
            {title}
          </h3>
          {/* Title underline */}
          <div className="w-24 h-1 mx-auto mt-2 bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 rounded-full" />
        </div>
      )}

      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>

      {/* Interactive hover effect */}
      <div
        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, rgba(255, 255, 255, 0.15) 0%, transparent 70%)`
        }}
      />

      {/* Pulsing edge effect */}
      <div
        className="absolute inset-0 rounded-3xl border-2 border-white/20 animate-pulse"
        style={{
          animation: 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite'
        }}
      />

      {/* Floating orb */}
      {floatingAnimation && (
        <div
          className="absolute -top-2 -right-2 w-4 h-4 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full shadow-lg shadow-purple-400/50 animate-bounce"
          style={{
            animation: 'bounce 2s infinite'
          }}
        />
      )}
    </div>
  );
};