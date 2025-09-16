import React from 'react';
import { Card } from '../ui';

const StatCard = ({ 
  title, 
  value, 
  change, 
  trend, 
  icon, 
  color = 'orange',
  size = 'md',
  loading = false,
  onClick,
  subtitle,
  footer,
  animated = true,
  className = ''
}) => {
  // Configuraciones de color
  const colorClasses = {
    orange: {
      bg: 'bg-orange-500',
      light: 'bg-orange-100',
      text: 'text-orange-600',
      gradient: 'from-orange-500 to-orange-600'
    },
    blue: {
      bg: 'bg-blue-500',
      light: 'bg-blue-100',
      text: 'text-blue-600',
      gradient: 'from-blue-500 to-blue-600'
    },
    green: {
      bg: 'bg-green-500',
      light: 'bg-green-100',
      text: 'text-green-600',
      gradient: 'from-green-500 to-green-600'
    },
    purple: {
      bg: 'bg-purple-500',
      light: 'bg-purple-100',
      text: 'text-purple-600',
      gradient: 'from-purple-500 to-purple-600'
    },
    red: {
      bg: 'bg-red-500',
      light: 'bg-red-100',
      text: 'text-red-600',
      gradient: 'from-red-500 to-red-600'
    },
    yellow: {
      bg: 'bg-yellow-500',
      light: 'bg-yellow-100',
      text: 'text-yellow-600',
      gradient: 'from-yellow-500 to-yellow-600'
    },
    indigo: {
      bg: 'bg-indigo-500',
      light: 'bg-indigo-100',
      text: 'text-indigo-600',
      gradient: 'from-indigo-500 to-indigo-600'
    },
    gray: {
      bg: 'bg-gray-500',
      light: 'bg-gray-100',
      text: 'text-gray-600',
      gradient: 'from-gray-500 to-gray-600'
    }
  };

  // Configuraciones de tamaño
  const sizeClasses = {
    sm: {
      padding: 'p-4',
      iconSize: 'w-8 h-8',
      iconText: 'text-lg',
      valueText: 'text-xl',
      titleText: 'text-sm',
      changeText: 'text-xs'
    },
    md: {
      padding: 'p-6',
      iconSize: 'w-12 h-12',
      iconText: 'text-xl',
      valueText: 'text-2xl',
      titleText: 'text-sm',
      changeText: 'text-sm'
    },
    lg: {
      padding: 'p-8',
      iconSize: 'w-16 h-16',
      iconText: 'text-2xl',
      valueText: 'text-3xl',
      titleText: 'text-base',
      changeText: 'text-base'
    }
  };

  const currentColor = colorClasses[color] || colorClasses.orange;
  const currentSize = sizeClasses[size] || sizeClasses.md;

  // Componente de Loading
  if (loading) {
    return (
      <Card className={`${currentSize.padding} ${className} animate-pulse`}>
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-3"></div>
            <div className="h-8 bg-gray-200 rounded w-1/2 mb-2"></div>
            {change && <div className="h-3 bg-gray-200 rounded w-1/3"></div>}
          </div>
          <div className={`${currentSize.iconSize} bg-gray-200 rounded-lg`}></div>
        </div>
      </Card>
    );
  }

  // Determinar el color del cambio basado en la tendencia
  const getChangeColor = () => {
    if (!change || !trend) return 'text-gray-500';
    
    if (trend === 'up') return 'text-green-600';
    if (trend === 'down') return 'text-red-600';
    return 'text-gray-500';
  };

  // Determinar el icono de tendencia
  const getTrendIcon = () => {
    if (!trend) return null;
    
    if (trend === 'up') return 'fas fa-arrow-up';
    if (trend === 'down') return 'fas fa-arrow-down';
    if (trend === 'stable') return 'fas fa-minus';
    return null;
  };

  return (
    <Card 
      hover={!!onClick} 
      className={`${currentSize.padding} ${className} ${onClick ? 'cursor-pointer' : ''} ${
        animated ? 'transition-all duration-300 hover:shadow-lg' : ''
      }`}
      onClick={onClick}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1 min-w-0">
          {/* Título */}
          <p className={`${currentSize.titleText} font-medium text-gray-600 mb-1 truncate`}>
            {title}
          </p>
          
          {/* Valor principal */}
          <p className={`${currentSize.valueText} font-bold text-gray-900 mb-1`}>
            {value}
          </p>
          
          {/* Subtítulo opcional */}
          {subtitle && (
            <p className="text-xs text-gray-500 mb-2">{subtitle}</p>
          )}
          
          {/* Cambio/Tendencia */}
          {change && (
            <div className="flex items-center space-x-1">
              {getTrendIcon() && (
                <i className={`${getTrendIcon()} ${currentSize.changeText} ${getChangeColor()}`}></i>
              )}
              <span className={`${currentSize.changeText} font-medium ${getChangeColor()}`}>
                {change}
              </span>
              <span className="text-xs text-gray-500 ml-1">vs anterior</span>
            </div>
          )}
          
          {/* Footer opcional */}
          {footer && (
            <div className="mt-2 text-xs text-gray-500">
              {footer}
            </div>
          )}
        </div>
        
        {/* Icono */}
        {icon && (
          <div className={`${currentSize.iconSize} bg-gradient-to-br ${currentColor.gradient} rounded-lg flex items-center justify-center flex-shrink-0 ml-4`}>
            <i className={`${icon} text-white ${currentSize.iconText}`}></i>
          </div>
        )}
      </div>
    </Card>
  );
};

