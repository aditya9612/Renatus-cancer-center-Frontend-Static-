import { cn } from '@/utils/cn';

interface PulseDotProps {
  className?: string;
  sizeClassName?: string;
  colorClassName?: string;
}

export function PulseDot({
  className,
  sizeClassName = 'h-2 w-2',
  colorClassName = 'bg-gold text-gold',
}: PulseDotProps) {
  return (
    <span
      aria-hidden="true"
      className={cn('renatus-pulse-dot', sizeClassName, colorClassName, className)}
    />
  );
}
