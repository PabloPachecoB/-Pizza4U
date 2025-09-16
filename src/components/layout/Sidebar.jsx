import React, { useState } from 'react';
import { Button, Badge } from '../ui';
import NavigationMenu from '../common/NavigationMenu';
import UserAvatar from '../common/UserAvatar';

const Sidebar = ({
  isOpen = true,
  onToggle,
  variant = 'default', // 'default' | 'compact' | 'overlay'
  position = 'left', // 'left' | 'right'
  width = 'normal', // 'narrow' | 'normal' | 'wide'
  menuItems = [],
  user,
  logo,
  onMenuItemClick,
  showToggleButton = true,
  className = '',
  children
}) => {
  const [collapsedSections, setCollapsedSections] = useState({});

  // Configuraciones de ancho
  const widthConfig = {
    narrow: isOpen ? 'w-48' : 'w-16',
    normal: isOpen ? 'w-64' : 'w-16',
    wide: isOpen ? 'w-80' : 'w-16'
  };

  // Configuraciones de variante
  const variantConfig = {
    default: {
      bg: 'bg-white',
      border: 'border-r border-gray-200',
      shadow: 'shadow-sm',
      text: 'text-gray-900'
    },
    compact: {
      bg: 'bg-gray-50',
      border: 'border-r border-gray-200',
      shadow: '',
      text: 'text-gray-700'
    },
    overlay: {
      bg: 'bg-white',
      border: '',
      shadow: 'shadow-2xl',
      text: 'text-gray-900'
    }
  };

  const currentWidth = widthConfig[width] || widthConfig.normal;
  const config = variantConfig[variant] || variantConfig.default;

  // Items de menú por defecto (para admin)
  const defaultMenuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: 'fas fa-chart-line',
      type: 'item'
    },
    {
      id: 'orders',
      label: 'Pedidos',
      icon: 'fas fa-shopping-cart',
      type: 'item',
      badge: '3'
    },
    {
      id: 'products',
      label: 'Productos',
      icon: 'fas fa-pizza-slice',
      type: 'section',
      children: [
        { id: 'menu', label: 'Menú', icon: 'fas fa-list' },
        { id: 'categories', label: 'Categorías', icon: 'fas fa-tags' },
        { id: 'inventory', label: 'Inventario', icon: 'fas fa-boxes' }
      ]
    },
    {
      id: 'customers',
      label: 'Clientes',
      icon: 'fas fa-users',
      type: 'item'
    },
    {
      id: 'separator1',
      type: 'separator'
    },
    {
      id: 'reports',
      label: 'Reportes',
      icon: 'fas fa-chart-bar',
      type: 'item'
    },
    {
      id: 'settings',
      label: 'Configuración',
      icon: 'fas fa-cog',
      type: 'item'
    }
  ];

  const currentMenuItems = menuItems.length > 0 ? menuItems : defaultMenuItems;

  // Logo por defecto
  const defaultLogo = (
    <div className="flex items-center space-x-3">
      <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
        <i className="fas fa-pizza-slice text-white"></i>
      </div>
      {isOpen && (
        <div>
          <h2 className="font-bold text-lg">Pizza4U</h2>
          <p className="text-xs text-gray-500">Admin Panel</p>
        </div>
      )}
    </div>
  );

  // Toggle sección colapsable
  const toggleSection = (sectionId) => {
    setCollapsedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  // Manejar click en item
  const handleItemClick = (item) => {
    if (item.type === 'section') {
      toggleSection(item.id);
    } else if (onMenuItemClick) {
      onMenuItemClick(item);
    }
  };

  // Renderizar item de menú
  const renderMenuItem = (item, level = 0) => {
    const isCollapsed = collapsedSections[item.id];
    const hasChildren = item.children && item.children.length > 0;
    const paddingLeft = level > 0 ? `pl-${4 + level * 4}` : 'pl-4';

    if (item.type === 'separator') {
      return (
        <div key={item.id} className="my-2">
          <hr className="border-gray-200" />
        </div>
      );
    }

    return (
      <div key={item.id}>
        <button
          onClick={() => handleItemClick(item)}
          className={`
            w-full flex items-center justify-between py-3 px-4 text-left
            hover:bg-gray-100 transition-colors rounded-lg mx-2
            ${item.active ? 'bg-orange-100 text-orange-600' : config.text}
            ${!isOpen && hasChildren ? 'justify-center' : ''}
          `}
          title={!isOpen ? item.label : ''}
        >
          <div className="flex items-center space-x-3 min-w-0">
            {item.icon && (
              <i className={`${item.icon} flex-shrink-0 ${!isOpen ? 'text-lg' : ''}`}></i>
            )}
            {isOpen && (
              <span className="truncate">{item.label}</span>
            )}
          </div>

          {isOpen && (
            <div className="flex items-center space-x-2">
              {item.badge && (
                <Badge variant="primary" size="sm">
                  {item.badge}
                </Badge>
              )}
              {hasChildren && (
                <i className={`fas fa-chevron-${isCollapsed ? 'down' : 'up'} text-xs text-gray-400`}></i>
              )}
            </div>
          )}
        </button>

        {/* Subitems */}
        {hasChildren && isOpen && !isCollapsed && (
          <div className="ml-4 border-l border-gray-200">
            {item.children.map(child => renderMenuItem({ ...child, level: level + 1 }, level + 1))}
          </div>
        )}
      </div>
    );
  };

  // Clases del sidebar
  const sidebarClasses = `
    ${currentWidth}
    ${config.bg}
    ${config.border}
    ${config.shadow}
    ${variant === 'overlay' ? 'fixed' : 'relative'}
    ${variant === 'overlay' ? 'z-50' : 'z-10'}
    ${position === 'right' ? 'right-0' : 'left-0'}
    h-full flex flex-col transition-all duration-300
    ${className}
  `.trim();

  return (
    <>
      {/* Overlay backdrop para variante overlay */}
      {variant === 'overlay' && isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => onToggle && onToggle(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={sidebarClasses}>
        {/* Header */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            {logo || defaultLogo}
            
            {showToggleButton && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onToggle && onToggle(!isOpen)}
                icon={`fas fa-${isOpen ? 'chevron-left' : 'chevron-right'}`}
                className={!isOpen ? 'mx-auto' : ''}
              />
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 overflow-y-auto">
          {currentMenuItems.map(item => renderMenuItem(item))}
        </nav>

        {/* User section */}
        {user && (
          <div className="p-4 border-t border-gray-200">
            <UserAvatar
              user={user}
              size={isOpen ? 'md' : 'sm'}
              showName={isOpen}
              showRole={isOpen}
              showBadge={true}
              badgeStatus="online"
              clickable={true}
              className={!isOpen ? 'justify-center' : ''}
            />
          </div>
        )}

        {/* Custom content */}
        {children && (
          <div className="p-4 border-t border-gray-200">
            {children}
          </div>
        )}

        {/* Footer actions */}
        {isOpen && (
          <div className="p-4 border-t border-gray-200 space-y-2">
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-start"
              icon="fas fa-question-circle"
            >
              Ayuda y Soporte
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-start text-red-600 hover:text-red-700"
              icon="fas fa-sign-out-alt"
            >
              Cerrar Sesión
            </Button>
          </div>
        )}
      </aside>
    </>
  );
};

// Sidebar simplificado para sitio web
export const WebsiteSidebar = ({
  isOpen,
  onClose,
  menuItems = [],
  className = ''
}) => {
  const defaultWebMenuItems = [
    { id: 'home', label: 'Inicio', icon: 'fas fa-home', href: '#home' },
    { id: 'menu', label: 'Menú', icon: 'fas fa-pizza-slice', href: '#menu' },
    { id: 'about', label: 'Nosotros', icon: 'fas fa-users', href: '#about' },
    { id: 'location', label: 'Ubicación', icon: 'fas fa-map-marker-alt', href: '#location' },
    { id: 'contact', label: 'Contacto', icon: 'fas fa-phone', href: '#contact' }
  ];

  const items = menuItems.length > 0 ? menuItems : defaultWebMenuItems;

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40"
        onClick={onClose}
      />

      {/* Sidebar */}
      <aside className={`
        fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-50
        transform transition-transform duration-300
        ${isOpen ? 'translate-x-0' : 'translate-x-full'}
        ${className}
      `}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
              <i className="fas fa-pizza-slice text-white"></i>
            </div>
            <span className="font-bold text-lg">Pizza4U</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            icon="fas fa-times"
          />
        </div>

        {/* Navigation */}
        <nav className="p-6">
          <ul className="space-y-2">
            {items.map((item, index) => (
              <li key={item.id || index}>
                <a
                  href={item.href}
                  onClick={() => {
                    if (item.onClick) item.onClick();
                    onClose();
                  }}
                  className="flex items-center space-x-3 py-3 px-4 rounded-lg hover:bg-orange-50 hover:text-orange-600 transition-colors"
                >
                  {item.icon && <i className={item.icon}></i>}
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Call to action */}
        <div className="p-6 border-t border-gray-200">
          <Button
            variant="primary"
            size="lg"
            className="w-full"
            icon="fas fa-shopping-cart"
          >
            Ordenar Ahora
          </Button>
        </div>
      </aside>
    </>
  );
};

// Hook para controlar el sidebar
export const useSidebar = (initialState = false) => {
  const [isOpen, setIsOpen] = useState(initialState);

  const toggle = () => setIsOpen(!isOpen);
  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);

  return {
    isOpen,
    toggle,
    open,
    close,
    setIsOpen
  };
};

export default Sidebar;