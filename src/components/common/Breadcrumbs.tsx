import { ChevronRight, Home } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/utils/cn';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  light?: boolean;
  className?: string;
}

export function Breadcrumbs({ items, light = false, className }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className={cn('flex flex-wrap items-center gap-1.5 text-xs', className)}>
      <Link
        to="/"
        className={cn(
          'inline-flex items-center gap-1 transition-colors',
          light ? 'text-white/75 hover:text-white' : 'text-muted hover:text-navy',
        )}
      >
        <Home className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Home</span>
      </Link>
      {items.map((item) => (
        <span key={item.label} className="inline-flex items-center gap-1.5">
          <ChevronRight
            className={cn('h-3.5 w-3.5', light ? 'text-white/40' : 'text-muted/50')}
            aria-hidden="true"
          />
          {item.to ? (
            <Link
              to={item.to}
              className={cn(
                'transition-colors',
                light ? 'text-white/75 hover:text-white' : 'text-muted hover:text-navy',
              )}
            >
              {item.label}
            </Link>
          ) : (
            <span className={cn('font-medium', light ? 'text-gold' : 'text-navy')} aria-current="page">
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
