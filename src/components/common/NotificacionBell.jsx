import React, { useState, useEffect } from 'react';
import { Button, Badge, Card } from '../ui';
import { useNotifications } from '../../context/NotificationContext';

const NotificationBell = ({ 
  className = '',
  size = 'md',
  showBadge = true,
  maxNotifications = 5,
  autoHide = true,
  markAsReadOnClick = true
}) => {
  const { notifications } = useNotifications();
  const [isOpen, setIsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [recentNotifications, setRecentNotifications] = useState([]);

  // Simulación de notificaciones del sistema (en un sitio web real vendrían del backend)
  const [systemNotifications, setSystemNotifications] = useState([
    {
      id: 1,
      type: 'order',
      title: 'Nueva orden recibida',
      message: 'Orden #ORD-001 - Juan Pérez',
      timestamp: new Date(Date.now() - 5 * 60 * 1000), // 5 minutos atrás
      read: false,
      icon: 'fas fa-shopping-cart',
      color: 'blue'
    },
    {
      id: 2,
      type: 'stock',
      title: 'Stock bajo',
      message: 'Pizza Margherita - Solo quedan 3 unidades',
      timestamp: new Date(Date.now() - 15 * 60 * 1000), // 15 minutos atrás
      read: false,
      icon: 'fas fa-exclamation-triangle',
      color: 'orange'
    },
    {
      id: 3,
      type: 'payment',
      title: 'Pago confirmado',
      message: 'Orden #ORD-002 - $42.50',
      timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30 minutos atrás
      read: true,
      icon: 'fas fa-credit-card',
      color: 'green'
    }
  ]);

  // Configuraciones de tamaño
  const sizeConfig = {
    sm: {
      button: 'w-8 h-8',
      icon: 'text-sm',
      badge: 'w-4 h-4 text-xs'
    },
    md: {
      button: 'w-10 h-10',
      icon: 'text-base',
      badge: 'w-5 h-5 text-xs'
    },
    lg: {
      button: 'w-12 h-12',
      icon: 'text-lg',
      badge: 'w-6 h-6 text-sm'
    }
  };

  const currentSize = sizeConfig[size] || sizeConfig.md;

  // Calcular notificaciones no leídas
  useEffect(() => {
    const unread = systemNotifications.filter(n => !n.read).length;
    setUnreadCount(unread);
    setRecentNotifications(
      systemNotifications
        .sort((a, b) => b.timestamp - a.timestamp)
        .slice(0, maxNotifications)
    );
  }, [systemNotifications, maxNotifications]);

  // Cerrar dropdown al hacer click fuera
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (autoHide && isOpen && !event.target.closest('.notification-bell')) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, autoHide]);

  // Marcar como leída
  const markAsRead = (notificationId) => {
    setSystemNotifications(prev => 
      prev.map(notification => 
        notification.id === notificationId 
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  // Marcar todas como leídas
  const markAllAsRead = () => {
    setSystemNotifications(prev => 
      prev.map(notification => ({ ...notification, read: true }))
    );
  };

  // Manejar click en la campana
  const handleBellClick = () => {
    setIsOpen(!isOpen);
    
    if (markAsReadOnClick && unreadCount > 0) {
      // Marcar las notificaciones visibles como leídas
      setTimeout(() => {
        markAllAsRead();
      }, 500);
    }
  };

  // Formatear tiempo relativo
  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const diffMs = now - timestamp;
    const diffMinutes = Math.floor(diffMs / (1000 * 60));
    
    if (diffMinutes < 1) return 'Ahora';
    if (diffMinutes < 60) return `${diffMinutes}m`;
    
    const diffHours = Math.floor(diffMinutes / 60);
    if (diffHours < 24) return `${diffHours}h`;
    
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays}d`;
  };

  // Obtener color del icono según el tipo
  const getNotificationColor = (type, color) => {
    const colors = {
      blue: 'text-blue-600 bg-blue-100',
      green: 'text-green-600 bg-green-100',
      orange: 'text-orange-600 bg-orange-100',
      red: 'text-red-600 bg-red-100',
      purple: 'text-purple-600 bg-purple-100'
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className={`relative notification-bell ${className}`}>
      {/* Botón de la campana */}
      <button
        onClick={handleBellClick}
        className={`
          ${currentSize.button} 
          bg-gray-100 hover:bg-gray-200 
          rounded-full 
          flex items-center justify-center 
          transition-all duration-200 
          relative
          ${isOpen ? 'bg-orange-100 text-orange-600' : 'text-gray-600'}
        `}
      >
        <i className={`fas fa-bell ${currentSize.icon} ${unreadCount > 0 ? 'animate-pulse' : ''}`}></i>
        
        {/* Badge de notificaciones no leídas */}
        {showBadge && unreadCount > 0 && (
          <span className={`
            absolute -top-1 -right-1 
            ${currentSize.badge}
            bg-red-500 text-white 
            rounded-full 
            flex items-center justify-center 
            font-bold
            animate-pulse
          `}>
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown de notificaciones */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 z-50 animate-scale-in">
          {/* Header */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900">Notificaciones</h3>
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="text-sm text-orange-600 hover:text-orange-700 font-medium"
                >
                  Marcar todas como leídas
                </button>
              )}
            </div>
            {unreadCount > 0 && (
              <p className="text-sm text-gray-500 mt-1">
                {unreadCount} notificación{unreadCount !== 1 ? 'es' : ''} sin leer
              </p>
            )}
          </div>

          {/* Lista de notificaciones */}
          <div className="max-h-96 overflow-y-auto">
            {recentNotifications.length > 0 ? (
              recentNotifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`
                    p-4 border-b border-gray-100 last:border-b-0 
                    hover:bg-gray-50 cursor-pointer transition-colors
                    ${!notification.read ? 'bg-blue-50' : ''}
                  `}
                  onClick={() => markAsRead(notification.id)}
                >
                  <div className="flex items-start space-x-3">
                    {/* Icono */}
                    <div className={`
                      w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0
                      ${getNotificationColor(notification.type, notification.color)}
                    `}>
                      <i className={`${notification.icon} text-sm`}></i>
                    </div>
                    
                    {/* Contenido */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className="font-medium text-gray-900 text-sm truncate">
                            {notification.title}
                          </p>
                          <p className="text-gray-600 text-sm mt-1 line-clamp-2">
                            {notification.message}
                          </p>
                        </div>
                        <div className="flex items-center space-x-2 ml-2">
                          <span className="text-xs text-gray-500">
                            {formatTimeAgo(notification.timestamp)}
                          </span>
                          {!notification.read && (
                            <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center">
                <i className="fas fa-bell-slash text-3xl text-gray-300 mb-3"></i>
                <p className="text-gray-500">No hay notificaciones</p>
              </div>
            )}
          </div>

          {/* Footer */}
          {recentNotifications.length > 0 && (
            <div className="p-3 border-t border-gray-200 bg-gray-50">
              <button className="w-full text-center text-sm text-orange-600 hover:text-orange-700 font-medium py-1">
                Ver todas las notificaciones
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// Componente simple de notificación inline
export const InlineNotification = ({ 
  type = 'info', 
  title, 
  message, 
  onClose,
  icon,
  className = ''
}) => {
  const typeConfig = {
    info: {
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      icon: icon || 'fas fa-info-circle',
      iconColor: 'text-blue-600',
      titleColor: 'text-blue-800',
      messageColor: 'text-blue-700'
    },
    success: {
      bg: 'bg-green-50',
      border: 'border-green-200',
      icon: icon || 'fas fa-check-circle',
      iconColor: 'text-green-600',
      titleColor: 'text-green-800',
      messageColor: 'text-green-700'
    },
    warning: {
      bg: 'bg-yellow-50',
      border: 'border-yellow-200',
      icon: icon || 'fas fa-exclamation-triangle',
      iconColor: 'text-yellow-600',
      titleColor: 'text-yellow-800',
      messageColor: 'text-yellow-700'
    },
    error: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      icon: icon || 'fas fa-exclamation-circle',
      iconColor: 'text-red-600',
      titleColor: 'text-red-800',
      messageColor: 'text-red-700'
    }
  };

  const config = typeConfig[type] || typeConfig.info;

  return (
    <div className={`
      ${config.bg} ${config.border} 
      border-l-4 p-4 rounded-r-lg 
      ${className}
    `}>
      <div className="flex items-start">
        <i className={`${config.icon} ${config.iconColor} mr-3 mt-0.5`}></i>
        <div className="flex-1">
          {title && (
            <h4 className={`font-medium ${config.titleColor} mb-1`}>
              {title}
            </h4>
          )}
          {message && (
            <p className={`text-sm ${config.messageColor}`}>
              {message}
            </p>
          )}
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className={`${config.iconColor} hover:opacity-75 ml-2`}
          >
            <i className="fas fa-times"></i>
          </button>
        )}
      </div>
    </div>
  );
};

export default NotificationBell;