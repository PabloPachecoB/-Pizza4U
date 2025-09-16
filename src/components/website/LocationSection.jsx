import React from 'react';
import { Card, Container, Button } from '../ui';

const LocationSection = () => {
  return (
    <section id="ubicacion" className="py-20 bg-gray-50">
      <Container>
        <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12 text-gray-800">¿Cómo Llegar?</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <Card className="p-6 flex items-center space-x-4 animate-on-scroll">
              <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
                <i className="fas fa-map-marker-alt text-white"></i>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Dirección</h3>
                <p className="text-gray-600">Av. Principal 123, Centro<br />La Paz, Bolivia</p>
              </div>
            </Card>

            <Card className="p-6 flex items-center space-x-4 animate-on-scroll">
              <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
                <i className="fas fa-phone text-white"></i>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Teléfono</h3>
                <p className="text-gray-600">+591 2 123-4567</p>
              </div>
            </Card>

            <Card className="p-6 flex items-center space-x-4 animate-on-scroll">
              <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
                <i className="fas fa-clock text-white"></i>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Horarios</h3>
                <p className="text-gray-600">Lun-Dom: 11:00 AM - 11:00 PM</p>
              </div>
            </Card>

            <Card className="p-6 flex items-center space-x-4 animate-on-scroll">
              <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
                <i className="fas fa-car text-white"></i>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Transporte</h3>
                <p className="text-gray-600">Líneas de bus: 2, 5, 12<br />Estacionamiento disponible</p>
              </div>
            </Card>
          </div>

          <Card className="p-8 text-center">
            <i className="fas fa-map text-6xl text-orange-500 mb-4"></i>
            <h3 className="text-xl font-semibold mb-4">Mapa Interactivo</h3>
            <p className="text-gray-600 mb-6">Encuentra nuestra ubicación fácilmente</p>
            <Button variant="primary">
              Ver en Google Maps
            </Button>
          </Card>
        </div>
      </Container>
    </section>
  );
};

export default LocationSection;