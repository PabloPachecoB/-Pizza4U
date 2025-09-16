import React from 'react';
import Header from './Header';
import Footer from './Footer';
import Sidebar from './Sidebar';

const Container = ({ 
  children, 
  size = 'default', 
  className = '',
  padding = true,
  center = false
}) => {
  // Configuraciones de tamaño básico
  const sizes = {
    sm: 'max-w-4xl',
    default: 'max-w-6xl',
    lg: 'max-w-7xl',
    xl: 'max-w-full',
    full: 'w-full'
  };

  const paddingClass = padding ? 'px-4 sm:px-6 lg:px-8' : '';
  const centerClass = center ? 'mx-auto' : '';

  return (
    <div className={`${sizes[size]} ${centerClass} ${paddingClass} ${className}`}>
      {children}
    </div>
  );
};

// Layout principal para páginas
export const PageLayout = ({
  children,
  header,
  footer,
  sidebar,
  sidebarPosition = 'left',
  sidebarWidth = 'normal',
  className = ''
}) => {
  return (
    <div className={`min-h-screen flex flex-col ${className}`}>
      {/* Header */}
      {header && <div className="flex-shrink-0">{header}</div>}

      {/* Main content area */}
      <div className="flex-1 flex">
        {/* Sidebar izquierdo */}
        {sidebar && sidebarPosition === 'left' && (
          <div className="flex-shrink-0">{sidebar}</div>
        )}

        {/* Main content */}
        <main className="flex-1 overflow-hidden">
          {children}
        </main>

        {/* Sidebar derecho */}
        {sidebar && sidebarPosition === 'right' && (
          <div className="flex-shrink-0">{sidebar}</div>
        )}
      </div>

      {/* Footer */}
      {footer && <div className="flex-shrink-0">{footer}</div>}
    </div>
  );
};

// Layout para dashboard administrativo
export const AdminLayout = ({
  children,
  user,
  sidebarItems = [],
  onSidebarItemClick,
  sidebarCollapsed = false,
  onSidebarToggle,
  className = ''
}) => {
  return (
    <div className={`h-screen flex bg-gray-50 ${className}`}>
      {/* Sidebar */}
      <Sidebar
        isOpen={!sidebarCollapsed}
        onToggle={(state) => onSidebarToggle && onSidebarToggle(!state)}
        menuItems={sidebarItems}
        user={user}
        onMenuItemClick={onSidebarItemClick}
        variant="default"
        width="normal"
      />

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Admin header */}
        <Header
          variant="admin"
          showNotifications={true}
          showUserMenu={true}
          user={user}
          className="flex-shrink-0"
        />

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <Container size="full" className="py-6">
            {children}
          </Container>
        </main>
      </div>
    </div>
  );
};

// Layout para sitio web público
export const WebsiteLayout = ({
  children,
  headerProps = {},
  footerProps = {},
  showStickyFooter = false,
  stickyFooterProps = {},
  className = ''
}) => {
  return (
    <div className={`min-h-screen flex flex-col ${className}`}>
      {/* Header */}
      <Header
        variant="default"
        fixed={true}
        showSearch={false}
        {...headerProps}
      />

      {/* Main content */}
      <main className="flex-1 pt-16">
        {children}
      </main>

      {/* Footer */}
      <Footer
        variant="rich"
        {...footerProps}
      />

      {/* Sticky footer opcional */}
      {showStickyFooter && (
        <StickyFooter {...stickyFooterProps} />
      )}
    </div>
  );
};

