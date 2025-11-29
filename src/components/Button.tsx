import type { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export const Button = ({
  children,
  onClick,
  variant = 'primary',
  className = '',
}: ButtonProps) => {
  const baseClasses = 'border-none rounded-lg px-6 py-3 text-base font-medium cursor-pointer transition-all duration-200 font-inherit';
  const variantClasses = variant === 'primary' 
    ? 'bg-[#FFD700] text-gray-800 hover:bg-yellow-400 active:bg-yellow-500'
    : 'bg-transparent text-gray-600 border border-gray-300 hover:bg-gray-50 active:bg-gray-100';
  
  return (
    <button
      className={`${baseClasses} ${variantClasses} ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

