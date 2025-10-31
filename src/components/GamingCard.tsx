import React from 'react';

interface GamingCardProps {
  children: React.ReactNode;
  title?: string;
  variant?: 'default' | 'emerald' | 'blue' | 'purple' | 'pink' | 'golden';
  glowing?: boolean;
  className?: string;
}

export const GamingCard: React.FC<GamingCardProps> = ({
  children,
  title,
  variant = 'default',
  glowing = true,
  className = ''
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'emerald':
        return 'from-emerald-900/40 via-emerald-800/30 to-emerald-900/40 border-emerald-500/40 shadow-emerald-500/30';
      case 'blue':
        return 'from-blue-900/40 via-blue-800/30 to-blue-900/40 border-blue-500/40 shadow-blue-500/30';
      case 'purple':
        return 'from-purple-900/40 via-purple-800/30 to-purple-900/40 border-purple-500/40 shadow-purple-500/30';
      case 'pink':
        return 'from-pink-900/40 via-pink-800/30 to-pink-900/40 border-pink-500/40 shadow-pink-500/30';
      case 'golden':
        return 'from-yellow-900/40 via-amber-800/30 to-yellow-900/40 border-yellow-500/40 shadow-yellow-500/30';
      default:
        return 'from-gray-900/40 via-gray-800/30 to-gray-900/40 border-gray-500/40 shadow-gray-500/30';
    }
  };

  const getTitleGradient = () => {
    switch (variant) {
      case 'emerald': return 'from-emerald-400 to-green-400';
      case 'blue': return 'from-blue-400 to-cyan-400';
      case 'purple': return 'from-purple-400 to-pink-400';
      case 'pink': return 'from-pink-400 to-rose-400';
      case 'golden': return 'from-yellow-400 to-amber-400';
      default: return 'from-gray-400 to-slate-400';
    }
  };

  return (
    <div
      className={`
        relative bg-gradient-to-br ${getVariantStyles()}
        backdrop-blur-2xl rounded-3xl p-6 border
        ${glowing ? 'shadow-2xl' : ''}
        transform transition-all duration-300 hover:scale-105
        overflow-hidden
        ${className}
      `}
      style={{
        boxShadow: glowing ? `
          0 20px 40px -10px rgba(0, 0, 0, 0.4),
          0 0 60px -15px rgba(139, 92, 246, 0.3),
          inset 0 1px 0 rgba(255, 255, 255, 0.1)
        ` : '0 10px 25px -5px rgba(0, 0, 0, 0.3)'
      }}
    >
      {/* Animated corner decorations */}
      <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-white/20 rounded-tl-xl animate-pulse"></div>
      <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-white/20 rounded-tr-xl animate-pulse" style={{ animationDelay: '0.5s' }}></div>
      <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-white/20 rounded-bl-xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-white/20 rounded-br-xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>

      {/* Inner glow effect */}
      <div
        className="absolute inset-0 rounded-3xl opacity-50"
        style={{
          background: `radial-gradient(circle at 30% 30%,
            rgba(139, 92, 246, 0.2) 0%,
            transparent 50%)`
        }}
      />

      {/* Title */}
      {title && (
        <div className="relative z-10 mb-4">
          <h3 className="text-2xl font-gaming font-bold text-transparent bg-clip-text bg-gradient-to-r {getTitleGradient()} text-glow">
            {title}
          </h3>
        </div>
      )}

      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>

      {/* Hover overlay effect */}
      <div
        className="absolute inset-0 rounded-3xl opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: `radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%),
            rgba(255, 255, 255, 0.1) 0%,
            transparent 50%)`
        }}
      />
    </div>
  );
};