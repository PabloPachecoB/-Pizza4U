import React, { useState, useEffect } from 'react';
import { Button, Container } from '../ui';
import HeroSection from './HeroSection';
import MenuSection from './MenuSection';
import AboutSection from './AboutSection';
import LocationSection from './LocationSection';
import DigitalContentSection from './DigitalContentSection';

const WebsiteLayout = ({ onSwitchToAdmin }) => {
  const [currentSection, setCurrentSection] = useState('inicio');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Navegación suave
  const scrollToSection = (sectionId) => {
    setCurrentSection(sectionId);
    setMobileMenuOpen(false);
    
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  // Cerrar menú móvil al cambiar el tamaño de pantalla
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Observador para animaciones al hacer scroll
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    // Observar elementos para animación
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="website-layout">
      {/* Header */}
      <header className="fixed top-0 w-full bg-gradient-to-r from-orange-500 to-orange-600 shadow-lg z-50">
        <nav className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <i className="fas fa-pizza-slice text-white text-2xl"></i>
              <h1 className="text-white text-xl font-bold">Pizza4U</h1>
            </div>
            
            {/* Navigation Menu - Desktop */}
            <ul className="hidden md:flex space-x-8">
              <li>
                <button 
                  onClick={() => scrollToSection('inicio')} 
                  className={`text-white hover:text-orange-200 transition-colors px-3 py-2 rounded ${currentSection === 'inicio' ? 'bg-white bg-opacity-20' : ''}`}
                >
                  Inicio
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('menu')} 
                  className={`text-white hover:text-orange-200 transition-colors px-3 py-2 rounded ${currentSection === 'menu' ? 'bg-white bg-opacity-20' : ''}`}
                >
                  Menú
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('nosotros')} 
                  className={`text-white hover:text-orange-200 transition-colors px-3 py-2 rounded ${currentSection === 'nosotros' ? 'bg-white bg-opacity-20' : ''}`}
                >
                  Acerca de Nosotros
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('ubicacion')} 
                  className={`text-white hover:text-orange-200 transition-colors px-3 py-2 rounded ${currentSection === 'ubicacion' ? 'bg-white bg-opacity-20' : ''}`}
                >
                  Cómo Llegar
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('contenido-digital')} 
                  className={`text-white hover:text-orange-200 transition-colors px-3 py-2 rounded ${currentSection === 'contenido-digital' ? 'bg-white bg-opacity-20' : ''}`}
                >
                  +Pizza4U
                </button>
              </li>
            </ul>

            {/* Right side buttons */}
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                onClick={onSwitchToAdmin}
                className="hidden md:flex bg-white bg-opacity-20 border-white border-opacity-30 text-white hover:bg-white hover:bg-opacity-30"
                icon="fas fa-user-shield"
              >
                Admin
              </Button>
              
              {/* Mobile menu button */}
              <button 
                className="md:hidden text-white text-xl p-2"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                <i className={`fas ${mobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden bg-orange-600 pb-4 animate-slide-down">
              <ul className="space-y-2">
                <li>
                  <button 
                    onClick={() => scrollToSection('inicio')} 
                    className="block w-full text-left text-white hover:text-orange-200 px-4 py-3 hover:bg-white hover:bg-opacity-10 transition-all"
                  >
                    <i className="fas fa-home mr-3"></i>Inicio
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('menu')} 
                    className="block w-full text-left text-white hover:text-orange-200 px-4 py-3 hover:bg-white hover:bg-opacity-10 transition-all"
                  >
                    <i className="fas fa-pizza-slice mr-3"></i>Menú
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('nosotros')} 
                    className="block w-full text-left text-white hover:text-orange-200 px-4 py-3 hover:bg-white hover:bg-opacity-10 transition-all"
                  >
                    <i className="fas fa-users mr-3"></i>Acerca de Nosotros
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('ubicacion')} 
                    className="block w-full text-left text-white hover:text-orange-200 px-4 py-3 hover:bg-white hover:bg-opacity-10 transition-all"
                  >
                    <i className="fas fa-map-marker-alt mr-3"></i>Cómo Llegar
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('contenido-digital')} 
                    className="block w-full text-left text-white hover:text-orange-200 px-4 py-3 hover:bg-white hover:bg-opacity-10 transition-all"
                  >
                    <i className="fas fa-play-circle mr-3"></i>+Pizza4U
                  </button>
                </li>
                <li className="border-t border-white border-opacity-20 pt-2">
                  <button 
                    onClick={onSwitchToAdmin}
                    className="block w-full text-left text-white hover:text-orange-200 px-4 py-3 hover:bg-white hover:bg-opacity-10 transition-all"
                  >
                    <i className="fas fa-user-shield mr-3"></i>Panel Admin
                  </button>
                </li>
              </ul>
            </div>
          )}
        </nav>
      </header>

      {/* Main Content */}
      <main className="pt-20">
        <HeroSection />
        <MenuSection />
        <AboutSection />
        <LocationSection />
        <DigitalContentSection />
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Brand */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <i className="fas fa-pizza-slice text-orange-500 text-2xl"></i>
                <h3 className="text-xl font-bold">Pizza4U</h3>
              </div>
              <p className="text-gray-400">Las mejores pizzas artesanales desde 2010</p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                  <i className="fab fa-facebook text-xl"></i>
                </a>
                <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                  <i className="fab fa-instagram text-xl"></i>
                </a>
                <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                  <i className="fab fa-twitter text-xl"></i>
                </a>
              </div>
            </div>

            {/* Contact */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-orange-500">Contacto</h4>
              <div className="space-y-2">
                <p className="text-gray-400 flex items-center">
                  <i className="fas fa-phone mr-3 text-orange-500"></i>
                  +591 2 123-4567
                </p>
                <p className="text-gray-400 flex items-center">
                  <i className="fas fa-envelope mr-3 text-orange-500"></i>
                  info@pizza4u.com
                </p>
                <p className="text-gray-400 flex items-start">
                  <i className="fas fa-map-marker-alt mr-3 text-orange-500 mt-1"></i>
                  Av. Principal 123, Centro<br />La Paz, Bolivia
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-orange-500">Horarios</h4>
              <div className="space-y-2 text-gray-400">
                <p>Lunes - Domingo</p>
                <p className="text-white font-medium">11:00 AM - 11:00 PM</p>
                <p className="text-sm mt-4">
                  <i className="fas fa-info-circle mr-2 text-orange-500"></i>
                  Delivery disponible en toda la ciudad
                </p>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-gray-700 mt-8 pt-8 text-center">
            <p className="text-gray-400">
              &copy; 2025 Pizza4U. Todos los derechos reservados. | 
              <span className="text-orange-500 ml-1">Hecho con ❤️ en La Paz</span>
            </p>
          </div>
        </Container>
      </footer>

      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <Button
          variant="primary"
          size="lg"
          className="rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
          icon="fas fa-phone"
        >
          Ordenar
        </Button>
      </div>
    </div>
  );
};

export default WebsiteLayout;