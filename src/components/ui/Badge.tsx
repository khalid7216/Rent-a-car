'use client';

import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'outline';
  className?: string;
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-3 py-1 text-xs font-medium tracking-wider uppercase',
        'border',
        variant === 'default' && 'border-[#1A1A1A]/20 bg-[#1A1A1A]/5 text-[#1A1A1A]',
        variant === 'success' && 'border-emerald-500/30 bg-emerald-50 text-emerald-700',
        variant === 'warning' && 'border-amber-500/30 bg-amber-50 text-amber-700',
        variant === 'outline' && 'border-[#1A1A1A]/10 bg-transparent text-[#1A1A1A]/60',
        className
      )}
    >
      {children}
    </span>
  );
}
