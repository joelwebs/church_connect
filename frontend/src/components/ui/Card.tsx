import React from 'react';
import './Card.css';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  glass?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className = '', glass = false, ...props }) => {
  return (
    <div className={`card ${glass ? 'glass' : ''} ${className}`} {...props}>
      {children}
    </div>
  );
};
