import React from 'react';
import { Card, Badge, Button } from '../ui';

const OrderCard = ({ 
  order, 
  onViewDetails, 
  onUpdateStatus, 
  onNotifyCustomer,
  compact = false 
}) => {
  // Configuraciones de estado
  const statusConfig = {
    pending: { 
      variant: 'warning', 
      label: 'Pendiente', 
      icon: 'fas fa-clock',
      color: 'bg-yellow-100 text-yellow-800',
      nextStatus: 'preparing',
      nextLabel: 'Preparar'
    },
    preparing: { 
      variant: 'info', 
      label: 'Preparando', 
      icon: 'fas fa-fire',
      color: 'bg-blue-100 text-blue-800',
      nextStatus: 'ready',
      nextLabel: 'Marcar Listo'
    },
    ready: { 
      variant: 'success', 
      label: 'Listo', 
      icon: 'fas fa-check',
      color: 'bg-green-100 text-green-800',
      nextStatus: 'delivered',
      nextLabel: 'Entregar'
    },
    delivered: { 
      variant: 'default', 
      label: 'Entregado', 
      icon: 'fas fa-truck',
      color: 'bg-gray-100 text-gray-800',
      nextStatus: null,
      nextLabel: null
    }
  };

  const currentStatusConfig = statusConfig[order.status] || statusConfig.pending;
  
  // Calcular tiempo transcurrido
  const getTimeElapsed = (createdAt) => {
    const created = new Date(createdAt);
    const now = new Date();
    const diffMinutes = Math.floor((now - created) / (1000 * 60));
    
    if (diffMinutes < 60) {
      return `${diffMinutes} min`;
    } else {
      const hours = Math.floor(diffMinutes / 60);
      const minutes = diffMinutes % 60;
      return `${hours}h ${minutes}m`;
    }
  };

  // Determinar si la orden está retrasada
  const isDelayed = () => {
    const created = new Date(order.createdAt);
    const now = new Date();
    const diffMinutes = Math.floor((now - created) / (1000 * 60));
    return diffMinutes > order.estimatedTime && order.status !== 'delivered';
  };

  if (compact) {
    return (
      <Card hover className="p-4 cursor-pointer" onClick={() => onViewDetails && onViewDetails(order)}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">#{order.id.slice(-2)}</span>
            </div>
            <div>
              <p className="font-medium text-gray-900">{order.customerName}</p>
              <p className="text-sm text-gray-500">${order.total.toFixed(2)}</p>
            </div>
          </div>
          <Badge variant={currentStatusConfig.variant}>
            <i className={`${currentStatusConfig.icon} mr-1`}></i>
            {currentStatusConfig.label}
          </Badge>
        </div>
      </Card>
    );
  }

  return (
    <Card hover className={`p-6 ${isDelayed() ? 'border-red-300 bg-red-50' : ''}`}>
      {/* Header de la tarjeta */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold">{order.id.slice(-3)}</span>
          </div>
          
          <div>
            <h3 className="font-semibold text-gray-900">{order.customerName}</h3>
            <p className="text-sm text-gray-600">{order.customerPhone}</p>
            <div className="flex items-center space-x-2 mt-1">
              <Badge variant={order.orderType === 'delivery' ? 'info' : 'default'} size="sm">
                {order.orderType === 'delivery' ? (
                  <><i className="fas fa-truck mr-1"></i>Delivery</>
                ) : (
                  <><i className="fas fa-store mr-1"></i>Recoger</>
                )}
              </Badge>
              <Badge variant={order.paymentMethod === 'cash' ? 'warning' : 'success'} size="sm">
                {order.paymentMethod === 'cash' ? 'Efectivo' : 'Tarjeta'}
              </Badge>
            </div>
          </div>
        </div>
        
        <div className="text-right">
          <div className="flex items-center space-x-2">
            <Badge variant={currentStatusConfig.variant}>
              <i className={`${currentStatusConfig.icon} mr-1`}></i>
              {currentStatusConfig.label}
            </Badge>
            {isDelayed() && (
              <Badge variant="danger" size="sm">
                <i className="fas fa-exclamation-triangle mr-1"></i>
                Retrasado
              </Badge>
            )}
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Hace {getTimeElapsed(order.createdAt)}
          </p>
        </div>
      </div>

      {/* Items del pedido */}
      <div className="mb-4">
        <h4 className="text-sm font-medium text-gray-700 mb-2">Items:</h4>
        <div className="space-y-1">
          {order.items.slice(0, 3).map((item, index) => (
            <div key={index} className="flex justify-between text-sm">
              <span className="text-gray-600">
                {item.quantity}x {item.name}
              </span>
              <span className="font-medium">${item.total.toFixed(2)}</span>
            </div>
          ))}
          {order.items.length > 3 && (
            <p className="text-sm text-gray-500">
              +{order.items.length - 3} productos más...
            </p>
          )}
        </div>
      </div>

      {/* Dirección si es delivery */}
      {order.orderType === 'delivery' && order.customerAddress && (
        <div className="mb-4 p-3 bg-blue-50 rounded-lg">
          <div className="flex items-start space-x-2">
            <i className="fas fa-map-marker-alt text-blue-500 mt-1"></i>
            <div>
              <p className="text-sm font-medium text-blue-800">Dirección de entrega:</p>
              <p className="text-sm text-blue-700">{order.customerAddress}</p>
            </div>
          </div>
        </div>
      )}

      {/* Notas especiales */}
      {order.notes && (
        <div className="mb-4 p-3 bg-yellow-50 rounded-lg border-l-4 border-yellow-400">
          <div className="flex items-start space-x-2">
            <i className="fas fa-sticky-note text-yellow-600 mt-1"></i>
            <div>
              <p className="text-sm font-medium text-yellow-800">Notas especiales:</p>
              <p className="text-sm text-yellow-700">{order.notes}</p>
            </div>
          </div>
        </div>
      )}

      {/* Footer con total y acciones */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
        <div>
          <p className="text-lg font-bold text-gray-900">${order.total.toFixed(2)}</p>
          <p className="text-sm text-gray-500">
            Tiempo estimado: {order.estimatedTime} min
          </p>
        </div>
        
        <div className="flex space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onViewDetails && onViewDetails(order)}
            icon="fas fa-eye"
          />
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onNotifyCustomer && onNotifyCustomer(order)}
            icon="fab fa-whatsapp"
            className="text-green-600 hover:text-green-700"
          />
          
          {currentStatusConfig.nextStatus && (
            <Button
              variant="primary"
              size="sm"
              onClick={() => onUpdateStatus && onUpdateStatus(order.id, currentStatusConfig.nextStatus)}
              icon="fas fa-arrow-right"
            >
              {currentStatusConfig.nextLabel}
            </Button>
          )}
        </div>
      </div>

      {/* Indicador de progreso visual */}
      <div className="mt-4">
        <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
          <span>Recibido</span>
          <span>Preparando</span>
          <span>Listo</span>
          <span>Entregado</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-orange-500 to-orange-600 h-2 rounded-full transition-all duration-500"
            style={{ 
              width: order.status === 'pending' ? '25%' : 
                     order.status === 'preparing' ? '50%' : 
                     order.status === 'ready' ? '75%' : '100%' 
            }}
          ></div>
        </div>
      </div>
    </Card>
  );
};

export default OrderCard;