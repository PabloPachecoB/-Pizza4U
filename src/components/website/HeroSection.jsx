import React from 'react';
import { Button, Container } from '../ui';

const HeroSection = () => {
  return (
    <section id="inicio" className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-20 min-h-screen flex items-center">
      <Container>
        <div className="flex flex-col lg:flex-row items-center justify-between">
          <div className="lg:w-1/2 mb-10 lg:mb-0">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">¡Bienvenidos a Pizza4U!</h2>
            <p className="text-xl mb-8 opacity-90">Las mejores pizzas artesanales de la ciudad</p>
            <Button
              variant="outline"
              size="lg"
              className="bg-white text-orange-500 border-white hover:bg-gray-100"
            >
              Ordena Ahora
            </Button>
          </div>
          <div className="lg:w-1/2 flex justify-center">
            <i className="fas fa-pizza-slice text-8xl lg:text-9xl opacity-30 animate-spin" style={{ animationDuration: '20s' }}></i>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default HeroSection;