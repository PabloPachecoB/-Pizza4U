import React from 'react';
import { Card, Container, Button } from '../ui';

const MenuSection = () => {
  const menuItems = [
    { id: 1, name: 'Pizza Margherita', description: 'Tomate, mozzarella fresca, albahaca', price: 15.99, icon: 'fas fa-pizza-slice' },
    { id: 2, name: 'Pizza Pepperoni', description: 'Pepperoni, mozzarella, salsa especial', price: 18.99, icon: 'fas fa-pepper-hot' },
    { id: 3, name: 'Pizza Vegetariana', description: 'Vegetales frescos, queso, hierbas', price: 17.99, icon: 'fas fa-leaf' },
    { id: 4, name: 'Pizza Especial', description: 'Ingredientes premium, sabor único', price: 22.99, icon: 'fas fa-fire' }
  ];

  return (
    <section id="menu" className="py-20 bg-gray-50">
      <Container>
        <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12 text-gray-800">Nuestro Menú</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {menuItems.map((item) => (
            <Card key={item.id} hover className="overflow-hidden animate-on-scroll">
              <div className="bg-gradient-to-br from-orange-400 to-orange-600 h-40 flex items-center justify-center">
                <i className={`${item.icon} text-white text-4xl`}></i>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-gray-800">{item.name}</h3>
                <p className="text-gray-600 mb-4">{item.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-orange-500">${item.price}</span>
                  <Button variant="primary" size="sm">
                    Ordenar
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default MenuSection;