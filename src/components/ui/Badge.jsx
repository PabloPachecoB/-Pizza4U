// ===============================================
// src/components/ui/Badge.jsx
// ===============================================
import React from 'react';

const Badge = ({ children, variant = 'default', size = 'md' }) => {
  const variants = {
    default: 'bg-gray-100 text-gray-800',
    primary: 'bg-orange-100 text-orange-800',
    success: 'bg-green-100 text-green-800',
    warning: 'bg-yellow-100 text-yellow-800',
    danger: 'bg-red-100 text-red-800',
    info: 'bg-blue-100 text-blue-800'
  };

  const sizes = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-2 py-1 text-sm',
    lg: 'px-3 py-1 text-base'
  };

  const classes = `inline-flex items-center font-medium rounded-full ${variants[variant]} ${sizes[size]}`;

  return (
    <span className={classes}>
      {children}
    </span>
  );
};
export default Badge; // ← Esta línea debe existir