// Componente de StatCard con gráfico simple
export const StatCardWithChart = ({ 
  title, 
  value, 
  data = [], 
  color = 'orange', 
  icon,
  change,
  trend 
}) => {
  const currentColor = colorClasses[color] || colorClasses.orange;
  
  // Crear puntos para un gráfico simple
  const maxValue = Math.max(...data);
  const points = data.map((point, index) => {
    const x = (index / (data.length - 1)) * 100;
    const y = 100 - (point / maxValue) * 80;
    return `${x},${y}`;
  }).join(' ');

  return (
    <Card hover className="p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          {change && (
            <div className="flex items-center space-x-1 mt-1">
              <i className={`fas fa-arrow-${trend === 'up' ? 'up' : 'down'} text-sm ${
                trend === 'up' ? 'text-green-600' : 'text-red-600'
              }`}></i>
              <span className={`text-sm font-medium ${
                trend === 'up' ? 'text-green-600' : 'text-red-600'
              }`}>
                {change}
              </span>
            </div>
          )}
        </div>
        
        {icon && (
          <div className={`w-12 h-12 ${currentColor.bg} rounded-lg flex items-center justify-center`}>
            <i className={`${icon} text-white text-xl`}></i>
          </div>
        )}
      </div>
      
      {/* Mini gráfico */}
      {data.length > 0 && (
        <div className="h-16">
          <svg width="100%" height="100%" viewBox="0 0 100 100" className="overflow-visible">
            <polyline
              fill="none"
              stroke={`rgb(${color === 'orange' ? '249 115 22' : '59 130 246'})`}
              strokeWidth="2"
              points={points}
            />
          </svg>
        </div>
      )}
    </Card>
  );
};

// Componente de StatCard compacto para uso en listas
export const CompactStatCard = ({ title, value, icon, color = 'orange' }) => {
  const currentColor = colorClasses[color] || colorClasses.orange;
  
  return (
    <div className="flex items-center space-x-3 p-3 bg-white rounded-lg border border-gray-200">
      <div className={`w-10 h-10 ${currentColor.bg} rounded-lg flex items-center justify-center flex-shrink-0`}>
        <i className={`${icon} text-white`}></i>
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs text-gray-500 truncate">{title}</p>
        <p className="text-lg font-bold text-gray-900">{value}</p>
      </div>
    </div>
  );
};

// Configuraciones de color para export
const colorClasses = {
  orange: {
    bg: 'bg-orange-500',
    light: 'bg-orange-100',
    text: 'text-orange-600',
    gradient: 'from-orange-500 to-orange-600'
  },
  blue: {
    bg: 'bg-blue-500',
    light: 'bg-blue-100',
    text: 'text-blue-600',
    gradient: 'from-blue-500 to-blue-600'
  },
  green: {
    bg: 'bg-green-500',
    light: 'bg-green-100',
    text: 'text-green-600',
    gradient: 'from-green-500 to-green-600'
  },
  purple: {
    bg: 'bg-purple-500',
    light: 'bg-purple-100',
    text: 'text-purple-600',
    gradient: 'from-purple-500 to-purple-600'
  },
  red: {
    bg: 'bg-red-500',
    light: 'bg-red-100',
    text: 'text-red-600',
    gradient: 'from-red-500 to-red-600'
  },
  yellow: {
    bg: 'bg-yellow-500',
    light: 'bg-yellow-100',
    text: 'text-yellow-600',
    gradient: 'from-yellow-500 to-yellow-600'
  },
  indigo: {
    bg: 'bg-indigo-500',
    light: 'bg-indigo-100',
    text: 'text-indigo-600',
    gradient: 'from-indigo-500 to-indigo-600'
  },
  gray: {
    bg: 'bg-gray-500',
    light: 'bg-gray-100',
    text: 'text-gray-600',
    gradient: 'from-gray-500 to-gray-600'
  }
};

export default StatCard;