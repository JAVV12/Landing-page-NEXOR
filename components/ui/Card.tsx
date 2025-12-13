import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'sm' | 'md' | 'lg';
}

export function Card({ children, className = '', hover = false, padding = 'md' }: CardProps) {
  const paddingClasses = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  const hoverClasses = hover
    ? 'hover:shadow-lg hover:scale-105 transition-all duration-200 ease-in-out'
    : '';

  return (
    <div
      className={`
        bg-card text-card-foreground rounded-2xl border border-border shadow-sm
        ${paddingClasses[padding]} ${hoverClasses} ${className}
      `}
    >
      {children}
    </div>
  );
}

