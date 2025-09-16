import React, { useState } from 'react';
import { Button, Card, Badge, Table, Modal, Input } from '../ui';
import { useNotifications } from '../../context/NotificationContext';

const CustomersManager = () => {
  const [customers, setCustomers] = useState([
    {
      id: 1,
      name: 'Juan Pérez',
      email: 'juan@email.com',
      phone: '+591 7001-2345',
      address: 'Av. Ballivián 123, Sopocachi',
      orders: 15,
      totalSpent: 458.75,
      lastOrder: '2024-01-15',
      status: 'active',
      joinDate: '2023-03-10',
      preferences: ['Pizza Margherita', 'Sin cebolla'],
      notes: 'Cliente frecuente, siempre pide delivery'
    },
    {
      id: 2,
      name: 'María García',
      email: 'maria@email.com',
      phone: '+591 7002-3456',
      address: 'Calle Rosendo Gutiérrez 456',
      orders: 8,
      totalSpent: 247.92,
      lastOrder: '2024-01-12',
      status: 'active',
      joinDate: '2023-07-22',
      preferences: ['Pizza Vegetariana'],
      notes: 'Prefiere pago en efectivo'
    },
    {
      id: 3,
      name: 'Carlos López',
      email: 'carlos@email.com',
      phone: '+591 7003-4567',
      address: 'Zona Sur, Calacoto',
      orders: 12,
      totalSpent: 389.45,
      lastOrder: '2024-01-10',
      status: 'active',
      joinDate: '2023-01-15',
      preferences: ['Pizza Especial', 'Extra queso'],
      notes: ''
    },
    {
      id: 4,
      name: 'Ana Martínez',
      email: 'ana@email.com',
      phone: '+591 7004-5678',
      address: 'Plaza San Francisco cerca',
      orders: 3,
      totalSpent: 89.97,
      lastOrder: '2023-12-20',
      status: 'inactive',
      joinDate: '2023-11-05',
      preferences: [],
      notes: 'Cliente nuevo'
    }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  
  const { addNotification } = useNotifications();

  // Filtrar clientes
  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         customer.phone.includes(searchQuery);
    const matchesStatus = statusFilter === 'all' || customer.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Estadísticas
  const stats = {
    total: customers.length,
    active: customers.filter(c => c.status === 'active').length,
    inactive: customers.filter(c => c.status === 'inactive').length,
    avgOrders: Math.round(customers.reduce((sum, c) => sum + c.orders, 0) / customers.length),
    totalRevenue: customers.reduce((sum, c) => sum + c.totalSpent, 0)
  };

  // Ver/Editar cliente
  const handleViewCustomer = (customer) => {
    setSelectedCustomer(customer);
    setIsEditing(false);
    setShowModal(true);
  };

  const handleEditCustomer = (customer) => {
    setSelectedCustomer(customer);
    setIsEditing(true);
    setShowModal(true);
  };

  // Enviar mensaje
  const handleSendMessage = (customer) => {
    addNotification({
      type: 'info',
      title: 'Mensaje enviado',
      message: `Mensaje de WhatsApp enviado a ${customer.name}`
    });
  };

  // Configuración de columnas para la tabla
  const tableColumns = [
    {
      header: 'Cliente',
      key: 'name',
      render: (value, customer) => (
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
            <span className="text-white font-medium text-sm">
              {customer.name.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
          <div>
            <div className="font-medium text-gray-900">{value}</div>
            <div className="text-sm text-gray-500">{customer.email}</div>
          </div>
        </div>
      )
    },
    {
      header: 'Contacto',
      key: 'phone',
      render: (value, customer) => (
        <div>
          <div className="text-sm text-gray-900">{value}</div>
          <div className="text-sm text-gray-500 truncate max-w-xs">{customer.address}</div>
        </div>
      )
    },
    {
      header: 'Órdenes',
      key: 'orders',
      render: (value, customer) => (
        <div className="text-center">
          <div className="font-medium text-gray-900">{value}</div>
          <div className="text-sm text-gray-500">órdenes</div>
        </div>
      )
    },
    {
      header: 'Total Gastado',
      key: 'totalSpent',
      render: (value) => (
        <div className="font-bold text-gray-900">${value.toFixed(2)}</div>
      )
    },
    {
      header: 'Última Orden',
      key: 'lastOrder',
      render: (value) => (
        <div className="text-sm text-gray-600">{value}</div>
      )
    },
    {
      header: 'Estado',
      key: 'status',
      render: (value) => (
        <Badge variant={value === 'active' ? 'success' : 'warning'}>
          {value === 'active' ? 'Activo' : 'Inactivo'}
        </Badge>
      )
    },
    {
      header: 'Acciones',
      key: 'actions',
      render: (_, customer) => (
        <div className="flex space-x-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleViewCustomer(customer)}
            icon="fas fa-eye"
          />
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleEditCustomer(customer)}
            icon="fas fa-edit"
          />
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleSendMessage(customer)}
            icon="fab fa-whatsapp"
            className="text-green-600"
          />
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gestión de Clientes</h1>
          <p className="text-gray-600">Administra tu base de clientes y su historial</p>
        </div>
        <Button variant="primary" icon="fas fa-user-plus">
          Nuevo Cliente
        </Button>
      </div>

      {/* Estadísticas */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
          <div className="text-sm text-gray-600">Total Clientes</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-green-600">{stats.active}</div>
          <div className="text-sm text-gray-600">Activos</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-yellow-600">{stats.inactive}</div>
          <div className="text-sm text-gray-600">Inactivos</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-blue-600">{stats.avgOrders}</div>
          <div className="text-sm text-gray-600">Órdenes Promedio</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-orange-600">${stats.totalRevenue.toFixed(0)}</div>
          <div className="text-sm text-gray-600">Ingresos Totales</div>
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
              Todos ({stats.total})
            </Button>
            <Button
              variant={statusFilter === 'active' ? 'primary' : 'ghost'}
              size="sm"
              onClick={() => setStatusFilter('active')}
            >
              Activos ({stats.active})
            </Button>
            <Button
              variant={statusFilter === 'inactive' ? 'primary' : 'ghost'}
              size="sm"
              onClick={() => setStatusFilter('inactive')}
            >
              Inactivos ({stats.inactive})
            </Button>
          </div>
          
          <Input
            placeholder="Buscar por nombre, email o teléfono..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            icon="fas fa-search"
            className="md:w-64"
          />
        </div>
      </Card>

      {/* Top Customers */}
      <Card>
        <div className="p-6 border-b">
          <h3 className="text-lg font-semibold">Top Clientes</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {customers
              .sort((a, b) => b.totalSpent - a.totalSpent)
              .slice(0, 3)
              .map((customer, index) => (
                <Card key={customer.id} className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">
                        {customer.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{customer.name}</h4>
                      <p className="text-sm text-gray-600">{customer.orders} órdenes</p>
                      <p className="text-sm font-bold text-orange-600">${customer.totalSpent.toFixed(2)}</p>
                    </div>
                    <div className="text-right">
                      <Badge variant={index === 0 ? 'warning' : index === 1 ? 'default' : 'info'}>
                        #{index + 1}
                      </Badge>
                    </div>
                  </div>
                </Card>
              ))}
          </div>
        </div>
      </Card>

      {/* Tabla de clientes */}
      <Card>
        <div className="p-6 border-b">
          <h3 className="text-lg font-semibold">Lista de Clientes</h3>
        </div>
        <Table
          columns={tableColumns}
          data={filteredCustomers}
          onRowClick={handleViewCustomer}
        />
      </Card>

      {/* Modal de detalles/edición */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={isEditing ? 'Editar Cliente' : 'Detalles del Cliente'}
        size="lg"
      >
        {selectedCustomer && (
          <div className="space-y-6">
            {!isEditing ? (
              // Vista de detalles
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">Información Personal</h4>
                    <div className="space-y-2">
                      <p><span className="font-medium">Nombre:</span> {selectedCustomer.name}</p>
                      <p><span className="font-medium">Email:</span> {selectedCustomer.email}</p>
                      <p><span className="font-medium">Teléfono:</span> {selectedCustomer.phone}</p>
                      <p><span className="font-medium">Dirección:</span> {selectedCustomer.address}</p>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-3">Estadísticas</h4>
                    <div className="space-y-2">
                      <p><span className="font-medium">Órdenes totales:</span> {selectedCustomer.orders}</p>
                      <p><span className="font-medium">Total gastado:</span> ${selectedCustomer.totalSpent.toFixed(2)}</p>
                      <p><span className="font-medium">Última orden:</span> {selectedCustomer.lastOrder}</p>
                      <p><span className="font-medium">Cliente desde:</span> {selectedCustomer.joinDate}</p>
                      <p>
                        <span className="font-medium">Estado:</span>
                        <Badge variant={selectedCustomer.status === 'active' ? 'success' : 'warning'} className="ml-2">
                          {selectedCustomer.status === 'active' ? 'Activo' : 'Inactivo'}
                        </Badge>
                      </p>
                    </div>
                  </div>
                </div>

                {selectedCustomer.preferences.length > 0 && (
                  <div>
                    <h4 className="font-semibold mb-3">Preferencias</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedCustomer.preferences.map((pref, index) => (
                        <Badge key={index} variant="info">{pref}</Badge>
                      ))}
                    </div>
                  </div>
                )}

                {selectedCustomer.notes && (
                  <div>
                    <h4 className="font-semibold mb-3">Notas</h4>
                    <p className="bg-gray-50 p-3 rounded">{selectedCustomer.notes}</p>
                  </div>
                )}

                <div className="flex justify-end space-x-3">
                  <Button variant="ghost" onClick={() => setShowModal(false)}>
                    Cerrar
                  </Button>
                  <Button
                    variant="success"
                    onClick={() => handleSendMessage(selectedCustomer)}
                    icon="fab fa-whatsapp"
                  >
                    Enviar WhatsApp
                  </Button>
                  <Button
                    variant="primary"
                    onClick={() => setIsEditing(true)}
                    icon="fas fa-edit"
                  >
                    Editar
                  </Button>
                </div>
              </>
            ) : (
              // Vista de edición
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Nombre completo"
                    defaultValue={selectedCustomer.name}
                  />
                  <Input
                    label="Email"
                    type="email"
                    defaultValue={selectedCustomer.email}
                  />
                  <Input
                    label="Teléfono"
                    defaultValue={selectedCustomer.phone}
                  />
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Estado</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500">
                      <option value="active">Activo</option>
                      <option value="inactive">Inactivo</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Dirección</label>
                  <textarea
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    rows="2"
                    defaultValue={selectedCustomer.address}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Notas</label>
                  <textarea
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    rows="3"
                    defaultValue={selectedCustomer.notes}
                    placeholder="Notas sobre el cliente..."
                  />
                </div>

                <div className="flex justify-end space-x-3">
                  <Button variant="ghost" onClick={() => setIsEditing(false)}>
                    Cancelar
                  </Button>
                  <Button
                    variant="primary"
                    onClick={() => {
                      addNotification({
                        type: 'success',
                        title: 'Cliente actualizado',
                        message: `Los datos de ${selectedCustomer.name} han sido actualizados`
                      });
                      setIsEditing(false);
                    }}
                  >
                    Guardar Cambios
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default CustomersManager;