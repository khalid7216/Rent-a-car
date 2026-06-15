'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

export function Button({
  className,
  variant = 'primary',
  size = 'md',
  isLoading,
  disabled,
  children,
  onClick,
  type = 'button',
}: ButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      type={type}
      disabled={disabled || isLoading}
      onClick={onClick}
      className={cn(
        'relative inline-flex items-center justify-center font-medium transition-all duration-300',
        'border border-[color-mix(in_srgb,transparent_80%,#1A1A1A)]',
        'hover:border-[#2563EB]/40',
        (isLoading || disabled) && 'pointer-events-none opacity-60',
        variant === 'primary' && 'bg-[#1A1A1A] text-[#F5F0E8] hover:bg-[#1A1A1A]/90',
        variant === 'outline' && 'bg-transparent text-[#1A1A1A] hover:bg-[#1A1A1A]/5',
        variant === 'ghost' && 'border-transparent bg-transparent text-[#1A1A1A] hover:bg-[#1A1A1A]/5',
        size === 'sm' && 'px-4 py-2 text-sm',
        size === 'md' && 'px-6 py-3 text-sm',
        size === 'lg' && 'px-8 py-4 text-base tracking-wide',
        className
      )}
    >
      {isLoading ? (
        <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : null}
      {children}
    </motion.button>
  );
}
