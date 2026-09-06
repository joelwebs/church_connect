import React, { forwardRef } from 'react';
import './Input.css';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', ...props }, ref) => {
    return (
      <div className={`input-fluid-container ${className}`}>
        {label && <label className="input-label">{label}</label>}
        <div className="input-wrapper">
          <input
            className={`input-field ${error ? 'input-error' : ''}`}
            ref={ref}
            {...props}
          />
        </div>
        {error && <p className="input-error-text animate-fade-in">{error}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';
