import React from 'react';

export function Card({ children, className = '', ...props }) {
  return (
    <div 
      className={`bg-surface border border-white/10 rounded-xl shadow-card ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}