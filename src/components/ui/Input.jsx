import React from 'react';

const Input = ({ 
  label, 
  error, 
  icon, 
  className = '',
  containerClassName = '',
  type = 'text',
  ...props 
}) => {
  const inputClasses = `w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 ${
    error ? 'border-red-500' : 'border-gray-300'
  } ${icon ? 'pl-10' : ''} ${className}`;

  return (
    <div className={`space-y-1 ${containerClassName}`}>
      {label && (
        <label className="block text-sm font-medium text-gray-700">{label}</label>
      )}
      <div className="relative">
        {icon && (
          <i className={`${icon} absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400`}></i>
        )}
        <input type={type} className={inputClasses} {...props} />
      </div>
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  );
};

export default Input;