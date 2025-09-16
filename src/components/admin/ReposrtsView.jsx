import React, { useState } from 'react';
import { Card, Button, Badge } from '../ui';

const ReportsView = () => {
  const [dateRange, setDateRange] = useState('7days');

  // Datos simulados para reportes
  const reportData = {
    '7days': {
      period: 'Últimos 7 días',
      sales: 85420,
      orders: 2547,
      avgDaily: 2755,
      growth: '+12.5%'
    },
    '30days': {
      period: 'Últimos 30 días',
      sales: 324750,
      orders: 8945,
      avgDaily: 2890,
      growth: '+18.7%'
    },
    '3months': {
      period: 'Últimos 3 meses',
      sales: 987250,
      orders: 24567,
      avgDaily: 3100,
      growth: '+22.3%'
    },
    'year': {
      period: 'Este año',
      sales: 3254780,
      orders: 89456,
      avgDaily: 3200,
      growth: '+15.8%'
    }
  };

  const currentData = reportData[dateRange];

  // Productos más vendidos
  const topProducts = [
    { name: 'Pizza Margherita', sales: 1245, revenue: 19896.55, percentage: 23.8 },
    { name: 'Pizza Pepperoni', sales: 1134, revenue: 21536.66, percentage: 21.2 },
    { name: 'Pizza Especial', sales: 987, revenue: 22650.13, percentage: 18.4 },
    { name: 'Pizza Vegetariana', sales: 856, revenue: 15391.44, percentage: 16.0 },
    { name: 'Coca Cola', sales: 2456, revenue: 7368.00, percentage: 45.8 }
  ];

  // Ventas por categoría
  const salesByCategory = [
    { category: 'Pizzas Clásicas', amount: 45780.50, percentage: 53.6, color: 'bg-orange-500' },
    { category: 'Pizzas Especiales', amount: 28450.75, percentage: 33.3, color: 'bg-blue-500' },
    { category: 'Bebidas', amount: 8950.25, percentage: 10.5, color: 'bg-green-500' },
    { category: 'Postres', amount: 2239.00, percentage: 2.6, color: 'bg-purple-500' }
  ];

  // Métricas de satisfacción
  const satisfactionMetrics = [
    { metric: 'Satisfacción General', value: '4.8', max: '5.0', percentage: 96, color: 'green' },
    { metric: 'Tiempo de Entrega', value: '4.6', max: '5.0', percentage: 92, color: 'blue' },
    { metric: 'Calidad de Comida', value: '4.9', max: '5.0', percentage: 98, color: 'orange' },
    { metric: 'Servicio al Cliente', value: '4.7', max: '5.0', percentage: 94, color: 'purple' }
  ];

  const exportReport = (format) => {
    // Simulación de exportación
    setTimeout(() => {
      alert(`Reporte exportado en formato ${format.toUpperCase()}`);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reportes y Analytics</h1>
          <p className="text-gray-600">Análisis detallado de tu negocio</p>
        </div>
        <div className="flex space-x-2">
          <Button 
            variant="success" 
            icon="fas fa-download"
            onClick={() => exportReport('excel')}
          >
            Excel
          </Button>
          <Button 
            variant="danger" 
            icon="fas fa-file-pdf"
            onClick={() => exportReport('pdf')}
          >
            PDF
          </Button>
        </div>
      </div>

      {/* Selector de rango de fechas */}
      <Card className="p-4">
        <div className="flex items-center space-x-4">
          <label className="text-sm font-medium text-gray-700">Período:</label>
          <select 
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
          >
            <option value="today">Hoy</option>
            <option value="7days">Últimos 7 días</option>
            <option value="30days">Últimos 30 días</option>
            <option value="3months">Últimos 3 meses</option>
            <option value="year">Este año</option>
          </select>
          <div className="ml-4 text-sm text-gray-600">
            Período seleccionado: <span className="font-medium">{currentData.period}</span>
          </div>
        </div>
      </Card>

      {/* Métricas principales */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-6 text-center">
          <div className="flex items-center justify-center w-12 h-12 mx-auto mb-3 bg-green-100 rounded-full">
            <i className="fas fa-dollar-sign text-green-600 text-xl"></i>
          </div>
          <h4 className="text-lg font-semibold text-gray-900">Ventas del Período</h4>
          <p className="text-3xl font-bold text-green-600">${currentData.sales.toLocaleString()}</p>
          <p className="text-sm text-gray-500">{currentData.orders.toLocaleString()} órdenes</p>
          <Badge variant="success" className="mt-2">{currentData.growth}</Badge>
        </Card>
        
        <Card className="p-6 text-center">
          <div className="flex items-center justify-center w-12 h-12 mx-auto mb-3 bg-blue-100 rounded-full">
            <i className="fas fa-chart-line text-blue-600 text-xl"></i>
          </div>
          <h4 className="text-lg font-semibold text-gray-900">Promedio Diario</h4>
          <p className="text-3xl font-bold text-blue-600">${currentData.avgDaily.toLocaleString()}</p>
          <p className="text-sm text-gray-500">{Math.round(currentData.orders / 7)} órdenes/día</p>
          <Badge variant="info" className="mt-2">Estable</Badge>
        </Card>
        
        <Card className="p-6 text-center">
          <div className="flex items-center justify-center w-12 h-12 mx-auto mb-3 bg-purple-100 rounded-full">
            <i className="fas fa-trending-up text-purple-600 text-xl"></i>
          </div>
          <h4 className="text-lg font-semibold text-gray-900">Crecimiento</h4>
          <p className="text-3xl font-bold text-purple-600">{currentData.growth}</p>
          <p className="text-sm text-gray-500">vs período anterior</p>
          <Badge variant="success" className="mt-2">Excelente</Badge>
        </Card>

        <Card className="p-6 text-center">
          <div className="flex items-center justify-center w-12 h-12 mx-auto mb-3 bg-orange-100 rounded-full">
            <i className="fas fa-star text-orange-600 text-xl"></i>
          </div>
          <h4 className="text-lg font-semibold text-gray-900">Satisfacción</h4>
          <p className="text-3xl font-bold text-orange-600">4.8/5.0</p>
          <p className="text-sm text-gray-500">Calificación promedio</p>
          <Badge variant="warning" className="mt-2">Muy Bueno</Badge>
        </Card>
      </div>

      {/* Gráficos y tablas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Productos Más Vendidos */}
        <Card>
          <div className="p-6 border-b">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center">
              <i className="fas fa-fire text-orange-500 mr-2"></i>
              Productos Más Vendidos
            </h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {topProducts.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{item.name}</p>
                      <p className="text-sm text-gray-500">{item.sales} vendidos</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">${item.revenue.toLocaleString()}</p>
                    <p className="text-sm text-orange-600">{item.percentage}% del total</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Ventas por Hora */}
        <Card>
          <div className="p-6 border-b">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center">
              <i className="fas fa-clock text-orange-500 mr-2"></i>
              Ventas por Hora
            </h3>
          </div>
          <div className="p-6">
            <div className="space-y-3">
              {[
                { time: '11:00 - 13:00', orders: 45, percentage: 85 },
                { time: '13:00 - 15:00', orders: 32, percentage: 60 },
                { time: '15:00 - 17:00', orders: 18, percentage: 35 },
                { time: '17:00 - 19:00', orders: 67, percentage: 100 },
                { time: '19:00 - 21:00', orders: 89, percentage: 100 },
                { time: '21:00 - 23:00', orders: 34, percentage: 50 }
              ].map((slot, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-600 w-24">{slot.time}</span>
                  <div className="flex items-center space-x-3 flex-1">
                    <div className="flex-1 bg-gray-200 rounded-full h-3">
                      <div 
                        className="bg-gradient-to-r from-orange-500 to-orange-600 h-3 rounded-full transition-all duration-500"
                        style={{ width: `${slot.percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-bold text-gray-900 w-8">{slot.orders}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Ventas por Categoría */}
      <Card>
        <div className="p-6 border-b">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center">
            <i className="fas fa-chart-pie text-orange-500 mr-2"></i>
            Ventas por Categoría
          </h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {salesByCategory.map((category, index) => (
              <div key={index} className="text-center">
                <div className={`w-16 h-16 ${category.color} rounded-full mx-auto mb-3 flex items-center justify-center`}>
                  <span className="text-white font-bold text-lg">{category.percentage}%</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">{category.category}</h4>
                <p className="text-lg font-bold text-gray-900">${category.amount.toLocaleString()}</p>
                <p className="text-sm text-gray-500">{category.percentage}% del total</p>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Métricas de Satisfacción */}
      <Card>
        <div className="p-6 border-b">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center">
            <i className="fas fa-heart text-orange-500 mr-2"></i>
            Métricas de Satisfacción del Cliente
          </h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {satisfactionMetrics.map((metric, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h4 className="font-medium text-gray-900">{metric.metric}</h4>
                  <p className="text-2xl font-bold text-gray-900">
                    {metric.value}<span className="text-sm text-gray-500">/{metric.max}</span>
                  </p>
                </div>
                <div className="text-right">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                    metric.color === 'green' ? 'bg-green-100' :
                    metric.color === 'blue' ? 'bg-blue-100' :
                    metric.color === 'orange' ? 'bg-orange-100' : 'bg-purple-100'
                  }`}>
                    <span className={`text-lg font-bold ${
                      metric.color === 'green' ? 'text-green-600' :
                      metric.color === 'blue' ? 'text-blue-600' :
                      metric.color === 'orange' ? 'text-orange-600' : 'text-purple-600'
                    }`}>
                      {metric.percentage}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Resumen Ejecutivo */}
      <Card>
        <div className="p-6 border-b">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center">
            <i className="fas fa-clipboard-list text-orange-500 mr-2"></i>
            Resumen Ejecutivo
          </h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
              <h4 className="font-semibold text-green-800 mb-2">Fortalezas</h4>
              <ul className="text-sm text-green-700 space-y-1">
                <li>• Crecimiento sostenido en ventas</li>
                <li>• Alta satisfacción del cliente (4.8/5)</li>
                <li>• Productos estrella bien definidos</li>
                <li>• Horarios pico identificados</li>
              </ul>
            </div>
            
            <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-500">
              <h4 className="font-semibold text-yellow-800 mb-2">Oportunidades</h4>
              <ul className="text-sm text-yellow-700 space-y-1">
                <li>• Aumentar ventas en horarios valle</li>
                <li>• Expandir categoría de bebidas</li>
                <li>• Programas de fidelización</li>
                <li>• Marketing digital dirigido</li>
              </ul>
            </div>
            
            <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
              <h4 className="font-semibold text-blue-800 mb-2">Recomendaciones</h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Promociones en horas valle</li>
                <li>• Diversificar menú de postres</li>
                <li>• App móvil para pedidos</li>
                <li>• Sistema de recompensas</li>
              </ul>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ReportsView;