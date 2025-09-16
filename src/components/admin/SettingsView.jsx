import React, { useState } from 'react';
import { Card, Button, Input, Badge } from '../ui';
import { useNotifications } from '../../context/NotificationContext';
import { useAuth } from '../../context/AuthContext';

const SettingsView = () => {
  const { addNotification } = useNotifications();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('general');
  const [loading, setLoading] = useState(false);

  // Estados para configuraciones
  const [generalSettings, setGeneralSettings] = useState({
    restaurantName: 'Pizza4U',
    phone: '+591 2 123-4567',
    email: 'info@pizza4u.com',
    address: 'Av. Principal 123, Centro, La Paz',
    currency: 'USD',
    language: 'es',
    timezone: 'America/La_Paz'
  });

  const [operatingHours, setOperatingHours] = useState({
    monday: { open: '11:00', close: '23:00', active: true },
    tuesday: { open: '11:00', close: '23:00', active: true },
    wednesday: { open: '11:00', close: '23:00', active: true },
    thursday: { open: '11:00', close: '23:00', active: true },
    friday: { open: '11:00', close: '23:00', active: true },
    saturday: { open: '11:00', close: '23:00', active: true },
    sunday: { open: '11:00', close: '23:00', active: true }
  });

  const [deliverySettings, setDeliverySettings] = useState({
    deliveryFee: 3.00,
    freeDeliveryMinimum: 25.00,
    deliveryRadius: 5,
    estimatedTime: 30,
    enableDelivery: true,
    enablePickup: true
  });

  const [paymentSettings, setPaymentSettings] = useState({
    acceptCash: true,
    acceptCards: true,
    acceptDigitalWallets: false,
    taxRate: 13,
    enableTips: true
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    smsNotifications: true,
    orderAlerts: true,
    lowStockAlerts: true,
    dailyReports: true
  });

  const tabs = [
    { id: 'general', label: 'General', icon: 'fas fa-cog' },
    { id: 'hours', label: 'Horarios', icon: 'fas fa-clock' },
    { id: 'delivery', label: 'Delivery', icon: 'fas fa-truck' },
    { id: 'payments', label: 'Pagos', icon: 'fas fa-credit-card' },
    { id: 'notifications', label: 'Notificaciones', icon: 'fas fa-bell' },
    { id: 'profile', label: 'Mi Perfil', icon: 'fas fa-user' }
  ];

  const dayLabels = {
    monday: 'Lunes',
    tuesday: 'Martes',
    wednesday: 'Miércoles',
    thursday: 'Jueves',
    friday: 'Viernes',
    saturday: 'Sábado',
    sunday: 'Domingo'
  };

  const handleSave = async (settingType) => {
    setLoading(true);
    try {
      // Simulación de guardado
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      addNotification({
        type: 'success',
        title: 'Configuración guardada',
        message: `Las configuraciones de ${settingType} han sido actualizadas correctamente`
      });
    } catch (error) {
      addNotification({
        type: 'error',
        title: 'Error',
        message: 'No se pudieron guardar las configuraciones'
      });
    } finally {
      setLoading(false);
    }
  };

  const renderGeneralSettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Nombre del Restaurante"
          value={generalSettings.restaurantName}
          onChange={(e) => setGeneralSettings(prev => ({ ...prev, restaurantName: e.target.value }))}
          placeholder="Nombre de tu pizzería"
        />
        
        <Input
          label="Teléfono Principal"
          value={generalSettings.phone}
          onChange={(e) => setGeneralSettings(prev => ({ ...prev, phone: e.target.value }))}
          placeholder="+591 2 123-4567"
        />
        
        <Input
          label="Email de Contacto"
          type="email"
          value={generalSettings.email}
          onChange={(e) => setGeneralSettings(prev => ({ ...prev, email: e.target.value }))}
          placeholder="info@pizza4u.com"
        />
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Moneda</label>
          <select
            value={generalSettings.currency}
            onChange={(e) => setGeneralSettings(prev => ({ ...prev, currency: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
          >
            <option value="USD">Dólar (USD)</option>
            <option value="BOB">Boliviano (BOB)</option>
            <option value="EUR">Euro (EUR)</option>
          </select>
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Dirección Completa</label>
        <textarea
          value={generalSettings.address}
          onChange={(e) => setGeneralSettings(prev => ({ ...prev, address: e.target.value }))}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
          rows="3"
          placeholder="Dirección completa del restaurante"
        />
      </div>
      
      <Button
        variant="primary"
        onClick={() => handleSave('generales')}
        loading={loading}
        icon="fas fa-save"
      >
        Guardar Configuración General
      </Button>
    </div>
  );

  const renderOperatingHours = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        {Object.entries(operatingHours).map(([day, hours]) => (
          <Card key={day} className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={hours.active}
                    onChange={(e) => setOperatingHours(prev => ({
                      ...prev,
                      [day]: { ...prev[day], active: e.target.checked }
                    }))}
                    className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
                  />
                  <label className="font-medium text-gray-900 w-20">{dayLabels[day]}</label>
                </div>
                
                {hours.active ? (
                  <div className="flex items-center space-x-2">
                    <input
                      type="time"
                      value={hours.open}
                      onChange={(e) => setOperatingHours(prev => ({
                        ...prev,
                        [day]: { ...prev[day], open: e.target.value }
                      }))}
                      className="px-2 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-orange-500"
                    />
                    <span className="text-gray-500">a</span>
                    <input
                      type="time"
                      value={hours.close}
                      onChange={(e) => setOperatingHours(prev => ({
                        ...prev,
                        [day]: { ...prev[day], close: e.target.value }
                      }))}
                      className="px-2 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                ) : (
                  <Badge variant="danger">Cerrado</Badge>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
      
      <Button
        variant="primary"
        onClick={() => handleSave('horarios')}
        loading={loading}
        icon="fas fa-save"
      >
        Guardar Horarios
      </Button>
    </div>
  );

  const renderDeliverySettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex items-center space-x-3">
          <input
            type="checkbox"
            checked={deliverySettings.enableDelivery}
            onChange={(e) => setDeliverySettings(prev => ({ ...prev, enableDelivery: e.target.checked }))}
            className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
          />
          <label className="font-medium text-gray-900">Habilitar Delivery</label>
        </div>
        
        <div className="flex items-center space-x-3">
          <input
            type="checkbox"
            checked={deliverySettings.enablePickup}
            onChange={(e) => setDeliverySettings(prev => ({ ...prev, enablePickup: e.target.checked }))}
            className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
          />
          <label className="font-medium text-gray-900">Habilitar Recoger en Tienda</label>
        </div>
        
        <Input
          label="Costo de Delivery ($)"
          type="number"
          step="0.01"
          value={deliverySettings.deliveryFee}
          onChange={(e) => setDeliverySettings(prev => ({ ...prev, deliveryFee: parseFloat(e.target.value) }))}
        />
        
        <Input
          label="Delivery Gratis desde ($)"
          type="number"
          step="0.01"
          value={deliverySettings.freeDeliveryMinimum}
          onChange={(e) => setDeliverySettings(prev => ({ ...prev, freeDeliveryMinimum: parseFloat(e.target.value) }))}
        />
        
        <Input
          label="Radio de Delivery (km)"
          type="number"
          value={deliverySettings.deliveryRadius}
          onChange={(e) => setDeliverySettings(prev => ({ ...prev, deliveryRadius: parseInt(e.target.value) }))}
        />
        
        <Input
          label="Tiempo Estimado (minutos)"
          type="number"
          value={deliverySettings.estimatedTime}
          onChange={(e) => setDeliverySettings(prev => ({ ...prev, estimatedTime: parseInt(e.target.value) }))}
        />
      </div>
      
      <Button
        variant="primary"
        onClick={() => handleSave('delivery')}
        loading={loading}
        icon="fas fa-save"
      >
        Guardar Configuración de Delivery
      </Button>
    </div>
  );

  const renderPaymentSettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-4">
          <h4 className="font-semibold mb-3">Métodos de Pago Aceptados</h4>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={paymentSettings.acceptCash}
                onChange={(e) => setPaymentSettings(prev => ({ ...prev, acceptCash: e.target.checked }))}
                className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
              />
              <label className="flex items-center space-x-2">
                <i className="fas fa-money-bill text-green-600"></i>
                <span>Efectivo</span>
              </label>
            </div>
            
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={paymentSettings.acceptCards}
                onChange={(e) => setPaymentSettings(prev => ({ ...prev, acceptCards: e.target.checked }))}
                className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
              />
              <label className="flex items-center space-x-2">
                <i className="fas fa-credit-card text-blue-600"></i>
                <span>Tarjetas de Crédito/Débito</span>
              </label>
            </div>
            
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={paymentSettings.acceptDigitalWallets}
                onChange={(e) => setPaymentSettings(prev => ({ ...prev, acceptDigitalWallets: e.target.checked }))}
                className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
              />
              <label className="flex items-center space-x-2">
                <i className="fas fa-mobile-alt text-purple-600"></i>
                <span>Billeteras Digitales</span>
              </label>
            </div>
          </div>
        </Card>
        
        <div className="space-y-4">
          <Input
            label="Tasa de Impuesto (%)"
            type="number"
            step="0.1"
            value={paymentSettings.taxRate}
            onChange={(e) => setPaymentSettings(prev => ({ ...prev, taxRate: parseFloat(e.target.value) }))}
          />
          
          <div className="flex items-center space-x-3">
            <input
              type="checkbox"
              checked={paymentSettings.enableTips}
              onChange={(e) => setPaymentSettings(prev => ({ ...prev, enableTips: e.target.checked }))}
              className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
            />
            <label className="font-medium text-gray-900">Habilitar Propinas</label>
          </div>
        </div>
      </div>
      
      <Button
        variant="primary"
        onClick={() => handleSave('pagos')}
        loading={loading}
        icon="fas fa-save"
      >
        Guardar Configuración de Pagos
      </Button>
    </div>
  );

  const renderNotificationSettings = () => (
    <div className="space-y-6">
      <Card className="p-6">
        <h4 className="font-semibold mb-4">Preferencias de Notificaciones</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="font-medium text-gray-900">Notificaciones por Email</label>
              <input
                type="checkbox"
                checked={notificationSettings.emailNotifications}
                onChange={(e) => setNotificationSettings(prev => ({ ...prev, emailNotifications: e.target.checked }))}
                className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
              />
            </div>
            
            <div className="flex items-center justify-between">
              <label className="font-medium text-gray-900">Notificaciones SMS</label>
              <input
                type="checkbox"
                checked={notificationSettings.smsNotifications}
                onChange={(e) => setNotificationSettings(prev => ({ ...prev, smsNotifications: e.target.checked }))}
                className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
              />
            </div>
            
            <div className="flex items-center justify-between">
              <label className="font-medium text-gray-900">Alertas de Nuevas Órdenes</label>
              <input
                type="checkbox"
                checked={notificationSettings.orderAlerts}
                onChange={(e) => setNotificationSettings(prev => ({ ...prev, orderAlerts: e.target.checked }))}
                className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
              />
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="font-medium text-gray-900">Alertas de Stock Bajo</label>
              <input
                type="checkbox"
                checked={notificationSettings.lowStockAlerts}
                onChange={(e) => setNotificationSettings(prev => ({ ...prev, lowStockAlerts: e.target.checked }))}
                className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
              />
            </div>
            
            <div className="flex items-center justify-between">
              <label className="font-medium text-gray-900">Reportes Diarios</label>
              <input
                type="checkbox"
                checked={notificationSettings.dailyReports}
                onChange={(e) => setNotificationSettings(prev => ({ ...prev, dailyReports: e.target.checked }))}
                className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
              />
            </div>
          </div>
        </div>
      </Card>
      
      <Button
        variant="primary"
        onClick={() => handleSave('notificaciones')}
        loading={loading}
        icon="fas fa-save"
      >
        Guardar Configuración de Notificaciones
      </Button>
    </div>
  );

  const renderProfileSettings = () => (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex items-center space-x-6 mb-6">
          <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center">
            <span className="text-white text-2xl font-bold">{user?.avatar || 'AD'}</span>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900">{user?.name || 'Administrador'}</h3>
            <p className="text-gray-600">{user?.role || 'Administrador del Sistema'}</p>
            <Badge variant="success">Activo</Badge>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Nombre Completo"
            defaultValue={user?.name || 'Administrador'}
            placeholder="Tu nombre completo"
          />
          
          <Input
            label="Email"
            type="email"
            defaultValue="admin@pizza4u.com"
            placeholder="tu@email.com"
          />
          
          <Input
            label="Nueva Contraseña"
            type="password"
            placeholder="Dejar vacío para mantener actual"
          />
          
          <Input
            label="Confirmar Contraseña"
            type="password"
            placeholder="Confirmar nueva contraseña"
          />
        </div>
      </Card>
      
      <div className="flex space-x-3">
        <Button
          variant="primary"
          onClick={() => handleSave('perfil')}
          loading={loading}
          icon="fas fa-save"
        >
          Actualizar Perfil
        </Button>
        
        <Button
          variant="danger"
          onClick={() => addNotification({
            type: 'info',
            title: 'Función no disponible',
            message: 'La eliminación de cuenta no está disponible en esta demo'
          })}
          icon="fas fa-trash"
        >
          Eliminar Cuenta
        </Button>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'general': return renderGeneralSettings();
      case 'hours': return renderOperatingHours();
      case 'delivery': return renderDeliverySettings();
      case 'payments': return renderPaymentSettings();
      case 'notifications': return renderNotificationSettings();
      case 'profile': return renderProfileSettings();
      default: return renderGeneralSettings();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Configuraciones</h1>
        <p className="text-gray-600">Administra las configuraciones de tu pizzería</p>
      </div>

      {/* Tabs Navigation */}
      <Card className="p-4">
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                activeTab === tab.id
                  ? 'bg-orange-500 text-white shadow-md'
                  : 'text-gray-600 hover:bg-orange-50 hover:text-orange-600'
              }`}
            >
              <i className={tab.icon}></i>
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>
      </Card>

      {/* Tab Content */}
      <div className="animate-fade-in">
        {renderTabContent()}
      </div>
    </div>
  );
};

export default SettingsView;