import React from 'react';
import { Button, Container } from '../ui';

const Footer = ({
  variant = 'default', // 'default' | 'minimal' | 'rich'
  showNewsletter = true,
  showSocial = true,
  showLogo = true,
  links = [],
  socialLinks = [],
  contactInfo = {},
  copyright,
  className = ''
}) => {
  // Configuraciones de variante
  const variantConfig = {
    default: {
      bg: 'bg-gray-800',
      text: 'text-white',
      border: '',
      padding: 'py-12'
    },
    minimal: {
      bg: 'bg-gray-100',
      text: 'text-gray-600',
      border: 'border-t border-gray-200',
      padding: 'py-8'
    },
    rich: {
      bg: 'bg-gray-900',
      text: 'text-white',
      border: '',
      padding: 'py-16'
    }
  };

  const config = variantConfig[variant] || variantConfig.default;

  // Links por defecto
  const defaultLinks = [
    {
      title: 'Menú',
      items: [
        { label: 'Pizzas Clásicas', href: '#pizzas-clasicas' },
        { label: 'Pizzas Especiales', href: '#pizzas-especiales' },
        { label: 'Bebidas', href: '#bebidas' },
        { label: 'Postres', href: '#postres' }
      ]
    },
    {
      title: 'Servicios',
      items: [
        { label: 'Delivery', href: '#delivery' },
        { label: 'Reservas', href: '#reservas' },
        { label: 'Eventos', href: '#eventos' },
        { label: 'Catering', href: '#catering' }
      ]
    },
    {
      title: 'Empresa',
      items: [
        { label: 'Acerca de Nosotros', href: '#about' },
        { label: 'Ubicaciones', href: '#locations' },
        { label: 'Trabajar con Nosotros', href: '#careers' },
        { label: 'Contacto', href: '#contact' }
      ]
    },
    {
      title: 'Legal',
      items: [
        { label: 'Términos y Condiciones', href: '#terms' },
        { label: 'Política de Privacidad', href: '#privacy' },
        { label: 'Política de Cookies', href: '#cookies' },
        { label: 'FAQ', href: '#faq' }
      ]
    }
  ];

  // Redes sociales por defecto
  const defaultSocialLinks = [
    { platform: 'facebook', icon: 'fab fa-facebook', url: '#', color: 'hover:text-blue-500' },
    { platform: 'instagram', icon: 'fab fa-instagram', url: '#', color: 'hover:text-pink-500' },
    { platform: 'twitter', icon: 'fab fa-twitter', url: '#', color: 'hover:text-blue-400' },
    { platform: 'whatsapp', icon: 'fab fa-whatsapp', url: '#', color: 'hover:text-green-500' },
    { platform: 'tiktok', icon: 'fab fa-tiktok', url: '#', color: 'hover:text-black' }
  ];

  // Información de contacto por defecto
  const defaultContactInfo = {
    address: 'Av. Principal 123, Centro, La Paz, Bolivia',
    phone: '+591 2 123-4567',
    email: 'info@pizza4u.com',
    hours: 'Lun-Dom: 11:00 AM - 11:00 PM'
  };

  const currentLinks = links.length > 0 ? links : defaultLinks;
  const currentSocialLinks = socialLinks.length > 0 ? socialLinks : defaultSocialLinks;
  const currentContactInfo = { ...defaultContactInfo, ...contactInfo };

  // Logo por defecto
  const defaultLogo = (
    <div className="flex items-center space-x-3">
      <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
        <i className="fas fa-pizza-slice text-white text-lg"></i>
      </div>
      <div>
        <h3 className="text-xl font-bold">Pizza4U</h3>
        <p className="text-sm opacity-75">Las mejores pizzas artesanales</p>
      </div>
    </div>
  );

  return (
    <footer className={`${config.bg} ${config.text} ${config.border} ${className}`}>
      <Container>
        <div className={config.padding}>
          {/* Newsletter Section */}
          {showNewsletter && variant === 'rich' && (
            <div className="mb-12 text-center">
              <h3 className="text-2xl font-bold mb-4">¡Mantente al día con nuestras ofertas!</h3>
              <p className="text-lg opacity-90 mb-6 max-w-2xl mx-auto">
                Suscríbete a nuestro newsletter y recibe descuentos exclusivos, nuevos productos y promociones especiales.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="tu@email.com"
                  className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <Button variant="primary" size="lg" icon="fas fa-paper-plane">
                  Suscribirse
                </Button>
              </div>
            </div>
          )}

          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {/* Logo y descripción */}
            {showLogo && (
              <div className="lg:col-span-1">
                {defaultLogo}
                <p className="mt-4 opacity-75 text-sm leading-relaxed">
                  Desde 2010, Pizza4U ha sido el lugar favorito de las familias para disfrutar 
                  de auténticas pizzas artesanales con ingredientes frescos y recetas tradicionales.
                </p>
                
                {/* Redes sociales */}
                {showSocial && (
                  <div className="flex space-x-4 mt-6">
                    {currentSocialLinks.map((social, index) => (
                      <a
                        key={social.platform || index}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-10 h-10 rounded-full bg-white bg-opacity-10 flex items-center justify-center transition-all hover:bg-opacity-20 ${social.color}`}
                      >
                        <i className={`${social.icon} text-lg`}></i>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Enlaces de navegación */}
            {currentLinks.slice(0, 3).map((linkGroup, index) => (
              <div key={linkGroup.title || index}>
                <h4 className="font-semibold text-lg mb-4">{linkGroup.title}</h4>
                <ul className="space-y-2">
                  {linkGroup.items.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a
                        href={link.href}
                        className="opacity-75 hover:opacity-100 hover:text-orange-400 transition-all text-sm"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Información de contacto */}
          {variant === 'rich' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8 pt-8 border-t border-white border-opacity-20">
              <div className="flex items-start space-x-3">
                <i className="fas fa-map-marker-alt text-orange-500 mt-1"></i>
                <div>
                  <h5 className="font-medium mb-1">Dirección</h5>
                  <p className="text-sm opacity-75">{currentContactInfo.address}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <i className="fas fa-phone text-orange-500 mt-1"></i>
                <div>
                  <h5 className="font-medium mb-1">Teléfono</h5>
                  <p className="text-sm opacity-75">{currentContactInfo.phone}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <i className="fas fa-envelope text-orange-500 mt-1"></i>
                <div>
                  <h5 className="font-medium mb-1">Email</h5>
                  <p className="text-sm opacity-75">{currentContactInfo.email}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <i className="fas fa-clock text-orange-500 mt-1"></i>
                <div>
                  <h5 className="font-medium mb-1">Horarios</h5>
                  <p className="text-sm opacity-75">{currentContactInfo.hours}</p>
                </div>
              </div>
            </div>
          )}

          {/* Newsletter simple para variant default */}
          {showNewsletter && variant === 'default' && (
            <div className="border-t border-white border-opacity-20 pt-8 mb-8">
              <div className="flex flex-col md:flex-row items-center justify-between">
                <div className="mb-4 md:mb-0">
                  <h4 className="font-semibold text-lg">Recibe nuestras ofertas</h4>
                  <p className="opacity-75">Suscríbete y obtén descuentos exclusivos</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    placeholder="tu@email.com"
                    className="px-4 py-2 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                  <Button variant="primary" icon="fas fa-paper-plane">
                    Suscribirse
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Copyright y enlaces legales */}
          <div className="pt-8 border-t border-white border-opacity-20">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <p className="text-sm opacity-75 mb-4 md:mb-0">
                {copyright || `© ${new Date().getFullYear()} Pizza4U. Todos los derechos reservados.`}
                <span className="text-orange-400 ml-1">| Hecho con ❤️ en La Paz</span>
              </p>
              
              {/* Enlaces legales */}
              <div className="flex flex-wrap items-center space-x-6 text-sm">
                {currentLinks.find(group => group.title === 'Legal')?.items.slice(0, 3).map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    className="opacity-75 hover:opacity-100 hover:text-orange-400 transition-all"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
};

// Footer minimalista
export const MinimalFooter = ({ className = '' }) => {
  return (
    <footer className={`bg-gray-100 border-t border-gray-200 py-6 ${className}`}>
      <Container>
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center space-x-3 mb-4 md:mb-0">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
              <i className="fas fa-pizza-slice text-white"></i>
            </div>
            <span className="font-bold text-gray-900">Pizza4U</span>
          </div>
          
          <p className="text-sm text-gray-600">
            © {new Date().getFullYear()} Pizza4U. Todos los derechos reservados.
          </p>
        </div>
      </Container>
    </footer>
  );
};

// Footer sticky para call-to-action
export const StickyFooter = ({ 
  message = '¿Listo para ordenar?', 
  buttonText = 'Ordenar Ahora',
  onButtonClick,
  className = ''
}) => {
  return (
    <div className={`fixed bottom-0 left-0 right-0 bg-orange-500 text-white py-4 z-40 shadow-lg ${className}`}>
      <Container>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <i className="fas fa-pizza-slice text-2xl"></i>
            <span className="font-medium">{message}</span>
          </div>
          <Button
            variant="outline"
            onClick={onButtonClick}
            className="bg-white text-orange-500 hover:bg-gray-100 border-white"
            icon="fas fa-shopping-cart"
          >
            {buttonText}
          </Button>
        </div>
      </Container>
    </div>
  );
};

export default Footer;