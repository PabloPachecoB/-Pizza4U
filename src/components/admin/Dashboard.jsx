import React, { useState } from 'react';
import { Card, Button, Badge, StatsCard } from '../ui';
import { useNotifications } from '../../context/NotificationContext';

const Dashboard = () => {
  const [timeRange, setTimeRange] = useState('today');
  const { addNotification } = useNotifications();

  // Datos simulados del dashboard
  const stats = {
    today: {
      sales: 2847.50,
      orders: 42,
      customers: 38,
      avgOrder: 67.80,
      growth: '+12.5%',
      ordersGrowth: '+8.3%',
      customersGrowth: '+15.2%',
      avgGrowth: '+4.1%'
    },
    week: {
      sales: 18950.75,
      orders: 285,
      customers: 220,
      avgOrder: 66.50,
      growth: '+18.7%',
      ordersGrowth: '+22.1%',
      customersGrowth: '+19.8%',
      avgGrowth: '+2.8%'
    },
    month: {
      sales: 85420.30,
      orders: 1247,
      customers: 890,
      avgOrder: 68.50,
      growth: '+25.3%',
      ordersGrowth: '+28.9%',
      customersGrowth: '+31.2%',
      avgGrowth: '+6.2%'
    }
  };

  const currentStats = stats[timeRange];

  // Pedidos recientes
  const recentOrders = [
    {
      id: '#ORD-001',
      customer: 'Juan Pérez',
      items: ['Pizza Margherita', 'Coca Cola'],
      total: 23.99,
      status: 'preparing',
      time: '5 min'
    },
    {
      id: '#ORD-002',
      customer: 'María García',
      items: ['Pizza Pepperoni', 'Pizza Vegetariana'],
      total: 36.98,
      status: 'ready',
      time: '2 min'
    },
    {
      id: '#ORD-003',
      customer: 'Carlos López',
      items: ['Pizza Especial'],
      total: 22.99,
      status: 'delivered',
      time: '15 min'
    },
    {
      id: '#ORD-004',
      customer: 'Ana Martínez',
      items: ['Pizza Margherita', 'Pizza Pepperoni', 'Sprite'],
      total: 42.97,
      status: 'pending',
      time: '1 min'
    }
  ];

  // Productos más vendidos
  const topProducts = [
    { name: 'Pizza Margherita', sales: 156, revenue: 2496.44, trend: 'up' },
    { name: 'Pizza Pepperoni', sales: 134, revenue: 2546.66, trend: 'up' },
    { name: 'Pizza Especial', sales: 98, revenue: 2250.02, trend: 'down' },
    { name: 'Pizza Vegetariana', sales: 87, revenue: 1564.13, trend: 'up' },
    { name: 'Coca Cola', sales: 245, revenue: 735.00, trend: 'up' }
  ];

  // Actividad reciente
  const recentActivity = [
    { type: 'order', message: 'Nueva orden #ORD-001 recibida', time: '2 min', icon: 'fas fa-shopping-cart', color: 'blue' },
    { type: 'payment', message: 'Pago confirmado para #ORD-002', time: '5 min', icon: 'fas fa-credit-card', color: 'green' },
    { type: 'customer', message: 'Nuevo cliente registrado: Ana M.', time: '8 min', icon: 'fas fa-user-plus', color: 'purple' },
    { type: 'product', message: 'Stock bajo: Pizza Especial (5 restantes)', time: '12 min', icon: 'fas fa-exclamation-triangle', color: 'orange' },
    { type: 'delivery', message: 'Orden #ORD-003 entregada exitosamente', time: '15 min', icon: 'fas fa-truck', color: 'green' }
  ];

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { variant: 'warning', label: 'Pendiente', icon: 'fas fa-clock' },
      preparing: { variant: 'info', label: 'Preparando', icon: 'fas fa-fire' },
      ready: { variant: 'success', label: 'Listo', icon: 'fas fa-check' },
      delivered: { variant: 'default', label: 'Entregado', icon: 'fas fa-truck' }
    };

    const config = statusConfig[status] || statusConfig.pending;
    
    return (
      <Badge variant={config.variant}>
        <i className={`${config.icon} mr-1`}></i>
        {config.label}
      </Badge>
    );
  };

  const handleQuickAction = (action) => {
    addNotification({
      type: 'info',
      title: 'Acción rápida',
      message: `Función "${action}" iniciada`
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Panel principal de control y métricas</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
          >
            <option value="today">Hoy</option>
            <option value="week">Esta Semana</option>
            <option value="month">Este Mes</option>
          </select>
          
          <Button
            variant="primary"
            icon="fas fa-sync-alt"
            onClick={() => handleQuickAction('actualizar datos')}
          >
            Actualizar
          </Button>
        </div>
      </div>

      {/* Métricas Principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Ventas Totales"
          value={`$${currentStats.sales.toLocaleString()}`}
          change={currentStats.growth}
          trend="up"
          icon="fas fa-dollar-sign"
          color="green"
        />
        
        <StatsCard
          title="Órdenes"
          value={currentStats.orders.toString()}
          change={currentStats.ordersGrowth}
          trend="up"
          icon="fas fa-shopping-cart"
          color="blue"
        />
        
        <StatsCard
          title="Clientes"
          value={currentStats.customers.toString()}
          change={currentStats.customersGrowth}
          trend="up"
          icon="fas fa-users"
          color="purple"
        />
        
        <StatsCard
          title="Ticket Promedio"
          value={`$${currentStats.avgOrder.toFixed(2)}`}
          change={currentStats.avgGrowth}
          trend="up"
          icon="fas fa-receipt"
          color="orange"
        />
      </div>

      {/* Acciones Rápidas */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <i className="fas fa-bolt text-orange-500 mr-2"></i>
          Acciones Rápidas
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Button
            variant="outline"
            className="flex-col py-4 h-auto"
            onClick={() => handleQuickAction('nueva orden')}
          >
            <i className="fas fa-plus text-2xl mb-2 text-orange-500"></i>
            <span>Nueva Orden</span>
          </Button>
          
          <Button
            variant="outline"
            className="flex-col py-4 h-auto"
            onClick={() => handleQuickAction('agregar producto')}
          >
            <i className="fas fa-pizza-slice text-2xl mb-2 text-orange-500"></i>
            <span>Agregar Producto</span>
          </Button>
          
          <Button
            variant="outline"
            className="flex-col py-4 h-auto"
            onClick={() => handleQuickAction('nuevo cliente')}
          >
            <i className="fas fa-user-plus text-2xl mb-2 text-orange-500"></i>
            <span>Nuevo Cliente</span>
          </Button>
          
          <Button
            variant="outline"
            className="flex-col py-4 h-auto"
            onClick={() => handleQuickAction('ver reportes')}
          >
            <i className="fas fa-chart-bar text-2xl mb-2 text-orange-500"></i>
            <span>Ver Reportes</span>
          </Button>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Órdenes Recientes */}
        <Card>
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold flex items-center">
                <i className="fas fa-shopping-cart text-orange-500 mr-2"></i>
                Órdenes Recientes
              </h3>
              <Button variant="ghost" size="sm">
                Ver Todas
              </Button>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentOrders.map((order, index) => (
                <div key={index} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900">{order.id}</h4>
                      <span className="text-sm text-gray-500">{order.time} ago</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-1">{order.customer}</p>
                    <p className="text-xs text-gray-500 truncate">
                      {order.items.join(', ')}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="font-bold text-orange-600">${order.total}</span>
                      {getStatusBadge(order.status)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Productos Más Vendidos */}
        <Card>
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold flex items-center">
              <i className="fas fa-fire text-orange-500 mr-2"></i>
              Productos Más Vendidos
            </h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{product.name}</p>
                      <p className="text-sm text-gray-500">{product.sales} vendidos</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">${product.revenue.toFixed(2)}</p>
                    <div className="flex items-center space-x-1">
                      <i className={`fas fa-arrow-${product.trend === 'up' ? 'up' : 'down'} text-xs ${
                        product.trend === 'up' ? 'text-green-500' : 'text-red-500'
                      }`}></i>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Actividad Reciente */}
      <Card>
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold flex items-center">
            <i className="fas fa-history text-orange-500 mr-2"></i>
            Actividad Reciente
          </h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center space-x-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  activity.color === 'blue' ? 'bg-blue-100' :
                  activity.color === 'green' ? 'bg-green-100' :
                  activity.color === 'purple' ? 'bg-purple-100' :
                  activity.color === 'orange' ? 'bg-orange-100' : 'bg-gray-100'
                }`}>
                  <i className={`${activity.icon} ${
                    activity.color === 'blue' ? 'text-blue-600' :
                    activity.color === 'green' ? 'text-green-600' :
                    activity.color === 'purple' ? 'text-purple-600' :
                    activity.color === 'orange' ? 'text-orange-600' : 'text-gray-600'
                  }`}></i>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">{activity.message}</p>
                  <p className="text-xs text-gray-500">Hace {activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;