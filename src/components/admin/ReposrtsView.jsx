// ===============================================
// src/components/admin/ReportsView.jsx
// ===============================================
import React, { useState } from 'react';
import { Card, Button } from '../ui';

const ReportsView = () => {
  const [dateRange, setDateRange] = useState('7days');

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reportes y Analytics</h1>
          <p className="text-gray-600">Análisis detallado de tu negocio</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="success" icon="fas fa-download">
            Excel
          </Button>
          <Button variant="danger" icon="fas fa-file-pdf">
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
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500"
          >
            <option value="today">Hoy</option>
            <option value="7days">Últimos 7 días</option>
            <option value="30days">Últimos 30 días</option>
            <option value="3months">Últimos 3 meses</option>
            <option value="year">Este año</option>
          </select>
        </div>
      </Card>

      {/* Métricas principales */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 text-center">
          <h4 className="text-lg font-semibold text-gray-900">Ventas del Período</h4>
          <p className="text-3xl font-bold text-green-600">$85,420</p>
          <p className="text-sm text-gray-500">2,547 órdenes</p>
        </Card>
        
        <Card className="p-6 text-center">
          <h4 className="text-lg font-semibold text-gray-900">Promedio Diario</h4>
          <p className="text-3xl font-bold text-blue-600">$2,755</p>
          <p className="text-sm text-gray-500">82 órdenes/día</p>
        </Card>
        
        <Card className="p-6 text-center">
          <h4 className="text-lg font-semibold text-gray-900">Crecimiento</h4>
          <p className="text-3xl font-bold text-purple-600">+12.5%</p>
          <p className="text-sm text-gray-500">vs período anterior</p>
        </Card>
      </div>

      {/* Gráficos y tablas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="p-6 border-b">
            <h3 className="text-lg font-semibold text-gray-900">Productos Más Vendidos</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {[
                { name: 'Pizza Margherita', sales: 156, revenue: '$2,496' },
                { name: 'Pizza Pepperoni', sales: 134, revenue: '$2,546.66' },
                { name: 'Pizza Especial', sales: 98, revenue: '$2,250.02' },
                { name: 'Pizza Vegetariana', sales: 87, revenue: '$1,564.13' }
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">{item.name}</p>
                    <p className="text-sm text-gray-500">{item.sales} vendidas</p>
                  </div>
                  <p className="font-bold text-gray-900">{item.revenue}</p>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-6 border-b">
            <h3 className="text-lg font-semibold text-gray-900">Ventas por Hora</h3>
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
                  <span className="text-sm text-gray-600">{slot.time}</span>
                  <div className="flex items-center space-x-3">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-orange-500 h-2 rounded-full"
                        style={{ width: `${slot.percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium text-gray-900 w-8">{slot.orders}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
