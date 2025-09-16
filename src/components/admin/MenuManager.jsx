import React, { useState } from 'react';
import { Button, Card, Input, Modal, Badge, Table } from '../ui/Index';
import { useNotifications } from '../../context/NotificationContext';

const MenuManager = () => {
  const [items, setItems] = useState([
    {
      id: 1,
      name: 'Pizza Margherita',
      description: 'Tomate, mozzarella fresca, albahaca',
      price: 15.99,
      category: 'Clásicas',
      stock: 50,
      available: true,
      image: null,
      ingredients: ['Tomate', 'Mozzarella', 'Albahaca'],
      preparationTime: 15
    },
    {
      id: 2,
      name: 'Pizza Pepperoni',
      description: 'Pepperoni, mozzarella, salsa especial',
      price: 18.99,
      category: 'Clásicas',
      stock: 35,
      available: true,
      image: null,
      ingredients: ['Pepperoni', 'Mozzarella', 'Salsa especial'],
      preparationTime: 18
    }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: 'Clásicas',
    stock: '',
    available: true,
    image: null,
    ingredients: '',
    preparationTime: ''
  });
  const [errors, setErrors] = useState({});
  const [imagePreview, setImagePreview] = useState(null);
  
  const { addNotification } = useNotifications();

  const categories = ['Clásicas', 'Especiales', 'Premium', 'Vegetarianas', 'Bebidas', 'Postres'];

  // Manejar cambios en el formulario
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    // Limpiar errores
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Manejar carga de imagen
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validar tipo de archivo
      if (!file.type.startsWith('image/')) {
        addNotification({
          type: 'error',
          title: 'Error',
          message: 'Solo se permiten archivos de imagen'
        });
        return;
      }

      // Validar tamaño (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        addNotification({
          type: 'error',
          title: 'Error',
          message: 'La imagen no puede superar los 5MB'
        });
        return;
      }

      setFormData(prev => ({ ...prev, image: file }));

      // Crear preview
      const reader = new FileReader();
      reader.onload = (e) => setImagePreview(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  // Validar formulario
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'El nombre es requerido';
    if (!formData.description.trim()) newErrors.description = 'La descripción es requerida';
    if (!formData.price || formData.price <= 0) newErrors.price = 'El precio debe ser mayor a 0';
    if (!formData.category) newErrors.category = 'La categoría es requerida';
    if (!formData.stock || formData.stock < 0) newErrors.stock = 'El stock debe ser mayor o igual a 0';
    if (!formData.preparationTime || formData.preparationTime <= 0) newErrors.preparationTime = 'El tiempo de preparación es requerido';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Abrir modal para nuevo item
  const handleAddNew = () => {
    setEditingItem(null);
    setFormData({
      name: '',
      description: '',
      price: '',
      category: 'Clásicas',
      stock: '',
      available: true,
      image: null,
      ingredients: '',
      preparationTime: ''
    });
    setImagePreview(null);
    setErrors({});
    setShowModal(true);
  };

  // Abrir modal para editar
  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      description: item.description,
      price: item.price.toString(),
      category: item.category,
      stock: item.stock.toString(),
      available: item.available,
      image: null,
      ingredients: item.ingredients.join(', '),
      preparationTime: item.preparationTime.toString()
    });
    setImagePreview(null);
    setErrors({});
    setShowModal(true);
  };

  // Guardar item
  const handleSave = () => {
    if (!validateForm()) return;

    const itemData = {
      ...formData,
      price: parseFloat(formData.price),
      stock: parseInt(formData.stock),
      preparationTime: parseInt(formData.preparationTime),
      ingredients: formData.ingredients.split(',').map(ing => ing.trim()).filter(ing => ing)
    };

    if (editingItem) {
      // Actualizar item existente
      setItems(prev => prev.map(item => 
        item.id === editingItem.id 
          ? { ...item, ...itemData }
          : item
      ));
      addNotification({
        type: 'success',
        title: 'Item actualizado',
        message: `${itemData.name} ha sido actualizado correctamente`
      });
    } else {
      // Crear nuevo item
      const newItem = {
        id: Date.now(),
        ...itemData
      };
      setItems(prev => [...prev, newItem]);
      addNotification({
        type: 'success',
        title: 'Item creado',
        message: `${itemData.name} ha sido agregado al menú`
      });
    }

    setShowModal(false);
  };

  // Eliminar item
  const handleDelete = (item) => {
    if (window.confirm(`¿Estás seguro de eliminar "${item.name}"?`)) {
      setItems(prev => prev.filter(i => i.id !== item.id));
      addNotification({
        type: 'info',
        title: 'Item eliminado',
        message: `${item.name} ha sido eliminado del menú`
      });
    }
  };

  // Toggle disponibilidad
  const toggleAvailability = (item) => {
    setItems(prev => prev.map(i => 
      i.id === item.id 
        ? { ...i, available: !i.available }
        : i
    ));
    addNotification({
      type: 'info',
      title: 'Disponibilidad actualizada',
      message: `${item.name} está ahora ${!item.available ? 'disponible' : 'no disponible'}`
    });
  };

  // Configuración de columnas para la tabla
  const columns = [
    {
      header: 'Producto',
      key: 'name',
      render: (value, item) => (
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-lg flex items-center justify-center">
            <i className="fas fa-pizza-slice text-white"></i>
          </div>
          <div>
            <div className="font-medium text-gray-900">{value}</div>
            <div className="text-sm text-gray-500">{item.category}</div>
          </div>
        </div>
      )
    },
    {
      header: 'Descripción',
      key: 'description',
      render: (value) => (
        <div className="max-w-xs truncate text-sm text-gray-600">{value}</div>
      )
    },
    {
      header: 'Precio',
      key: 'price',
      render: (value) => (
        <span className="font-bold text-orange-600">${value.toFixed(2)}</span>
      )
    },
    {
      header: 'Stock',
      key: 'stock',
      render: (value) => (
        <Badge variant={value > 20 ? 'success' : value > 10 ? 'warning' : 'danger'}>
          {value} unidades
        </Badge>
      )
    },
    {
      header: 'Estado',
      key: 'available',
      render: (value) => (
        <Badge variant={value ? 'success' : 'danger'}>
          {value ? 'Disponible' : 'No disponible'}
        </Badge>
      )
    },
    {
      header: 'Tiempo',
      key: 'preparationTime',
      render: (value) => (
        <span className="text-sm text-gray-600">{value} min</span>
      )
    },
    {
      header: 'Acciones',
      key: 'actions',
      render: (_, item) => (
        <div className="flex space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleEdit(item)}
            icon="fas fa-edit"
          />
          <Button
            variant="ghost"
            size="sm"
            onClick={() => toggleAvailability(item)}
            icon={item.available ? 'fas fa-eye-slash' : 'fas fa-eye'}
          />
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleDelete(item)}
            icon="fas fa-trash"
            className="text-red-600 hover:text-red-800"
          />
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gestión de Menú</h1>
          <p className="text-gray-600">Administra los productos de tu pizzería</p>
        </div>
        <Button
          variant="primary"
          onClick={handleAddNew}
          icon="fas fa-plus"
        >
          Nuevo Producto
        </Button>
      </div>

      {/* Estadísticas rápidas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <i className="fas fa-pizza-slice text-blue-600"></i>
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Productos</p>
              <p className="text-xl font-bold">{items.length}</p>
            </div>
          </div>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <i className="fas fa-check-circle text-green-600"></i>
            </div>
            <div>
              <p className="text-sm text-gray-600">Disponibles</p>
              <p className="text-xl font-bold">{items.filter(i => i.available).length}</p>
            </div>
          </div>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <i className="fas fa-exclamation-triangle text-yellow-600"></i>
            </div>
            <div>
              <p className="text-sm text-gray-600">Stock Bajo</p>
              <p className="text-xl font-bold">{items.filter(i => i.stock <= 10).length}</p>
            </div>
          </div>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <i className="fas fa-tags text-orange-600"></i>
            </div>
            <div>
              <p className="text-sm text-gray-600">Categorías</p>
              <p className="text-xl font-bold">{new Set(items.map(i => i.category)).size}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Tabla de productos */}
      <Card>
        <div className="p-6 border-b">
          <h3 className="text-lg font-semibold">Lista de Productos</h3>
        </div>
        <Table
          columns={columns}
          data={items}
          onRowClick={(item) => handleEdit(item)}
        />
      </Card>

      {/* Modal para agregar/editar producto */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingItem ? 'Editar Producto' : 'Nuevo Producto'}
        size="lg"
      >
        <form onSubmit={(e) => { e.preventDefault(); handleSave(); }} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Información básica */}
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-900">Información Básica</h4>
              
              <Input
                label="Nombre del producto"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                error={errors.name}
                placeholder="Ej: Pizza Margherita"
              />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Descripción</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 ${
                    errors.description ? 'border-red-500' : 'border-gray-300'
                  }`}
                  rows="3"
                  placeholder="Describe los ingredientes y características..."
                />
                {errors.description && <p className="text-sm text-red-600 mt-1">{errors.description}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Precio ($)"
                  name="price"
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.price}
                  onChange={handleInputChange}
                  error={errors.price}
                  placeholder="0.00"
                />

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Categoría</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Inventario y configuración */}
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-900">Inventario y Configuración</h4>

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Stock inicial"
                  name="stock"
                  type="number"
                  min="0"
                  value={formData.stock}
                  onChange={handleInputChange}
                  error={errors.stock}
                  placeholder="0"
                />

                <Input
                  label="Tiempo de preparación (min)"
                  name="preparationTime"
                  type="number"
                  min="1"
                  value={formData.preparationTime}
                  onChange={handleInputChange}
                  error={errors.preparationTime}
                  placeholder="15"
                />
              </div>

              <Input
                label="Ingredientes (separados por coma)"
                name="ingredients"
                value={formData.ingredients}
                onChange={handleInputChange}
                placeholder="Ej: Tomate, Mozzarella, Albahaca"
              />

              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  name="available"
                  checked={formData.available}
                  onChange={handleInputChange}
                  className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
                />
                <label className="text-sm font-medium text-gray-700">
                  Producto disponible para la venta
                </label>
              </div>

              {/* Upload de imagen */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Imagen del producto</label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 hover:border-orange-500 transition-colors">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                    id="image-upload"
                  />
                  <label htmlFor="image-upload" className="cursor-pointer">
                    {imagePreview ? (
                      <div className="text-center">
                        <img src={imagePreview} alt="Preview" className="w-32 h-32 object-cover rounded-lg mx-auto mb-2" />
                        <p className="text-sm text-gray-600">Clic para cambiar imagen</p>
                      </div>
                    ) : (
                      <div className="text-center">
                        <i className="fas fa-cloud-upload-alt text-3xl text-gray-400 mb-2"></i>
                        <p className="text-sm text-gray-600">Clic para subir imagen</p>
                        <p className="text-xs text-gray-500">PNG, JPG hasta 5MB</p>
                      </div>
                    )}
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Botones */}
          <div className="flex justify-end space-x-3 pt-6 border-t">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setShowModal(false)}
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              variant="primary"
              icon={editingItem ? 'fas fa-save' : 'fas fa-plus'}
            >
              {editingItem ? 'Actualizar' : 'Crear'} Producto
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default MenuManager;