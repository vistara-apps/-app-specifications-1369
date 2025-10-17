import React from 'react';
import { AlertCircle, CheckCircle, Info, AlertTriangle } from 'lucide-react';

export function Alert({ 
  children, 
  variant = 'info', 
  className = '',
  ...props 
}) {
  const variants = {
    info: {
      container: 'bg-blue-500/10 border-blue-500/20 text-blue-400',
      icon: Info
    },
    success: {
      container: 'bg-success/10 border-success/20 text-success',
      icon: CheckCircle
    },
    warning: {
      container: 'bg-warning/10 border-warning/20 text-warning',
      icon: AlertTriangle
    },
    error: {
      container: 'bg-danger/10 border-danger/20 text-danger',
      icon: AlertCircle
    }
  };

  const config = variants[variant];
  const Icon = config.icon;

  return (
    <div 
      className={`border rounded-lg p-4 ${config.container} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}