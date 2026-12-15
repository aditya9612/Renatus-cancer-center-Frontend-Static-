import { ArrowLeft } from 'lucide-react';
import { Link, Outlet } from 'react-router-dom';
import { RenatusLogo } from '@/components/common/RenatusLogo';

/**
 * Focused minimalist layout for standalone patient/portal workflows.
 * Included per frontend architecture specification for future backend auth/portal expansion.
 */
export function AuthLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-soft-white text-ink">
      <header className="border-b border-border-subtle bg-white px-4 py-4 sm:px-8">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
          <RenatusLogo surface="light" />
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition hover:text-navy"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-5xl flex-1 items-center justify-center px-4 py-12">
        <Outlet />
      </main>
    </div>
  );
}