// Layout centrado para formularios y páginas simples
export const CenteredLayout = ({
  children,
  title,
  subtitle,
  maxWidth = 'md',
  showLogo = true,
  showBackButton = false,
  onBackClick,
  className = ''
}) => {
  const widthClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl'
  };

  return (
    <div className={`min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 ${className}`}>
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        {/* Logo */}
        {showLogo && (
          <div className="flex justify-center">
            <div className="flex items-center space-x-2">
              <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
                <i className="fas fa-pizza-slice text-white text-xl"></i>
              </div>
              <span className="text-2xl font-bold text-gray-900">Pizza4U</span>
            </div>
          </div>
        )}

        {/* Back button */}
        {showBackButton && (
          <div className="flex justify-center mt-4">
            <button
              onClick={onBackClick}
              className="flex items-center text-orange-600 hover:text-orange-700 transition-colors"
            >
              <i className="fas fa-arrow-left mr-2"></i>
              <span>Volver</span>
            </button>
          </div>
        )}

        {/* Title and subtitle */}
        {(title || subtitle) && (
          <div className="text-center mt-6">
            {title && (
              <h2 className="text-3xl font-bold text-gray-900">{title}</h2>
            )}
            {subtitle && (
              <p className="mt-2 text-gray-600">{subtitle}</p>
            )}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="mt-8 sm:mx-auto sm:w-full">
        <div className={`${widthClasses[maxWidth]} mx-auto`}>
          {children}
        </div>
      </div>
    </div>
  );
};

// Layout de dos columnas
export const TwoColumnLayout = ({
  leftColumn,
  rightColumn,
  leftWidth = '1/3',
  rightWidth = '2/3',
  gap = '8',
  sticky = false,
  className = ''
}) => {
  const widthClasses = {
    '1/4': 'w-1/4',
    '1/3': 'w-1/3',
    '1/2': 'w-1/2',
    '2/3': 'w-2/3',
    '3/4': 'w-3/4'
  };

  const gapClasses = {
    '4': 'gap-4',
    '6': 'gap-6',
    '8': 'gap-8',
    '12': 'gap-12'
  };

  return (
    <div className={`flex ${gapClasses[gap]} ${className}`}>
      {/* Left column */}
      <div className={`${widthClasses[leftWidth]} ${sticky ? 'sticky top-4 self-start' : ''}`}>
        {leftColumn}
      </div>

      {/* Right column */}
      <div className={widthClasses[rightWidth]}>
        {rightColumn}
      </div>
    </div>
  );
};

// Layout con secciones
export const SectionLayout = ({
  sections = [],
  navigation = true,
  className = ''
}) => {
  return (
    <div className={className}>
      {/* Navigation si está habilitada */}
      {navigation && sections.length > 1 && (
        <nav className="sticky top-0 z-10 bg-white border-b border-gray-200 mb-8">
          <Container>
            <div className="flex space-x-8 py-4 overflow-x-auto">
              {sections.map((section, index) => (
                <a
                  key={section.id || index}
                  href={`#${section.id}`}
                  className="whitespace-nowrap text-gray-600 hover:text-orange-600 transition-colors font-medium"
                >
                  {section.title}
                </a>
              ))}
            </div>
          </Container>
        </nav>
      )}

      {/* Secciones */}
      {sections.map((section, index) => (
        <section
          key={section.id || index}
          id={section.id}
          className={`py-12 ${index % 2 === 1 ? 'bg-gray-50' : 'bg-white'}`}
        >
          <Container>
            {section.title && (
              <div className="text-center mb-12">
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  {section.title}
                </h2>
                {section.subtitle && (
                  <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                    {section.subtitle}
                  </p>
                )}
              </div>
            )}
            {section.content}
          </Container>
        </section>
      ))}
    </div>
  );
};

// Layout responsivo con breakpoints
export const ResponsiveLayout = ({
  children,
  breakpoint = 'lg', // 'sm' | 'md' | 'lg' | 'xl'
  mobileLayout,
  desktopLayout,
  className = ''
}) => {
  const breakpoints = {
    sm: 'sm',
    md: 'md', 
    lg: 'lg',
    xl: 'xl'
  };

  const bp = breakpoints[breakpoint] || 'lg';

  return (
    <div className={className}>
      {/* Layout móvil */}
      <div className={`${bp}:hidden`}>
        {mobileLayout || children}
      </div>

      {/* Layout desktop */}
      <div className={`hidden ${bp}:block`}>
        {desktopLayout || children}
      </div>
    </div>
  );
};

export default Container;