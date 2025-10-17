import React from 'react';

export function LoadingSpinner({ className = '' }) {
  return (
    <div className={`animate-spin rounded-full border-2 border-current border-t-transparent ${className}`}>
      <span className="sr-only">Loading...</span>
    </div>
  );
}