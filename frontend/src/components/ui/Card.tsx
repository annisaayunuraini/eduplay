import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'kid' | 'bordered';
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  className,
  ...props
}) => {
  const baseClasses = 'rounded-2xl transition-all';
  const variantClasses = {
    default: 'bg-white p-6 shadow-sm border border-slate-100',
    bordered: 'bg-white p-6 border-2 border-slate-200',
    kid: 'bg-white p-6 border-4 border-amber-300 rounded-3xl shadow-lg',
  };

  return (
    <div
      className={twMerge(clsx(baseClasses, variantClasses[variant], className))}
      {...props}
    >
      {children}
    </div>
  );
};
