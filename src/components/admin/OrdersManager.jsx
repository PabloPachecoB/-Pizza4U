import React, { useState } from 'react';
import { Button, Card, Badge, Table, Modal, Input } from '../ui';
import { useNotifications } from '../../context/NotificationContext';

const OrdersManager = () => {
  const [orders, setOrders] = useState([
    {
      id: 'ORD-001',
      customerName: 'Juan Pérez',
      customerPhone: '+591 7001-2345',
      customerAddress: 'Av. Ballivián 123, Sopocachi',
      items: [
        { name: 'Pizza Margherita', quantity: 2, price: 15.99, total: 31.98 },
        { name: 'Coca Cola', quantity: 2, price: 2.50, total: 5.00 }
      ],
      subtotal: 36.98,
      delivery: 3.00,
      total: 39.98,
      status: 'pending',
      paymentMethod: 'cash',
      orderType: 'delivery',
      createdAt: '2024-01-15 14:30',
      estimatedTime: 30,
      notes: 'Sin cebolla en la pizza'
    },
    {
      id: 'ORD-002',
      customerName: 'María García',
      customerPhone: '+591 7002-3456',
      customerAddress: 'Calle Rosendo Gutiérrez 456',
      items: [
        { name: 'Pizza Pepperoni', quantity: 1, price: 18.99, total: 18.99 },
        { name: 'Pizza Vegetariana', quantity: 1, price: 17.99, total: 17.99 }
      ],
      subtotal: 36.98,
      delivery: 3.00,
      total: 39.98,
      status: 'preparing',
      paymentMethod: 'card',
      orderType: 'delivery',
      createdAt: '2024-01-15 14:15',
      estimatedTime: 25,
      notes: ''
    },
    {
      id: 'ORD-003',
      customerName: 'Carlos López',
      customerPhone: '+591 7003-4567',
      customerAddress: '',
      items: [
        { name: 'Pizza Especial', quantity: 1, price: 22.99, total: 22.99 }
      ],
      subtotal: 22.99,
      delivery: 0,
      total: 22.99,
      status: 'ready',
      paymentMethod: 'cash',
      orderType: 'pickup',
      createdAt: '2024-01-15 14:00',
      estimatedTime: 20,
      notes: 'Para recoger en tienda'
    },
    {
      id: 'ORD-004',
      customerName: 'Ana Martínez',
      customerPhone: '+591 7004-5678',
      customerAddress: 'Plaza San Francisco cerca',
      items: [
        { name: 'Pizza Margherita', quantity: 1, price: 15.99, total: 15.99 },
        { name: 'Pizza Pepperoni', quantity: 1, price: 18.99, total: 18.99 },
        { name: 'Sprite', quantity: 2, price: 2.50, total: 5.00 }
      ],
      subtotal: 39.98,
      delivery: 3.00,
      total: 42.98,
      status: 'delivered',
      paymentMethod: 'card',
      orderType: 'delivery',
      createdAt: '2024-01-15 13:45',
      estimatedTime: 35,
      notes: 'Llamar al llegar'
    }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  const { addNotification } = useNotifications();

  // Filtrar órdenes
  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.customerPhone.includes(searchQuery);
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Estadísticas
  const stats = {
    total: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    preparing: orders.filter(o => o.status === 'preparing').length,
    ready: orders.filter(o => o.status === 'ready').length,
    delivered: orders.filter(o => o.status === 'delivered').length,
    totalRevenue: orders.reduce((sum, o) => sum + o.total, 0)
  };

  // Configuraciones de estado
  const statusConfig = {
    pending: { 
      variant: 'warning', 
      label: 'Pendiente', 
      icon: 'fas fa-clock',
      color: 'bg-yellow-100 text-yellow-800'
    },
    preparing: { 
      variant: 'info', 
      label: 'Preparando', 
      icon: 'fas fa-fire',
      color: 'bg-blue-100 text-blue-800'
    },
    ready: { 
      variant: 'success', 
      label: 'Listo', 
      icon: 'fas fa-check',
      color: 'bg-green-100 text-green-800'
    },
    delivered: { 
      variant: 'default', 
      label: 'Entregado', 
      icon: 'fas fa-truck',
      color: 'bg-gray-100 text-gray-800'
    }
  };

  // Cambiar estado de orden
  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId 
        ? { ...order, status: newStatus }
        : order
    ));
    
    const statusLabel = statusConfig[newStatus]?.label || newStatus;
    addNotification({
      type: 'success',
      title: 'Estado actualizado',
      message: `Orden ${orderId} marcada como "${statusLabel}"`
    });
  };

  // Ver detalles de orden
  const handleViewOrder = (order) => {
    setSelectedOrder(order);
    setShowModal(true);
  };

  // Enviar notificación al cliente
  const handleNotifyCustomer = (order) => {
    addNotification({
      type: 'info',
      title: 'Notificación enviada',
      message: `WhatsApp enviado a ${order.customerName}`
    });
  };

  // Configuración de columnas para la tabla
  const tableColumns = [
    {
      header: 'Orden',
      key: 'id',
      render: (value, order) => (
        <div>
          <div className="font-bold text-gray-900">{value}</div>
          <div className="text-sm text-gray-500">{order.createdAt}</div>
        </div>
      )
    },
    {
      header: 'Cliente',
      key: 'customerName',
      render: (value, order) => (
        <div>
          <div className="font-medium text-gray-900">{value}</div>
          <div className="text-sm text-gray-500">{order.customerPhone}</div>
          <Badge variant={order.orderType === 'delivery' ? 'info' : 'default'} size="sm">
            {order.orderType === 'delivery' ? 'Delivery' : 'Recoger'}
          </Badge>
        </div>
      )
    },
    {
      header: 'Items',
      key: 'items',
      render: (items) => (
        <div>
          <div className="text-sm text-gray-900">
            {items.slice(0, 2).map(item => 
              `${item.quantity}x ${item.name}`
            ).join(', ')}
            {items.length > 2 && (
              <span className="text-gray-500"> +{items.length - 2} más</span>
            )}
          </div>
        </div>
      )
    },
    {
      header: 'Total',
      key: 'total',
      render: (value, order) => (
        <div>
          <div className="font-bold text-gray-900">${value.toFixed(2)}</div>
          <div className="text-sm text-gray-500">
            {order.paymentMethod === 'cash' ? 'Efectivo' : 'Tarjeta'}
          </div>
        </div>
      )
    },
    {
      header: 'Estado',
      key: 'status',
      render: (value, order) => (
        <div>
          <Badge variant={statusConfig[value]?.variant || 'default'}>
            <i className={`${statusConfig[value]?.icon} mr-1`}></i>
            {statusConfig[value]?.label || value}
          </Badge>
          <div className="text-sm text-gray-500 mt-1">
            {order.estimatedTime} min
          </div>
        </div>
      )
    },
    {
      header: 'Acciones',
      key: 'actions',
      render: (_, order) => (
        <div className="flex space-x-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleViewOrder(order)}
            icon="fas fa-eye"
          />
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleNotifyCustomer(order)}
            icon="fab fa-whatsapp"
            className="text-green-600"
          />
          {order.status !== 'delivered' && (
            <div className="relative group">
              <Button
                variant="ghost"
                size="sm"
                icon="fas fa-edit"
              />
              <div className="absolute right-0 mt-1 w-40 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                {Object.entries(statusConfig).map(([status, config]) => (
                  order.status !== status && (
                    <button
                      key={status}
                      onClick={() => updateOrderStatus(order.id, status)}
                      className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2"
                    >
                      <i className={`${config.icon} text-gray-400`}></i>
                      <span>Marcar como {config.label}</span>
                    </button>
                  )
                ))}
              </div>
            </div>
          )}
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gestión de Pedidos</h1>
          <p className="text-gray-600">Administra y rastrea todos los pedidos</p>
        </div>
        <Button variant="primary" icon="fas fa-plus">
          Nueva Orden
        </Button>
      </div>

      {/* Estadísticas */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
          <div className="text-sm text-gray-600">Total</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-yellow-600">{stats.pending}</div>
          <div className="text-sm text-gray-600">Pendientes</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-blue-600">{stats.preparing}</div>
          <div className="text-sm text-gray-600">Preparando</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-green-600">{stats.ready}</div>
          <div className="text-sm text-gray-600">Listos</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-gray-600">{stats.delivered}</div>
          <div className="text-sm text-gray-600">Entregados</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-orange-600">${stats.totalRevenue.toFixed(0)}</div>
          <div className="text-sm text-gray-600">Ingresos</div>
        </Card>
      </div>

      {/* Filtros y búsqueda */}
      <Card className="p-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex flex-wrap gap-2">
            <Button
              variant={statusFilter === 'all' ? 'primary' : 'ghost'}
              size="sm"
              onClick={() => setStatusFilter('all')}
            >
              Todas ({stats.total})
            </Button>
            {Object.entries(statusConfig).map(([status, config]) => (
              <Button
                key={status}
                variant={statusFilter === status ? 'primary' : 'ghost'}
                size="sm"
                onClick={() => setStatusFilter(status)}
              >
                <i className={`${config.icon} mr-1`}></i>
                {config.label} ({stats[status]})
              </Button>
            ))}
          </div>
          
          <Input
            placeholder="Buscar por orden, cliente o teléfono..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            icon="fas fa-search"
            className="md:w-64"
          />
        </div>
      </Card>

      {/* Tabla de órdenes */}
      <Card>
        <div className="p-6 border-b">
          <h3 className="text-lg font-semibold">Lista de Pedidos</h3>
        </div>
        <Table
          columns={tableColumns}
          data={filteredOrders}
          onRowClick={handleViewOrder}
        />
      </Card>

      {/* Modal de detalles de orden */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={`Detalles de la Orden ${selectedOrder?.id}`}
        size="lg"
      >
        {selectedOrder && (
          <div className="space-y-6">
            {/* Información del cliente */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3 flex items-center">
                  <i className="fas fa-user text-orange-500 mr-2"></i>
                  Información del Cliente
                </h4>
                <div className="space-y-2">
                  <p><span className="font-medium">Nombre:</span> {selectedOrder.customerName}</p>
                  <p><span className="font-medium">Teléfono:</span> {selectedOrder.customerPhone}</p>
                  {selectedOrder.customerAddress && (
                    <p><span className="font-medium">Dirección:</span> {selectedOrder.customerAddress}</p>
                  )}
                  <p>
                    <span className="font-medium">Tipo:</span>
                    <Badge variant={selectedOrder.orderType === 'delivery' ? 'info' : 'default'} className="ml-2">
                      {selectedOrder.orderType === 'delivery' ? 'Delivery' : 'Recoger en tienda'}
                    </Badge>
                  </p>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold mb-3 flex items-center">
                  <i className="fas fa-info-circle text-orange-500 mr-2"></i>
                  Detalles del Pedido
                </h4>
                <div className="space-y-2">
                  <p><span className="font-medium">Fecha:</span> {selectedOrder.createdAt}</p>
                  <p><span className="font-medium">Tiempo estimado:</span> {selectedOrder.estimatedTime} minutos</p>
                  <p><span className="font-medium">Método de pago:</span> {selectedOrder.paymentMethod === 'cash' ? 'Efectivo' : 'Tarjeta'}</p>
                  <p>
                    <span className="font-medium">Estado:</span>
                    <Badge variant={statusConfig[selectedOrder.status]?.variant} className="ml-2">
                      <i className={`${statusConfig[selectedOrder.status]?.icon} mr-1`}></i>
                      {statusConfig[selectedOrder.status]?.label}
                    </Badge>
                  </p>
                </div>
              </div>
            </div>

            {/* Items del pedido */}
            <div>
              <h4 className="font-semibold mb-3 flex items-center">
                <i className="fas fa-list text-orange-500 mr-2"></i>
                Items del Pedido
              </h4>
              <div className="bg-gray-50 rounded-lg p-4">
                {selectedOrder.items.map((item, index) => (
                  <div key={index} className="flex justify-between items-center py-2 border-b border-gray-200 last:border-b-0">
                    <div>
                      <span className="font-medium">{item.quantity}x {item.name}</span>
                      <span className="text-gray-500 ml-2">${item.price.toFixed(2)} c/u</span>
                    </div>
                    <span className="font-bold">${item.total.toFixed(2)}</span>
                  </div>
                ))}
                
                <div className="pt-3 mt-3 border-t border-gray-300 space-y-1">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>${selectedOrder.subtotal.toFixed(2)}</span>
                  </div>
                  {selectedOrder.delivery > 0 && (
                    <div className="flex justify-between">
                      <span>Delivery:</span>
                      <span>${selectedOrder.delivery.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-bold text-lg border-t border-gray-300 pt-2">
                    <span>Total:</span>
                    <span className="text-orange-600">${selectedOrder.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Notas */}
            {selectedOrder.notes && (
              <div>
                <h4 className="font-semibold mb-3 flex items-center">
                  <i className="fas fa-sticky-note text-orange-500 mr-2"></i>
                  Notas Especiales
                </h4>
                <p className="bg-yellow-50 p-3 rounded border-l-4 border-yellow-400 text-gray-700">
                  {selectedOrder.notes}
                </p>
              </div>
            )}

            {/* Acciones */}
            <div className="flex justify-end space-x-3 pt-6 border-t">
              <Button variant="ghost" onClick={() => setShowModal(false)}>
                Cerrar
              </Button>
              <Button
                variant="success"
                onClick={() => handleNotifyCustomer(selectedOrder)}
                icon="fab fa-whatsapp"
              >
                Notificar Cliente
              </Button>
              {selectedOrder.status !== 'delivered' && (
                <Button
                  variant="primary"
                  onClick={() => {
                    const nextStatus = selectedOrder.status === 'pending' ? 'preparing' :
                                     selectedOrder.status === 'preparing' ? 'ready' : 'delivered';
                    updateOrderStatus(selectedOrder.id, nextStatus);
                    setShowModal(false);
                  }}
                  icon="fas fa-arrow-right"
                >
                  Siguiente Estado
                </Button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default OrdersManager;