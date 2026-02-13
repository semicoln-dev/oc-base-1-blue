import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  fullWidth = false,
  className = '',
  ...props 
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-bold uppercase tracking-wider transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0B0F14] disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-meka-blue text-black hover:bg-sky-300 hover:shadow-[0_0_15px_rgba(56,189,248,0.5)] border border-transparent',
    secondary: 'bg-meka-yellow text-black hover:bg-yellow-300 hover:shadow-[0_0_15px_rgba(250,204,21,0.5)] border border-transparent',
    outline: 'bg-transparent border border-meka-blue text-meka-blue hover:bg-meka-blue/10',
    ghost: 'bg-transparent text-gray-400 hover:text-white hover:bg-white/5',
  };

  const sizes = {
    sm: 'text-xs px-3 py-1.5 rounded-sm',
    md: 'text-sm px-6 py-3 rounded-md',
    lg: 'text-base px-8 py-4 rounded-md',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};