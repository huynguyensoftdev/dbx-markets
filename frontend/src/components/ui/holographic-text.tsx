'use client';
import { cn } from '@/lib/utils';

interface HolographicTextProps {
  children: React.ReactNode;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
}

export function HolographicText({
  children,
  className,
  as: Tag = 'span',
}: HolographicTextProps) {
  return (
    <Tag
      className={cn(
        'bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 bg-clip-text text-transparent',
        'drop-shadow-[0_0_10px_rgba(6,182,212,0.3)]',
        'animate-shimmer bg-[length:200%_auto]',
        className,
      )}
    >
      {children}
    </Tag>
  );
}
