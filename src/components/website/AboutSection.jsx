import React from 'react';
import { Card, Container } from '../ui';

const AboutSection = () => {
  return (
    <section id="nosotros" className="py-20">
      <Container>
        <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12 text-gray-800">Acerca de Nosotros</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <div className="mb-8">
              <h3 className="text-2xl font-semibold mb-4 text-orange-500">Nuestra Historia</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Desde 2010, Pizza4U ha sido el lugar favorito de las familias para disfrutar de auténticas pizzas artesanales. 
                Utilizamos ingredientes frescos y recetas tradicionales que han pasado de generación en generación.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-4 text-orange-500">Nuestra Misión</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Crear momentos especiales a través de pizzas deliciosas, servicio excepcional y un ambiente acogedor para toda la familia.
              </p>
            </div>
          </div>
          <div className="space-y-6">
            <Card className="p-6 text-center bg-gradient-to-br from-orange-500 to-orange-600 text-white">
              <i className="fas fa-pizza-slice text-3xl mb-3"></i>
              <h4 className="text-2xl font-bold">50,000+</h4>
              <p>Pizzas Vendidas</p>
            </Card>
            <Card className="p-6 text-center bg-gradient-to-br from-green-500 to-green-600 text-white">
              <i className="fas fa-heart text-3xl mb-3"></i>
              <h4 className="text-2xl font-bold">15,000+</h4>
              <p>Clientes Felices</p>
            </Card>
            <Card className="p-6 text-center bg-gradient-to-br from-blue-500 to-blue-600 text-white">
              <i className="fas fa-award text-3xl mb-3"></i>
              <h4 className="text-2xl font-bold">15</h4>
              <p>Años de Experiencia</p>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default AboutSection;