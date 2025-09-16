import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { Button, Container } from '../ui';
import Dashboard from './Dashboard';
import MenuManager from './MenuManager';
import OrdersManager from './OrdersManager';
import CustomersManager from './CustomersManager';
import ReportsView from './ReposrtsView';
import SettingsView from './SettingsView';

const AdminLayout = ({ onSwitchToWebsite }) => {
  const { currentAdminView, setCurrentAdminView, sidebarOpen, setSidebarOpen } = useApp();
  const { user, logout } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);

  // Configuración del menú de navegación
  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: 'fas fa-chart-line',
      description: 'Panel principal con métricas'
    },
    {
      id: 'orders',
      label: 'Pedidos',
      icon: 'fas fa-shopping-cart',
      description: 'Gestión de pedidos'
    },
    {
      id: 'menu',
      label: 'Menú',
      icon: 'fas fa-pizza-slice',
      description: 'Productos y precios'
    },
    {
      id: 'customers',
      label: 'Clientes',
      icon: 'fas fa-users',
      description: 'Base de clientes'
    },
    {
      id: 'reports',
      label: 'Reportes',
      icon: 'fas fa-chart-bar',
      description: 'Analytics y reportes'
    },
    {
      id: 'settings',
      label: 'Configuración',
      icon: 'fas fa-cog',
      description: 'Ajustes del sistema'
    }
  ];

  // Renderizar el componente según la vista actual
  const renderCurrentView = () => {
    switch (currentAdminView) {
      case 'dashboard':
        return <Dashboard />;
      case 'orders':
        return <OrdersManager />;
      case 'menu':
        return <MenuManager />;
      case 'customers':
        return <CustomersManager />;
      case 'reports':
        return <ReportsView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <Dashboard />;
    }
  };

  // Obtener información de la vista actual
  const getCurrentViewInfo = () => {
    const currentItem = menuItems.find(item => item.id === currentAdminView);
    return currentItem || menuItems[0];
  };

  return (
    <div className="admin-layout min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 fixed top-0 left-0 right-0 z-30">
        <div className="flex items-center justify-between px-4 py-3">
          {/* Left side - Logo and Menu Toggle */}
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
            >
              <i className={`fas ${sidebarOpen ? 'fa-times' : 'fa-bars'} text-lg`}></i>
            </button>
            
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                <i className="fas fa-pizza-slice text-white text-sm"></i>
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900">Pizza4U Admin</h1>
                <p className="text-xs text-gray-500 hidden sm:block">Panel de Administración</p>
              </div>
            </div>
          </div>

          {/* Center - Current View Info (Hidden on mobile) */}
          <div className="hidden md:flex items-center space-x-2 text-sm text-gray-600">
            <i className={`${getCurrentViewInfo().icon} text-orange-500`}></i>
            <span>{getCurrentViewInfo().label}</span>
          </div>

          {/* Right side - User menu and actions */}
          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={onSwitchToWebsite}
              icon="fas fa-globe"
              className="hidden sm:flex"
            >
              Ver Sitio Web
            </Button>

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-medium">{user?.avatar || 'AD'}</span>
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-sm font-medium text-gray-900">{user?.name || 'Administrador'}</p>
                  <p className="text-xs text-gray-500">{user?.role || 'admin'}</p>
                </div>
                <i className="fas fa-chevron-down text-xs text-gray-400"></i>
              </button>

              {/* Dropdown Menu */}
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50">
                  <button
                    onClick={() => {
                      setShowUserMenu(false);
                      setCurrentAdminView('settings');
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2"
                  >
                    <i className="fas fa-user text-gray-400"></i>
                    <span>Mi Perfil</span>
                  </button>
                  <button
                    onClick={() => {
                      setShowUserMenu(false);
                      setCurrentAdminView('settings');
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2"
                  >
                    <i className="fas fa-cog text-gray-400"></i>
                    <span>Configuración</span>
                  </button>
                  <hr className="my-1" />
                  <button
                    onClick={() => {
                      setShowUserMenu(false);
                      logout();
                      onSwitchToWebsite();
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center space-x-2"
                  >
                    <i className="fas fa-sign-out-alt text-red-500"></i>
                    <span>Cerrar Sesión</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="pt-16 flex">
        {/* Sidebar */}
        <aside className={`fixed left-0 top-16 h-full bg-white border-r border-gray-200 shadow-sm z-20 transform transition-transform duration-300 lg:translate-x-0 lg:static lg:h-auto ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } w-64`}>
          <nav className="p-4 space-y-2">
            <div className="mb-6">
              <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
                Navegación Principal
              </h2>
            </div>

            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentAdminView(item.id);
                  setSidebarOpen(false); // Cerrar sidebar en móvil
                }}
                className={`w-full flex items-center space-x-3 px-3 py-3 rounded-lg text-left transition-all duration-200 group ${
                  currentAdminView === item.id
                    ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-md'
                    : 'text-gray-700 hover:bg-orange-50 hover:text-orange-600'
                }`}
              >
                <i className={`${item.icon} text-lg ${
                  currentAdminView === item.id 
                    ? 'text-white' 
                    : 'text-gray-400 group-hover:text-orange-500'
                }`}></i>
                <div>
                  <p className={`font-medium ${
                    currentAdminView === item.id ? 'text-white' : 'text-gray-900'
                  }`}>
                    {item.label}
                  </p>
                  <p className={`text-xs ${
                    currentAdminView === item.id 
                      ? 'text-orange-100' 
                      : 'text-gray-500 group-hover:text-orange-400'
                  }`}>
                    {item.description}
                  </p>
                </div>
              </button>
            ))}
          </nav>

          {/* Quick Actions */}
          <div className="p-4 border-t border-gray-200 mt-6">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
              Acciones Rápidas
            </h3>
            <div className="space-y-2">
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start"
                icon="fas fa-plus"
                onClick={() => setCurrentAdminView('menu')}
              >
                Nuevo Producto
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start"
                icon="fas fa-chart-line"
                onClick={() => setCurrentAdminView('reports')}
              >
                Ver Reportes
              </Button>
            </div>
          </div>
        </aside>

        {/* Overlay para cerrar sidebar en móvil */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-10 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          ></div>
        )}

        {/* Main Content */}
        <main className="flex-1 min-h-screen lg:ml-0">
          <Container size="full" className="p-6">
            {renderCurrentView()}
          </Container>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;