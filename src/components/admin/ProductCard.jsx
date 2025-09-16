import React, { useState } from 'react';
import { Card, Badge, Button } from '../ui';

const ProductCard = ({ 
  product, 
  onEdit, 
  onDelete, 
  onToggleAvailability,
  onAddToOrder,
  showActions = true,
  showStock = true,
  layout = 'grid' // 'grid' or 'list'
}) => {
  const [imageError, setImageError] = useState(false);

  // Determinar el color del badge de stock
  const getStockBadge = (stock, available) => {
    if (!available) {
      return <Badge variant="danger">No Disponible</Badge>;
    }
    
    if (stock <= 0) {
      return <Badge variant="danger">Sin Stock</Badge>;
    } else if (stock <= 10) {
      return <Badge variant="warning">{stock} restantes</Badge>;
    } else if (stock <= 20) {
      return <Badge variant="info">{stock} disponibles</Badge>;
    } else {
      return <Badge variant="success">Stock: {stock}</Badge>;
    }
  };

  // Determinar el icono basado en la categoría
  const getCategoryIcon = (category) => {
    const icons = {
      'Clásicas': 'fas fa-pizza-slice',
      'Especiales': 'fas fa-fire',
      'Premium': 'fas fa-crown',
      'Vegetarianas': 'fas fa-leaf',
      'Bebidas': 'fas fa-glass-water',
      'Postres': 'fas fa-ice-cream'
    };
    return icons[category] || 'fas fa-utensils';
  };

  if (layout === 'list') {
    return (
      <Card hover className="p-4">
        <div className="flex items-center space-x-4">
          {/* Imagen/Icono del producto */}
          <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-orange-600 rounded-lg flex items-center justify-center flex-shrink-0">
            {product.image && !imageError ? (
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover rounded-lg"
                onError={() => setImageError(true)}
              />
            ) : (
              <i className={`${getCategoryIcon(product.category)} text-white text-xl`}></i>
            )}
          </div>

          {/* Información del producto */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 truncate">{product.name}</h3>
                <p className="text-sm text-gray-600 line-clamp-2">{product.description}</p>
                <div className="flex items-center space-x-2 mt-1">
                  <Badge variant="default" size="sm">{product.category}</Badge>
                  {showStock && getStockBadge(product.stock, product.available)}
                </div>
              </div>
              
              <div className="text-right ml-4">
                <p className="text-xl font-bold text-orange-600">${product.price.toFixed(2)}</p>
                {product.preparationTime && (
                  <p className="text-sm text-gray-500">
                    <i className="fas fa-clock mr-1"></i>
                    {product.preparationTime} min
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Acciones */}
          {showActions && (
            <div className="flex flex-col space-y-1 flex-shrink-0">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onEdit && onEdit(product)}
                icon="fas fa-edit"
              />
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onToggleAvailability && onToggleAvailability(product)}
                icon={product.available ? 'fas fa-eye-slash' : 'fas fa-eye'}
                className={product.available ? 'text-yellow-600' : 'text-green-600'}
              />
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onDelete && onDelete(product)}
                icon="fas fa-trash"
                className="text-red-600 hover:text-red-800"
              />
            </div>
          )}
        </div>
      </Card>
    );
  }

  // Layout tipo grid (por defecto)
  return (
    <Card hover className={`overflow-hidden ${!product.available ? 'opacity-75' : ''}`}>
      {/* Imagen del producto */}
      <div className="relative h-48 bg-gradient-to-br from-orange-400 to-orange-600">
        {product.image && !imageError ? (
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <i className={`${getCategoryIcon(product.category)} text-white text-5xl`}></i>
          </div>
        )}
        
        {/* Overlay con información rápida */}
        <div className="absolute top-3 left-3">
          <Badge variant="default" className="bg-white bg-opacity-90 text-gray-800">
            {product.category}
          </Badge>
        </div>
        
        <div className="absolute top-3 right-3">
          {!product.available && (
            <Badge variant="danger" className="bg-red-500 text-white">
              No Disponible
            </Badge>
          )}
        </div>

        {/* Tiempo de preparación */}
        {product.preparationTime && (
          <div className="absolute bottom-3 left-3">
            <div className="bg-black bg-opacity-70 text-white px-2 py-1 rounded text-sm flex items-center">
              <i className="fas fa-clock mr-1"></i>
              {product.preparationTime} min
            </div>
          </div>
        )}
      </div>

      {/* Contenido de la tarjeta */}
      <div className="p-6">
        <div className="mb-4">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">{product.name}</h3>
          <p className="text-gray-600 text-sm line-clamp-3">{product.description}</p>
        </div>

        {/* Ingredientes */}
        {product.ingredients && product.ingredients.length > 0 && (
          <div className="mb-4">
            <h4 className="text-sm font-medium text-gray-700 mb-2">Ingredientes:</h4>
            <div className="flex flex-wrap gap-1">
              {product.ingredients.slice(0, 3).map((ingredient, index) => (
                <Badge key={index} variant="info" size="sm">
                  {ingredient}
                </Badge>
              ))}
              {product.ingredients.length > 3 && (
                <Badge variant="default" size="sm">
                  +{product.ingredients.length - 3} más
                </Badge>
              )}
            </div>
          </div>
        )}

        {/* Stock */}
        {showStock && (
          <div className="mb-4">
            {getStockBadge(product.stock, product.available)}
          </div>
        )}

        {/* Precio y acciones */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-orange-600">
              ${product.price.toFixed(2)}
            </span>
          </div>
          
          <div className="flex space-x-2">
            {onAddToOrder && product.available && product.stock > 0 && (
              <Button
                variant="primary"
                size="sm"
                onClick={() => onAddToOrder(product)}
                icon="fas fa-plus"
              >
                Agregar
              </Button>
            )}
            
            {showActions && (
              <div className="flex space-x-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onEdit && onEdit(product)}
                  icon="fas fa-edit"
                />
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onToggleAvailability && onToggleAvailability(product)}
                  icon={product.available ? 'fas fa-eye-slash' : 'fas fa-eye'}
                  className={product.available ? 'text-yellow-600' : 'text-green-600'}
                />
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDelete && onDelete(product)}
                  icon="fas fa-trash"
                  className="text-red-600 hover:text-red-800"
                />
              </div>
            )}
          </div>
        </div>

        {/* Información adicional */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex items-center justify-between text-sm text-gray-500">
            <span>ID: {product.id}</span>
            <span className="flex items-center">
              {product.available ? (
                <>
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                  Disponible
                </>
              ) : (
                <>
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-2"></div>
                  No disponible
                </>
              )}
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ProductCard;