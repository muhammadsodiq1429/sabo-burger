import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps {
  children: ReactNode;
  variant?: 'primary' | 'success' | 'gray';
  className?: string;
}

export const Badge = ({ children, variant = 'primary', className }: BadgeProps) => {
  const variants = {
    primary: 'bg-primary/10 text-primary',
    success: 'bg-accent/10 text-accent',
    gray: 'bg-brand-gray text-brand-black/60',
  };

  return (
    <span className={cn('px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-widest', variants[variant], className)}>
      {children}
    </span>
  );
};
