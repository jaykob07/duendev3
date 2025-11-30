import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'danger';
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  icon,
  ...props 
}) => {
  const baseStyles = "py-2 px-4 rounded-lg font-medium transition-all duration-300 transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed";
  
  // Using Grid for internal alignment instead of Flex
  const gridStyles = "grid grid-flow-col gap-2 items-center justify-center auto-cols-max";
  
  const variants = {
    primary: "bg-duende-gold text-duende-dark hover:bg-white hover:text-duende-dark shadow-md",
    ghost: "bg-transparent hover:bg-white/10 text-current",
    danger: "bg-red-600 text-white hover:bg-red-700"
  };

  return (
    <button 
      className={`${baseStyles} ${gridStyles} ${variants[variant]} ${className}`} 
      {...props}
    >
      {icon && <span className="grid place-items-center">{icon}</span>}
      <span>{children}</span>
    </button>
  );
};