
import React from 'react';

interface Button3DProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'success' | 'outline';
}

const Button3D: React.FC<Button3DProps> = ({ children, onClick, className = '', variant = 'primary' }) => {
  const variantClasses = {
    primary: 'bg-blue-600 hover:bg-blue-500 text-white btn-3d',
    success: 'bg-green-600 hover:bg-green-500 text-white btn-3d btn-3d-success',
    outline: 'border-2 border-slate-600 text-slate-300 hover:bg-slate-800'
  };

  return (
    <button 
      onClick={onClick}
      className={`px-8 py-3 rounded-lg font-bold text-lg uppercase tracking-wider transition-all duration-200 ${variantClasses[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button3D;
