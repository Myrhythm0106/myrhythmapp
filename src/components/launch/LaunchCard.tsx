import React, { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface LaunchCardProps {
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'elevated' | 'featured' | 'glass';
  onClick?: () => void;
  /** Colour by job: act, time, done, people, vision */
  accent?: 'act' | 'time' | 'done' | 'people' | 'vision';
}

export function LaunchCard({ 
  children, 
  className, 
  variant = 'default',
  onClick,
  accent
}: LaunchCardProps) {
  const variants = {
    default: 'launch-card',
    elevated: 'launch-card',
    featured: 'launch-card',
    glass: 'launch-card',
  };

  return (
    <div
      className={cn(
        "rounded-2xl p-6 transition-all duration-200",
        variants[variant],
        accent && `launch-accent-${accent}`,
        onClick && "cursor-pointer hover:border-launch-gold/60 hover:shadow-sm active:scale-[0.99]",
        className
      )}
      onClick={onClick}
    >

      {children}
    </div>
  );
}
