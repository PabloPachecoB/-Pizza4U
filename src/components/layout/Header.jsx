import React, { useState, useEffect } from 'react';
import { Button, Container } from '../ui';
import NavigationMenu from '../common/NavigationMenu';
import SearchBar from '../common/SearchBar';
import UserAvatar from '../common/UserAvatar';
import NotificationBell from '../common/NotificationBell';

const Header = ({
  variant = 'default', // 'default' | 'transparent' | 'minimal' | 'admin'
  fixed = false,
  showSearch = false,
  showNotifications = false,
  showUserMenu = false,
  navigationItems = [],
  logo,
  onLogoClick,
  onMenuClick,
  onSearch,
  user,
  actions = [],
  className = ''
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Detectar scroll para efectos del header
  useEffect(() => {
    if (!fixed) return;

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [fixed]);

  // Configuraciones de variante
  const variantConfig = {
    default: {
      bg: 'bg-white',
      border: 'border-b border-gray-200',
      text: 'text-gray-900',
      shadow: 'shadow-sm'
    },
    transparent: {
      bg: 'bg-transparent',
      border: '',
      text: 'text-white',
      shadow: ''
    },
    minimal: {
      bg: 'bg-white',
      border: '',
      text: 'text-gray-900',
      shadow: ''
    },
    admin: {
      bg: 'bg-gradient-to-r from-orange-500 to-orange-600',
      border: '',
      text: 'text-white',
      shadow: 'shadow-md'
    }
  };

  const config = variantConfig[variant] || variantConfig.default;

  // Clases dinámicas del header
  const headerClasses = `
    ${fixed ? 'fixed top-0 left-0 right-0 z-50' : 'relative'}
    ${config.bg}
    ${config.border}
    ${config.shadow}
    ${isScrolled && variant === 'transparent' ? 'bg-white shadow-md' : ''}
    ${isScrolled && variant === 'transparent' ? 'text-gray-900' : config.text}
    transition-all duration-300
    ${className}
  `.trim();

  // Items de navegación por defecto
  const defaultNavItems = [
    { id: 'home', label: 'Inicio', icon: 'fas fa-home' },
    { id: 'menu', label: 'Menú', icon: 'fas fa-pizza-slice' },
    { id: 'about', label: 'Nosotros', icon: 'fas fa-users' },
    { id: 'contact', label: 'Contacto', icon: 'fas fa-phone' }
  ];

  const navItems = navigationItems.length > 0 ? navigationItems : defaultNavItems;

  // Manejar click en navegación
  const handleNavClick = (item) => {
    if (onMenuClick) {
      onMenuClick(item);
    }
    setMobileMenuOpen(false);
  };

  // Logo por defecto
  const defaultLogo = (
    <div className="flex items-center space-x-2">
      <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
        <i className="fas fa-pizza-slice text-white"></i>
      </div>
      <span className="text-xl font-bold">Pizza4U</span>
    </div>
  );

  return (
    <header className={headerClasses}>
      <Container>
        <div className="flex items-center justify-between py-4">
          {/* Logo y navegación izquierda */}
          <div className="flex items-center space-x-8">
            {/* Logo */}
            <div
              onClick={onLogoClick}
              className={`${onLogoClick ? 'cursor-pointer hover:opacity-80' : ''} transition-opacity`}
            >
              {logo || defaultLogo}
            </div>

            {/* Navegación desktop */}
            <nav className="hidden lg:block">
              <NavigationMenu
                items={navItems}
                variant="default"
                orientation="horizontal"
                onItemClick={handleNavClick}
                className={`${variant === 'admin' ? 'text-white' : ''}`}
              />
            </nav>
          </div>

          {/* Centro - Búsqueda (opcional) */}
          {showSearch && (
            <div className="hidden md:block flex-1 max-w-md mx-8">
              <SearchBar
                placeholder="Buscar pizzas, bebidas..."
                onSearch={onSearch}
                size="sm"
                variant="filled"
              />
            </div>
          )}

          {/* Acciones derechas */}
          <div className="flex items-center space-x-4">
            {/* Búsqueda móvil */}
            {showSearch && (
              <Button
                variant="ghost"
                size="sm"
                icon="fas fa-search"
                className="md:hidden"
              />
            )}

            {/* Notificaciones */}
            {showNotifications && (
              <NotificationBell size="sm" />
            )}

            {/* Acciones personalizadas */}
            {actions.map((action, index) => (
              <Button
                key={index}
                variant={action.variant || 'ghost'}
                size={action.size || 'sm'}
                onClick={action.onClick}
                icon={action.icon}
                className={action.className}
              >
                {action.label}
              </Button>
            ))}

            {/* Usuario */}
            {showUserMenu && user && (
              <UserAvatar
                user={user}
                size="sm"
                showBadge={true}
                badgeStatus="online"
                clickable={true}
              />
            )}

            {/* Menú móvil */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              icon={`fas fa-${mobileMenuOpen ? 'times' : 'bars'}`}
              className="lg:hidden"
            />
          </div>
        </div>

        {/* Menú móvil */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 py-4 animate-slide-down">
            <nav className="space-y-2">
              {navItems.map((item, index) => (
                <button
                  key={item.id || index}
                  onClick={() => handleNavClick(item)}
                  className="w-full text-left px-4 py-3 hover:bg-gray-100 rounded-lg transition-colors flex items-center space-x-3"
                >
                  {item.icon && <i className={item.icon}></i>}
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>

            {/* Búsqueda móvil */}
            {showSearch && (
              <div className="mt-4 px-4">
                <SearchBar
                  placeholder="Buscar..."
                  onSearch={onSearch}
                  size="sm"
                />
              </div>
            )}
          </div>
        )}
      </Container>
    </header>
  );
};

// Componente de header simplificado para landing pages
export const SimpleHeader = ({ 
  title, 
  subtitle, 
  actions = [],
  background = 'gradient',
  className = ''
}) => {
  const backgroundConfig = {
    gradient: 'bg-gradient-to-r from-orange-500 to-orange-600',
    solid: 'bg-orange-500',
    white: 'bg-white border-b border-gray-200',
    transparent: 'bg-transparent'
  };

  const textConfig = {
    gradient: 'text-white',
    solid: 'text-white', 
    white: 'text-gray-900',
    transparent: 'text-white'
  };

  return (
    <header className={`${backgroundConfig[background]} ${className}`}>
      <Container>
        <div className="py-8 md:py-12 text-center">
          <h1 className={`text-3xl md:text-4xl lg:text-5xl font-bold ${textConfig[background]} mb-4`}>
            {title}
          </h1>
          {subtitle && (
            <p className={`text-lg md:text-xl ${textConfig[background]} opacity-90 mb-6 max-w-2xl mx-auto`}>
              {subtitle}
            </p>
          )}
          {actions.length > 0 && (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {actions.map((action, index) => (
                <Button
                  key={index}
                  variant={action.variant || 'primary'}
                  size={action.size || 'lg'}
                  onClick={action.onClick}
                  icon={action.icon}
                  className={action.className}
                >
                  {action.label}
                </Button>
              ))}
            </div>
          )}
        </div>
      </Container>
    </header>
  );
};

// Componente de header con breadcrumbs
export const PageHeader = ({
  title,
  subtitle,
  breadcrumbs = [],
  actions = [],
  backButton,
  className = ''
}) => {
  return (
    <header className={`bg-white border-b border-gray-200 ${className}`}>
      <Container>
        <div className="py-6">
          {/* Breadcrumbs */}
          {breadcrumbs.length > 0 && (
            <nav className="mb-4">
              <ol className="flex items-center space-x-2 text-sm text-gray-600">
                {breadcrumbs.map((crumb, index) => (
                  <li key={index} className="flex items-center">
                    {index > 0 && <i className="fas fa-chevron-right text-xs mx-2 text-gray-400"></i>}
                    {crumb.href ? (
                      <a href={crumb.href} className="hover:text-orange-600 transition-colors">
                        {crumb.label}
                      </a>
                    ) : (
                      <span className={index === breadcrumbs.length - 1 ? 'font-medium text-gray-900' : ''}>
                        {crumb.label}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          )}

          {/* Header content */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              {/* Back button */}
              {backButton && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={backButton.onClick}
                  icon="fas fa-arrow-left"
                >
                  {backButton.label || 'Volver'}
                </Button>
              )}

              {/* Title and subtitle */}
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
                {subtitle && (
                  <p className="text-gray-600 mt-1">{subtitle}</p>
                )}
              </div>
            </div>

            {/* Actions */}
            {actions.length > 0 && (
              <div className="flex items-center space-x-3">
                {actions.map((action, index) => (
                  <Button
                    key={index}
                    variant={action.variant || 'primary'}
                    size={action.size || 'md'}
                    onClick={action.onClick}
                    icon={action.icon}
                    className={action.className}
                  >
                    {action.label}
                  </Button>
                ))}
              </div>
            )}
          </div>
        </div>
      </Container>
    </header>
  );
};

export default Header;