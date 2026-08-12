// SURAKSHA SETU - StatusBadge Component
import React from 'react';
import { StatusBadgeProps } from '../types';

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  label,
  variant,
  icon,
  size = 'md'
}) => {
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs gap-1',
    md: 'px-2.5 py-1 text-xs sm:text-sm gap-1.5 font-medium',
    lg: 'px-3.5 py-1.5 text-sm sm:text-base gap-2 font-semibold'
  };

  const variantClasses = {
    success: 'bg-emerald-100 text-emerald-800 border border-emerald-300 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-700',
    warning: 'bg-amber-100 text-amber-900 border border-amber-300 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-700',
    danger: 'bg-red-100 text-red-900 border border-red-300 dark:bg-red-900/30 dark:text-red-300 dark:border-red-700',
    info: 'bg-blue-100 text-blue-900 border border-blue-300 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-700',
    neutral: 'bg-slate-100 text-slate-800 border border-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-600'
  };

  return (
    <span
      id={`status-badge-${label.toLowerCase().replace(/\s+/g, '-')}`}
      className={`inline-flex items-center rounded-full shadow-xs ${sizeClasses[size]} ${variantClasses[variant]}`}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span className="whitespace-nowrap tracking-wide">{label}</span>
    </span>
  );
};
