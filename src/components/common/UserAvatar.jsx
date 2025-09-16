import React, { useState } from 'react';
import { Badge } from '../ui';

const UserAvatar = ({
  user = {},
  size = 'md',
  variant = 'circle', // 'circle' | 'square' | 'rounded'
  showBadge = false,
  badgeStatus = 'online', // 'online' | 'offline' | 'away' | 'busy'
  showName = false,
  showRole = false,
  clickable = false,
  onClick,
  className = '',
  fallbackIcon = 'fas fa-user',
  colors = 'default', // 'default' | 'vibrant' | 'pastel'
  border = false,
  shadow = false
}) => {
  const [imageError, setImageError] = useState(false);

  // Configuraciones de tamaño
  const sizeConfig = {
    xs: {
      avatar: 'w-6 h-6',
      text: 'text-xs',
      badge: 'w-2 h-2',
      name: 'text-xs',
      role: 'text-xs'
    },
    sm: {
      avatar: 'w-8 h-8',
      text: 'text-sm',
      badge: 'w-2.5 h-2.5',
      name: 'text-sm',
      role: 'text-xs'
    },
    md: {
      avatar: 'w-10 h-10',
      text: 'text-base',
      badge: 'w-3 h-3',
      name: 'text-sm',
      role: 'text-xs'
    },
    lg: {
      avatar: 'w-12 h-12',
      text: 'text-lg',
      badge: 'w-3.5 h-3.5',
      name: 'text-base',
      role: 'text-sm'
    },
    xl: {
      avatar: 'w-16 h-16',
      text: 'text-xl',
      badge: 'w-4 h-4',
      name: 'text-lg',
      role: 'text-sm'
    },
    '2xl': {
      avatar: 'w-20 h-20',
      text: 'text-2xl',
      badge: 'w-5 h-5',
      name: 'text-xl',
      role: 'text-base'
    }
  };

  // Configuraciones de variante
  const variantConfig = {
    circle: 'rounded-full',
    square: 'rounded-none',
    rounded: 'rounded-lg'
  };

  // Configuraciones de estado del badge
  const badgeConfig = {
    online: 'bg-green-500',
    offline: 'bg-gray-400',
    away: 'bg-yellow-500',
    busy: 'bg-red-500'
  };

  // Esquemas de colores
  const colorSchemes = {
    default: [
      'bg-gray-500', 'bg-red-500', 'bg-yellow-500', 'bg-green-500', 
      'bg-blue-500', 'bg-indigo-500', 'bg-purple-500', 'bg-pink-500'
    ],
    vibrant: [
      'bg-red-600', 'bg-orange-600', 'bg-amber-600', 'bg-lime-600',
      'bg-emerald-600', 'bg-teal-600', 'bg-cyan-600', 'bg-blue-600',
      'bg-indigo-600', 'bg-violet-600', 'bg-purple-600', 'bg-fuchsia-600'
    ],
    pastel: [
      'bg-red-300', 'bg-orange-300', 'bg-amber-300', 'bg-lime-300',
      'bg-emerald-300', 'bg-teal-300', 'bg-cyan-300', 'bg-blue-300',
      'bg-indigo-300', 'bg-violet-300', 'bg-purple-300', 'bg-fuchsia-300'
    ]
  };

  const currentSize = sizeConfig[size] || sizeConfig.md;
  const currentVariant = variantConfig[variant] || variantConfig.circle;
  const currentColors = colorSchemes[colors] || colorSchemes.default;

  // Obtener iniciales del nombre
  const getInitials = (name) => {
    if (!name) return '';
    return name
      .split(' ')
      .filter(word => word.length > 0)
      .slice(0, 2)
      .map(word => word.charAt(0).toUpperCase())
      .join('');
  };

  // Generar color basado en el nombre
  const getColorFromName = (name) => {
    if (!name) return currentColors[0];
    
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    
    const index = Math.abs(hash) % currentColors.length;
    return currentColors[index];
  };

  // Preparar datos del usuario
  const userName = user.name || user.username || user.displayName || '';
  const userRole = user.role || user.position || '';
  const userImage = user.avatar || user.image || user.profilePicture || '';
  const initials = getInitials(userName);
  const backgroundColor = getColorFromName(userName);

  // Clases del avatar
  const avatarClasses = `
    ${currentSize.avatar}
    ${currentVariant}
    ${border ? 'ring-2 ring-white ring-offset-2' : ''}
    ${shadow ? 'shadow-md' : ''}
    ${clickable ? 'cursor-pointer hover:opacity-80 transition-opacity' : ''}
    ${className}
    relative flex-shrink-0 flex items-center justify-center overflow-hidden
  `.trim();

  // Manejar click
  const handleClick = () => {
    if (clickable && onClick) {
      onClick(user);
    }
  };

  // Renderizar el contenido del avatar
  const renderAvatarContent = () => {
    if (userImage && !imageError) {
      return (
        <img
          src={userImage}
          alt={userName}
          className="w-full h-full object-cover"
          onError={() => setImageError(true)}
        />
      );
    }

    if (initials) {
      return (
        <span className={`${currentSize.text} font-semibold text-white`}>
          {initials}
        </span>
      );
    }

    return (
      <i className={`${fallbackIcon} ${currentSize.text} text-white`}></i>
    );
  };

  const AvatarComponent = () => (
    <div
      className={`${avatarClasses} ${userImage && !imageError ? 'bg-gray-200' : backgroundColor}`}
      onClick={handleClick}
    >
      {renderAvatarContent()}
      
      {/* Badge de estado */}
      {showBadge && (
        <span className={`
          absolute -bottom-0 -right-0 
          ${currentSize.badge} 
          ${badgeConfig[badgeStatus]} 
          ${currentVariant}
          ring-2 ring-white
        `}></span>
      )}
    </div>
  );

  // Si solo queremos el avatar sin información adicional
  if (!showName && !showRole) {
    return <AvatarComponent />;
  }

  // Avatar con información del usuario
  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      <AvatarComponent />
      
      {(showName || showRole) && (
        <div className="min-w-0 flex-1">
          {showName && userName && (
            <p className={`${currentSize.name} font-medium text-gray-900 truncate`}>
              {userName}
            </p>
          )}
          {showRole && userRole && (
            <p className={`${currentSize.role} text-gray-500 truncate`}>
              {userRole}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

// Componente de grupo de avatares
export const AvatarGroup = ({ 
  users = [], 
  maxVisible = 3, 
  size = 'md',
  spacing = 'normal', // 'tight' | 'normal' | 'loose'
  showOverflow = true,
  onOverflowClick,
  className = ''
}) => {
  const spacingConfig = {
    tight: '-space-x-1',
    normal: '-space-x-2',
    loose: '-space-x-1'
  };

  const visibleUsers = users.slice(0, maxVisible);
  const overflowCount = users.length - maxVisible;

  return (
    <div className={`flex items-center ${spacingConfig[spacing]} ${className}`}>
      {visibleUsers.map((user, index) => (
        <UserAvatar
          key={user.id || index}
          user={user}
          size={size}
          border={true}
          className="relative z-10"
          style={{ zIndex: visibleUsers.length - index }}
        />
      ))}
      
      {showOverflow && overflowCount > 0 && (
        <div
          className={`
            ${sizeConfig[size]?.avatar || 'w-10 h-10'}
            rounded-full bg-gray-100 border-2 border-white
            flex items-center justify-center cursor-pointer
            hover:bg-gray-200 transition-colors
            relative z-0
          `}
          onClick={() => onOverflowClick && onOverflowClick(users.slice(maxVisible))}
        >
          <span className={`${sizeConfig[size]?.text || 'text-base'} font-medium text-gray-600`}>
            +{overflowCount}
          </span>
        </div>
      )}
    </div>
  );
};

// Componente de avatar con dropdown de información
export const AvatarWithDropdown = ({
  user = {},
  size = 'md',
  showDropdown = false,
  onDropdownToggle,
  dropdownContent,
  children,
  ...avatarProps
}) => {
  const [isOpen, setIsOpen] = useState(showDropdown);

  const toggleDropdown = () => {
    const newState = !isOpen;
    setIsOpen(newState);
    if (onDropdownToggle) {
      onDropdownToggle(newState);
    }
  };

  return (
    <div className="relative">
      <UserAvatar
        user={user}
        size={size}
        clickable={true}
        onClick={toggleDropdown}
        {...avatarProps}
      />
      
      {isOpen && (dropdownContent || children) && (
        <div className="absolute top-full right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 z-50 animate-scale-in">
          {dropdownContent || children}
        </div>
      )}
    </div>
  );
};

// Configuraciones de tamaño exportadas para uso externo
const sizeConfig = {
  xs: { avatar: 'w-6 h-6', text: 'text-xs', badge: 'w-2 h-2', name: 'text-xs', role: 'text-xs' },
  sm: { avatar: 'w-8 h-8', text: 'text-sm', badge: 'w-2.5 h-2.5', name: 'text-sm', role: 'text-xs' },
  md: { avatar: 'w-10 h-10', text: 'text-base', badge: 'w-3 h-3', name: 'text-sm', role: 'text-xs' },
  lg: { avatar: 'w-12 h-12', text: 'text-lg', badge: 'w-3.5 h-3.5', name: 'text-base', role: 'text-sm' },
  xl: { avatar: 'w-16 h-16', text: 'text-xl', badge: 'w-4 h-4', name: 'text-lg', role: 'text-sm' },
  '2xl': { avatar: 'w-20 h-20', text: 'text-2xl', badge: 'w-5 h-5', name: 'text-xl', role: 'text-base' }
};

export default UserAvatar;