import React, { forwardRef, InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  wrapperClassName?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ 
    label, 
    error, 
    className = '', 
    wrapperClassName = '',
    leftIcon,
    rightIcon,
    ...props 
  }, ref) => {
    const baseStyles = 'w-full px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500';
    const errorStyles = error ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : '';
    const iconLeftPadding = leftIcon ? 'pl-10' : '';
    const iconRightPadding = rightIcon ? 'pr-10' : '';
    
    const inputStyles = `${baseStyles} ${errorStyles} ${iconLeftPadding} ${iconRightPadding} ${className}`;
    
    return (
      <div className={`mb-4 ${wrapperClassName}`}>
        {label && (
          <label className="block mb-2 text-sm font-medium text-gray-700">
            {label}
          </label>
        )}
        <div className="relative">
          {leftIcon && (
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-500">
              {leftIcon}
            </div>
          )}
          <input ref={ref} className={inputStyles} {...props} />
          {rightIcon && (
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-500">
              {rightIcon}
            </div>
          )}
        </div>
        {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;