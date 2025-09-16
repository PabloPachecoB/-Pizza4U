import React from 'react';
import { Card, Button } from '../ui';

const MenuCard = ({ item, onOrder }) => {
  return (
    <Card hover className="overflow-hidden animate-on-scroll">
      <div className="bg-gradient-to-br from-orange-400 to-orange-600 h-40 flex items-center justify-center">
        <i className={`${item.icon} text-white text-4xl`}></i>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2 text-gray-800">{item.name}</h3>
        <p className="text-gray-600 mb-4">{item.description}</p>
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-orange-500">${item.price}</span>
          <Button 
            variant="primary" 
            size="sm"
            onClick={() => onOrder && onOrder(item)}
          >
            Ordenar
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default MenuCard;