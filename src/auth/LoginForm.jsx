import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Modal, Input, Button } from '../components/ui';

const LoginForm = ({ onClose }) => {
  const { login, loading } = useAuth();
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Limpiar error cuando el usuario empiece a escribir
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.username.trim()) {
      newErrors.username = 'El usuario es requerido';
    }
    
    if (!formData.password.trim()) {
      newErrors.password = 'La contraseña es requerida';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    const result = await login(formData);
    
    if (result.success) {
      onClose();
    }
  };

  return (
    <Modal
      isOpen={true}
      onClose={onClose}
      title="Acceso Administrativo"
      size="sm"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="text-center mb-6">
          <div className="mx-auto w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-4">
            <i className="fas fa-user-shield text-orange-500 text-2xl"></i>
          </div>
          <p className="text-gray-600">Ingresa tus credenciales para acceder al panel administrativo</p>
        </div>

        <Input
          label="Usuario"
          name="username"
          type="text"
          value={formData.username}
          onChange={handleInputChange}
          error={errors.username}
          icon="fas fa-user"
          placeholder="Ingresa tu usuario"
          autoComplete="username"
        />

        <Input
          label="Contraseña"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleInputChange}
          error={errors.password}
          icon="fas fa-lock"
          placeholder="Ingresa tu contraseña"
          autoComplete="current-password"
        />

        <div className="flex flex-col space-y-3">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            loading={loading}
            className="w-full"
          >
            Iniciar Sesión
          </Button>
          
          <Button
            type="button"
            variant="ghost"
            onClick={onClose}
            className="w-full"
          >
            Cancelar
          </Button>
        </div>

        <div className="text-sm text-gray-500 text-center">
          <p className="mb-2">Credenciales de prueba:</p>
          <p><strong>Usuario:</strong> admin</p>
          <p><strong>Contraseña:</strong> admin123</p>
        </div>
      </form>
    </Modal>
  );
};

export default LoginForm;