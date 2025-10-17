import React from 'react';

export function Table({ children, className = '', ...props }) {
  return (
    <div className="overflow-x-auto">
      <table className={`min-w-full ${className}`} {...props}>
        {children}
      </table>
    </div>
  );
}