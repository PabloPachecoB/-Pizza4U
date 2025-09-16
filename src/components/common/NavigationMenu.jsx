import React, { useState } from 'react';
import { Button } from '../ui';

const NavigationMenu = ({ 
  items = [], 
  orientation = 'horizontal', // 'horizontal' | 'vertical'
  variant = 'default', // 'default' | 'pills' | 'tabs' | 'sidebar'
  activeItem,
  onItemClick,
  className = '',
  showIcons = true,
  showLabels = true,
  collapsible = false,
  defaultCollapsed = false
}) => {
  const [isCollapsed, setIsCollapsed] = useState(defaultCollapsed);

  // Configuraciones de estilo según la variante
  const variantStyles = {
    default: {
      container: 'bg-white border border-gray-200 rounded-lg shadow-sm',
      item: 'px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-orange-600 transition-colors',
      activeItem: 'bg-orange-500 text-white hover:bg-orange-600',
      separator: 'border-gray-200'
    },
    pills: {
      container: 'bg-gray-100 p-1 rounded-lg',
      item: 'px-4 py-2 text-gray-600 hover:text-gray-900 rounded-md transition-all',
      activeItem: 'bg-white text-orange-600 shadow-sm',
      separator: ''
    },
    tabs: {
      container: 'border-b border-gray-200',
      item: 'px-4 py-3 text-gray-500 hover:text-gray-700 border-b-2 border-transparent hover:border-gray-300 transition-colors',
      activeItem: 'text-orange-600 border-orange-500',
      separator: ''
    },
    sidebar: {
      container: 'bg-white border-r border-gray-200',
      item: 'px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-orange-600 transition-colors border-l-4 border-transparent',
      activeItem: 'bg-orange-50 text-orange-600 border-orange-500',
      separator: 'border-gray-200'
    }
  };

  const styles = variantStyles[variant] || variantStyles.default;

  // Manejar click en item
  const handleItemClick = (item, index) => {
    if (onItemClick) {
      onItemClick(item, index);
    }
  };

  // Verificar si un item está activo
  const isItemActive = (item, index) => {
    if (typeof activeItem === 'string') {
      return item.id === activeItem || item.key === activeItem;
    }
    if (typeof activeItem === 'number') {
      return index === activeItem;
    }
    return false;
  };

  // Renderizar un item individual
  const renderItem = (item, index) => {
    const isActive = isItemActive(item, index);
    const isDisabled = item.disabled;

    const itemClasses = `
      ${styles.item}
      ${isActive ? styles.activeItem : ''}
      ${isDisabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
      ${orientation === 'horizontal' ? 'inline-flex items-center' : 'flex items-center w-full'}
      ${isCollapsed && orientation === 'vertical' ? 'justify-center' : ''}
    `.trim();

    const content = (
      <>
        {showIcons && item.icon && (
          <i className={`${item.icon} ${showLabels && !isCollapsed ? 'mr-3' : ''}`}></i>
        )}
        {showLabels && !isCollapsed && (
          <span className={orientation === 'vertical' ? 'flex-1' : ''}>{item.label}</span>
        )}
        {item.badge && !isCollapsed && (
          <span className={`ml-2 px-2 py-1 text-xs rounded-full ${
            isActive 
              ? 'bg-white bg-opacity-20 text-white' 
              : 'bg-orange-100 text-orange-600'
          }`}>
            {item.badge}
          </span>
        )}
        {item.arrow && !isCollapsed && orientation === 'vertical' && (
          <i className="fas fa-chevron-right text-xs opacity-50"></i>
        )}
      </>
    );

    return (
      <div
        key={item.id || item.key || index}
        className={itemClasses}
        onClick={() => !isDisabled && handleItemClick(item, index)}
        title={isCollapsed ? item.label : item.description}
      >
        {content}
      </div>
    );
  };

  // Renderizar separador
  const renderSeparator = (index) => {
    if (!styles.separator) return null;
    
    return (
      <div
        key={`separator-${index}`}
        className={`${styles.separator} ${
          orientation === 'horizontal' ? 'border-l h-6 my-2' : 'border-t w-full my-1'
        }`}
      />
    );
  };

  // Construir clases del contenedor
  const containerClasses = `
    ${styles.container}
    ${orientation === 'horizontal' ? 'flex items-center' : 'flex flex-col'}
    ${orientation === 'horizontal' && variant === 'pills' ? 'space-x-1' : ''}
    ${orientation === 'vertical' && variant !== 'tabs' ? 'space-y-1' : ''}
    ${className}
  `.trim();

  return (
    <nav className={containerClasses}>
      {/* Botón de colapsar para navegación vertical */}
      {collapsible && orientation === 'vertical' && (
        <div className="p-2 border-b border-gray-200">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsCollapsed(!isCollapsed)}
            icon={`fas fa-${isCollapsed ? 'expand' : 'compress'}-alt`}
            className="w-full justify-center"
          />
        </div>
      )}

      {/* Items de navegación */}
      {items.map((item, index) => {
        if (item.type === 'separator') {
          return renderSeparator(index);
        }
        return renderItem(item, index);
      })}
    </nav>
  );
};

