import { cn } from '@/lib/utils';

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  as?: 'div' | 'article' | 'section';
}

export function GlowCard({ children, className, as: Tag = 'div' }: GlowCardProps) {
  return (
    <Tag
      className={cn(
        'rounded-lg border border-cyan-500/20 bg-background/80 backdrop-blur-xl',
        'hover:border-cyan-500/40 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]',
        'transition-all duration-300',
        className,
      )}
    >
      {children}
    </Tag>
  );
}
