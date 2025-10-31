import React from 'react';

interface GamingButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  fullWidth?: boolean;
  className?: string;
}

export const GamingButton: React.FC<GamingButtonProps> = ({
  children,
  onClick,
  disabled = false,
  loading = false,
  variant = 'primary',
  size = 'md',
  icon,
  fullWidth = false,
  className = ''
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'success':
        return 'from-emerald-600 via-green-500 to-emerald-600 hover:from-emerald-700 hover:via-green-600 hover:to-emerald-700 shadow-emerald-500/30 hover:shadow-emerald-500/50';
      case 'danger':
        return 'from-red-600 via-pink-600 to-red-600 hover:from-red-700 hover:via-pink-700 hover:to-red-700 shadow-red-500/30 hover:shadow-red-500/50';
      case 'warning':
        return 'from-yellow-600 via-amber-500 to-yellow-600 hover:from-yellow-700 hover:via-amber-600 hover:to-yellow-700 shadow-yellow-500/30 hover:shadow-yellow-500/50';
      case 'secondary':
        return 'from-gray-600 via-gray-500 to-gray-600 hover:from-gray-700 hover:via-gray-600 hover:to-gray-700 shadow-gray-500/30 hover:shadow-gray-500/50';
      default: // primary
        return 'from-purple-600 via-pink-600 to-indigo-600 hover:from-purple-700 hover:via-pink-700 hover:to-indigo-700 shadow-purple-500/30 hover:shadow-purple-500/50';
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'sm': return 'px-4 py-2 text-sm';
      case 'lg': return 'px-8 py-4 text-lg';
      default: return 'px-6 py-3 text-base';
    }
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        relative inline-flex items-center justify-center space-x-3
        bg-gradient-to-r ${getVariantStyles()}
        text-white font-gaming font-bold
        rounded-2xl
        transform transition-all duration-300
        hover:scale-105 active:scale-95
        shadow-2xl
        disabled:opacity-50 disabled:cursor-not-allowed
        disabled:transform-none
        ${fullWidth ? 'w-full' : ''}
        ${getSizeStyles()}
        ${className}
        overflow-hidden group
      `}
    >
      {/* Animated background overlay */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.2), transparent)`
        }}
      />

      {/* Ripple effect on hover */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: 'radial-gradient(circle at center, rgba(255, 255, 255, 0.1) 0%, transparent 70%)'
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex items-center space-x-3">
        {loading && (
          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
        )}
        {!loading && icon && <span className="w-5 h-5">{icon}</span>}
        <span>{children}</span>
      </div>

      {/* Edge highlight */}
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{
          background: 'linear-gradient(to right, transparent, rgba(255, 255, 255, 0.1), transparent)',
          transform: 'translateX(-100%)',
          transition: 'transform 0.6s'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateX(100%)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateX(-100%)';
        }}
      />

      {/* Pulse effect when active */}
      {disabled && (
        <div className="absolute inset-0 rounded-2xl animate-ping bg-white/20" />
      )}
    </button>
  );
};