// Componente de navegación breadcrumb
export const Breadcrumb = ({ items = [], separator = '/', className = '' }) => {
  return (
    <nav className={`flex items-center space-x-2 text-sm ${className}`}>
      {items.map((item, index) => (
        <React.Fragment key={item.id || index}>
          {index > 0 && (
            <span className="text-gray-400">{separator}</span>
          )}
          {item.href || item.onClick ? (
            <button
              onClick={item.onClick}
              className={`hover:text-orange-600 transition-colors ${
                index === items.length - 1 
                  ? 'text-gray-900 font-medium cursor-default' 
                  : 'text-gray-600 hover:underline'
              }`}
            >
              {item.icon && <i className={`${item.icon} mr-1`}></i>}
              {item.label}
            </button>
          ) : (
            <span className={`${
              index === items.length - 1 ? 'text-gray-900 font-medium' : 'text-gray-600'
            }`}>
              {item.icon && <i className={`${item.icon} mr-1`}></i>}
              {item.label}
            </span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};

// Componente de navegación por pestañas
export const TabNavigation = ({ tabs = [], activeTab, onTabChange, className = '' }) => {
  return (
    <div className={`border-b border-gray-200 ${className}`}>
      <nav className="flex space-x-8">
        {tabs.map((tab, index) => {
          const isActive = activeTab === tab.id || activeTab === index;
          
          return (
            <button
              key={tab.id || index}
              onClick={() => onTabChange && onTabChange(tab, index)}
              className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                isActive
                  ? 'border-orange-500 text-orange-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.icon && <i className={`${tab.icon} mr-2`}></i>}
              {tab.label}
              {tab.count !== undefined && (
                <span className={`ml-2 py-0.5 px-2 rounded-full text-xs ${
                  isActive 
                    ? 'bg-orange-100 text-orange-600' 
                    : 'bg-gray-100 text-gray-600'
                }`}>
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
};

// Componente de navegación móvil (bottom navigation)
export const BottomNavigation = ({ items = [], activeItem, onItemClick, className = '' }) => {
  return (
    <nav className={`bg-white border-t border-gray-200 ${className}`}>
      <div className="flex">
        {items.map((item, index) => {
          const isActive = activeItem === item.id || activeItem === index;
          
          return (
            <button
              key={item.id || index}
              onClick={() => onItemClick && onItemClick(item, index)}
              className={`flex-1 py-2 px-1 text-center transition-colors ${
                isActive ? 'text-orange-600' : 'text-gray-600'
              }`}
            >
              <div className="flex flex-col items-center space-y-1">
                {item.icon && (
                  <i className={`${item.icon} text-lg`}></i>
                )}
                <span className="text-xs font-medium">{item.label}</span>
                {item.badge && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default NavigationMenu;