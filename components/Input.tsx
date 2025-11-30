import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input: React.FC<InputProps> = ({ label, className = '', ...props }) => {
  return (
    <div className="grid gap-1.5 w-full text-left">
      {label && (
        <label className="text-sm font-semibold text-duende-dark font-serif ml-1">
          {label}
        </label>
      )}
      <input 
        className={`
          w-full px-4 py-2.5 
          rounded-xl border border-gray-300 
          focus:ring-2 focus:ring-duende-gold focus:border-transparent focus:outline-none 
          transition-all duration-200
          text-gray-800 placeholder-gray-400
          ${className}
        `}
        {...props} 
      />
    </div>
  );
};